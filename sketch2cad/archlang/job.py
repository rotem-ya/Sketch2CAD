"""One text-to-plan run in a background thread, so the page can show progress and cancel it."""

from __future__ import annotations

import os
import threading

from ..llm.ollama_client import OllamaClient, installed_models
from .generate import GenerateResult, generate

#: test-only switch, off unless set: a fixed plan instead of a model
STUB_ENV = "S2C_T2D_STUB"
STUB_MODEL = "stub-model"
STUB_REPLY = '```\nplan "stub" {\n  units mm\n  room id=a at (0,0) size 4000x3000 label "סלון"\n}\n```\n'


class _StubClient:
    def __init__(self) -> None:
        self.cancelled = threading.Event()

    def cancel(self) -> None:
        self.cancelled.set()

    def chat(self, messages: list[dict]) -> str:
        return STUB_REPLY


def _stubbed() -> bool:
    return os.environ.get(STUB_ENV) == "1"


def list_models() -> list[str]:
    return [STUB_MODEL] if _stubbed() else installed_models()


def make_client(model: str):
    return _StubClient() if _stubbed() else OllamaClient(model)


class Job:
    """``calls`` and ``phase`` ("draft" or "check") are for the status line.

    The thread only writes to this object; ``result`` is set last.
    """

    def __init__(self, request: str, model: str):
        self.request = request
        self.model = model
        self.calls = 0
        self.phase = "draft"
        self.result: GenerateResult | None = None
        self.client = make_client(model)
        self._thread = threading.Thread(target=self._run, daemon=True)
        self._thread.start()

    def _chat(self, messages: list[dict]) -> str:
        self.calls += 1
        self.phase = "draft"
        reply = self.client.chat(messages)
        self.phase = "check"
        return reply

    def _run(self) -> None:
        try:
            self.result = generate(self.request, self._chat, cancel=self.client.cancelled)
        except Exception as exc:  # noqa: BLE001 - the page must always get an answer
            self.result = GenerateResult("compile_failed", type(exc).__name__, attempts=self.calls)

    @property
    def done(self) -> bool:
        return self.result is not None

    def cancel(self) -> None:
        self.client.cancel()

    def wait(self, timeout: float | None = None) -> None:
        self._thread.join(timeout)
