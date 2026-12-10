"""The "text to DXF" page: stubbed model, real compiler, temporary data folder."""

from __future__ import annotations

import json
import shutil
from pathlib import Path

import ezdxf
import pytest
from streamlit.testing.v1 import AppTest

from sketch2cad.archlang import filing
from sketch2cad.archlang import job as jobs
from sketch2cad.archlang.compiler import node_problem
from sketch2cad.archlang.filing import save_drawing
from sketch2cad.archlang.offer import build_offer, confirm
from sketch2cad.documents import Document, list_documents
from sketch2cad.llm.ollama_client import OllamaError
from sketch2cad.projects import create_project
from sketch2cad.config import Settings

APP = str(Path(__file__).resolve().parents[1] / "app" / "app.py")
pytestmark = pytest.mark.skipif(node_problem() is not None and not shutil.which("node"),
                                reason="Node.js is needed")
REQUEST = "סלון 4 על 3 מטר"
STUB_SOURCE = jobs.STUB_REPLY.strip("`\n")


@pytest.fixture
def project(tmp_path, monkeypatch):
    monkeypatch.setenv("SKETCH2CAD_HOME", str(tmp_path / "home"))
    monkeypatch.setenv(jobs.STUB_ENV, "1")
    monkeypatch.setattr("sketch2cad.updater.check_for_update", lambda *a, **k: None, raising=False)
    found = create_project(tmp_path / "projects", "P1", "פרויקט", "Project")
    settings = Settings.load()
    settings.projects = [str(found.path)]
    settings.save()
    return found


def open_page() -> AppTest:
    at = AppTest.from_file(APP, default_timeout=90)
    at.session_state["page"] = "text2dxf"
    at.run()
    assert not at.exception
    return at


def finish(at: AppTest) -> None:
    job = at.session_state["t2d"]["job"]
    if job is not None:
        job.wait(90)
    at.run()
    assert not at.exception


def generate(at: AppTest, request: str = REQUEST) -> None:
    at.text_area(key="t2d_request").set_value(request)
    at.button(key="t2d_create").click().run()
    finish(at)


def downloadable(at: AppTest) -> bool:
    return not at.get("download_button")[0].proto.disabled


def confirm_all(at: AppTest) -> None:
    for box in [c for c in at.checkbox if str(c.key).startswith("t2d_tick_")]:
        box.check()
    next(c for c in at.checkbox if str(c.key).startswith("t2d_sure_")).check()
    at.run()


def test_files_stay_locked_until_confirmed_then_save_registers_the_drawing(project):
    at = open_page()
    assert not downloadable(at) and at.button(key="t2d_save").disabled
    generate(at)
    assert at.session_state["t2d"]["offer"] is not None
    assert not downloadable(at) and at.button(key="t2d_save").disabled
    confirm_all(at)
    assert downloadable(at) and not at.button(key="t2d_save").disabled
    at.button(key="t2d_save").click().run()
    assert not at.exception and at.success

    [doc] = list_documents(project)
    assert doc.tags == ["archlang"] and doc.rev == "A"
    assert set(doc.outputs) == {"dxf", "preview", "arch", "json"}
    ezdxf.readfile(doc.path / doc.outputs["dxf"])
    assert (doc.path / doc.outputs["preview"]).read_bytes().startswith(b"\x89PNG")
    record = json.loads((doc.path / doc.outputs["json"]).read_text(encoding="utf-8"))
    assert record["model"] == jobs.STUB_MODEL and record["request"] == REQUEST
    assert record["edited"] is False
    assert record["guard"]["rows"] and len(record["source_sha256"]) == 64

    # a second press of the same drawing adds nothing (a fast double Save)
    at.button(key="t2d_save").click().run()
    [doc] = list_documents(project)
    assert doc.rev == "A" and at.success

    # a changed plan, saved to the drawing that stays selected, is its next revision
    source = at.session_state["t2d"]["source"]
    at.text_area(key="t2d_source").set_value(source + "\n# note\n").run()
    at.button(key="t2d_recompile").click().run()
    confirm_all(at)
    at.button(key="t2d_save").click().run()
    assert not at.exception
    [doc] = list_documents(project)
    assert doc.rev == "B" and list(project.path.glob("90_Archive/*_RevA/*.dxf"))
    record = json.loads((doc.path / doc.outputs["json"]).read_text(encoding="utf-8"))
    assert record["edited"] is True


def test_the_saved_drawing_stays_selected_when_others_exist(project):
    at = open_page()
    generate(at)
    confirm_all(at)
    at.button(key="t2d_save").click().run()
    target = at.selectbox(key=f"t2d_target_{project.path}")
    target.set_value("").run()
    at.button(key="t2d_save").click().run()  # a second new drawing, asked for explicitly
    first, second = sorted(list_documents(project), key=lambda d: d.seq)
    assert at.selectbox(key=f"t2d_target_{project.path}").value == second.folder
    at.button(key="t2d_save").click().run()
    assert sorted(d.rev for d in list_documents(project)) == ["A", "A"]


def test_an_edit_drops_the_offer_and_its_ticks(project):
    at = open_page()
    generate(at)
    confirm_all(at)
    assert downloadable(at)
    source = at.session_state["t2d"]["source"]
    at.text_area(key="t2d_source").set_value(source.replace("4000x3000", "5000x3000")).run()
    assert at.session_state["t2d"]["offer"] is None
    assert not downloadable(at) and at.button(key="t2d_save").disabled and at.warning
    at.button(key="t2d_recompile").click().run()
    assert not at.exception
    assert not any(c.value for c in at.checkbox)
    assert not downloadable(at)
    # 5 m in the plan against 4 m in the text: locked even though the box can be seen
    assert next(c for c in at.checkbox if str(c.key).startswith("t2d_sure_")).disabled

    at.text_area(key="t2d_request").set_value("סלון 5 על 3 מטר").run()
    assert at.session_state["t2d"]["offer"] is None and not downloadable(at)


def test_cancel_leaves_no_offer(project, monkeypatch):
    import threading

    release = threading.Event()

    class Slow(jobs._StubClient):
        def chat(self, messages):
            release.wait(30)
            return jobs.STUB_REPLY

    monkeypatch.setattr(jobs, "make_client", lambda model: Slow())
    at = open_page()
    at.text_area(key="t2d_request").set_value(REQUEST)
    at.button(key="t2d_create").click().run()
    job = at.session_state["t2d"]["job"]
    assert job is not None and at.button(key="t2d_create").disabled
    at.button(key="t2d_cancel_button").click().run()
    release.set()
    job.wait(30)
    at.run()
    box = at.session_state["t2d"]
    assert job.client.cancelled.is_set()
    assert box["job"] is None and box["offer"] is None and box["kind"] == "cancelled"
    assert not downloadable(at)


def test_without_the_model_server_pasted_code_still_works(project, monkeypatch):
    def down():
        raise OllamaError("unreachable", "down")

    monkeypatch.setattr(jobs, "list_models", down)
    at = open_page()
    assert at.warning and at.button(key="t2d_create").disabled
    at.text_area(key="t2d_request").set_value(REQUEST)
    at.text_area(key="t2d_source").set_value(jobs.STUB_REPLY.strip("`\n")).run()
    at.button(key="t2d_recompile").click().run()
    assert at.session_state["t2d"]["offer"] is not None


def test_banner_when_node_is_missing(project, monkeypatch):
    from sketch2cad.archlang import compiler

    monkeypatch.setattr("sketch2cad.archlang.page.node_problem",
                        lambda: compiler.CompileResult("node_missing", "none"))
    at = open_page()
    assert at.error and at.button(key="t2d_create").disabled
    assert at.button(key="t2d_recompile").disabled


def test_a_new_description_is_a_new_drawing(project):
    at = open_page()
    generate(at)
    confirm_all(at)
    at.button(key="t2d_save").click().run()
    key = f"t2d_target_{project.path}"
    at.selectbox(key=key).set_value(list_documents(project)[0].folder).run()
    generate(at, "סלון בגודל 4 על 3 מטר")
    confirm_all(at)
    assert at.selectbox(key=key).value == ""
    at.button(key="t2d_save").click().run()
    assert not at.exception
    assert sorted(d.rev for d in list_documents(project)) == ["A", "A"]


def test_row_text_is_not_markdown():
    from sketch2cad.archlang.page import _plain

    assert _plain("![x](http://a) *b* :red[c]") == r"\!\[x\]\(http\://a\) \*b\* \:red\[c\]"


def _confirmed():
    result, offer = build_offer(REQUEST, STUB_SOURCE)
    assert result.ok
    return offer, confirm(offer, offer.report.required_ticks)


def _save(project, offer, confirmation, doc=None):
    return save_drawing(project, offer, confirmation, request=REQUEST, source=STUB_SOURCE,
                        model="m", attempts=1, doc=doc)


def test_saving_from_stale_copies_of_a_drawing_loses_no_revision(project):
    offer, confirmation = _confirmed()
    first = _save(project, offer, confirmation)
    # two sessions loaded the drawing at RevA, then each saved
    stale = [Document.load(first.folder), Document.load(first.folder)]
    for doc in stale:
        _save(project, offer, confirmation, doc)
    [doc] = list_documents(project)
    assert doc.rev == "C"
    assert len(list(project.path.glob("90_Archive/*/*.dxf"))) == 2


@pytest.mark.parametrize("existing", [False, True])
def test_a_failed_write_leaves_no_half_drawing(project, monkeypatch, existing):
    offer, confirmation = _confirmed()
    doc = _save(project, offer, confirmation) if existing else None
    before = sorted(p.relative_to(project.path) for p in project.path.rglob("*") if p.is_file())

    def full(*args, **kwargs):
        raise OSError("disk full")

    monkeypatch.setattr(filing, "write_text", full)
    with pytest.raises(OSError):
        _save(project, offer, confirmation, doc)
    after = sorted(p.relative_to(project.path) for p in project.path.rglob("*") if p.is_file())
    assert after == before
    assert [d.rev for d in list_documents(project)] == (["A"] if existing else [])


def test_a_vanished_target_drawing_is_an_error_not_a_new_drawing(project):
    at = open_page()
    generate(at)
    confirm_all(at)
    at.button(key="t2d_save").click().run()
    [doc] = list_documents(project)
    shutil.rmtree(doc.path)  # removed elsewhere while this page still offers it
    at.button(key="t2d_save").click().run()
    assert not at.exception and at.error
    assert list_documents(project) == []


def test_an_unexpected_save_failure_is_a_message(project, monkeypatch):
    def broken(*args, **kwargs):
        raise RuntimeError("boom")

    monkeypatch.setattr("sketch2cad.archlang.page.save_drawing", broken)
    at = open_page()
    generate(at)
    confirm_all(at)
    at.button(key="t2d_save").click().run()
    assert not at.exception and at.error


@pytest.mark.parametrize("request_text,kept", [(REQUEST, True), ("חדר שינה 3 על 3 מטר", False)])
def test_a_failed_run_does_not_leave_the_plan_of_another_description(project, monkeypatch,
                                                                     request_text, kept):
    at = open_page()
    generate(at)
    assert at.session_state["t2d"]["source"]

    class Down(jobs._StubClient):
        def chat(self, messages):
            raise OllamaError("unreachable", "down")

    monkeypatch.setattr(jobs, "make_client", lambda model: Down())
    generate(at, request_text)
    assert at.session_state["t2d"]["kind"] == "llm_error"
    assert bool(at.session_state["t2d"]["source"]) is kept


def test_a_size_does_not_wrap_in_the_middle():
    from sketch2cad.archlang.page import _value

    assert " " not in _value("size", (4000, 3000), "he")


def test_a_second_press_of_the_same_new_drawing_button_adds_nothing(project, monkeypatch):
    """Both presses carry what the button held when it was drawn: "new drawing", before the save."""
    from types import SimpleNamespace

    from sketch2cad.archlang import page

    offer, _ = _confirmed()
    state = {f"t2d_sure_{offer.serial}": True}
    monkeypatch.setattr(page, "st", SimpleNamespace(session_state=state))
    page._box().update(offer=offer, request=REQUEST, source=STUB_SOURCE)
    ticked = frozenset(offer.report.required_ticks)
    for _ in range(2):
        page._save(str(project.path), "", ticked, lambda *a: None, 0)
    assert len(list_documents(project)) == 1
