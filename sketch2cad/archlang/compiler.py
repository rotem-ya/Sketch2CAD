"""Run the vendored ArchLang compiler (third_party/archlang) with Node.js.

Every failure is a typed :class:`CompileResult`; a DXF is written to the
caller's path only after all gates have passed. A file already at that path is
removed first, so a failed run never leaves an older drawing behind.

:func:`compile_plan` writes nothing outside a private temporary folder and
returns the DXF as bytes; :mod:`.offer` is what turns it into a file.

Gates, in order: source check (:mod:`.source_check`), ``validate`` without a
blocking diagnostic, ``describe`` without storeys, ``compile -f dxf`` that
writes exactly the one expected file, ezdxf audit and ``$INSUNITS``.
"""

from __future__ import annotations

import contextlib
import json
import math
import os
import re
import shutil
import signal
import subprocess
import tempfile
import threading
import time
from collections.abc import Callable
from dataclasses import dataclass, field
from pathlib import Path

import ezdxf
from ezdxf import bbox

from .. import procutil
from .source_check import check_source

VENDOR_DIR = Path(__file__).resolve().parents[2] / "third_party" / "archlang"

#: lowest Node.js version this wrapper was tested with
MIN_NODE = (24, 22, 1)
#: environment variable naming a specific Node.js executable
NODE_ENV = "S2C_NODE"

TIMEOUT_S = 30.0
MAX_OUTPUT_BYTES = 4 * 1024 * 1024  # stdout + stderr of one run
MAX_DXF_BYTES = 20 * 1024 * 1024
INSUNITS_MM = 4

#: warnings that block the DXF, in addition to every error
BLOCKING_CODES = frozenset({
    "W_DOOR_OFF_WALL", "W_WINDOW_OFF_WALL", "W_OPENING_OFF_WALL", "W_ROOM_OVERLAP",
    "W_SWING_ROOM_NOT_ADJACENT", "W_OPENING_OVERLAP", "W_ROOM_NOT_ENCLOSED",
    "W_ROOM_OUTSIDE_SHELL", "W_EXTERIOR_RING_OPEN", "W_EMPTY_PLAN", "W_LENGTH_IN_METRES",
    "W_AREA_AS_LENGTH", "W_FOOTPRINT_TRANSPOSED", "W_DIM_TEXT_MISMATCH", "W_DIAGNOSTIC_LIMIT",
})


@dataclass(frozen=True)
class Diagnostic:
    severity: str
    code: str
    message: str
    line: int | None = None
    hint: str = ""  # the compiler's own advice, when it has one

    @property
    def blocking(self) -> bool:
        return self.severity == "error" or self.code in BLOCKING_CODES


@dataclass
class CompileResult:
    """``kind`` is one of: ok, banned_source, node_missing, node_too_old,
    vendor_missing, user_error, blocked, tool_error, timeout, output_too_large,
    bad_output, io_error, cancelled."""

    kind: str
    message: str = ""
    diagnostics: list[Diagnostic] = field(default_factory=list)
    exit_code: int | None = None
    path: Path | None = None  # the DXF, only when ok
    svg: str | None = None  # only from compile_svg
    source: str | None = None  # only from fix_source
    dxf: bytes | None = None  # only from compile_plan
    described: dict | None = None  # only from compile_plan: ``describe --json``

    @property
    def ok(self) -> bool:
        return self.kind == "ok"


class _Fail(Exception):
    def __init__(self, kind: str, message: str, **extra):
        super().__init__(message)
        self.result = CompileResult(kind, message, **extra)


# --- Node.js discovery ------------------------------------------------------

def _standard_nodes() -> list[Path]:
    if os.name == "nt":
        roots = [os.environ.get(v) for v in ("ProgramFiles", "ProgramFiles(x86)")]
        return [Path(r) / "nodejs" / "node.exe" for r in roots if r]
    return [Path("/usr/local/bin/node"), Path("/usr/bin/node")]


def _path_node() -> Path | None:
    # Not shutil.which: on Windows it also looks in the current directory.
    name = "node.exe" if os.name == "nt" else "node"
    for entry in os.environ.get("PATH", "").split(os.pathsep):
        folder = Path(entry.strip('"'))
        if entry and folder.is_absolute():
            candidate = folder / name
            if candidate.is_file() and os.access(candidate, os.X_OK):
                return candidate
    return None


def find_node() -> list[str]:
    """The argument list that starts Node: env override, PATH, standard folder.

    A set but wrong override is an error, not a reason to use another Node.
    """
    override = os.environ.get(NODE_ENV, "").strip()
    if override:
        if not Path(override).is_file():
            raise _Fail("node_missing", f"{NODE_ENV} does not point to a file")
        return [override]
    found = _path_node() or next((p for p in _standard_nodes() if p.is_file()), None)
    if found is None:
        raise _Fail("node_missing", "Node.js was not found; install it to use this feature")
    return [str(found)]


def _check_cancel(cancel: threading.Event | None) -> None:
    if cancel is not None and cancel.is_set():
        raise _Fail("cancelled", "stopped by the user")


def _check_version(node: list[str], cancel: threading.Event | None = None) -> None:
    code, out, _ = _run([*node, "--version"], b"", None, cancel=cancel)
    match = re.match(rb"v(\d+)\.(\d+)\.(\d+)", out.strip())
    if code != 0 or not match:
        raise _Fail("node_missing", "could not read the Node.js version", exit_code=code)
    version = tuple(int(g) for g in match.groups())
    if version < MIN_NODE:
        need = ".".join(map(str, MIN_NODE))
        raise _Fail("node_too_old",
                    f"Node.js {need} or newer is required, found {'.'.join(map(str, version))}")


def node_problem() -> CompileResult | None:
    """Why the compiler cannot run on this computer (node_missing / node_too_old), or ``None``."""
    try:
        _check_version(find_node())
    except _Fail as fail:
        return fail.result
    return None


# --- process ----------------------------------------------------------------

def _taskkill() -> str | None:
    """Full path of the system's taskkill; never looked up by name."""
    root = os.environ.get("SystemRoot", "")
    return os.path.join(root, "System32", "taskkill.exe") if root else None


def _kill_tree(proc: subprocess.Popen) -> None:
    """Best effort: a failure here must not hide the reason for killing."""
    with contextlib.suppress(OSError, subprocess.SubprocessError):
        if os.name != "nt":
            os.killpg(proc.pid, signal.SIGKILL)
        elif tool := _taskkill():
            procutil.run([tool, "/T", "/F", "/PID", str(proc.pid)],
                         capture_output=True, timeout=10)
    with contextlib.suppress(OSError, subprocess.SubprocessError):
        proc.kill()
        proc.wait(timeout=10)


def _run(argv: list[str], stdin: bytes, cwd: Path | None,
         watch: Path | None = None,
         cancel: threading.Event | None = None) -> tuple[int, bytes, bytes]:
    """Run hidden with a time limit and a size limit; no shell.

    Setting *cancel* kills the process tree and ends the run as ``cancelled``,
    also when the process had just finished.
    """
    _check_cancel(cancel)
    env = {k: v for k, v in os.environ.items()
           if k.upper() not in ("NODE_OPTIONS", "NODE_PATH")}
    extra = {} if os.name == "nt" else {"start_new_session": True}
    with tempfile.TemporaryFile() as fin, tempfile.TemporaryFile() as fout, \
            tempfile.TemporaryFile() as ferr:
        fin.write(stdin)
        fin.seek(0)
        try:
            proc = procutil.popen(argv, stdin=fin, stdout=fout, stderr=ferr,
                                  cwd=cwd, env=env, **extra)
        except OSError as exc:
            raise _Fail("node_missing", f"could not start Node.js: {exc.strerror}") from None
        deadline = time.monotonic() + TIMEOUT_S
        try:
            while True:
                _check_cancel(cancel)
                done = proc.poll() is not None
                size = os.fstat(fout.fileno()).st_size + os.fstat(ferr.fileno()).st_size
                written = sum(p.stat().st_size for p in watch.iterdir()) if watch else 0
                if size > MAX_OUTPUT_BYTES or written > MAX_DXF_BYTES:
                    raise _Fail("output_too_large", "the compiler produced too much output")
                if done:
                    break
                if time.monotonic() > deadline:
                    raise _Fail("timeout", f"the compiler did not finish in {TIMEOUT_S:g} s")
                time.sleep(0.02)
        finally:
            if proc.poll() is None:
                _kill_tree(proc)
        _check_cancel(cancel)
        fout.seek(0)
        ferr.seek(0)
        return proc.returncode, fout.read(), ferr.read()


class _Session:
    """One source, one Node, one scratch folder."""

    def __init__(self, source: str, scratch: Path,
                 cancel: threading.Event | None = None):
        self.cancel = cancel
        self.described: dict = {}
        problem = check_source(source)
        if problem:
            raise _Fail("banned_source", problem)
        self.source = source.encode("utf-8")
        self.cli = VENDOR_DIR / "dist" / "cli.js"
        if not self.cli.is_file():
            raise _Fail("vendor_missing", "the ArchLang compiler files are missing")
        self.node = find_node()
        _check_version(self.node, cancel)
        self.cwd = scratch / "cwd"  # stays empty: it is also the import root
        self.out = scratch / "out"
        self.cwd.mkdir()
        self.out.mkdir()

    def call(self, *args: str) -> tuple[int, dict]:
        code, out, _ = _run([*self.node, str(self.cli), *args, "--json"],
                            self.source, self.cwd, watch=self.out, cancel=self.cancel)
        try:
            data = json.loads(out.decode("utf-8"))
        except (ValueError, RecursionError):
            data = None
        if code not in (0, 2) or not isinstance(data, dict):
            raise _Fail("tool_error", f"the compiler failed (exit code {code})", exit_code=code)
        return code, data

    def gate(self, code: int, data: dict) -> list[Diagnostic]:
        """Diagnostics of a run; raises on a user error or a blocking code."""
        try:
            found = [Diagnostic(str(d["severity"]), str(d["code"]), str(d.get("message", "")),
                                d.get("line"), str(d.get("fix") or ""))
                     for d in data["diagnostics"]]
        except (KeyError, TypeError, AttributeError):
            raise _Fail("tool_error", "unreadable compiler report", exit_code=code) from None
        blocking = [d for d in found if d.blocking]
        if code == 2:
            raise _Fail("user_error", "the plan has errors", diagnostics=found, exit_code=code)
        if blocking:
            names = ", ".join(sorted({d.code for d in blocking}))
            raise _Fail("blocked", f"the plan is not safe to export: {names}",
                        diagnostics=found, exit_code=code)
        return found

    def validate(self) -> list[Diagnostic]:
        diagnostics = self.gate(*self.call("validate", "-"))
        code, described = self.call("describe", "-")
        if code != 0:
            raise _Fail("user_error", "the plan has errors", exit_code=code)
        if "levels" in described:
            raise _Fail("banned_source", "multi-storey plans are not supported")
        self.described = described
        return diagnostics

    def compile(self, fmt: str) -> tuple[Path, list[Diagnostic]]:
        target = self.out / f"plan.{fmt}"
        code, data = self.call("compile", "-", "-f", fmt, "-o", str(target))
        diagnostics = self.gate(code, data)
        made = sorted(p.name for p in [*self.out.iterdir(), *self.cwd.iterdir()])
        if made != [target.name] or not target.is_file() or target.stat().st_size == 0:
            raise _Fail("bad_output", "the compiler did not write the one expected file",
                        diagnostics=diagnostics, exit_code=code)
        return target, diagnostics


def _check_dxf(path: Path) -> None:
    try:
        doc = ezdxf.readfile(path)
        auditor = doc.audit()
        extents = bbox.extents(doc.modelspace(), fast=True)
        units = doc.header.get("$INSUNITS")
    except Exception as exc:  # any reader failure means: no download
        raise _Fail("bad_output", f"the DXF cannot be read: {type(exc).__name__}") from None
    if auditor.has_errors or auditor.has_fixes:
        raise _Fail("bad_output", "the DXF failed the audit")
    if units != INSUNITS_MM:
        raise _Fail("bad_output", "the DXF units are not millimetres")
    if not extents.has_data or not all(map(math.isfinite, [*extents.extmin, *extents.extmax])):
        raise _Fail("bad_output", "the DXF has no drawing")


# --- public API ---------------------------------------------------------------

def _guarded(action: Callable[[Path], CompileResult]) -> CompileResult:
    """Run *action* in a scratch folder; every expected failure becomes a result."""
    try:
        with tempfile.TemporaryDirectory(prefix="s2c-arch-",
                                         ignore_cleanup_errors=True) as scratch:
            return action(Path(scratch))
    except _Fail as fail:
        return fail.result
    except OSError as exc:
        return CompileResult("io_error",
                             f"a file operation failed: {exc.strerror or type(exc).__name__}")


def validate_source(source: str) -> CompileResult:
    def action(scratch: Path) -> CompileResult:
        diagnostics = _Session(source, scratch).validate()
        return CompileResult("ok", diagnostics=diagnostics, exit_code=0)

    return _guarded(action)


def fix_source(source: str, cancel: threading.Event | None = None) -> CompileResult:
    """The compiler's machine-applicable fixes applied to *source*.

    The result is only a new text in ``source``; it has passed no gate.
    """
    def action(scratch: Path) -> CompileResult:
        session = _Session(source, scratch, cancel)
        target = session.out / "fixed.arch"
        code, _ = session.call("fix", "-", "-o", str(target))
        if not target.is_file():  # nothing to apply
            return CompileResult("ok", exit_code=code, source=source)
        try:
            fixed = target.read_bytes().decode("utf-8")
        except UnicodeDecodeError:
            raise _Fail("bad_output", "the fixed plan cannot be read") from None
        return CompileResult("ok", exit_code=code, source=fixed)

    return _guarded(action)


def _compile_dxf(source: str, dest: Path | str) -> CompileResult:
    """Write the DXF to *dest*, only if every compiler gate passes.

    A file already at *dest* is removed before anything else.
    No number guard here: a user\'s file is filed through ``offer.finalize``.
    """
    dest = Path(dest)
    try:
        dest.unlink(missing_ok=True)
    except OSError as exc:
        return CompileResult("io_error", f"cannot replace the previous DXF: {exc.strerror}")

    def action(scratch: Path) -> CompileResult:
        session = _Session(source, scratch)
        session.validate()
        made, diagnostics = session.compile("dxf")
        _check_dxf(made)
        partial = dest.with_name(dest.name + ".part")
        try:
            shutil.copyfile(made, partial)
            os.replace(partial, dest)
        except OSError as exc:
            with contextlib.suppress(OSError):
                partial.unlink(missing_ok=True)
            raise _Fail("io_error", f"cannot save the DXF: {exc.strerror}") from None
        return CompileResult("ok", diagnostics=diagnostics, exit_code=0, path=dest)

    return _guarded(action)


def compile_plan(source: str, cancel: threading.Event | None = None) -> CompileResult:
    """DXF bytes, preview SVG and ``describe`` of one source, behind every gate."""
    def action(scratch: Path) -> CompileResult:
        session = _Session(source, scratch, cancel)
        session.validate()
        made, diagnostics = session.compile("dxf")
        _check_dxf(made)
        dxf = made.read_bytes()
        made.unlink()
        preview, _ = session.compile("svg")
        try:
            svg = preview.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            raise _Fail("bad_output", "the SVG cannot be read") from None
        _check_cancel(cancel)
        return CompileResult("ok", diagnostics=diagnostics, exit_code=0, dxf=dxf, svg=svg,
                             described=session.described)

    return _guarded(action)


def compile_svg(source: str) -> CompileResult:
    """The compiler's own drawing of the plan, behind the same gates."""
    def action(scratch: Path) -> CompileResult:
        session = _Session(source, scratch)
        session.validate()
        made, diagnostics = session.compile("svg")
        try:
            svg = made.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            raise _Fail("bad_output", "the SVG cannot be read") from None
        return CompileResult("ok", diagnostics=diagnostics, exit_code=0, svg=svg)

    return _guarded(action)
