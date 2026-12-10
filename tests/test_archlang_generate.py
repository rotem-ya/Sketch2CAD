"""The generate-compile-fix loop, with a stubbed model."""

from pathlib import Path

import pytest

from sketch2cad.archlang import generate as gen
from sketch2cad.archlang.compiler import CompileResult, Diagnostic
from sketch2cad.archlang.prompt import EXAMPLES, messages_for
from sketch2cad.llm import OllamaError

GOOD = EXAMPLES[0][1]


def fence(source):
    return f"```arch\n{source}\n```"


class Model:
    """Replies in order; the last one repeats. An exception reply is raised."""

    def __init__(self, *replies):
        self.replies = list(replies)
        self.calls = []

    def __call__(self, messages):
        self.calls.append(messages)
        reply = self.replies.pop(0) if len(self.replies) > 1 else self.replies[0]
        if isinstance(reply, Exception):
            raise reply
        return reply


@pytest.fixture
def compiler(monkeypatch):
    """The compiler replaced by rules on the plan text."""
    state = {"compiled": [], "fix": {}}

    def compile_dxf(source, dest):
        state["compiled"].append(source)
        word = source.split()[0]
        if word == "good":
            Path(dest).write_text("dxf")
            return CompileResult("ok", path=Path(dest))
        if word == "banned":
            return CompileResult("banned_source", "'import' is not supported")
        if word == "tool":
            return CompileResult("tool_error", "the compiler failed")
        return CompileResult("user_error", "compile reported errors", diagnostics=[
            Diagnostic("error", f"E_{word}", "m" * 5000, 3, "h" * 5000)] * 40)

    def fix_source(source):
        return CompileResult("ok", source=state["fix"].get(source, source))

    monkeypatch.setattr(gen, "compile_dxf", compile_dxf)
    monkeypatch.setattr(gen, "fix_source", fix_source)
    return state


def test_first_try(compiler, tmp_path):
    model = Model(fence("good"))
    result = gen.generate("a room", model, tmp_path / "a.dxf")
    assert (result.kind, result.attempts) == ("ok", 1)
    assert result.path == tmp_path / "a.dxf" and result.source == "good\n"
    assert model.calls[0] == messages_for("a room")


def test_second_try_gets_bounded_feedback(compiler, tmp_path):
    model = Model(fence("one" + " x" * 20000), fence("good"))
    result = gen.generate("a room", model, tmp_path / "a.dxf")
    assert (result.kind, result.attempts) == ("ok", 2)
    base, again = model.calls
    assert again[:len(base)] == base and len(again) == len(base) + 2
    assert len(again[-2]["content"]) <= gen.MAX_ECHO_CHARS
    assert "E_one line 3:" in again[-1]["content"] and len(again[-1]["content"]) < 2500


def test_the_compilers_fix_costs_no_attempt(compiler, tmp_path):
    compiler["fix"]["one\n"] = "good fixed"
    result = gen.generate("a room", Model(fence("one")), tmp_path / "a.dxf")
    assert (result.kind, result.attempts, result.source) == ("ok", 1, "good fixed")
    assert compiler["compiled"] == ["one\n", "good fixed"]


@pytest.mark.parametrize("retries,calls", [(3, 4), (99, 4), (1, 2), (0, 1), (-5, 1)])
def test_retry_cap(compiler, tmp_path, retries, calls):
    dest = tmp_path / "a.dxf"
    dest.write_text("old")
    model = Model(*[fence(f"e{i}") for i in range(9)])
    result = gen.generate("a room", model, dest, retries=retries)
    assert (result.kind, result.attempts, len(model.calls)) == ("retries_exhausted", calls, calls)
    assert result.source == f"e{calls - 1}\n" and result.diagnostics
    assert result.path is None and not dest.exists() and not result.repeated


def test_the_same_problem_twice_stops(compiler, tmp_path):
    model = Model(fence("one a"), fence("one b"))
    result = gen.generate("a room", model, tmp_path / "a.dxf")
    assert (result.kind, result.attempts, result.repeated) == ("retries_exhausted", 2, True)
    assert result.source == "one b\n"


@pytest.mark.parametrize("reply", ["no plan here", "```\n\n```", "```\ngood\n```\n```\ngood\n```",
                                   "<think>```\ngood\n```</think>sorry"])
def test_no_code_block(compiler, tmp_path, reply):
    model = Model(reply)
    result = gen.generate("a room", model, tmp_path / "a.dxf")
    assert (result.kind, result.attempts, result.repeated) == ("no_code_block", 2, True)
    assert not compiler["compiled"]
    assert "code block" in model.calls[1][-1]["content"]


def test_a_missing_block_keeps_the_last_plan(compiler, tmp_path):
    result = gen.generate("a room", Model(fence("one"), "hm", "eh", "oh"), tmp_path / "a.dxf")
    assert (result.kind, result.attempts, result.source) == ("no_code_block", 4, "one\n")


def test_banned_source_is_never_filed(compiler, tmp_path):
    result = gen.generate("a room", Model(fence("banned")), tmp_path / "a.dxf")
    assert (result.kind, result.attempts, result.repeated) == ("banned_source", 2, True)
    assert result.path is None


def test_a_compiler_failure_ends_the_run(compiler, tmp_path):
    result = gen.generate("a room", Model(fence("tool")), tmp_path / "a.dxf")
    assert (result.kind, result.compile_kind, result.attempts) == ("compile_failed",
                                                                   "tool_error", 1)


@pytest.mark.parametrize("error,kind", [("timeout", "timeout"), ("budget", "timeout"),
                                        ("unreachable", "llm_error"), ("http_error", "llm_error"),
                                        ("bad_response", "llm_error"), ("cancelled", "cancelled")])
def test_model_errors(compiler, tmp_path, error, kind):
    model = Model(fence("one"), OllamaError(error, "why"))
    result = gen.generate("a room", model, tmp_path / "a.dxf")
    assert (result.kind, result.message, result.attempts) == (kind, "why", 2)
    assert result.source == "one\n" and result.diagnostics  # still there to edit


@pytest.mark.parametrize("request_text", ["", "   ", "x" * 4001])
def test_bad_request(compiler, tmp_path, request_text):
    model = Model(fence("good"))
    assert gen.generate(request_text, model, tmp_path / "a.dxf").kind == "bad_request"
    assert not model.calls


def test_unwritable_destination(compiler, tmp_path):
    result = gen.generate("a room", Model(fence("good")), tmp_path)  # a directory
    assert (result.kind, result.compile_kind) == ("compile_failed", "io_error")



def test_a_quote_inside_a_hebrew_abbreviation_becomes_gershayim(compiler, tmp_path):
    result = gen.generate("a room", Model(fence('good label "ממ"ד" "x"')), tmp_path / "a.dxf")
    assert result.ok and result.source == 'good label "ממ״ד" "x"\n'
