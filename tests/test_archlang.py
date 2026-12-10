"""ArchLang wrapper: source check and every failure path, with a fake Node.js."""
import os
import shutil
import subprocess
import sys
import tempfile
import threading
import time
from pathlib import Path

import ezdxf
import pytest

from sketch2cad import archlang
from sketch2cad.archlang import compiler, source_check
from sketch2cad.io.dxf_unicode import decode_dxf_unicode, decode_text
from sketch2cad.io.readers import read_any, render_dxf_png

FAKE = r'''
import json, os, shutil, subprocess, sys, time
mode, template = os.environ["FAKE_MODE"], os.environ["FAKE_DXF"]
args = sys.argv[1:]
if args == ["--version"]:
    print({"old": "v18.0.0", "garbage_version": "hello"}.get(mode, "v99.0.0"))
    sys.exit(0)
command = args[1]
if mode == "sleep":
    time.sleep(60)
if mode == "flood":
    sys.stdout.write("x" * (5 * 1024 * 1024))
    sys.exit(0)
if mode in ("exit1", "exit3", "exit4"):
    print("{}")
    sys.exit(int(mode[-1]))
if mode == "notjson":
    print("boom")
    sys.exit(0)
def diag(code, severity="warning"):
    return {"severity": severity, "code": code, "message": "m", "line": 1}
if mode == "hang_compile" and command == "compile":
    child = subprocess.Popen([sys.executable, "-c", "import time; time.sleep(60)"])
    with open(os.environ["FAKE_PIDS"] + ".tmp", "w") as out:
        out.write(f"{os.getpid()} {child.pid}")
    os.replace(os.environ["FAKE_PIDS"] + ".tmp", os.environ["FAKE_PIDS"])
    time.sleep(60)
found, code = [], 0
if mode == "user_error" and command == "validate":
    found, code = [diag("E_PARSE", "error")], 2
if mode == "blocked" and command == "validate":
    found = [diag("W_ROOM_OVERLAP")]
if mode == "compile_blocked" and command == "compile":
    found = [diag("W_DIAGNOSTIC_LIMIT")]
if mode == "other_warning":
    found = [diag("W_NO_ENTRANCE")]
report = {"diagnostics": found}
if mode == "levels" and command == "describe":
    report["levels"] = []
if command == "compile":
    target = args[args.index("-o") + 1]
    if mode == "extra_output":
        shutil.copy(template, target + ".L1.dxf")
    if mode == "cwd_extra":
        shutil.copy(template, "stray.dxf")
    if mode == "bad_dxf":
        open(target, "w").write("not a drawing")
    elif target.endswith(".svg"):
        open(target, "w").write("<svg/>")
    elif mode != "missing_output":
        shutil.copy(template, target)
print(json.dumps(report))
sys.exit(code)
'''

PLAN = 'plan "x" {\n  units mm\n  room id=a at (0,0) size 3000x3000\n}\n'


def _drawing(path: Path, units: int = 4, lines: bool = True) -> Path:
    doc = ezdxf.new()
    doc.header["$INSUNITS"] = units
    if lines:
        doc.modelspace().add_line((0, 0), (1000, 1000))
    doc.saveas(path)
    return path


@pytest.fixture
def fake(tmp_path, monkeypatch):
    """``fake(mode)`` compiles PLAN with a stand-in Node; returns (result, dest)."""
    script = tmp_path / "fake_node.py"
    script.write_text(FAKE, encoding="utf-8")
    monkeypatch.setattr(compiler, "find_node", lambda: [sys.executable, "-B", str(script)])
    monkeypatch.setenv("FAKE_DXF", str(_drawing(tmp_path / "good.dxf")))

    def run(mode, source=PLAN):
        monkeypatch.setenv("FAKE_MODE", mode)
        dest = tmp_path / "result.dxf"
        return compiler._compile_dxf(source, dest), dest

    return run


def test_fake_success_writes_the_dxf(fake):
    result, dest = fake("ok")
    assert result.ok and result.path == dest and dest.stat().st_size > 0


def test_other_warnings_are_reported_and_do_not_block(fake):
    result, dest = fake("other_warning")
    assert result.ok and dest.exists()
    assert [d.code for d in result.diagnostics] == ["W_NO_ENTRANCE"]


@pytest.mark.parametrize("mode, kind", [
    ("old", "node_too_old"), ("garbage_version", "node_missing"),
    ("user_error", "user_error"), ("blocked", "blocked"), ("compile_blocked", "blocked"),
    ("levels", "banned_source"),
    ("exit1", "tool_error"), ("exit3", "tool_error"), ("exit4", "tool_error"),
    ("notjson", "tool_error"), ("flood", "output_too_large"),
    ("missing_output", "bad_output"), ("extra_output", "bad_output"),
    ("cwd_extra", "bad_output"), ("bad_dxf", "bad_output"),
])
def test_every_failure_is_typed_and_leaves_no_dxf(fake, mode, kind):
    result, dest = fake(mode)
    assert (result.kind, result.ok, result.path) == (kind, False, None), result.message
    assert result.message and not dest.exists()
    assert not dest.with_name(dest.name + ".part").exists()


@pytest.mark.parametrize("units, lines", [(6, True), (4, False)])
def test_gate_refuses_wrong_units_and_empty_drawings(fake, tmp_path, monkeypatch, units, lines):
    monkeypatch.setenv("FAKE_DXF", str(_drawing(tmp_path / "bad.dxf", units, lines)))
    result, dest = fake("ok")
    assert result.kind == "bad_output" and not dest.exists()


def test_timeout_kills_the_process(fake, monkeypatch):
    monkeypatch.setattr(compiler, "TIMEOUT_S", 1.0)
    result, dest = fake("sleep")
    assert result.kind == "timeout" and not dest.exists()


def test_banned_source_never_starts_node(monkeypatch, tmp_path):
    monkeypatch.setattr(compiler, "find_node", lambda: pytest.fail("Node was looked up"))
    result = compiler._compile_dxf('level 1 {}', tmp_path / "x.dxf")
    assert result.kind == "banned_source"


def test_missing_vendor_files(monkeypatch, tmp_path):
    monkeypatch.setattr(compiler, "VENDOR_DIR", tmp_path)
    assert archlang.validate_source(PLAN).kind == "vendor_missing"


def test_node_override_and_absence(monkeypatch, tmp_path):
    monkeypatch.setenv(compiler.NODE_ENV, str(tmp_path / "nope"))
    assert archlang.validate_source(PLAN).kind == "node_missing"
    monkeypatch.delenv(compiler.NODE_ENV)
    monkeypatch.setenv("PATH", "")
    monkeypatch.setattr(compiler, "_standard_nodes", lambda: [])
    assert archlang.validate_source(PLAN).kind == "node_missing"
    exe = tmp_path / "node-here"
    shutil.copy(sys.executable, exe)
    monkeypatch.setenv(compiler.NODE_ENV, str(exe))
    assert compiler.find_node() == [str(exe)]


def test_node_in_the_current_folder_is_not_picked_up(monkeypatch, tmp_path):
    (tmp_path / "node.exe").write_bytes(b"")
    (tmp_path / "node").write_bytes(b"")
    monkeypatch.chdir(tmp_path)
    monkeypatch.setenv("PATH", ".")
    monkeypatch.setattr(compiler, "_standard_nodes", lambda: [])
    monkeypatch.delenv(compiler.NODE_ENV, raising=False)
    assert archlang.validate_source(PLAN).kind == "node_missing"


@pytest.mark.parametrize("source", [
    'import "x.arch"', 'level 1 {}', 'level\t0{}', '1level 0 {}', 'component d() {}',
    'place d at (0,0)', 'for i in 0..9 {}', 'while true {}',
    'plan "a" { label "x" } import "y"',
    'plan "a\\"b" import "y"',          # escaped quote does not end the string
    '# "\nimport "y"',                  # a quote in a comment opens nothing
    'plan "x # not a comment" level 1', # a hash in a string starts no comment
    'plan "{1+1}"',
    'plan "open\nroom"',
    'plan "x"\rlevel 1', 'plan "x"\u2028level 1', 'plan \x00',
    pytest.param("#" + "x" * (64 * 1024), id="too-long"),
])
def test_check_source_refuses(source):
    assert archlang.check_source(source)


@pytest.mark.parametrize("source", [
    PLAN,
    '# import level component for while place {x}\nplan "x"\r\n',
    'plan "import level component, ground level"\nroom id=a label "קומה level"',
    'room id=levels right-of forecourt label "a\\"level\\""',
])
def test_check_source_ignores_comments_and_strings(source):
    assert archlang.check_source(source) is None


#: ``{}`` is the banned word; the compiler reads each of these as a word of its own
GLUED = ["3000x3000{}", "3000{}", "0.5{}", ".5{}", "3000x.5{}", "3mx4{}", "3000mmx3000{}",
         "12ft6inx3{}", "12ft.5inx3{}", "6inx3{}", "...{}", "1..{}", "...5{}", "1.{}", "({}", '"a"{}', "a.{}"]


@pytest.mark.parametrize("word", sorted(source_check.BANNED_WORDS))
@pytest.mark.parametrize("shape", GLUED)
def test_a_banned_word_glued_to_something_is_refused(shape, word):
    source = f"room id=a at (0,0) size {shape.format(word)} x"
    assert archlang.check_source(source) == f"'{word}' is not supported"


@pytest.mark.parametrize("source", [
    "size 3000x3000 form", "size 3000x3000mm", "size 3mx4m", "size 12ftx10ft", "size 12ft6inx10ft",
    "id=x3000for id=for2 id=_level id=levels id=3000_for", "size 3000mfor",
    'label "3000x3000for"  # 3000x3000component ...import',
])
def test_check_source_accepts_sizes_and_longer_names(source):
    assert archlang.check_source(source) is None


@pytest.mark.parametrize("mode, source", [
    ("blocked", PLAN), ("exit1", PLAN), ("missing_output", PLAN), ("ok", "level 1 {}"),
])
def test_a_failed_run_leaves_no_older_dxf(fake, mode, source):
    result, dest = fake("ok")
    assert result.ok and dest.exists()
    result, dest = fake(mode, source)
    assert not result.ok and not dest.exists()


def _os_error(*_args, **_kwargs):
    raise PermissionError(13, "denied")


def test_a_dest_that_cannot_be_removed_is_typed(fake, monkeypatch):
    monkeypatch.setattr(Path, "unlink", _os_error)
    result, _ = fake("ok")
    assert (result.kind, result.path) == ("io_error", None)


@pytest.mark.parametrize("owner, name", [
    (tempfile, "TemporaryDirectory"), (tempfile, "TemporaryFile"), (Path, "mkdir"),
    (Path, "iterdir"), (shutil, "copyfile"), (os, "replace"),
])
def test_os_errors_are_typed(fake, monkeypatch, owner, name):
    fake("ok")  # creates what the fixture itself needs
    monkeypatch.setattr(owner, name, _os_error)
    result, dest = fake("ok")
    monkeypatch.undo()
    assert (result.kind, result.path) == ("io_error", None), result.message
    assert not dest.exists()


def test_a_failing_cleanup_of_the_partial_file_is_typed(fake, monkeypatch):
    unlink = Path.unlink

    def fail_for_partial(self, *args, **kwargs):
        if self.name.endswith(".part"):
            _os_error()
        unlink(self, *args, **kwargs)

    monkeypatch.setattr(Path, "unlink", fail_for_partial)
    monkeypatch.setattr(os, "replace", _os_error)
    result, dest = fake("ok")
    assert result.kind == "io_error" and not dest.exists()


@pytest.mark.parametrize("error", [PermissionError(13, "denied"),
                                   subprocess.TimeoutExpired("node", 10)])
def test_a_process_that_does_not_die_keeps_the_timeout_result(fake, monkeypatch, error):
    monkeypatch.setattr(compiler, "TIMEOUT_S", 1.0)
    wait = subprocess.Popen.wait
    started = []

    def stuck(self, timeout=None):
        if timeout == 10 and "sleep_marker" not in started:
            wait(self, timeout)  # really reap it, then report a failure
            if any("fake_node.py" in str(a) for a in self.args):
                started.append("sleep_marker")
                raise error
        return wait(self, timeout)

    monkeypatch.setattr(subprocess.Popen, "wait", stuck)
    result, dest = fake("sleep")
    assert started and result.kind == "timeout" and not dest.exists()


def test_taskkill_is_started_by_its_full_system_path(monkeypatch, tmp_path):
    calls, killed = [], []

    class Proc:
        pid = 4321

        def kill(self):
            killed.append(True)

        def wait(self, timeout=None):
            return 0

    monkeypatch.setattr(compiler.procutil, "run", lambda argv, **k: calls.append(argv))
    monkeypatch.setattr(compiler.os, "name", "nt")
    monkeypatch.setenv("SystemRoot", str(tmp_path))
    compiler._kill_tree(Proc())
    expected = os.path.join(str(tmp_path), "System32", "taskkill.exe")
    monkeypatch.delenv("SystemRoot")
    compiler._kill_tree(Proc())
    monkeypatch.undo()
    assert [c[0] for c in calls] == [expected] and len(killed) == 2


def test_render_leaves_the_callers_document_alone(tmp_path):
    doc = ezdxf.new()
    msp = doc.modelspace()
    esc, heb = r"\U+05D0\U+05D1 2", "אב 2"
    block = doc.blocks.new("B")
    attdef = block.add_attdef("T", (0, 0), heb)
    attrib = msp.add_blockref("B", (0, 0)).add_attrib("T", esc)
    text = msp.add_text(esc, height=100)
    mtext = msp.add_mtext(heb + r"\P" + esc)
    dim = msp.add_linear_dim(base=(0, 500), p1=(0, 0), p2=(1000, 0), text=esc)
    dim.render()

    def texts():
        return [text.dxf.text, mtext.text, attdef.dxf.text, attrib.dxf.text,
                dim.dimension.dxf.text,
                *(e.dxf.text if e.dxftype() == "TEXT" else e.text
                  for b in doc.blocks for e in b if e.dxftype() in ("TEXT", "MTEXT"))]

    before = texts()
    render_dxf_png(doc, tmp_path / "a.png")
    assert texts() == before


def test_decode_escapes():
    assert decode_text(r"\U+05E1\U+05DC 18 m\U+00B2") == "סל 18 m²"
    assert decode_text(r"\U+D83D\U+DE00") == "\U0001F600"
    assert decode_text(r"\U+D800 x \U+12") == r"\U+D800 x \U+12"


def test_decode_covers_every_text_entity():
    doc = ezdxf.new()
    msp = doc.modelspace()
    block = doc.blocks.new("B")
    esc, heb = r"\U+05D0", "א"
    text = msp.add_text(esc)
    mtext = msp.add_mtext(esc)
    attdef = block.add_attdef("T", (0, 0), esc)
    attrib = msp.add_blockref("B", (0, 0)).add_attrib("T", esc)
    dim = msp.add_linear_dim(base=(0, 5), p1=(0, 0), p2=(10, 0), text=esc).dimension
    decode_dxf_unicode(doc)
    assert [text.dxf.text, mtext.text, attdef.dxf.text, attrib.dxf.text, dim.dxf.text] == [heb] * 5


def test_read_path_decodes_without_touching_the_file(tmp_path):
    doc = ezdxf.new()
    doc.modelspace().add_text(r"\U+05E1\U+05DC\U+05D5\U+05DF", height=100)
    path = tmp_path / "escaped.dxf"
    doc.saveas(path)
    before = path.read_bytes()
    info = read_any(path, tmp_path / "out")
    assert "סלון" in info.text and "\\U+" not in info.text
    assert info.preview_png and path.read_bytes() == before


# The compiler reads a quote right after a number as an imperial mark, not as the
# start of a string, so the words that follow it are code.
@pytest.mark.parametrize("mark", ['"', "'"])
@pytest.mark.parametrize("source", [
    'grid 12{m}import "x.arch": * 5',
    'grid 12{m}for i in 0..3 \n{{ }}',
    'grid 12{m}while true \n{{ }}',
    'grid 12{m}component a() \n{{ }}',
    'grid 12{m}place a() at (0,0)',
    'grid 3x4{m}import "x.arch": *',
    'grid .5{m}import "x.arch": *',
    "grid 12'6{m}import \"x.arch\": *",
])
def test_a_quote_after_a_number_cannot_hide_words(source, mark):
    reason = archlang.check_source(source.format(m=mark))
    assert reason and "after a number" in reason


@pytest.mark.parametrize("source", [
    'room label "12" size 3000x3000 # 12" pipe',
    'title { number "A-12" }',
    'room id=a2 label "x"',
    'grid 12 "import"',
])
def test_quotes_that_are_strings_still_pass(source):
    assert archlang.check_source(source) is None


# After a refused imperial shape (`1ft2`, `6in1`) the compiler goes on to the `x5"` size, which
# the check reads as part of a name.
@pytest.mark.parametrize("glued", ['1ft2x5"', "1ft2x5'", '6in1x5"', '1ft2.5abx.5"', '3mm 1ft2x5"',
                                   'a2"', 'ft2x5"'])
def test_a_quote_after_any_digit_is_refused(glued):
    source = f'plan "x" {{\n  grid {glued} import "o.arch" # "\n}}\n'
    reason = source_check.check_source(source)
    assert reason and "after a number" in reason


@pytest.mark.parametrize("source", ['label "room 2" x', 'a2 "b"', '# 5"\nplan "x"'])
def test_digits_before_a_closing_or_spaced_quote_pass(source):
    assert source_check.check_source(source) is None


def _alive(pid: int) -> bool:
    if os.name != "nt":
        try:
            os.kill(pid, 0)
        except ProcessLookupError:
            return False
        return True
    import ctypes

    kernel = ctypes.windll.kernel32
    handle = kernel.OpenProcess(0x1000, False, pid)  # query limited information
    if not handle:
        return False
    try:
        code = ctypes.c_ulong()
        return bool(kernel.GetExitCodeProcess(handle, ctypes.byref(code))) and code.value == 259
    finally:
        kernel.CloseHandle(handle)


def test_cancel_kills_a_running_compile_and_its_children(fake, tmp_path, monkeypatch):
    pids = tmp_path / "pids"
    monkeypatch.setenv("FAKE_PIDS", str(pids))
    fake("ok")  # installs the stand-in Node
    monkeypatch.setenv("FAKE_MODE", "hang_compile")
    cancel, results = threading.Event(), []
    thread = threading.Thread(target=lambda: results.append(compiler.compile_plan(PLAN, cancel)))
    thread.start()
    deadline = time.monotonic() + 20
    while not pids.exists() and time.monotonic() < deadline:
        time.sleep(0.02)
    running = [int(p) for p in pids.read_text().split()]
    assert all(_alive(p) for p in running)
    cancel.set()
    thread.join(20)
    assert [(r.kind, r.ok, r.dxf) for r in results] == [("cancelled", False, None)]
    deadline = time.monotonic() + 10
    while any(_alive(p) for p in running) and time.monotonic() < deadline:
        time.sleep(0.05)
    assert not any(_alive(p) for p in running)


def test_a_compile_that_would_pass_is_still_cancelled(fake, monkeypatch):
    fake("ok")
    cancel = threading.Event()
    monkeypatch.setattr(compiler, "_check_dxf", lambda path: cancel.set())
    result = compiler.compile_plan(PLAN, cancel)
    assert (result.kind, result.dxf, result.svg) == ("cancelled", None, None), result.message


def test_a_plan_compiles_to_bytes_and_a_preview_only(fake, tmp_path):
    fake("ok")
    before = sorted(tmp_path.iterdir())
    result = compiler.compile_plan(PLAN)
    assert result.ok and result.dxf and result.svg == "<svg/>" and result.path is None
    assert sorted(tmp_path.iterdir()) == before


@pytest.mark.parametrize("mode", ["compile_blocked", "blocked", "user_error", "bad_dxf"])
def test_a_refused_plan_gives_no_offer(fake, monkeypatch, mode):
    fake("ok")
    monkeypatch.setenv("FAKE_MODE", mode)  # compile_blocked: W_DIAGNOSTIC_LIMIT alone
    result, offer = archlang.build_offer("a room", PLAN)
    assert not result.ok and offer is None and result.dxf is None


def test_there_is_no_public_way_to_write_a_dxf_without_the_guard():
    assert not hasattr(compiler, "compile_dxf")
