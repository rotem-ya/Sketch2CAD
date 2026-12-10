"""File a confirmed drawing in a project. The DXF bytes must come from :func:`~.offer.finalize`."""

from __future__ import annotations

import hashlib
import json
import logging
import shutil
import tempfile
import threading
from pathlib import Path

import ezdxf

from ..codes import next_rev
from ..documents import Document, create_document, new_revision
from ..io.readers import render_dxf_png
from ..procutil import write_bytes, write_text
from ..projects import Project
from .offer import Confirmation, Offer, finalize

#: marks the drawings made by this feature, so only they get a new revision from it
TAG = "archlang"
_LOCK = threading.Lock()
_log = logging.getLogger(__name__)


def final_dxf(offer: Offer | None, confirmation: Confirmation | None, *, request: str,
              source: str) -> bytes:
    """The DXF through the one gate; raises :class:`~.offer.Refused`."""
    with tempfile.TemporaryDirectory(prefix="s2c-t2d-") as scratch:
        dest = finalize(offer, confirmation, Path(scratch) / "plan.dxf", request=request,
                        source=source)
        return dest.read_bytes()


def preview_png(dxf: bytes) -> bytes:
    with tempfile.TemporaryDirectory(prefix="s2c-t2d-", ignore_cleanup_errors=True) as scratch:
        path = Path(scratch) / "plan.dxf"
        path.write_bytes(dxf)
        png = render_dxf_png(ezdxf.readfile(path), Path(scratch) / "plan.png", max_px=1600)
        return png.read_bytes()


def save_drawing(project: Project, offer: Offer, confirmation: Confirmation, *, request: str,
                 source: str, model: str, attempts: int, edited: bool = False,
                 doc: Document | None = None) -> Document:
    """A new drawing, or the next revision of *doc*; earlier files are never overwritten.

    *edited* says the plan or the description is no longer what *model* worked on.
    """
    dxf = final_dxf(offer, confirmation, request=request, source=source)
    png = preview_png(dxf)
    record = {
        "model": model,
        "attempts": attempts,
        "edited": edited,
        "source_sha256": hashlib.sha256(source.encode("utf-8")).hexdigest(),
        "request": offer.request,
        "guard": {
            "number_words": offer.report.number_words,
            "ticked": sorted(confirmation.ticked),
            "rows": [{"id": r.id, "kind": r.kind, "outcome": r.outcome, "room": r.room,
                      "asked": r.asked, "expected": list(r.expected), "actual": list(r.actual),
                      "note": r.note} for r in offer.report.rows],
        },
    }
    with _LOCK:
        new = doc is None
        if new:
            title = " ".join(offer.request.split())[:60]
            doc = create_document(project, title_he=title, title_en=title, tags=[TAG],
                                  description=offer.request[:500])
        else:
            doc = Document.load(doc.folder)  # another session may have saved since it was read
        revise = bool(doc.outputs)
        stem = f"{doc.code}_Rev{next_rev(doc.rev) if revise else doc.rev}"
        outputs = {"dxf": f"{stem}.dxf", "preview": f"{stem}.png", "arch": f"{stem}.arch",
                   "json": f"{stem}.json"}
        previous = Document.load(doc.folder)
        try:
            write_bytes(doc.path / outputs["dxf"], dxf)
            write_bytes(doc.path / outputs["preview"], png)
            write_text(doc.path / outputs["arch"], source, newline="")
            write_text(doc.path / outputs["json"], json.dumps(record, ensure_ascii=False, indent=2))
            # only now that the files exist does the drawing move to the new revision
            if revise:
                new_revision(doc, project, "ArchLang")
            doc.outputs = outputs
            doc.save()
        except Exception:
            _undo(previous, new, outputs)
            raise
    return doc


def _undo(previous: Document, new: bool, outputs: dict) -> None:
    """Take back a half-made save; the failure that caused it is what gets reported."""
    if new:
        shutil.rmtree(previous.path, ignore_errors=True)
        return
    try:
        for name in set(outputs.values()) - set(previous.outputs.values()):
            (previous.path / name).unlink(missing_ok=True)
        previous.save()
    except OSError:
        _log.exception("could not undo a failed save")
