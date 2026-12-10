"""File a confirmed drawing in a project. The DXF bytes must come from :func:`~.offer.finalize`."""

from __future__ import annotations

import hashlib
import json
import tempfile
import threading
from pathlib import Path

import ezdxf

from ..documents import Document, create_document, new_revision
from ..io.readers import render_dxf_png
from ..procutil import write_bytes, write_text
from ..projects import Project
from .offer import Confirmation, Offer, finalize

#: marks the drawings made by this feature, so only they get a new revision from it
TAG = "archlang"
_LOCK = threading.Lock()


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
                 source: str, model: str, attempts: int, doc: Document | None = None) -> Document:
    """A new drawing, or the next revision of *doc*; earlier files are never overwritten."""
    dxf = final_dxf(offer, confirmation, request=request, source=source)
    png = preview_png(dxf)
    record = {
        "model": model,
        "attempts": attempts,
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
        if doc is None:
            title = " ".join(offer.request.split())[:60]
            doc = create_document(project, title_he=title, title_en=title, tags=[TAG],
                                  description=offer.request[:500])
        elif doc.outputs:
            new_revision(doc, project, "ArchLang")
        stem = f"{doc.code}_Rev{doc.rev}"
        outputs = {"dxf": f"{stem}.dxf", "preview": f"{stem}.png", "arch": f"{stem}.arch",
                   "json": f"{stem}.json"}
        write_bytes(doc.path / outputs["dxf"], dxf)
        write_bytes(doc.path / outputs["preview"], png)
        write_text(doc.path / outputs["arch"], source, newline="")
        write_text(doc.path / outputs["json"], json.dumps(record, ensure_ascii=False, indent=2))
        doc.outputs = outputs
        doc.save()
    return doc
