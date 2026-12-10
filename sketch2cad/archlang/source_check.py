"""Refuse ArchLang constructs that Sketch2CAD does not accept.

The check follows the language's lexing: ``#`` starts a comment, strings are
``"..."`` with backslash escapes, and a number or ``WxH`` size ends where the
compiler ends it, so a word glued to it is a word of its own. Banned words count
only outside comments and strings. It is deliberately strict: an unclosed string
is refused, a dotted name counts as separate words, and a quote right after a
digit is refused (the compiler reads it as an imperial mark, not as a string).
"""

from __future__ import annotations

import re

MAX_SOURCE_BYTES = 64 * 1024

#: file access, multiple output files and unbounded scripting
BANNED_WORDS = frozenset({"import", "level", "component", "place", "for", "while"})

# As in the compiler's lexer: ASCII digits and names; a unit suffix (metric, feet,
# inches or ``12ft6in``) belongs to the number only if no name character follows
# (or the ``x`` of a ``WxH`` size).
_DIGITS = r"(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)"
_NUMBER = (_DIGITS + r"(?:(?:ft" + _DIGITS + r"in|ft|in|mm|cm|m)"
           r"(?:(?![A-Za-z0-9_])|(?=x\.?[0-9])))?")

_TOKEN = re.compile(
    r"""(?P<comment>\#[^\n]*)
      | (?P<string>"(?:\\[^\n]|[^"\\\n])*")
      | (?P<quote>")
      | (?P<range>\.\.)
      | (?P<number>""" + _NUMBER + r"(?:x" + _NUMBER + r""")?)
      | (?P<word>[A-Za-z_][A-Za-z0-9_]*)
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
        # The compiler takes a quote right after digits as an imperial mark, not as a string.
        # It does so also after forms it refuses (`1ft2x5"`), so the digit alone decides.
        if value[0] in "\"'" and text[match.start() - 1:match.start()] in tuple("0123456789"):
            return "a quote right after a number (an inch or feet mark) is not supported"
        if kind == "quote":
            return "a text in quotes is not closed on its line"
        if kind == "string" and "{" in value:
            return "'{' is not allowed inside quoted text"
        if kind == "word" and value in BANNED_WORDS:
            return f"'{value}' is not supported"
    return None
