"""Refuse ArchLang constructs that Sketch2CAD does not accept.

The check follows the language's lexing: ``#`` starts a comment, strings are
``"..."`` with backslash escapes. Banned words count only outside comments and
strings. It is deliberately strict: anything it cannot lex is refused.
"""

from __future__ import annotations

import re

MAX_SOURCE_BYTES = 64 * 1024

#: file access, multiple output files and unbounded scripting
BANNED_WORDS = frozenset({"import", "level", "component", "place", "for", "while"})

_TOKEN = re.compile(
    r"""(?P<comment>\#[^\n]*)
      | (?P<string>"(?:\\[^\n]|[^"\\\n])*")
      | (?P<quote>")
      | (?P<word>[A-Za-z0-9_]+)
      | (?P<other>.)""",
    re.VERBOSE | re.DOTALL,
)


def check_source(source: str) -> str | None:
    """``None`` when acceptable, otherwise the reason for refusing."""
    try:
        size = len(source.encode("utf-8"))
    except UnicodeEncodeError:
        return "the plan contains invalid characters"
    if size > MAX_SOURCE_BYTES:
        return f"the plan is larger than {MAX_SOURCE_BYTES // 1024} KB"
    text = source.replace("\r\n", "\n")
    # other line breaks or control characters could be lexed differently
    if any((c < " " and c not in "\n\t") or c in "\x7f\x85  " for c in text):
        return "the plan contains control characters"
    for match in _TOKEN.finditer(text):
        kind, value = match.lastgroup, match.group()
        if kind == "quote":
            return "a text in quotes is not closed on its line"
        if kind == "string" and "{" in value:
            return "'{' is not allowed inside quoted text"
        if kind == "word" and value.lstrip("0123456789") in BANNED_WORDS:
            return f"'{value.lstrip('0123456789')}' is not supported"
    return None
