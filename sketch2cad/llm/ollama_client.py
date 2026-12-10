"""A small client for an Ollama server on this computer.

Standard library only. The host must be a loopback address, so a request never
leaves the machine (no proxy and no redirect is followed). Requests use
temperature 0 and a fixed seed, run one at a time, and are limited both per call
and by a total time budget for the client. ``keep_alive`` is left to the server.
"""

from __future__ import annotations

import http.client
import ipaddress
import json
import socket
import threading
import time

DEFAULT_HOST = "127.0.0.1"
DEFAULT_PORT = 11434  # Ollama's standard port
DEFAULT_MODEL = "gemma3:12b"  # used only if the user already installed it
CALL_TIMEOUT_S = 180.0
BUDGET_S = 480.0
NUM_CTX = 8192
NUM_PREDICT = 2048
SEED = 1
MAX_RESPONSE_BYTES = 1024 * 1024

_ONE_REQUEST = threading.Lock()


class OllamaError(Exception):
    """``kind`` is one of: bad_host, busy, unreachable, http_error, bad_response,
    timeout, budget, cancelled."""

    def __init__(self, kind: str, message: str):
        super().__init__(message)
        self.kind = kind


def _loopback(host: str) -> str:
    if host.lower() == "localhost":
        return DEFAULT_HOST  # never resolved, so it cannot be redirected
    try:
        if ipaddress.ip_address(host).is_loopback:
            return host
    except ValueError:
        pass
    raise OllamaError("bad_host", "only a model server on this computer is allowed")


def installed_models(*, host: str = DEFAULT_HOST, port: int = DEFAULT_PORT,
                     timeout: float = 5.0) -> list[str]:
    """Names of the models already installed in the local server (embedding models left out)."""
    connection = http.client.HTTPConnection(_loopback(host), int(port), timeout=timeout)
    try:
        connection.request("GET", "/api/tags")
        response = connection.getresponse()
        body = response.read(MAX_RESPONSE_BYTES + 1)
        if response.status != 200 or len(body) > MAX_RESPONSE_BYTES:
            raise OllamaError("bad_response", "the model server did not list its models")
        names = [str(item["name"]) for item in json.loads(body.decode("utf-8"))["models"]]
    except (OSError, http.client.HTTPException) as exc:
        raise OllamaError("unreachable", "the local model server did not answer "
                          f"({type(exc).__name__})") from None
    except (ValueError, KeyError, TypeError, RecursionError):
        raise OllamaError("bad_response", "the model server sent an unreadable list") from None
    finally:
        connection.close()
    return sorted(n for n in names if "embed" not in n.lower())


class OllamaClient:
    def __init__(self, model: str = DEFAULT_MODEL, *, host: str = DEFAULT_HOST, port: int = DEFAULT_PORT,
                 timeout: float = CALL_TIMEOUT_S, budget: float = BUDGET_S,
                 num_ctx: int = NUM_CTX, seed: int = SEED, think: bool | None = False):
        self.model = model
        self.host = _loopback(host)
        self.port = int(port)
        self.timeout = float(timeout)
        self.budget = float(budget)
        self.options = {"temperature": 0, "seed": seed, "num_ctx": num_ctx,
                        "num_predict": NUM_PREDICT}
        self.think = think  # False: no reasoning text from models that have it
        self.spent = 0.0  # seconds used out of the budget
        self.last_stats: dict = {}
        self._cancelled = threading.Event()
        self._socket: socket.socket | None = None

    @property
    def cancelled(self) -> threading.Event:
        """Set by :meth:`cancel`; give it to whatever else has to stop with the request."""
        return self._cancelled

    def cancel(self) -> None:
        """Abort the running request (from another thread) and refuse new ones."""
        self._cancelled.set()
        self._shut()

    def _shut(self) -> None:
        sock = self._socket
        if sock is not None:
            try:
                sock.shutdown(socket.SHUT_RDWR)
            except OSError:
                pass

    def chat(self, messages: list[dict]) -> str:
        """The reply text for a list of ``{"role", "content"}`` messages."""
        if self._cancelled.is_set():
            raise OllamaError("cancelled", "stopped by the user")
        left = self.budget - self.spent
        if left <= 0:
            raise OllamaError("budget", "the time budget for the model is used up")
        if not _ONE_REQUEST.acquire(blocking=False):
            raise OllamaError("busy", "another request to the model is running")
        started = time.monotonic()
        try:
            return self._chat(messages, min(self.timeout, left))
        finally:
            self.spent += time.monotonic() - started
            _ONE_REQUEST.release()

    def _chat(self, messages: list[dict], limit: float) -> str:
        payload = {"model": self.model, "messages": messages, "stream": False,
                   "options": self.options}
        if self.think is not None:
            payload["think"] = self.think
        expired = threading.Event()

        def expire() -> None:
            expired.set()
            self._shut()

        # The socket timeout limits one read; the timer limits the whole call.
        timer = threading.Timer(limit, expire)
        timer.daemon = True
        connection = http.client.HTTPConnection(self.host, self.port, timeout=limit)
        try:
            timer.start()
            connection.connect()
            self._socket = connection.sock
            # after publishing the socket: a timer or a cancel that fired during
            # connect() had nothing to shut, so look at the flags again
            self._check_stopped(expired, limit)
            connection.request("POST", "/api/chat", json.dumps(payload).encode("utf-8"),
                               {"Content-Type": "application/json"})
            response = connection.getresponse()
            body = response.read(MAX_RESPONSE_BYTES + 1)
            status = response.status
            self._check_stopped(expired, limit)
        except (OSError, http.client.HTTPException) as exc:
            self._check_stopped(expired, limit)
            if isinstance(exc, TimeoutError):
                raise OllamaError("timeout", f"the model did not answer in {limit:.0f} s") from None
            raise OllamaError("unreachable", "the local model server did not answer "
                              f"({type(exc).__name__})") from None
        finally:
            timer.cancel()
            self._socket = None
            connection.close()
        if status != 200:
            hint = ": is the model installed?" if status == 404 else ""
            raise OllamaError("http_error", f"the model server returned {status}{hint}")
        if len(body) > MAX_RESPONSE_BYTES:
            raise OllamaError("bad_response", "the model reply is too large")
        try:
            data = json.loads(body.decode("utf-8"))
            text = data["message"]["content"]
            if not isinstance(text, str):
                raise TypeError
        except (ValueError, KeyError, TypeError, RecursionError):
            raise OllamaError("bad_response", "the model server sent an unreadable reply") from None
        self.last_stats = {k: data[k] for k in ("prompt_eval_count", "eval_count", "done_reason")
                           if k in data}
        return text

    def _check_stopped(self, expired: threading.Event, limit: float) -> None:
        if self._cancelled.is_set():
            raise OllamaError("cancelled", "stopped by the user")
        if expired.is_set():
            raise OllamaError("timeout", f"the model did not answer in {limit:.0f} s")
