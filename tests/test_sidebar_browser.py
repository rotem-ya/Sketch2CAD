"""The sidebar in a real browser (Playwright, headless Chromium): on a phone it closes after every
navigation and only then; on a desktop the script never touches it.

Needs `pip install playwright` and `playwright install chromium`; without them the tests are skipped.
S2C_REQUIRE_BROWSER=1 turns a missing browser into a failure. The tests start their own server on a
free localhost port with a temporary data folder, and stop it afterwards.
"""
import contextlib
import os
import socket
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

import pytest

REQUIRE_BROWSER = os.environ.get("S2C_REQUIRE_BROWSER") == "1"
if not REQUIRE_BROWSER:
    pytest.importorskip("playwright.sync_api")
from playwright.sync_api import sync_playwright  # noqa: E402

from sketch2cad.config import Settings  # noqa: E402
from sketch2cad.i18n import t  # noqa: E402
from sketch2cad.procutil import CREATE_NO_WINDOW  # noqa: E402

REPO = Path(__file__).resolve().parents[1]
RESERVED_PORTS = {8517}             # the app's own port: a test server never takes it
BUDGET_S = 150                    # per test; conftest.py ends the whole process at 180 s
SIDEBAR = '[data-testid="stSidebar"]'

# No GitHub call from a test server. It exits by itself when the pipe from pytest closes, so it cannot
# stay behind if pytest is killed. The pipe is moved off fd 0 so child processes do not share it.
BOOT = """
import os, sys, threading
parent = os.dup(0)
os.dup2(os.open(os.devnull, os.O_RDONLY), 0)
def watch():
    while os.read(parent, 1024):
        pass
    os._exit(0)
threading.Thread(target=watch, daemon=True).start()
sys.path.insert(0, os.getcwd())
from sketch2cad import updater
def offline(timeout=5):
    raise OSError("offline test server")
updater.latest = offline
from streamlit.web import cli
sys.argv = ["streamlit", "run", "app/app.py", "--server.port", sys.argv[1], "--server.address", "127.0.0.1",
            "--server.headless", "true", "--server.fileWatcherType", "none"]
sys.exit(cli.main())
"""


def _free_port() -> int:
    while True:
        with socket.socket() as s:
            s.bind(("127.0.0.1", 0))
            port = s.getsockname()[1]
        if port not in RESERVED_PORTS:
            return port


def _listening(port: int) -> bool:
    with socket.socket() as s:
        s.settimeout(2)
        return s.connect_ex(("127.0.0.1", port)) == 0


def _save_language(home: Path, lang: str) -> None:
    with pytest.MonkeyPatch.context() as patch:
        patch.setenv("SKETCH2CAD_HOME", str(home))
        settings = Settings.load()
        settings.ui_language = lang
        settings.save()


def _wait_until_healthy(proc: subprocess.Popen, url: str, log: Path) -> None:
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    end = time.monotonic() + 90
    while time.monotonic() < end and proc.poll() is None:
        try:
            opener.open(url + "/_stcore/health", timeout=2).close()
            return
        except OSError:
            time.sleep(0.5)
    raise AssertionError("test server did not start:\n" + log.read_text(errors="replace")[-3000:])


@contextlib.contextmanager
def run_server(root: Path, extra_env: dict[str, str] | None = None):
    """The app on a free localhost port with its data under *root*; stopped on the way out."""
    home, user, log = root / "home", root / "user", root / "server.log"
    user.mkdir()
    _save_language(home, "he")
    env = dict(os.environ, SKETCH2CAD_HOME=str(home), APPDATA=str(user), USERPROFILE=str(user),
               HOME=str(user), PYTHONDONTWRITEBYTECODE="1", **(extra_env or {}))
    port = _free_port()
    url = f"http://127.0.0.1:{port}"
    with open(log, "wb") as out:
        proc = subprocess.Popen([sys.executable, "-B", "-c", BOOT, str(port)], cwd=REPO, env=env,
                                stdin=subprocess.PIPE, stdout=out, stderr=subprocess.STDOUT,
                                creationflags=CREATE_NO_WINDOW if os.name == "nt" else 0)
        try:
            _wait_until_healthy(proc, url, log)
            yield url, home
        finally:
            proc.stdin.close()
            proc.terminate()
            try:
                proc.wait(15)
            except subprocess.TimeoutExpired:
                proc.kill()
                proc.wait(15)
            end = time.monotonic() + 15
            while _listening(port) and time.monotonic() < end:
                time.sleep(0.5)
            assert not _listening(port), f"test server still listening on {port}"


@pytest.fixture(scope="module")
def server(tmp_path_factory):
    with run_server(tmp_path_factory.mktemp("sidebar_server")) as started:
        yield started


class Screen:
    """One browser page with an overall time budget: every wait is cut to what is left of it."""

    def __init__(self, page):
        self.page = page
        self.end = time.monotonic() + BUDGET_S

    def ms(self, limit_s: float = 30) -> float:
        left = self.end - time.monotonic()
        assert left > 0, "browser test used up its time budget"
        return min(limit_s, left) * 1000

    def pause(self, seconds: float) -> None:
        assert self.end - time.monotonic() > seconds, "browser test used up its time budget"
        self.page.wait_for_timeout(seconds * 1000)

    def state(self) -> dict:
        return self.page.evaluate("""() => {
            const s = document.querySelector('[data-testid="stSidebar"]');
            return {collapsed: s.getAttribute('data-collapsed') === 'true',
                    visible: getComputedStyle(s).visibility !== 'hidden',
                    width: Math.round(s.getBoundingClientRect().width)};
        }""")

    def assert_open(self, when: str) -> None:
        state = self.state()
        assert not state["collapsed"] and state["visible"] and state["width"] >= 200, f"{when}: {state}"

    def assert_closed(self, when: str) -> None:
        state = self.state()
        assert state["collapsed"] and not state["visible"], f"{when}: {state}"

    def wait_sidebar(self, closed: bool, when: str, limit_s: float = 20) -> None:
        script = """closed => { const s = document.querySelector('[data-testid="stSidebar"]');
            if (!s) return false;
            const hidden = getComputedStyle(s).visibility === 'hidden';
            return closed ? s.getAttribute('data-collapsed') === 'true' && hidden
                          : s.getAttribute('data-collapsed') !== 'true' && !hidden
                            && s.getBoundingClientRect().width >= 200; }"""
        try:
            self.page.wait_for_function(script, arg=closed, timeout=self.ms(limit_s))
        except Exception as exc:  # noqa: BLE001 - say which step it was and what the sidebar looked like
            raise AssertionError(f"{when}: sidebar did not {'close' if closed else 'open'}: "
                                 f"{self.state()}") from exc

    def load(self, url: str) -> None:
        self.page.goto(url, timeout=self.ms(60))
        self.heading("projects", "he", 60)
        self.page.locator(SIDEBAR).wait_for(state="attached", timeout=self.ms())

    def heading(self, key: str, lang: str = "he", limit_s: float = 60) -> None:
        self.page.locator('[data-testid="stMain"] h2').filter(has_text=t(key, lang)).first.wait_for(
            timeout=self.ms(limit_s))

    def open_sidebar(self) -> None:
        if self.state()["collapsed"]:
            self.page.locator('[data-testid="stExpandSidebarButton"]').first.click(timeout=self.ms())
        self.wait_sidebar(False, "opening the sidebar")
        self.pause(0.5)                                       # the slide-in animation

    def sidebar_button(self, label: str):
        return self.page.locator(SIDEBAR).get_by_role("button", name=label).first

    def navigate(self, button: str) -> None:
        self.sidebar_button(t(button, "he")).click(timeout=self.ms())


NAVIGATION = [("nav_settings", "settings"), ("nav_import", "nav_import"), ("nav_search", "search_all")]


@pytest.fixture
def new_screen():
    with sync_playwright() as p:
        try:
            # S2C_CHROMIUM: an already installed browser, when it is not the build this Playwright expects
            browser = p.chromium.launch(headless=True,
                                        executable_path=os.environ.get("S2C_CHROMIUM") or None)
        except Exception as exc:  # noqa: BLE001 - Chromium not installed
            if REQUIRE_BROWSER:
                raise
            pytest.skip(f"headless Chromium cannot start: {exc}")
        try:
            def make(width: int, height: int, phone: bool) -> Screen:
                context = browser.new_context(viewport={"width": width, "height": height},
                                              is_mobile=phone, has_touch=phone, locale="he-IL")
                return Screen(context.new_page())
            yield make
        finally:
            browser.close()                                   # closes its contexts too


@pytest.mark.parametrize("width", [390, 700])          # 700: Streamlit still overlays the sidebar there
def test_phone_sidebar_closes_after_each_navigation_only(server, new_screen, width):
    url, home = server
    screen = new_screen(width, 844, phone=True)
    page = screen.page
    try:
        screen.load(url)
        # three navigations in a row, then a tap on the page that is already shown
        for number, (button, header) in enumerate(NAVIGATION + NAVIGATION[-1:], start=1):
            when = f"navigation {number} ({button})"
            screen.open_sidebar()
            screen.navigate(button)
            screen.heading(header)
            screen.wait_sidebar(True, when)
            screen.pause(2.5)
            screen.assert_closed(when + ", 2.5 s later")

        screen.open_sidebar()
        screen.pause(3)
        screen.assert_open("reopened by the user")

        # a rerun that is not a navigation
        screen.sidebar_button(t("check_updates", "he")).click(timeout=screen.ms())
        page.locator(SIDEBAR).get_by_text(t("update_check_failed", "he")).first.wait_for(timeout=screen.ms())
        screen.pause(3)
        screen.assert_open("after 'check for updates'")

        # a rerun that is not a navigation but does reload the script: the language changes
        page.locator(SIDEBAR).get_by_text("English", exact=True).click(timeout=screen.ms())
        page.wait_for_function("() => document.documentElement.lang === 'en'", timeout=screen.ms())
        screen.sidebar_button(t("nav_settings", "en")).wait_for(timeout=screen.ms())
        screen.pause(3)
        screen.assert_open("after switching the language")
    finally:
        _save_language(home, "he")                            # one server serves every test
        page.context.close()


def test_desktop_sidebar_is_left_alone(server, new_screen):
    url, _home = server
    screen = new_screen(1280, 800, phone=False)
    page = screen.page
    try:
        screen.load(url)
        screen.assert_open("first load")
        for button, header in NAVIGATION:
            screen.navigate(button)
            screen.heading(header)
            screen.pause(3.5)                                 # longer than the script's whole retry window
            screen.assert_open(f"after {button}")

        page.locator(SIDEBAR).hover(timeout=screen.ms())      # the collapse button shows on hover
        page.locator('[data-testid="stSidebarCollapseButton"] button').click(timeout=screen.ms())
        screen.wait_sidebar(True, "collapsed by hand")
        screen.open_sidebar()
        screen.navigate("nav_settings")
        screen.heading("settings")
        screen.pause(3.5)
        screen.assert_open("navigation after collapsing and reopening by hand")
    finally:
        page.context.close()
