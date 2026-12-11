"""The generate-compile-fix loop, with a stubbed model."""

import threading

import pytest

from sketch2cad.archlang import generate as gen
from sketch2cad.archlang import offer as offers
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

    def compile_plan(source, cancel=None):
        state["compiled"].append(source)
        word = source.split()[0]
        if word == "good":
            return CompileResult("ok", dxf=b"dxf", svg="<svg/>", described={})
        if word == "banned":
            return CompileResult("banned_source", "'import' is not supported")
        if word == "tool":
            return CompileResult("tool_error", "the compiler failed")
        return CompileResult("user_error", "compile reported errors", diagnostics=[
            Diagnostic("error", f"E_{word}", "m" * 5000, 3, "h" * 5000)] * 40)

    def fix_source(source, cancel=None):
        if state.get("fix_fails"):
            return CompileResult("timeout", "the compiler did not finish in time")
        return CompileResult("ok", source=state["fix"].get(source, source))

    monkeypatch.setattr(offers, "compile_plan", compile_plan)
    monkeypatch.setattr(gen, "fix_source", fix_source)
    return state


def test_first_try(compiler, tmp_path):
    model = Model(fence("good"))
    result = gen.generate("a room", model)
    assert (result.kind, result.attempts) == ("ok", 1)
    assert result.offer.source == result.source == "good\n"
    assert not list(tmp_path.iterdir())  # "ok" is not "filed"
    assert model.calls[0] == messages_for("a room")


def test_second_try_gets_bounded_feedback(compiler, tmp_path):
    model = Model(fence("one" + " x" * 20000), fence("good"))
    result = gen.generate("a room", model)
    assert (result.kind, result.attempts) == ("ok", 2)
    base, again = model.calls
    assert again[:len(base)] == base and len(again) == len(base) + 2
    assert len(again[-2]["content"]) <= gen.MAX_ECHO_CHARS
    assert "E_one line 3:" in again[-1]["content"] and len(again[-1]["content"]) < 2500


def test_the_compilers_fix_costs_no_attempt(compiler, tmp_path):
    compiler["fix"]["one\n"] = "good fixed"
    result = gen.generate("a room", Model(fence("one")))
    assert (result.kind, result.attempts, result.source) == ("ok", 1, "good fixed")
    assert compiler["compiled"] == ["one\n", "good fixed"]


@pytest.mark.parametrize("retries,calls", [(3, 4), (99, 4), (1, 2), (0, 1), (-5, 1)])
def test_retry_cap(compiler, tmp_path, retries, calls):
    model = Model(*[fence(f"e{i}") for i in range(9)])
    result = gen.generate("a room", model, retries=retries)
    assert (result.kind, result.attempts, len(model.calls)) == ("retries_exhausted", calls, calls)
    assert result.source == f"e{calls - 1}\n" and result.diagnostics
    assert result.offer is None and not result.repeated


def test_the_same_problem_twice_stops(compiler, tmp_path):
    model = Model(fence("one a"), fence("one b"))
    result = gen.generate("a room", model)
    assert (result.kind, result.attempts, result.repeated) == ("retries_exhausted", 2, True)
    assert result.source == "one b\n"


@pytest.mark.parametrize("reply", ["no plan here", "```\n\n```", "```\ngood\n```\n```\ngood\n```",
                                   "<think>```\ngood\n```</think>sorry"])
def test_no_code_block(compiler, tmp_path, reply):
    model = Model(reply)
    result = gen.generate("a room", model)
    assert (result.kind, result.attempts, result.repeated) == ("no_code_block", 2, True)
    assert not compiler["compiled"]
    assert "code block" in model.calls[1][-1]["content"]


def test_a_missing_block_keeps_the_last_plan(compiler, tmp_path):
    result = gen.generate("a room", Model(fence("one"), "hm", "eh", "oh"))
    assert (result.kind, result.attempts, result.source) == ("no_code_block", 4, "one\n")


def test_banned_source_is_never_filed(compiler, tmp_path):
    result = gen.generate("a room", Model(fence("banned")))
    assert (result.kind, result.attempts, result.repeated) == ("banned_source", 2, True)
    assert result.offer is None


def test_a_compiler_failure_ends_the_run(compiler, tmp_path):
    result = gen.generate("a room", Model(fence("tool")))
    assert (result.kind, result.compile_kind, result.attempts) == ("compile_failed",
                                                                   "tool_error", 1)


@pytest.mark.parametrize("error,kind", [("timeout", "timeout"), ("budget", "timeout"),
                                        ("unreachable", "llm_error"), ("http_error", "llm_error"),
                                        ("bad_response", "llm_error"), ("cancelled", "cancelled")])
def test_model_errors(compiler, tmp_path, error, kind):
    model = Model(fence("one"), OllamaError(error, "why"))
    result = gen.generate("a room", model)
    assert (result.kind, result.message, result.attempts) == (kind, "why", 2)
    assert result.source == "one\n" and result.diagnostics  # still there to edit


@pytest.mark.parametrize("request_text", ["", "   ", "x" * 4001])
def test_bad_request(compiler, tmp_path, request_text):
    model = Model(fence("good"))
    assert gen.generate(request_text, model).kind == "bad_request"
    assert not model.calls


def test_feedback_shows_the_text_the_line_numbers_refer_to(compiler):
    compiler["fix"]["one\n"] = "two repaired"
    model = Model(fence("one"), fence("good"))
    assert gen.generate("a room", model).ok
    echo = model.calls[1][-2]["content"]
    assert "two repaired" in echo and "one" not in echo


def test_a_fix_that_fails_another_way_is_reported(compiler):
    compiler["fix"]["one\n"] = "tool broke"
    result = gen.generate("a room", Model(fence("one")))
    assert (result.kind, result.compile_kind, result.source) == ("compile_failed", "tool_error",
                                                                 "tool broke")


def test_a_failing_fix_step_is_reported(compiler):
    compiler["fix_fails"] = True
    result = gen.generate("a room", Model(fence("one")))
    assert (result.kind, result.compile_kind) == ("compile_failed", "timeout")


def test_cancel_during_the_compile_is_never_ok(compiler):
    cancel = threading.Event()

    def model(messages):
        cancel.set()  # the user stops while the plan is on its way to the compiler
        return fence("good")

    result = gen.generate("a room", model, cancel=cancel)
    assert (result.kind, result.offer) == ("cancelled", None)


def test_cancel_of_the_client_reaches_the_compiler(compiler, monkeypatch):
    seen = []
    monkeypatch.setattr(gen, "build_offer", lambda request, source, cancel: (
        seen.append(cancel) or (CompileResult("cancelled"), None)))

    class Client:
        cancelled = threading.Event()

        def chat(self, messages):
            return fence("good")

    client = Client()
    assert gen.generate("a room", client.chat).kind == "cancelled"
    assert seen == [client.cancelled]


def test_a_quote_inside_a_hebrew_abbreviation_becomes_gershayim(compiler, tmp_path):
    result = gen.generate("a room", Model(fence('good label "ממ"ד" "x"')))
    assert result.ok and result.source == 'good label "ממ״ד" "x"\n'
