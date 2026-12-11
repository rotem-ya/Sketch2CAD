"""The local model client, against a fake server on this computer."""

import http.client
import json
import os
import threading
import time
from contextlib import contextmanager
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import pytest

from sketch2cad.llm import OllamaClient, OllamaError

MESSAGES = [{"role": "user", "content": "שלום"}]


@contextmanager
def server(status=200, body=None, delay=0.0, drip=False):
    """A fake model server; yields (port, requests seen)."""
    seen = []
    release = threading.Event()
    if body is None:
        body = json.dumps({"message": {"role": "assistant", "content": "תשובה"},
                           "eval_count": 7}).encode()

    class Handler(BaseHTTPRequestHandler):
        def do_POST(self):
            length = int(self.headers["Content-Length"])
            seen.append((self.path, json.loads(self.rfile.read(length))))
            release.wait(delay)
            try:
                self.send_response(status)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                if drip:  # every read succeeds, the whole reply never ends in time
                    for byte in body:
                        self.wfile.write(bytes([byte]))
                        self.wfile.flush()
                        if release.wait(0.1):
                            break
                else:
                    self.wfile.write(body)
            except OSError:
                pass

        def log_message(self, *args):
            pass

    httpd = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    try:
        yield httpd.server_address[1], seen
    finally:
        release.set()
        httpd.shutdown()
        httpd.server_close()


def _kind(client):
    with pytest.raises(OllamaError) as caught:
        client.chat(MESSAGES)
    return caught.value.kind


def test_success_and_the_request_that_was_sent(monkeypatch):
    monkeypatch.setenv("HTTP_PROXY", "http://192.0.2.1:9")  # must not be used
    with server() as (port, seen):
        client = OllamaClient("m1", port=port, timeout=10)
        assert client.chat(MESSAGES) == "תשובה"
    path, payload = seen[0]
    assert path == "/api/chat"
    assert payload["model"] == "m1" and payload["messages"] == MESSAGES
    assert payload["stream"] is False and payload["think"] is False
    assert payload["options"]["temperature"] == 0 and payload["options"]["seed"] == 1
    assert "keep_alive" not in payload
    assert client.last_stats == {"eval_count": 7}


def test_timeout_without_an_answer():
    with server(delay=30) as (port, _):
        assert _kind(OllamaClient("m", port=port, timeout=0.5)) == "timeout"


def test_timeout_for_a_reply_that_trickles():
    with server(drip=True) as (port, _):
        started = time.monotonic()
        assert _kind(OllamaClient("m", port=port, timeout=1)) == "timeout"
        assert time.monotonic() - started < 5


@pytest.mark.parametrize("status", [404, 500, 302])
def test_not_200_is_an_error(status):
    with server(status=status) as (port, seen):
        assert _kind(OllamaClient("m", port=port, timeout=10)) == "http_error"
    assert len(seen) == 1  # nothing is retried or followed


@pytest.mark.parametrize("body", [b"<html>", b"{", b"[]", b'{"message": {}}',
                                  b'{"message": {"content": 5}}', b"\xff\xfe",
                                  b'"' + b"a" * (1024 * 1024) + b'"'],
                         ids=["html", "cut", "list", "no-content", "number", "bytes", "huge"])
def test_unreadable_reply(body):
    with server(body=body) as (port, _):
        assert _kind(OllamaClient("m", port=port, timeout=10)) == "bad_response"


def test_nothing_listening():
    with server() as (port, _):
        pass
    assert _kind(OllamaClient("m", port=port, timeout=5)) in ("unreachable", "timeout")


@pytest.mark.parametrize("host", ["example.com", "192.168.1.5", "10.0.0.1", "0.0.0.0",
                                  "169.254.1.1", "127.0.0.1.example.com", "", "[::1]"])
def test_only_a_loopback_host(host):
    with pytest.raises(OllamaError) as caught:
        OllamaClient("m", host=host)
    assert caught.value.kind == "bad_host"


@pytest.mark.parametrize("host", ["127.0.0.1", "localhost", "::1"])
def test_loopback_hosts(host):
    assert OllamaClient("m", host=host).host in ("127.0.0.1", "::1")


def test_the_total_budget():
    with server(delay=0.4) as (port, seen):
        client = OllamaClient("m", port=port, timeout=10, budget=0.6)
        assert client.chat(MESSAGES) == "תשובה"
        assert _kind(client) == "timeout"  # only what is left of the budget
        assert _kind(client) == "budget"
    assert len(seen) == 2


def test_one_request_at_a_time_and_cancel():
    with server(delay=30) as (port, seen):
        first = OllamaClient("m", port=port, timeout=20)
        kinds = []
        thread = threading.Thread(target=lambda: kinds.append(_kind(first)))
        thread.start()
        deadline = time.monotonic() + 10
        while not seen and time.monotonic() < deadline:
            time.sleep(0.01)
        assert _kind(OllamaClient("m", port=port)) == "busy"
        first.cancel()
        thread.join(10)
    assert kinds == ["cancelled"]
    assert _kind(first) == "cancelled"
    assert len(seen) == 1


def test_time_that_ran_out_while_connecting_stops_the_request(monkeypatch):
    connect = http.client.HTTPConnection.connect

    def slow(self):
        connect(self)
        time.sleep(0.6)  # the timer fires before the client knows the socket

    monkeypatch.setattr(http.client.HTTPConnection, "connect", slow)
    with server() as (port, seen):
        assert _kind(OllamaClient("m", port=port, timeout=0.2)) == "timeout"
    assert not seen


def test_a_deeply_nested_reply_is_a_typed_error():
    with server(body=b"[" * 100000) as (port, _):
        assert _kind(OllamaClient("m", port=port)) == "bad_response"


@pytest.mark.skipif(not os.environ.get("S2C_LIVE_OLLAMA_MODEL"),
                    reason="opt-in: set S2C_LIVE_OLLAMA_MODEL to an installed model")
def test_live_model_answers():
    client = OllamaClient(os.environ["S2C_LIVE_OLLAMA_MODEL"])
    assert client.chat([{"role": "user", "content": "Reply with the word ok."}]).strip()


def test_a_cancel_while_connecting_stops_the_request(monkeypatch):
    connect = http.client.HTTPConnection.connect
    with server() as (port, seen):
        client = OllamaClient("m", port=port, timeout=20)

        def cancelled_meanwhile(self):
            connect(self)
            client.cancel()  # the client does not know the socket yet

        monkeypatch.setattr(http.client.HTTPConnection, "connect", cancelled_meanwhile)
        assert _kind(client) == "cancelled"
    assert not seen
