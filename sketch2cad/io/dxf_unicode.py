"""Decode AutoCAD ``\\U+XXXX`` escapes in a loaded DXF, for display only.

Some writers keep DXF files pure ASCII and spell other characters this way.
Decode a document that is only read or rendered; do not save it back.
"""

from __future__ import annotations

import re
from contextlib import contextmanager

_RUN = re.compile(r"(?:\\U\+[0-9A-Fa-f]{4})+")


def decode_text(text: str) -> str:
    def run(match: re.Match) -> str:
        raw = "".join(chr(int(code, 16)) for code in match.group().split("\\U+")[1:])
        # join surrogate pairs; keep an unpaired half as its escape
        joined = raw.encode("utf-16-le", "surrogatepass").decode("utf-16-le", "surrogatepass")
        return "".join(f"\\U+{ord(c):04X}" if "\ud800" <= c <= "\udfff" else c for c in joined)

    return _RUN.sub(run, text)


@contextmanager
def preserved_text(doc):
    """Text of *doc* may be changed inside the block; it is put back on exit."""
    saved = []
    for block in doc.blocks:
        for e in block:
            for t in (e, *(e.attribs if e.dxftype() == "INSERT" else ())):
                kind = t.dxftype()
                if kind == "MTEXT":
                    saved.append((t, t.text))
                elif kind in ("TEXT", "ATTRIB", "ATTDEF", "DIMENSION") and t.dxf.hasattr("text"):
                    saved.append((t, t.dxf.text))
    try:
        yield doc
    finally:
        for t, value in saved:
            if t.dxftype() == "MTEXT":
                t.text = value
            else:
                t.dxf.text = value


def decode_dxf_unicode(doc):
    """Decode TEXT, MTEXT, ATTRIB, ATTDEF and DIMENSION text in all blocks, in place."""
    for block in doc.blocks:
        for e in block:
            kind = e.dxftype()
            if kind in ("TEXT", "ATTRIB", "ATTDEF"):
                e.dxf.text = decode_text(e.dxf.text)
            elif kind == "MTEXT":
                e.text = decode_text(e.text)
            elif kind == "DIMENSION" and e.dxf.hasattr("text"):
                e.dxf.text = decode_text(e.dxf.text)
            elif kind == "INSERT":
                for attrib in e.attribs:
                    attrib.dxf.text = decode_text(attrib.dxf.text)
    return doc
