"""ArchLang wrapper: source check and every failure path, with a fake Node.js."""
import shutil
import sys
from pathlib import Path

import ezdxf
import pytest

from sketch2cad import archlang
from sketch2cad.archlang import compiler
from sketch2cad.io.dxf_unicode import decode_dxf_unicode, decode_text
from sketch2cad.io.readers import read_any

FAKE = r'''
import json, os, shutil, sys, time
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
        return archlang.compile_dxf(source, dest), dest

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
    result = archlang.compile_dxf('level 1 {}', tmp_path / "x.dxf")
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
