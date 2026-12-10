"""Ask a model for a plan, compile it, and send the problems back a few times.

Every attempt (the model's text and the compiler's ``fix`` of it) goes through
:func:`~.compiler.compile_dxf`, so a DXF exists only when every gate passed.
Text edited by the user is filed through the same function. The model's reply is
only ever used as plan text, on the compiler's standard input.
"""

from __future__ import annotations

import re
from collections.abc import Callable
from dataclasses import dataclass, field
from pathlib import Path

from ..llm.ollama_client import OllamaError
from .compiler import CompileResult, Diagnostic, compile_dxf, fix_source
from .prompt import messages_for

MAX_RETRIES = 3  # hard cap: at most 4 model calls
MAX_REQUEST_CHARS = 4000
MAX_FEEDBACK_DIAGNOSTICS = 5
MAX_FIELD_CHARS = 200
MAX_ECHO_CHARS = 8000  # of the previous reply, sent back with the feedback

_FENCE = re.compile(r"^[ \t]*```[\w+-]*[ \t]*\n(.*?)^[ \t]*```[ \t]*$", re.MULTILINE | re.DOTALL)
#: a double quote typed inside a Hebrew abbreviation; it can never delimit a text
_HEBREW_QUOTE = re.compile('(?<=[א-ת])"(?=[א-ת])')
_ONE_BLOCK = "Reply with exactly one fenced code block that holds the whole plan."
#: compiler results the model can repair; anything else ends the run
_REPAIRABLE = frozenset({"user_error", "blocked", "banned_source"})


@dataclass
class GenerateResult:
    """``kind`` is one of: ok, retries_exhausted, no_code_block, banned_source,
    llm_error, timeout, cancelled, compile_failed, bad_request.

    ``source`` and ``diagnostics`` belong to the last plan tried, for the user to
    edit. ``path`` is set only when ``kind`` is ok.
    """

    kind: str
    message: str = ""
    source: str | None = None
    diagnostics: list[Diagnostic] = field(default_factory=list)
    attempts: int = 0  # model calls made
    path: Path | None = None
    compile_kind: str | None = None  # the compiler's own result kind
    repeated: bool = False  # stopped early: the same problem came back

    @property
    def ok(self) -> bool:
        return self.kind == "ok"


def extract_source(reply: str) -> str | None:
    """The one fenced block of *reply*; ``None`` when there is none or several."""
    text = re.sub(r"<think>.*?</think>", "", reply, flags=re.DOTALL).replace("\r\n", "\n")
    blocks = _FENCE.findall(text)
    if len(blocks) != 1 or not blocks[0].strip():
        return None
    return blocks[0]


def _short(text: str) -> str:
    return " ".join(text.split())[:MAX_FIELD_CHARS]


def _feedback(result: CompileResult) -> str:
    lines = ["The plan was refused. Fix these problems and reply with the whole plan again, "
             "in one code block."]
    # blocking problems first: they are what stops the export
    found = sorted(result.diagnostics, key=lambda d: not d.blocking)
    for d in found[:MAX_FEEDBACK_DIAGNOSTICS]:
        where = f" line {d.line}" if isinstance(d.line, int) else ""
        advice = f" Advice: {_short(d.hint)}" if d.hint else ""
        lines.append(f"- {_short(d.code)}{where}: {_short(d.message)}{advice}")
    if not found:
        lines.append(f"- {_short(result.message)}")
    return "\n".join(lines)


def _compile(source: str, dest: Path) -> tuple[str, CompileResult]:
    """Compile *source*; when it is refused, try the compiler's own fixes once."""
    result = compile_dxf(source, dest)
    if result.kind not in ("user_error", "blocked"):
        return source, result
    fixed = fix_source(source)
    if not fixed.ok or fixed.source is None or fixed.source == source:
        return source, result
    again = compile_dxf(fixed.source, dest)
    if again.ok or again.kind in ("user_error", "blocked"):
        return fixed.source, again
    return source, result


def generate(request: str, chat: Callable[[list[dict]], str], dest: Path | str,
             retries: int = MAX_RETRIES) -> GenerateResult:
    """Write a DXF of *request* to *dest*.

    *chat* takes chat messages and returns the reply, e.g.
    ``OllamaClient(model).chat``. A file already at *dest* is removed first.
    """
    dest = Path(dest)
    try:
        dest.unlink(missing_ok=True)
    except OSError as exc:
        return GenerateResult("compile_failed", f"cannot replace the previous DXF: {exc.strerror}",
                              compile_kind="io_error")
    request = request.strip()
    if not request or len(request) > MAX_REQUEST_CHARS:
        return GenerateResult("bad_request",
                              f"describe the plan in up to {MAX_REQUEST_CHARS} characters")

    base = messages_for(request)
    messages = base
    retries = min(max(int(retries), 0), MAX_RETRIES)
    last = GenerateResult("no_code_block")
    seen: object = None
    for attempt in range(1, retries + 2):
        try:
            reply = chat(messages)
        except OllamaError as exc:
            kind = {"timeout": "timeout", "budget": "timeout",
                    "cancelled": "cancelled"}.get(exc.kind, "llm_error")
            return GenerateResult(kind, str(exc), last.source, last.diagnostics, attempt,
                                  compile_kind=last.compile_kind)
        source = extract_source(reply)
        if source is None:
            last = GenerateResult("no_code_block", "the model did not reply with a plan",
                                  last.source, last.diagnostics, attempt)
            signature: object = ("no_code_block", reply)
            feedback = _ONE_BLOCK
        else:
            source, result = _compile(_HEBREW_QUOTE.sub("״", source), dest)
            if result.ok:
                return GenerateResult("ok", source=source, diagnostics=result.diagnostics,
                                      attempts=attempt, path=result.path, compile_kind="ok")
            kind = {"banned_source": "banned_source", "user_error": "retries_exhausted",
                    "blocked": "retries_exhausted"}.get(result.kind, "compile_failed")
            last = GenerateResult(kind, result.message, source, result.diagnostics, attempt,
                                  compile_kind=result.kind)
            if result.kind not in _REPAIRABLE:
                return last
            signature = (result.kind, result.message,
                         tuple((d.code, d.line, d.message) for d in result.diagnostics))
            feedback = _feedback(result)
        if signature == seen:
            last.repeated = True
            return last
        seen = signature
        # only the latest reply and its problems: the chat does not grow
        messages = [*base, {"role": "assistant", "content": reply[:MAX_ECHO_CHARS]},
                    {"role": "user", "content": feedback}]
    return last
