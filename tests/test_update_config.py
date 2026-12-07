"""Self-update and .streamlit/config.toml: the user's copy survives, and the shipped one binds localhost."""
import io
import tomllib
import zipfile
from pathlib import Path

import pytest

from sketch2cad import updater

REPO = Path(__file__).resolve().parents[1]
CONFIG = ".streamlit/config.toml"
TEMPLATE = b'[server]\nport = 8517\n\n[theme]\nbase = "light"\n'
# CRLF, a comment, a changed value and keys the template does not have.
USER = (b'# my own note\r\n[server]\r\nport = 8517\r\naddress = "127.0.0.1"\r\nmaxUploadSize = 500\r\n'
        b'\r\n[theme]\r\nbase = "dark"\r\n\r\n[runner]\r\nmagicEnabled = false\r\n')


def _zip_of(files: dict) -> bytes:
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w") as z:
        for name, data in files.items():
            z.writestr(f"Sketch2CAD-abc123/{name}", data)
    return buf.getvalue()


def _put(root: Path, name: str, data: bytes) -> None:
    target = root / name
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)


@pytest.fixture
def no_processes(monkeypatch):
    calls = []
    monkeypatch.setattr(updater, "run", lambda cmd, **kw: calls.append(cmd))
    return calls


def _update(app: Path, files: dict, sha: str = "abc123") -> list:
    lines = []
    zipped = _zip_of(files)
    updater.apply_update(app, sha, log=lines.append, download=lambda url, timeout: zipped)
    return lines


def test_update_keeps_user_streamlit_config(tmp_path, no_processes):
    app = tmp_path / "app"
    others = [".streamlit/other.toml", "other/config.toml", "other/.streamlit/config.toml", "app/app.py"]
    _put(app, CONFIG, USER)
    for name in others:
        _put(app, name, b"old")
    files = {CONFIG: TEMPLATE, **{name: b"new" for name in others}}

    lines = _update(app, files)

    assert (app / CONFIG).read_bytes() == USER
    for name in others:
        assert (app / name).read_bytes() == b"new", name       # only that one file is protected
    assert updater.installed_version(app) == "abc123"
    assert no_processes == []
    kept = [line for line in lines if CONFIG in line]
    assert len(kept) == 1
    assert "127.0.0.1" not in "".join(lines) and "magicEnabled" not in "".join(lines)   # path only

    # the same file apart from newlines: kept, and nothing to report
    lines = _update(app, {CONFIG: USER.replace(b"\r\n", b"\n")}, "def456")
    assert (app / CONFIG).read_bytes() == USER
    assert not [line for line in lines if CONFIG in line]


def test_update_creates_streamlit_config_when_missing(tmp_path, no_processes):
    app = tmp_path / "app"
    app.mkdir()
    _update(app, {CONFIG: TEMPLATE})
    assert (app / CONFIG).read_bytes() == TEMPLATE


def test_repo_streamlit_config_binds_localhost():
    """The first update that ships this is run by the old updater, which overwrites the file: the
    shipped copy itself must keep the app on this computer (it has no login)."""
    data = tomllib.loads((REPO / CONFIG).read_text(encoding="utf-8"))
    assert data["server"]["address"] == "127.0.0.1"
    assert data["server"]["port"] == 8517
