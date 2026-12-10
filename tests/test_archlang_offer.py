"""Filing a DXF: only a confirmed offer of the text on screen is ever written."""

import dataclasses
import threading

import pytest

from sketch2cad import archlang
from sketch2cad.archlang import offer as offers
from sketch2cad.archlang.compiler import CompileResult

DESCRIBED = {"rooms": [{"id": "a", "label": "Living",
                        "bbox": {"x": 0, "y": 0, "w": 4000, "h": 3000}, "area_m2": 12}]}
REQUEST = "living room 4 x 3 m"
SOURCE = "plan text"


@pytest.fixture(autouse=True)
def compiled(monkeypatch):
    """The compiler replaced; the DXF is made of the source."""
    monkeypatch.setattr(offers, "compile_plan", lambda source, cancel=None: CompileResult(
        "ok", dxf=b"dxf of " + source.encode(), svg="<svg/>", described=DESCRIBED))


def build(request=REQUEST, source=SOURCE):
    result, offer = offers.build_offer(request, source)
    assert result.ok
    return offer


def refused(kind, offer, confirmation, dest, request=REQUEST, source=SOURCE):
    with pytest.raises(archlang.Refused) as error:
        archlang.finalize(offer, confirmation, dest, request=request, source=source)
    assert error.value.kind == kind
    assert not dest.parent.exists() or not list(dest.parent.glob(dest.name + "*"))


def test_building_an_offer_writes_nothing(tmp_path):
    build()
    assert not list(tmp_path.iterdir())


def test_a_confirmed_offer_is_written(tmp_path):
    offer = build()
    dest = archlang.finalize(offer, archlang.confirm(offer), tmp_path / "a.dxf",
                             request=REQUEST + "\n", source=SOURCE)
    assert dest.read_bytes() == b"dxf of plan text"
    assert list(tmp_path.iterdir()) == [dest]


def test_nothing_is_written_without_a_confirmation(tmp_path):
    refused("not_confirmed", build(), None, tmp_path / "a.dxf")
    refused("no_offer", None, None, tmp_path / "a.dxf")


def test_no_preview_no_file(tmp_path):
    offer = dataclasses.replace(build(), svg=" ")
    refused("no_preview", offer, archlang.confirm(offer), tmp_path / "a.dxf")


@pytest.mark.parametrize("request_now, source_now", [
    (REQUEST, SOURCE + " "), ("living room 4 x 4 m", SOURCE),
])
def test_an_edit_clears_the_confirmation(tmp_path, request_now, source_now):
    offer = build()
    refused("changed", offer, archlang.confirm(offer), tmp_path / "a.dxf",
            request_now, source_now)


def test_generating_or_checking_again_clears_the_confirmation(tmp_path):
    first = build()
    old = archlang.confirm(first)
    again = build()  # the very same texts and bytes
    assert again.digest != first.digest
    refused("changed", again, old, tmp_path / "a.dxf")


def test_another_drawing_cannot_borrow_a_confirmation(tmp_path):
    offer = build()
    swapped = dataclasses.replace(offer, dxf=b"something else")
    refused("changed", swapped, archlang.confirm(offer), tmp_path / "a.dxf")


@pytest.mark.parametrize("request_text, kind", [
    ("living room 5 x 3 m", "mismatch"), ("living room 400 x 300", "unit_unclear"),
])
def test_a_blocking_row_cannot_be_ticked_away(tmp_path, request_text, kind):
    offer = build(request_text)
    ticks = [r.id for r in offer.report.rows]
    with pytest.raises(archlang.Refused) as error:
        archlang.confirm(offer, ticks)
    assert error.value.kind == kind
    forged = archlang.Confirmation(offer.digest, frozenset(ticks))
    refused(kind, offer, forged, tmp_path / "a.dxf", request_text)


def test_every_row_that_needs_a_tick_must_have_one(tmp_path):
    offer = build("living room 3 x 4 m")  # swapped
    with pytest.raises(archlang.Refused) as error:
        archlang.confirm(offer)
    assert error.value.kind == "unticked"
    refused("unticked", offer, archlang.Confirmation(offer.digest, frozenset()),
            tmp_path / "a.dxf", "living room 3 x 4 m")
    with pytest.raises(archlang.Refused) as error:
        archlang.confirm(offer, ["r99", *offer.report.required_ticks])
    assert error.value.kind == "bad_tick"
    confirmation = archlang.confirm(offer, offer.report.required_ticks)
    assert archlang.finalize(offer, confirmation, tmp_path / "a.dxf",
                             request="living room 3 x 4 m", source=SOURCE).is_file()


def test_a_failed_write_leaves_the_destination_as_it_was(tmp_path):
    offer = build()
    folder = tmp_path / "a.dxf"
    folder.mkdir()
    with pytest.raises(archlang.Refused) as error:
        archlang.finalize(offer, archlang.confirm(offer), folder, request=REQUEST, source=SOURCE)
    assert error.value.kind == "io_error"
    assert list(tmp_path.iterdir()) == [folder]


def test_cancel_during_the_number_check_gives_no_offer(monkeypatch):
    cancel = threading.Event()
    monkeypatch.setattr(offers, "check_numbers", lambda request, described: cancel.set())
    result, offer = offers.build_offer(REQUEST, SOURCE, cancel)
    assert (result.kind, offer) == ("cancelled", None)


def test_concurrent_saves_to_one_destination_do_not_collide(tmp_path):
    offer = build()
    confirmation = offers.confirm(offer, offer.report.required_ticks)
    dest = tmp_path / "plan.dxf"
    errors = []

    def save():
        try:
            for _ in range(20):
                offers.finalize(offer, confirmation, dest, request=REQUEST, source=SOURCE)
        except Exception as exc:  # noqa: BLE001
            errors.append(exc)

    threads = [threading.Thread(target=save) for _ in range(8)]
    for thread in threads:
        thread.start()
    for thread in threads:
        thread.join()
    assert not errors
    assert dest.read_bytes() == offer.dxf
    assert [p.name for p in tmp_path.iterdir()] == ["plan.dxf"]
