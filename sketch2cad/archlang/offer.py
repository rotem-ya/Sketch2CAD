"""The only way a generated plan becomes a DXF file.

:func:`build_offer` compiles a plan in a private folder and keeps the DXF in
memory, with its preview and its number-guard report. :func:`finalize` writes
that DXF only for a confirmation of this very offer: show the preview and the
size table, let the user tick, then call it with what is on screen *now*.
Editing the plan or the description, generating again or checking again makes an
older confirmation worthless.
"""

from __future__ import annotations

import hashlib
import os
import threading
import uuid
from collections.abc import Iterable
from dataclasses import dataclass
from pathlib import Path

from .compiler import CompileResult, compile_plan
from .numbers import Report, check_numbers


#: one save at a time: Windows refuses two renames onto one name at once
_SAVE_LOCK = threading.Lock()


class Refused(Exception):
    """``kind`` is one of: no_offer, no_preview, mismatch, unit_unclear,
    not_confirmed, changed, unticked, bad_tick, io_error."""

    def __init__(self, kind: str, message: str):
        super().__init__(message)
        self.kind = kind


@dataclass(frozen=True)
class Offer:
    request: str
    source: str  # exactly what was compiled
    dxf: bytes
    svg: str  # the preview
    report: Report
    serial: str  # new for every compile, so an old tick never carries over

    @property
    def digest(self) -> str:
        return _digest(self.request, self.source, self.dxf, self.serial)


@dataclass(frozen=True)
class Confirmation:
    digest: str
    ticked: frozenset[str]


def _digest(request: str, source: str, dxf: bytes, serial: str) -> str:
    h = hashlib.sha256()
    for part in (request.strip().encode("utf-8"), source.encode("utf-8"), dxf,
                 serial.encode("ascii")):
        h.update(len(part).to_bytes(8, "big"))
        h.update(part)
    return h.hexdigest()


def build_offer(request: str, source: str,
                cancel: threading.Event | None = None) -> tuple[CompileResult, Offer | None]:
    """Compile *source* behind every gate and check its sizes against *request*.

    Also the "check again" of a plan the user edited. No file is left anywhere.
    """
    result = compile_plan(source, cancel)
    if not result.ok:
        return result, None
    report = check_numbers(request, result.described or {})
    if cancel is not None and cancel.is_set():
        return CompileResult("cancelled", "stopped by the user"), None
    return result, Offer(request.strip(), source, result.dxf, result.svg, report,
                         uuid.uuid4().hex)


def _check_ticks(offer: Offer, ticked: frozenset[str]) -> None:
    blocked = offer.report.blocking
    if blocked:
        kind = "unit_unclear" if any(r.outcome == "unit_unclear" for r in blocked) \
            else "mismatch"
        raise Refused(kind, "the sizes do not fit the description; fix the plan or the "
                            "description and check again")
    if ticked - {r.id for r in offer.report.rows}:
        raise Refused("bad_tick", "a tick does not belong to this table")
    if offer.report.required_ticks - ticked:
        raise Refused("unticked", "some rows of the size table are not ticked")


def confirm(offer: Offer, ticked: Iterable[str] = ()) -> Confirmation:
    """The user saw the preview and the table and ticked the rows in *ticked*."""
    ticked = frozenset(ticked)
    _check_ticks(offer, ticked)
    return Confirmation(offer.digest, ticked)


def finalize(offer: Offer | None, confirmation: Confirmation | None, dest: Path | str, *,
             request: str, source: str) -> Path:
    """Write the confirmed DXF to *dest*; raises :class:`Refused` otherwise.

    *request* and *source* are the texts on screen at this moment.
    """
    if offer is None:
        raise Refused("no_offer", "there is no drawing to save")
    if not offer.svg.strip():
        raise Refused("no_preview", "there is no preview of this drawing")
    if confirmation is None:
        raise Refused("not_confirmed", "check the sizes first")
    if confirmation.digest != _digest(request, source, offer.dxf, offer.serial):
        raise Refused("changed", "the plan changed since it was checked; check it again")
    _check_ticks(offer, confirmation.ticked)
    dest = Path(dest)
    partial = dest.with_name(f"{dest.name}.{uuid.uuid4().hex}.part")
    try:
        with _SAVE_LOCK:
            partial.write_bytes(offer.dxf)
            os.replace(partial, dest)
    except OSError as exc:
        try:
            partial.unlink(missing_ok=True)
        except OSError:
            pass
        raise Refused("io_error", f"cannot save the DXF: {exc.strerror}") from None
    return dest
