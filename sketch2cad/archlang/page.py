"""The "text to DXF" page.

Only the latest offer of a session is kept (``box["offer"]``): a new run, a
re-compile or an edit of either text drops it, and every byte that leaves the
page goes through :func:`~.offer.finalize`.
"""

from __future__ import annotations

import logging
import re
from collections.abc import Callable

import streamlit as st

from ..documents import list_documents
from ..i18n import STRINGS, t
from ..llm.ollama_client import DEFAULT_MODEL, OllamaError
from ..projects import Project, is_project_folder
from . import job as jobs
from .compiler import Diagnostic, node_problem
from .filing import TAG, final_dxf, preview_png, save_drawing
from .generate import MAX_REQUEST_CHARS, MAX_RETRIES
from .offer import Offer, Refused, build_offer, confirm

# A text box hands its text over only when it loses focus, and a download button already holds
# the earlier file. While a box has the cursor the button takes no clicks: the press only leaves
# the box, and the page catches up first.
_CSS = """<style>
.st-key-t2d_source textarea {direction:ltr; text-align:left; font-family:monospace;}
[data-testid="stMain"]:has(.st-key-t2d_request textarea:focus, .st-key-t2d_source textarea:focus)
  .st-key-t2d_download button {pointer-events:none;}
</style>"""
_MARKS = {"match": "✓", "mismatch": "✗", "unit_unclear": "✗"}
_log = logging.getLogger(__name__)


def _plain(text: str) -> str:
    """Room labels and the user's words are text, not Markdown, in the rows to tick."""
    return re.sub(r"([\\`*_\[\]()<>~!#|$:{}])", r"\\\1", text)


def _box() -> dict:
    return st.session_state.setdefault("t2d", {
        "request": "", "source": "", "offer": None, "job": None, "kind": "", "detail": "",
        "diagnostics": [], "model": "", "attempts": 0, "stale": False, "preview": None,
        "saved": {}, "message": None,
        "generated": None,  # (description, plan) as the model left them
        "source_request": "",  # the description the plan in the box belongs to
        "saves": 0, "last_save": None})


def _drop_offer(box: dict) -> None:
    box.update(offer=None, preview=None, message=None)


def _edited(name: str) -> None:
    box = _box()
    box[name] = st.session_state[f"t2d_{name}"]
    if name == "source":
        box["source_request"] = box["request"].strip()
    if name == "request":
        # a new description is a new drawing unless the user picks an old one again
        box["saved"].clear()
        for key in [k for k in st.session_state if str(k).startswith("t2d_target_")]:
            del st.session_state[key]
    if box["offer"] is not None:
        box["stale"] = True
    _drop_offer(box)


def _start(model: str) -> None:
    box = _box()
    if box["job"] is not None and not box["job"].done:
        return  # a second press of the same button
    _drop_offer(box)
    box.update(kind="", detail="", diagnostics=[], stale=False)
    if not box["request"].strip():
        box["kind"] = "bad_request"
        return
    box["job"] = jobs.Job(box["request"], model)


def _cancel() -> None:
    box = _box()
    if box["job"] is not None:
        box["job"].cancel()
        box["job"] = None  # a late reply is ignored
        box["kind"] = "cancelled"


def _collect(box: dict) -> None:
    """Take the result of a finished run; called before any widget is drawn."""
    job = box["job"]
    if job is None or not job.done:
        return
    result = job.result
    box.update(job=None, kind=result.kind, detail=result.message, diagnostics=result.diagnostics,
               model=job.model, attempts=result.attempts, offer=result.offer, preview=None,
               stale=False)
    if result.source is not None:
        box.update(source=result.source, source_request=job.request.strip(),
                   generated=(job.request.strip(), result.source))
    elif box["source_request"] != job.request.strip():
        box["source"] = ""  # never leave the plan of another description after a failed run
    if result.offer is not None and box["request"].strip() != job.request.strip():
        box.update(offer=None, stale=True)  # the description changed while the model worked


def _recompile() -> None:
    box = _box()
    _drop_offer(box)
    box.update(kind="", detail="", diagnostics=[], stale=False)
    if not box["request"].strip() or len(box["request"]) > MAX_REQUEST_CHARS:
        box["kind"] = "bad_request"
        return
    box["source_request"] = box["request"].strip()
    result, offer = build_offer(box["request"], box["source"])
    box.update(kind=result.kind, detail=result.message, diagnostics=result.diagnostics,
               offer=offer)


def _value(kind: str, values: tuple[float, ...], L: str) -> str:
    if not values:
        return ""
    if kind == "count":
        return " × ".join(f"{v:g}" for v in values)
    if kind == "area":
        return " × ".join(f"{v:g} {t('t2d_m2', L)}" for v in values)
    if kind in ("size", "side", "length", "opening"):
        # non-breaking spaces: "4.00 x 3.00 m" stays on one line on a phone
        return "\u00a0×\u00a0".join(f"{v / 1000:.2f}" for v in values) + f"\u00a0{t('t2d_m', L)}"
    return " × ".join(f"{v:g}" for v in values)


def _row_text(row, L: str) -> str:
    parts = [f"{_MARKS.get(row.outcome, '?')} {t('t2d_o_' + row.outcome, L)}",
             t("t2d_r_" + row.kind, L)]
    if row.room:
        parts.append(row.room)
    if row.asked:
        key = f"t2d_op_{row.asked}"  # a door or window with no number: name it in Hebrew
        asked = t(key, L) if key in STRINGS else row.asked
        parts.append(f"{t('t2d_asked', L)}: ⁨{asked}⁩")
    elif row.expected:
        parts.append(f"{t('t2d_expected', L)}: ⁨{_value(row.kind, row.expected, L)}⁩")
    if row.actual:
        parts.append(f"{t('t2d_actual', L)}: ⁨{_value(row.kind, row.actual, L)}⁩")
    if row.note:
        parts.append(t("t2d_n_" + row.note, L))
    return " · ".join(parts)


def _diagnostic_text(d: Diagnostic, L: str) -> str:
    key = f"t2d_w_{d.code}"
    text = t(key, L) if key in STRINGS else d.message
    where = f"{t('t2d_line', L)} {d.line}: " if d.line else ""
    return f"{where}{text} ({d.code})"


def _guard_table(offer: Offer, L: str) -> tuple[set[str], bool]:
    """The size table and its ticks; returns (ticked rows, the user's confirmation box)."""
    report = offer.report
    st.subheader(t("t2d_table", L))
    st.caption(t("t2d_size_hint", L))
    if report.number_words:
        st.warning(t("t2d_number_words", L))
    if not report.rows:
        st.info(t("t2d_no_rows", L))
    ticked = set()
    for row in report.rows:
        text = _row_text(row, L)
        label = _plain(text)
        if row.id in report.required_ticks:
            if st.checkbox(label, key=f"t2d_tick_{offer.serial}_{row.id}"):
                ticked.add(row.id)
        elif row in report.blocking:
            st.error(label)
        else:
            st.text(text)
    if report.blocking:
        unclear = any(r.outcome == "unit_unclear" for r in report.blocking)
        st.error(t("t2d_blocked_unit" if unclear else "t2d_blocked_mismatch", L))
    sure = st.checkbox(t("t2d_confirm", L), key=f"t2d_sure_{offer.serial}",
                       disabled=bool(report.blocking))
    return ticked, sure


def _save(folder: str, doc_folder: str, ticked: frozenset[str], reindex: Callable,
          pressed: int) -> None:
    box = _box()
    if pressed != box["saves"]:
        return  # a second press of a button drawn before the last save
    offer = box["offer"]
    if offer is not None:
        if not st.session_state.get(f"t2d_sure_{offer.serial}"):
            return  # the confirmation was taken back before the press arrived
    try:
        project = Project.load(folder)
        doc = next((d for d in list_documents(project) if d.folder == doc_folder), None)
        if doc_folder and doc is None:
            box["message"] = ("refused", "gone")
            return
        done = doc is not None and offer is not None and box["last_save"] == (
            offer.serial, folder, doc.folder, doc.rev)
        if not done:  # the very same plan is already in this drawing otherwise
            edited = box["generated"] != (box["request"].strip(), box["source"])
            doc = save_drawing(project, offer, confirm(offer, ticked) if offer else None,
                               request=box["request"], source=box["source"],
                               model=box["model"], attempts=box["attempts"], edited=edited, doc=doc)
    except Refused as error:
        box["message"] = ("refused", error.kind)
    except Exception as error:  # noqa: BLE001 - a message, never a traceback
        _log.exception("could not save the drawing")
        box["message"] = ("error", str(error))
    else:
        box["saves"] += 1
        box["last_save"] = (offer.serial, folder, doc.folder, doc.rev)
        box["saved"][folder] = doc.folder
        # a second press revises this drawing instead of making a twin
        st.session_state[f"t2d_target_{folder}"] = doc.folder
        box["message"] = ("saved", (folder, doc.folder, f"{doc.code} Rev{doc.rev}"))
        if done:
            return
        try:
            reindex(project, doc)
        except Exception:  # the drawing is already saved; search catches up later
            _log.exception("could not index the saved drawing")


def _progress(L: str) -> None:
    @st.fragment(run_every=0.7)
    def status() -> None:
        job = _box()["job"]
        if job is None or job.done:
            st.rerun()
        if job.calls > 1:
            text = t("t2d_fixing", L).format(n=job.calls - 1, total=MAX_RETRIES)
        else:
            text = t("t2d_checking" if job.phase == "check" else "t2d_drafting", L)
        st.info(text)
    status()
    st.button(t("t2d_cancel", L), key="t2d_cancel_button", on_click=_cancel)


def render(L: str, projects: list[str], current: str | None, go: Callable,
           reindex: Callable) -> None:
    def T(key: str) -> str:
        return t(key, L)

    st.header(T("nav_t2d"))
    st.markdown(_CSS, unsafe_allow_html=True)
    box = _box()
    _collect(box)
    running = box["job"] is not None

    problem = node_problem()
    if problem is not None:
        st.error(T("t2d_k_" + problem.kind))
    try:
        models = jobs.list_models()
        if not models:
            st.warning(T("t2d_no_models"))
    except OllamaError:
        models = []
        st.warning(T("t2d_no_ollama"))

    # the box is the truth: Streamlit forgets a widget when it is redrawn differently or hidden
    st.session_state["t2d_request"] = box["request"]
    st.text_area(T("t2d_request"), key="t2d_request", on_change=_edited, args=("request",),
                 max_chars=MAX_REQUEST_CHARS, height=120, placeholder=T("t2d_example"),
                 disabled=running)
    model = None
    if models:
        default = DEFAULT_MODEL if DEFAULT_MODEL in models else models[0]
        model = st.selectbox(T("t2d_model"), models, index=models.index(default), key="t2d_model")
    st.button(T("create"), key="t2d_create", type="primary", on_click=_start, args=(model,),
              disabled=running or model is None or problem is not None)
    if running:
        _progress(L)
        return

    if box["kind"] and box["kind"] != "ok":
        st.error(T("t2d_k_" + box["kind"]))
    if box["diagnostics"]:
        with st.expander(T("t2d_diagnostics"), expanded=box["kind"] != "ok"):
            for d in box["diagnostics"]:
                st.text(_diagnostic_text(d, L))

    with st.expander(T("t2d_source"), expanded=bool(box["source"]) and box["offer"] is None):
        st.session_state["t2d_source"] = box["source"]
        st.text_area(T("t2d_source"), key="t2d_source", on_change=_edited, args=("source",),
                     height=300, label_visibility="collapsed")
        st.button(T("t2d_recompile"), key="t2d_recompile", on_click=_recompile,
                  disabled=problem is not None)
    if box["stale"]:
        st.warning(T("t2d_stale"))

    offer: Offer | None = box["offer"]
    ticked: set[str] = set()
    data = None
    if offer is not None:
        try:
            if box["preview"] is None:
                box["preview"] = preview_png(offer.dxf)
            st.image(box["preview"], width="stretch")
        except Exception as error:  # no picture: show why instead of a traceback
            _log.exception("could not draw the preview")
            st.error(f"{T('error')}: {error}")
        if st.toggle(T("t2d_show_svg"), key="t2d_svg"):
            st.image(offer.svg, width="stretch")  # shown as an image, never injected as HTML
        ticked, sure = _guard_table(offer, L)
        if sure:
            try:
                data = final_dxf(offer, confirm(offer, ticked), request=box["request"],
                                 source=box["source"])
            except Refused as error:
                st.warning(T("t2d_x_" + error.kind))
            except (OSError, ValueError) as error:
                st.error(f"{T('error')}: {error}")

    st.download_button(T("t2d_download"), data or b"", file_name="plan.dxf", key="t2d_download",
                       mime="image/vnd.dxf", disabled=data is None)

    folders = [f for f in projects if is_project_folder(f)]
    if not folders:
        st.caption(T("no_projects"))
    names = {f: Project.load(f) for f in folders}
    folder = st.selectbox(T("project"), folders, key="t2d_project",
                          index=folders.index(current) if current in folders else 0,
                          format_func=lambda f: f"{names[f].code} - {names[f].display_name(L)}")
    doc_folder = ""
    if folder:
        docs = {d.folder: d for d in list_documents(names[folder]) if TAG in d.tags}
        if docs:
            options = ["", *docs]
            key = f"t2d_target_{folder}"
            chosen = st.session_state.get(key, box["saved"].get(folder, ""))
            st.session_state[key] = chosen if chosen in options else ""
            doc_folder = st.selectbox(
                T("t2d_target"), options, key=key,
                format_func=lambda f: T("t2d_new_drawing") if not f
                else f"{docs[f].code} Rev{docs[f].rev} - {docs[f].display_title(L)}")
    st.button(T("t2d_save"), key="t2d_save", on_click=_save,
              args=(folder, doc_folder, frozenset(ticked), reindex, box["saves"]),
              disabled=data is None or not folder)

    if box["message"]:
        what, value = box["message"]
        if what == "saved":
            st.success(T("t2d_saved").format(doc=f"⁦{value[2]}⁩"))
            st.button(T("open_document"), key="t2d_open", on_click=go,
                      args=("document", value[0], value[1]))
        elif what == "refused":
            st.error(T("t2d_x_" + value))
        else:
            st.error(f"{T('error')}: {value}")
