"""The vendored ArchLang compiler on real Node.js.

Skipped without a suitable Node.js; S2C_REQUIRE_NODE=1 turns that into a failure.
"""
import json
import os
import re
import subprocess
from collections import Counter
from pathlib import Path

import ezdxf
import numpy as np
import pymupdf
import pytest
from ezdxf import bbox

from sketch2cad import archlang, procutil
from sketch2cad.archlang import compiler
from sketch2cad.archlang.generate import generate
from sketch2cad.archlang.prompt import EXAMPLES
from sketch2cad.io.dxf_unicode import decode_dxf_unicode
from sketch2cad.io.readers import read_any, render_dxf_png

FIXTURES = Path(__file__).parent / "fixtures" / "archlang"
CLI = compiler.VENDOR_DIR / "dist" / "cli.js"
HEBREW_LABELS = ["סלון", "חדר שינה", "מטבח", "חדר 2"]

#: doors, windows, DIMENSION entities, extent of the exterior wall lines
EXPECTED = {
    "two_rooms": (2, 2, 18, (-100, -3600, 7100, 100)),
    "hebrew": (4, 4, 32, (-100, -6300, 7600, 100)),
    "asymmetric": (2, 1, 17, (-100, -4600, 6100, 100)),
}


@pytest.fixture(scope="module")
def node():
    try:
        found = compiler.find_node()
        compiler._check_version(found)
    except compiler._Fail as exc:
        if os.environ.get("S2C_REQUIRE_NODE") == "1":
            pytest.fail(str(exc))
        pytest.skip(str(exc))
    return found


def _source(name):
    return (FIXTURES / f"{name}.arch").read_text(encoding="utf-8")


@pytest.fixture(scope="module")
def drawings(node, tmp_path_factory):
    out = tmp_path_factory.mktemp("arch")
    made = {}
    for name in EXPECTED:
        result = compiler._compile_dxf(_source(name), out / f"{name}.dxf")
        assert result.ok, (name, result.kind, result.message, result.diagnostics)
        made[name] = result.path
    return made


def _cli(node, *args, stdin=""):
    return procutil.run([*node, str(CLI), *args], input=stdin.encode("utf-8"),
                        stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=60)


def test_version_is_the_pinned_one(node):
    pinned = (compiler.VENDOR_DIR / "VERSION").read_text(encoding="utf-8").split()[0]
    package = json.loads((compiler.VENDOR_DIR / "package.json").read_text(encoding="utf-8"))
    assert _cli(node, "--version").stdout.decode().strip() == pinned == package["version"]


def test_every_blocking_code_exists_in_the_pinned_version(node):
    missing = [c for c in sorted(compiler.BLOCKING_CODES)
               if _cli(node, "explain", c).returncode != 0]
    assert not missing
    assert _cli(node, "explain", "W_NO_SUCH_CODE").returncode != 0


@pytest.mark.parametrize("name", list(EXPECTED))
def test_dxf_content(drawings, name):
    doors, windows, dimensions, extent = EXPECTED[name]
    doc = ezdxf.readfile(drawings[name])
    auditor = doc.audit()
    assert not auditor.errors and not auditor.fixes
    assert doc.header["$INSUNITS"] == 4
    layers = {layer.dxf.name for layer in doc.layers}
    assert {"A-WALL-EXTR", "A-WALL-INTR", "A-DOOR", "A-GLAZ", "A-ANNO-TEXT",
            "A-ANNO-DIMS"} <= layers
    msp = doc.modelspace()
    count = Counter((e.dxftype(), e.dxf.layer) for e in msp)
    assert count["LINE", "A-WALL-EXTR"] > 0 and count["LINE", "A-WALL-INTR"] > 0
    assert count["INSERT", "A-DOOR"] == doors and count["INSERT", "A-GLAZ"] == windows
    assert count["DIMENSION", "A-ANNO-DIMS"] == dimensions
    walls = bbox.extents(msp.query('LINE[layer=="A-WALL-EXTR"]'), fast=True)
    got = (walls.extmin.x, walls.extmin.y, walls.extmax.x, walls.extmax.y)
    assert got == pytest.approx(extent, abs=1)


def test_y_axis_is_not_mirrored(drawings):
    # in the source, y grows downwards: "below" must become a lower DXF y
    msp = ezdxf.readfile(drawings["asymmetric"]).modelspace()
    at = {t.dxf.text: t.dxf.insert for t in msp.query("TEXT")}
    assert at["Store"].y < at["Hall"].y and at["Store"].x > at["Hall"].x
    front = next(i for i in msp.query("INSERT") if i.dxf.insert.x == pytest.approx(800))
    assert front.dxf.insert.y == pytest.approx(0)


def test_hebrew_labels_survive(drawings, tmp_path):
    path = drawings["hebrew"]
    raw = path.read_bytes()
    assert raw.isascii() and rb"\U+05E1" in raw  # the download stays as compiled
    doc = decode_dxf_unicode(ezdxf.readfile(path))
    texts = [t.dxf.text for t in doc.modelspace().query("TEXT")]
    assert [t for t in texts if not re.match(r"[\d.]+ m²$", t)] == HEBREW_LABELS
    info = read_any(path, tmp_path)
    assert all(label in info.text for label in HEBREW_LABELS) and "\\U+" not in info.text
    assert path.read_bytes() == raw


def _ink(png):
    pix = pymupdf.Pixmap(pymupdf.csGRAY, pymupdf.Pixmap(str(png)))
    return np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.stride) < 235


def _grow(mask, n=2):
    out = mask.copy()
    for _ in range(n):
        out[1:] |= out[:-1].copy()
        out[:-1] |= out[1:].copy()
        out[:, 1:] |= out[:, :-1].copy()
        out[:, :-1] |= out[:, 1:].copy()
    return out


def _difference(a, b):
    """Share of ink with no ink within 2 px in the other picture."""
    return ((a & ~_grow(b)).sum() + (b & ~_grow(a)).sum()) / max(a.sum() + b.sum(), 1)


@pytest.mark.parametrize("name", ["hebrew", "asymmetric"])
def test_render_matches_the_golden_picture(drawings, tmp_path, name):
    png = render_dxf_png(ezdxf.readfile(drawings[name]), tmp_path / "r.png", max_px=800)
    got, golden = _ink(png), _ink(FIXTURES / f"{name}.png")
    assert got.shape == golden.shape
    # font differences between machines stay well under this; a mirrored plan does not
    assert _difference(got, golden) < 0.04
    assert _difference(got[::-1], golden) > 0.2
    assert _difference(got[:, ::-1], golden) > 0.1


def test_svg_of_the_same_plan(node):
    result = archlang.compile_svg(_source("hebrew"))
    assert result.ok and result.svg.lstrip().startswith("<svg")
    assert all(label in result.svg for label in HEBREW_LABELS)


#: a loop glued to a size: the compiler reads a dimension and then ``for``
GLUED_LOOP = """plan "x" {
 units mm
 room id=a at (0,0) size 3000x3000for i in 1..3 {
  room at (i*3000,0) size 3000x3000 label "L"
 }
 walls from rooms exterior 200 partition 100
 door on a.left at center width 900
}
"""


def test_a_loop_glued_to_a_size_is_refused_before_compile(node, tmp_path, monkeypatch):
    assert _cli(node, "validate", "-", stdin=GLUED_LOOP).returncode == 0  # the compiler takes it
    monkeypatch.setattr(compiler, "_run", lambda *a, **k: pytest.fail("the compiler was run"))
    result = compiler._compile_dxf(GLUED_LOOP, tmp_path / "loop.dxf")
    assert (result.kind, result.message) == ("banned_source", "'for' is not supported")
    assert not list(tmp_path.iterdir())


@pytest.mark.parametrize("size", [
    "3000x3000", "3mx3000", "3000mmx3000", "300cmx3000", "10ftx3000", "120inx3000",
    "12ft6inx3000", "12ft.5inx3000",
])
def test_every_size_form_the_compiler_ends_before_a_word_is_checked(node, size):
    def parse_fails(word):
        source = GLUED_LOOP.replace("size 3000x3000for", f"size {size}{word}", 1)
        run = _cli(node, "validate", "-", stdin=source)
        return b"E_PARSE" in run.stdout + run.stderr, source

    failed, source = parse_fails("for")
    assert not failed  # the compiler reads the size, then ``for`` (layout errors do not matter)
    assert parse_fails("fro")[0]
    assert archlang.check_source(source) == "'for' is not supported"


def test_real_errors_and_blocking_warnings_give_no_dxf(node, tmp_path):
    dest = tmp_path / "no.dxf"
    broken = compiler._compile_dxf("plan \"x\" {\n units mm\n room\n}\n", dest)
    assert broken.kind == "user_error" and broken.diagnostics
    overlap = compiler._compile_dxf(
        'plan "x" {\n units mm\n room id=a at (0,0) size 3000x3000\n'
        ' room id=b at (1000,1000) size 3000x3000\n'
        ' walls from rooms exterior 200 partition 100\n}\n', dest)
    assert overlap.kind in ("blocked", "user_error")
    assert any(d.blocking for d in overlap.diagnostics)
    assert not dest.exists()


@pytest.mark.parametrize("bypass", [False, True])
def test_two_storeys_never_give_a_dxf(node, tmp_path, monkeypatch, bypass):
    source = 'plan "x" {\n units mm\n' + "".join(
        f' level {n} {{ room id=a at (0,0) size 3000x3000 label "A"\n'
        "   walls from rooms exterior 200 partition 100\n"
        "   door on a.bottom at center width 900 }\n" for n in (0, 1)) + "}\n"
    if bypass:  # the backstop behind the source check
        monkeypatch.setattr(compiler, "check_source", lambda _: None)
    result = compiler._compile_dxf(source, tmp_path / "two.dxf")
    assert result.kind == "banned_source", (result.kind, result.message)
    assert not list(tmp_path.iterdir())


# --- the model's prompt and the fix loop ------------------------------------

@pytest.mark.parametrize("plan", [plan for _, plan in EXAMPLES])
def test_the_prompt_examples_compile(node, tmp_path, plan):
    result = compiler._compile_dxf(plan, tmp_path / "a.dxf")
    assert result.ok, (result.message, result.diagnostics)


BROKEN = ('plan "x" {\n  units mm\n  room id=a at (0,0) size 4000x3000 label "A"\n'
          '  walls from rooms exterior 200 partition 100\n'
          '  door on a.bottom at center width 9000\n}\n')


def test_the_loop_repairs_a_plan_with_feedback(node, tmp_path):
    replies = iter([f"```\n{BROKEN}```", f"```arch\n{EXAMPLES[0][1]}\n```"])
    seen = []

    def model(messages):
        seen.append(messages[-1]["content"])
        return next(replies)

    result = generate("a room", model)
    assert (result.kind, result.attempts) == ("ok", 2), (result.message, result.diagnostics)
    confirmation = archlang.confirm(result.offer, result.offer.report.required_ticks)
    dest = archlang.finalize(result.offer, confirmation, tmp_path / "a.dxf",
                             request="a room", source=result.source)
    assert ezdxf.readfile(dest).modelspace()
    assert "- E_" in seen[1] and "line " in seen[1]


@pytest.mark.parametrize("request_text, plan_text", EXAMPLES)
def test_the_number_guard_reads_a_real_describe(node, request_text, plan_text):
    result, offer = archlang.build_offer(request_text, plan_text)
    assert result.ok, (result.message, result.diagnostics)
    assert offer.svg.lstrip().startswith("<") and offer.dxf
    assert not offer.report.blocking
    assert sum(r.outcome == "match" for r in offer.report.rows) >= 2


def test_fix_source_gives_back_text_only(node):
    source = EXAMPLES[0][1] + "\n"
    result = archlang.fix_source(source)
    assert result.ok and result.source == source and result.path is None


def test_fix_source_does_not_pass_a_banned_source(node):
    result = archlang.fix_source('import "x.arch"\n' + BROKEN)
    assert result.kind == "banned_source" and result.source is None


@pytest.mark.parametrize("request_text, doors, windows, blocked, noted", [
    ('דלת ברוחב 90 ס"מ וחלון', [800], [900], True, []),
    ('דלת ברוחב 90 ס"מ וחלון', [900], [1500], False, []),
    ('דלת ברוחב 90 ס"מ, וחלון', [900], [], False, ["window"]),
    ('דלת ברוחב 90 ס"מ וחלון', [900], [], False, ["window"]),
    ('עם דלת וחלון', [], [], False, ["door", "window"]),
])
def test_openings_asked_for_on_a_compiled_plan(node, request_text, doors, windows, blocked,
                                               noted):
    ops = "".join(f"  door on a.top at center width {w} swing into a\n" for w in doors) \
        + "".join(f"  window on a.left width {w}\n" for w in windows)
    source = ('plan "d" {\n  units mm\n  room id=a at (0,0) size 4000x3000 label "סלון"\n'
              f"  walls from rooms exterior 200 partition 100\n{ops}  dims auto all\n}}\n")
    result, offer = archlang.build_offer(f"סלון 4 על 3 מטר, {request_text}", source)
    assert result.ok, (result.kind, result.message, result.diagnostics)
    report = offer.report
    assert bool(report.blocking) == blocked
    assert sorted(r.asked for r in report.rows
                  if r.note == "not_in_plan" and r.id in report.required_ticks) == noted
