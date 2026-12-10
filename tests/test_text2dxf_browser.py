"""The "text to DXF" page in headless Chromium, at phone and desktop width, with the stubbed model.

Set S2C_SHOTS to a folder to keep screenshots.
"""
import os
from pathlib import Path

import pytest

pytest.importorskip("playwright.sync_api") if os.environ.get("S2C_REQUIRE_BROWSER") != "1" else None

from test_sidebar_browser import SIDEBAR, Screen, new_screen, run_server  # noqa: E402,F401

from sketch2cad.archlang import job as jobs  # noqa: E402
from sketch2cad.archlang.compiler import node_problem  # noqa: E402
from sketch2cad.config import Settings  # noqa: E402
from sketch2cad.documents import list_documents  # noqa: E402
from sketch2cad.i18n import t  # noqa: E402
from sketch2cad.projects import Project, create_project  # noqa: E402

pytestmark = pytest.mark.skipif(node_problem() is not None and os.environ.get("S2C_REQUIRE_NODE") != "1",
                                reason="Node.js is needed")


_PROJECT: list[str] = []


@pytest.fixture(scope="module")
def stub_server(tmp_path_factory):
    root = tmp_path_factory.mktemp("t2d_server")
    project = create_project(root / "projects", "P1", "בית לדוגמה", "Sample house")
    _PROJECT[:] = [str(project.path)]
    with run_server(root, {jobs.STUB_ENV: "1"}) as (url, home):
        with pytest.MonkeyPatch.context() as patch:
            patch.setenv("SKETCH2CAD_HOME", str(home))
            settings = Settings.load()
            settings.projects = [str(project.path)]
            settings.save()
        yield url


def _drawings():
    return sorted(list_documents(Project.load(_PROJECT[0])), key=lambda d: d.seq)


def _shot(page, name: str) -> None:
    folder = os.environ.get("S2C_SHOTS")
    if folder:
        Path(folder).mkdir(parents=True, exist_ok=True)
        # Streamlit scrolls inside its own container: grow the window so the whole page is drawn
        size = page.viewport_size
        height = page.evaluate("""() => Math.max(...[...document.querySelectorAll(
            '[data-testid="stMain"], [data-testid="stMainBlockContainer"]')].map(e => e.scrollHeight))""")
        page.set_viewport_size({"width": size["width"], "height": max(size["height"], height + 40)})
        page.wait_for_timeout(700)
        page.screenshot(path=str(Path(folder) / f"{name}.png"))
        page.set_viewport_size(size)


@pytest.mark.parametrize("width,height,phone", [(390, 844, True), (1280, 900, False)])
def test_generate_check_download_and_save(stub_server, new_screen, width, height, phone):
    screen = new_screen(width, height, phone=phone)
    page = screen.page
    errors: list[str] = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda m: errors.append(f"{m.text} {m.location.get('url', '')}")
            if m.type == "error" else None)
    main = page.locator('[data-testid="stMain"]')
    try:
        screen.load(stub_server)
        if phone:
            screen.open_sidebar()
        screen.navigate("nav_t2d")
        screen.heading("nav_t2d")
        if phone:
            screen.wait_sidebar(True, "after navigating to the page")

        assert page.evaluate("() => getComputedStyle(document.querySelector("
                             "'[data-testid=\"stMain\"] h2')).direction") == "rtl"
        download = main.get_by_role("button", name=t("t2d_download", "he"))
        save = main.get_by_role("button", name=t("t2d_save", "he"))
        assert download.is_disabled() and save.is_disabled()
        _shot(page, f"{width}-1-empty")

        box = main.get_by_label(t("t2d_request", "he"))
        box.fill("סלון 4 על 3 מטר", timeout=screen.ms())
        box.press("Control+Enter")
        screen.pause(1)
        main.get_by_role("button", name=t("create", "he"), exact=True).click(timeout=screen.ms())
        main.get_by_text(t("t2d_table", "he")).first.wait_for(timeout=screen.ms(60))
        main.locator('[data-testid="stImage"] img').first.wait_for(timeout=screen.ms())
        assert download.is_disabled() and save.is_disabled()
        _shot(page, f"{width}-2-check")

        main.get_by_text(t("t2d_show_svg", "he"), exact=True).click(timeout=screen.ms())
        main.locator('[data-testid="stImage"] img').nth(1).wait_for(timeout=screen.ms())
        _shot(page, f"{width}-2b-vector")
        main.get_by_text(t("t2d_confirm", "he"), exact=True).click(timeout=screen.ms())
        page.wait_for_function(
            """label => [...document.querySelectorAll('[data-testid="stMain"] button')]
                .some(b => b.innerText.includes(label) && !b.disabled)""",
            arg=t("t2d_download", "he"), timeout=screen.ms())
        with page.expect_download(timeout=screen.ms()) as got:
            download.click()
        data = Path(got.value.path()).read_bytes()
        assert got.value.suggested_filename == "plan.dxf" and b"SECTION" in data

        screen.pause(1)
        saved_before = _drawings()
        save.dblclick(timeout=screen.ms())  # a fast double press is one save
        main.get_by_role("button", name=t("open_document", "he")).wait_for(timeout=screen.ms())
        screen.pause(1)
        assert main.get_by_text(t("t2d_new_drawing", "he"), exact=True).count() == 0
        assert [d.rev for d in _drawings()[len(saved_before):]] == ["A"]
        assert all(d.rev == "A" for d in _drawings())
        _shot(page, f"{width}-3-saved")

        # Download pressed straight after typing, before the page saw the new text
        box.fill("סלון 5 על 3 מטר", timeout=screen.ms())
        download.scroll_into_view_if_needed()
        spot = download.bounding_box()
        got_files = []
        page.on("download", lambda item: got_files.append(item))
        page.mouse.click(spot["x"] + spot["width"] / 2, spot["y"] + spot["height"] / 2)
        screen.pause(3)
        assert not got_files, "the file of the earlier description was downloaded"
        assert download.is_disabled()

        assert page.evaluate("() => document.documentElement.scrollWidth") <= width
        assert not main.locator('[data-testid="stException"]').count()
        assert not errors, errors
    finally:
        page.context.close()
