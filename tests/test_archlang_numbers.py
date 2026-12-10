"""The number guard: sizes the user asked for against what the plan holds."""

import pytest

from sketch2cad.archlang.numbers import check_numbers


def plan(rooms, doors=(), windows=()):
    """``describe --json`` of rooms (label, width, depth) with doors/windows (room, width)."""
    return {
        "rooms": [{"id": f"r{i}", "label": label, "bbox": {"x": 0, "y": 0, "w": w, "h": h},
                   "area_m2": w * h / 1e6} for i, (label, w, h) in enumerate(rooms)],
        "doors": [{"id": f"d{i}", "width": width, "between": ["exterior", f"r{room}"]}
                  for i, (room, width) in enumerate(doors)],
        "windows": [{"id": f"w{i}", "width": width, "room": f"r{room}"}
                    for i, (room, width) in enumerate(windows)],
    }


HEBREW = plan([("סלון", 4500, 4000), ("חדר שינה", 3000, 3000)], [(0, 900)], [(0, 1500)])
ENGLISH = plan([("Living", 4000, 3500), ("Bedroom", 3000, 3500)], [(0, 900), (1, 800)],
               [(0, 1500)])


def asked(text, described):
    """The rows that come from the user's words (not the assumed ones)."""
    return [(r.kind, r.outcome, r.room) for r in check_numbers(text, described).rows
            if r.outcome != "assumed"]


@pytest.mark.parametrize("text", [
    "סלון 4.5 על 4", "סלון 4.5 x 4 מטר", "סלון 4,5×4 מ'", "סלון 450 ס\"מ על 400 ס\"מ",
    "סלון 450 על 400 ס״מ", "סלון 4500x4000 מ\"מ", "סלון 4500 מ\"מ על 4 מטר",
    "סלון בגודל 450 על 400 cm", "4.5 על 4 לסלון",
])
def test_units_are_converted_to_millimetres(text):
    row, = [r for r in check_numbers(text, HEBREW).rows if r.room == "סלון" and r.kind == "size" and r.outcome != "assumed"]
    assert (row.outcome, row.expected) == ("match", (4500.0, 4000.0))


def test_a_number_without_a_unit_is_marked_as_assumed_metres():
    notes = {r.asked: r.note for r in check_numbers("סלון 4.5 על 4", HEBREW).rows}
    assert notes["4.5 על 4"] == "unit_assumed"


@pytest.mark.parametrize("text", ["סלון 450 על 400", "סלון ברוחב 450", "תקרה 270"])
def test_a_large_number_without_a_unit_blocks_and_cannot_be_ticked(text):
    report = check_numbers(text, HEBREW)
    row, = [r for r in report.blocking]
    assert row.outcome == "unit_unclear" and row.id not in report.required_ticks


@pytest.mark.parametrize("text, rows", [
    ("סלון 4.5 על 4, חדר שינה 3 על 3",
     [("size", "match", "סלון"), ("size", "match", "חדר שינה")]),
    ("living room 4 x 3.5 m and bedroom 3 x 3.5 m",
     [("size", "match", "Living"), ("size", "match", "Bedroom")]),
    ("a 4 x 3.5 m living room and a 3 x 3.5 m bedroom",
     [("size", "match", "Living"), ("size", "match", "Bedroom")]),
    ("bedroom next to the living room 3 x 3.5", [("size", "match", "Bedroom")]),
    ("living room is 4 m wide and 3.5 m deep",
     [("side", "match", "Living"), ("side", "match", "Living")]),
])
def test_sizes_are_bound_to_their_room(text, rows):
    described = HEBREW if "סלון" in text else ENGLISH
    assert asked(text, described) == rows


def test_sides_by_name():
    assert asked("רוחב הסלון 4.5, אורכו 4 מטר", HEBREW) == [("side", "match", "סלון")] * 2
    assert asked("סלון ברוחב 4 ובאורך 4.5", HEBREW) == [("side", "swapped", "סלון")] * 2
    assert asked("סלון ברוחב 5", HEBREW) == [("side", "mismatch", "סלון")]


def test_swapped_dimensions_need_a_tick():
    report = check_numbers("living room 3.5 x 4 m", ENGLISH)
    row, = [r for r in report.rows if r.outcome != "assumed"]
    assert row.outcome == "swapped" and row.id in report.required_ticks
    assert not report.blocking


def test_sizes_in_the_wrong_rooms_block():
    report = check_numbers("living room 3 x 3.5 m, bedroom 4 x 3.5 m", ENGLISH)
    assert [(r.room, r.outcome) for r in report.blocking] \
        == [("Living", "mismatch"), ("Bedroom", "mismatch")]


def test_a_room_that_is_not_in_the_plan_blocks():
    row, = check_numbers("חדר עבודה 3 על 3", HEBREW).blocking
    assert row.note == "room_not_in_plan"


def test_two_rooms_of_one_name_are_taken_in_order():
    described = plan([("חדר", 3000, 3000), ("חדר", 4000, 3000)])
    assert [r[1] for r in asked("חדר 3 על 3, חדר 4 על 3", described)] == ["match", "match"]
    assert [r[1] for r in asked("חדר 4 על 3, חדר 3 על 3", described)] \
        == ["mismatch", "mismatch"]


def test_digits_of_a_room_name_are_not_a_size():
    described = plan([("חדר 2", 3000, 3000)])
    assert asked("חדר 2 בגודל 3 על 3", described) == [("size", "match", "חדר 2")]


@pytest.mark.parametrize("text, outcome", [
    ("דלת כניסה 90 ס\"מ לסלון", "match"), ("חלון 1.5 מ' בסלון", "match"),
    ("דלת 1 מטר בסלון", "mismatch"), ("2 חלונות בסלון", "mismatch"),
    ("1 דלתות בסלון", "match"), ("סלון 18 מ\"ר", "match"), ("סלון 20 מ\"ר", "mismatch"),
])
def test_openings_counts_and_areas(text, outcome):
    assert [r[1] for r in asked(text, HEBREW)] == [outcome]


def test_a_side_after_a_door_width_is_not_the_door():
    assert [r[:2] for r in asked("סלון עם דלת 90 ס\"מ ורוחב 4.5", HEBREW)] \
        == [("opening", "match"), ("side", "match")]


def test_a_door_between_two_rooms_must_join_both():
    described = plan([("Living", 4000, 3500), ("Bedroom", 3000, 3500)])
    described["doors"] = [{"id": "d0", "width": 800, "between": ["r0", "r1"]}]
    text = "door between living and bedroom 80 cm"
    assert [r[1] for r in asked(text, described)] == ["match"]
    assert [r[1] for r in asked(text, ENGLISH)] == ["mismatch"]


@pytest.mark.parametrize("text", [
    "קיר בעובי 20 ס\"מ", "תקרה בגובה 2.7", "wall thickness 200 mm", "the living room, 4 by 3.5",
    "window 1.2 x 1 m in the living room",
])
def test_what_cannot_be_checked_needs_a_tick(text):
    report = check_numbers(text, ENGLISH)
    unbound = [r for r in report.rows if r.outcome == "unbound"]
    assert unbound and {r.id for r in unbound} <= report.required_ticks
    assert not report.blocking


def test_sizes_the_user_did_not_give_need_a_tick():
    report = check_numbers("living room and bedroom", ENGLISH)
    assert {r.outcome for r in report.rows} == {"assumed"}
    assert report.required_ticks == {r.id for r in report.rows} and not report.number_words


@pytest.mark.parametrize("text", [
    "סלון ארבע על שלוש וחצי", "סלון של ארבעה מטר", "שתי דלתות", "בסלון חצי מטר",
    "living room four by three",
])
def test_number_words_make_every_row_need_a_tick(text):
    report = check_numbers(text, HEBREW)
    assert report.number_words
    assert report.required_ticks == {r.id for r in report.rows if r not in report.blocking}


def test_matching_rows_are_ticked_too_when_there_are_number_words():
    report = check_numbers("סלון 4.5 על 4, שתי דלתות", HEBREW)
    match, = [r for r in report.rows if r.outcome == "match"]
    assert report.number_words and match.id in report.required_ticks


def test_a_number_with_a_half_in_words_is_not_read():
    report = check_numbers("סלון 4 וחצי על 4", HEBREW)
    assert not any(r.outcome == "match" for r in report.rows)


@pytest.mark.parametrize("text", [
    "living room 12x15 feet", "living room 12 x 15 ft", "living room 12' x 15'",
    "סלון 12 על 15 רגל", "living room 4 inches wide",
])
def test_units_that_are_not_converted_block(text):
    described = plan([("Living", 12000, 15000), ("סלון", 12000, 15000)])
    assert [r.outcome for r in check_numbers(text, described).blocking] == ["unit_unclear"]


@pytest.mark.parametrize("text", [
    "living room 4 by 5 centimetres", "סלון 4 על 5 סנטימטר", "living room 4 x 5 millimeters",
])
def test_spelled_out_units_are_converted(text):
    described = plan([("Living", 4000, 5000), ("סלון", 4000, 5000)])
    row, = check_numbers(text, described).blocking
    assert row.outcome == "mismatch"


@pytest.mark.parametrize("text", ["סלון 4.5 על 4 מטבח ושירותים", 'סלון 4.5 על 4 עם ממ"ד'])
def test_a_room_that_was_named_and_is_missing_needs_a_tick(text):
    report = check_numbers(text, plan([("סלון", 4500, 4000)]))
    assert any(r.note == "room_not_in_plan" for r in report.rows) and report.required_ticks


def test_a_window_that_was_named_and_is_missing_needs_a_tick():
    report = check_numbers("סלון 4.5 על 4 עם חלון", plan([("סלון", 4500, 4000)]))
    assert [r.note for r in report.rows if r.id in report.required_ticks] == ["not_in_plan"]


@pytest.mark.parametrize("corners", [
    [(0, 0), (4000, 0), (0, 5000)], [(0, 0), (4000, 0), (4000, 5000), (4000, 5000)],
])
def test_a_room_that_is_not_a_rectangle_never_matches_by_its_box(corners):
    described = plan([("Living", 4000, 5000)])
    described["rooms"][0]["floor_polygon"] = [{"x": x, "y": y} for x, y in corners]
    assert asked("living room 4 x 5", described) == [("size", "unbound", "Living")]


@pytest.mark.parametrize("text", [
    "living room with a window 2 m from the corner", "סלון עם דלת במרחק 1 מטר מהפינה",
])
def test_a_distance_is_not_an_opening_width(text):
    described = plan([("Living", 4000, 5000), ("סלון", 4000, 5000)],
                     [(0, 1000), (1, 1000)], [(0, 2000)])
    assert [r[:2] for r in asked(text, described)] == [("number", "unbound")]


def test_one_door_does_not_answer_two_requests():
    described = plan([("Living", 4000, 5000)], [(0, 900)])
    assert [r[1] for r in asked("living room, front door 90 cm, back door 90 cm", described)] \
        == ["match", "unbound"]


@pytest.mark.parametrize("text", [
    "מטבח 3 על 3 ליד סלון 4 על 5", "living room 4x5 next to a 3x3 kitchen",
    "סלון ליד מטבח 3 על 3, הסלון 4 על 5", "דירה 8 על 10 עם סלון 4 על 5",
    "a 10x8 house with living room 4x5", "change the living room from 3x3 to 4x5",
])
def test_a_correct_plan_is_not_blocked(text):
    described = plan([("Living", 4000, 5000), ("Kitchen", 3000, 3000), ("סלון", 4000, 5000),
                      ("מטבח", 3000, 3000)])
    assert not check_numbers(text, described).blocking


@pytest.mark.parametrize("text, first, second", [
    ("2 חדרי שינה 3 על 3", "חדר שינה 1", "חדר שינה 2"),
    ("2 bedrooms 3x3 each", "Bedroom 1", "Bedroom 2"),
])
def test_numbered_rooms_answer_to_their_name(text, first, second):
    described = plan([(first, 3000, 3000), (second, 3000, 3000)])
    assert [r[1:] for r in asked(text, described) if r[0] == "size"] \
        == [("match", first), ("match", second)]


@pytest.mark.parametrize("text", [
    "living room 4 wide 5 long", "living room with a width of 4 and a depth of 5",
])
def test_width_and_depth_words_on_either_side(text):
    assert asked(text, plan([("Living", 4000, 5000)])) == [("side", "match", "Living")] * 2


def test_a_window_asked_of_two_rooms_is_checked_in_both():
    described = plan([("מטבח", 3000, 3000), ("סלון", 4000, 5000)], (), [(0, 1200), (1, 600)])
    assert asked('במטבח ובסלון חלון 120 ס"מ', described) \
        == [("opening", "match", "מטבח"), ("opening", "mismatch", "סלון")]


def test_more_number_words():
    assert check_numbers("living room sixty by forty", ENGLISH).number_words


@pytest.mark.parametrize("text", [
    "סלון 4x5 וממד", "סלון 4x5 ושרותים", "סלון 4x5 ומזווה", "סלון 4x5 ופינת עבודה",
    "living room 4x5 and a pantry", "living room 4x5 and a hallway",
    "living room 4x5 and a guest room", "סלון 4x5 וחדר אורחים",
])
def test_an_extra_room_without_a_size_is_not_dropped(text):
    report = check_numbers(text, plan([("Living", 4000, 5000), ("סלון", 4000, 5000)][
        slice(1, 2) if "סלון" in text else slice(0, 1)]))
    assert report.required_ticks or report.blocking


def test_another_room_of_a_kind_needs_a_tick():
    report = check_numbers("a bedroom 3x3 and another bedroom", plan([("Bedroom", 3000, 3000)]))
    assert report.required_ticks


@pytest.mark.parametrize("text", ["living room 12x15 in", "סלון 4 על 5 סמ"])
def test_other_unit_spellings_are_not_read_as_metres(text):
    described = plan([("Living", 12000, 15000)] if "living" in text else [("סלון", 4000, 5000)])
    assert check_numbers(text, described).blocking


@pytest.mark.parametrize("text, name", [
    ('סלון "4x5"', "סלון"), ("living room '4x5'", "Living"),
    ("living room 4m 50cm by 5m", "Living"),
])
def test_quoted_and_compound_sizes(text, name):
    width = 4500 if "50cm" in text else 4000
    assert not check_numbers(text, plan([(name, width, 5000)])).blocking


@pytest.mark.parametrize("text, rooms", [
    ("living room 4x5 with a 120 cm window facing the garage",
     [("Living", 4000, 5000), ("Garage", 3000, 5000)]),
    ('סלון 4x5, מרפסת 3x2. חלון 120 ס"מ בסלון שפונה למרפסת',
     [("סלון", 4000, 5000), ("מרפסת", 3000, 2000)]),
])
def test_a_room_a_window_faces_is_not_asked_for_that_window(text, rooms):
    assert not check_numbers(text, plan(rooms, (), [(0, 1200)])).blocking


@pytest.mark.parametrize("text", [
    "living room 4x5, window 2m and 90cm door", 'סלון 4 על 5 מטר ו 90 ס"מ רוחב דלת',
    "living room 4x5 m and 90 cm door",
])
def test_a_size_in_cm_that_belongs_to_the_next_item_is_not_joined(text):
    name = "סלון" if "סלון" in text else "Living"
    report = check_numbers(text, plan([(name, 4000, 5000)], [(0, 900)], [(0, 2000)]))
    assert not report.blocking
