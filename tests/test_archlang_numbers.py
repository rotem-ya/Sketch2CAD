"""The number guard: sizes the user asked for against what the plan holds."""

import time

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


def count_rows(text, *labels):
    report = check_numbers(text, plan([(label, 3000, 3000) for label in labels]))
    return report, [(r.outcome, r.expected, r.actual) for r in report.rows if r.kind == "count"]


@pytest.mark.parametrize("text, labels", [
    ("2 חדרי שינה 3x3, מטבח 3x3", ("חדר שינה", "מטבח")),
    ("3 חדרי שינה 3x3, סלון 3x3", ("חדר שינה 1", "חדר שינה 2", "סלון")),
    ("2 bedrooms 3x3, kitchen 3x3", ("Bedroom", "Kitchen")),
    ("2 חדרי רחצה, מטבח", ("חדר רחצה", "מטבח")),
    ("2 מרפסות 3x3, סלון", ("מרפסת", "סלון")),
    ("2 bathrooms, kitchen", ("Bathroom", "Kitchen")),
    ("1 bedroom and 2 small bedrooms", ("Kitchen",)),
])
def test_rooms_of_a_type_are_counted_not_all_rooms(text, labels):
    report, rows = count_rows(text, *labels)
    assert [r for r in report.blocking if r.kind == "count"] and "match" not in [r[0] for r in rows]


@pytest.mark.parametrize("text, labels, number", [
    ("2 חדרי שינה, מטבח", ("חדר שינה 1", "חדר שינה 2", "מטבח"), 2),
    ("2 bedrooms, kitchen", ("Bedroom 1", "Bedroom 2", "Kitchen"), 2),
    ("2 מרפסות", ("מרפסת", "מרפסת"), 2),
    ("3 חדרים", ("חדר 1", "חדר 2", "חדר 3"), 3),
])
def test_the_right_number_of_rooms_matches(text, labels, number):
    assert count_rows(text, *labels)[1] == [("match", (float(number),), (float(number),))]


@pytest.mark.parametrize("text, labels", [
    ("2 חדרי שינה", ("חדר שינה", "חדר הורים")),
    ("2 bedrooms", ("Bedroom", "Kids room")),
    ("2 חדרי שינה 3x3 וחדר שינה 3x3", ("חדר שינה", "חדר שינה", "חדר שינה")),
    ("2 חדרים, מטבח 3x3", ("חדר", "מטבח")),
    ("לפחות 2 חדרי שינה", ("חדר שינה", "חדר שינה", "חדר שינה")),
    ("2 more bedrooms", ("Bedroom", "Bedroom", "Bedroom")),
])
def test_a_count_that_may_mean_something_else_needs_a_tick(text, labels):
    report, rows = count_rows(text, *labels)
    assert rows and {r[0] for r in rows} == {"unbound"}
    assert not [r for r in report.blocking if r.kind == "count"]


@pytest.mark.parametrize("text", ["סלון .5 על 4", "living room .5 x 4 m"])
def test_a_leading_dot_decimal_is_read(text):
    name = "סלון" if "סלון" in text else "Living"
    row, = check_numbers(text, plan([(name, 500, 4000)])).rows
    assert (row.outcome, row.expected) == ("match", (500.0, 4000.0))


@pytest.mark.parametrize("text", [
    "סלון לפחות 3x3", "סלון בגודל מינימלי של 3 על 3", "לפחות סלון 3x3", "סלון 3x3 לפחות",
    "סלון מעל 3x3", "living room at least 3x3", "at least a 3x3 living room",
    "living room 3x3 or more", "living room at least 9 sqm",
    "סלון ברוחב לפחות 3", "living room with a door at least 90 cm",
])
@pytest.mark.parametrize("side", [3000, 4000])
def test_a_limit_is_for_the_user_to_judge(text, side):
    name = "סלון" if "סלון" in text else "Living"
    report = check_numbers(text, plan([(name, side, side)], [(0, 900)]))
    outcomes = {r.outcome for r in report.rows if r.note == "limit"}
    assert outcomes == {"unbound"} and not report.blocking


@pytest.mark.parametrize("text, labels", [
    ("master bedroom 4x4 and 2 bedrooms 3x3", ("Master bedroom", "Bedroom")),
    ("a bedroom 3x3 plus 2 bedrooms 3x3", ("Bedroom", "Bedroom")),
    ("2 bedrooms 3x3 upstairs, 2 bedrooms 3x3 downstairs", ("Bedroom", "Bedroom")),
    ("2 חדרי שינה 3x3, ועוד 2 חדרי שינה 3x3", ("חדר שינה", "חדר שינה")),
    ("2 bedrooms 3x3, bedroom bathroom 3x3", ("Bedroom", "Bedroom bathroom")),
    ("2 kitchens 3x3, kitchen pantry 3x3", ("Kitchen", "Kitchen pantry")),
    ("2 offices 3x3, office storage 3x3", ("Office", "Office storage")),
    ("2 חדרי שינה 3x3, ארונות חדר שינה 3x3", ("חדר שינה", "ארונות חדר שינה")),
])
def test_a_repeated_count_or_a_compound_label_is_never_a_match(text, labels):
    rows = count_rows(text, *labels)[1]
    assert rows and "match" not in {r[0] for r in rows}


@pytest.mark.parametrize("text, labels", [
    ("2 חדרי שירותים", ("שירותים", "שירותים")),
    ("2 חדרי מקלחת", ("מקלחת", "מקלחת")),
    ("2 חדרי כביסה", ("כביסה", "כביסה")),
    ("2 חדרי עבודה", ("משרד", "משרד")),
    ("2 חדרי שינה", ("חדר שינה1", "חדר שינה2")),
    ("2 bedrooms", ("Bedroom1", "Bedroom_2")),
    ("2 bedrooms", ("BR1", "BR2")),
    ('3 חדרי שינה כולל ממ"ד', ("חדר שינה", "חדר שינה", 'ממ"ד')),
])
def test_a_correct_plan_is_not_blocked_over_a_room_label(text, labels):
    report = count_rows(text, *labels)[0]
    assert not [r for r in report.blocking if r.kind == "count"]


@pytest.mark.parametrize("text, side", [
    ("living room 3x3 minimum noise", 4000),
    ("living room 3x3 or more windows", 4000),
    ("living room 3x3 at least one window", 4000),
    ("סלון 3x3 לפחות חלון אחד", 4000),
    ("living room at least 3x3", 2000),
    ("סלון לפחות 3x3", 2000),
    ("living room up to 3x3", 4000),
])
def test_a_plan_on_the_wrong_side_of_a_limit_is_blocked(text, side):
    name = "סלון" if "סלון" in text else "Living"
    report = check_numbers(text, plan([(name, side, side)]))
    assert [r for r in report.blocking if r.kind == "size"]


def test_a_long_run_of_spaces_is_not_slow():
    start = time.monotonic()
    check_numbers("2 " + " " * 100_000 + "x", plan([("Living", 3000, 3000)]))
    assert time.monotonic() - start < 5


@pytest.mark.parametrize("text", ["living room up to 3x3 m", "living room 3x3 maximum"])
def test_a_room_inside_an_upper_limit_needs_a_tick(text):
    report = check_numbers(text, plan([("Living", 2000, 2000)]))
    assert {r.outcome for r in report.rows if r.note == "limit"} == {"unbound"}
    assert not report.blocking


@pytest.mark.parametrize("text", [
    "זוג חדרי שינה 3x3", "both bedrooms 3x3", "a pair of bedrooms 3x3",
    "שתים חדרי שינה 3x3", "שלשה חדרי שינה 3x3", "ושלשת חדרי השינה 3x3",
    "a couple of bedrooms 3x3",
])
def test_pair_words_never_give_a_silent_match(text):
    report = check_numbers(text, plan([("חדר שינה" if text[0] > "z" else "Bedroom", 3000, 3000)]))
    assert report.rows
    assert report.blocking or {r.id for r in report.rows} <= report.required_ticks


@pytest.mark.parametrize("text", [
    "2 kids bedrooms 3x3", "2 master bedrooms 3x3", "2 bed rooms 3x3",
    "2 children's bedrooms 3x3",
])
def test_a_qualified_count_is_not_read_as_a_length(text):
    report = check_numbers(text, plan([("Bedroom 1", 3000, 3000), ("Bedroom 2", 3000, 3000)]))
    assert not report.blocking
    counts = [r for r in report.rows if r.kind == "count"]
    assert counts and all(r.id in report.required_ticks or r.outcome == "match" for r in counts)


def test_an_en_suite_count_is_for_the_user():
    report = check_numbers("2 en-suite bathrooms", plan([("Bathroom", 2000, 2000)]))
    assert not report.blocking
    assert any(r.kind == "count" and r.outcome == "unbound" for r in report.rows)


# --- every opening named, and each width on the opening it is written for ---------

def living(doors=(), windows=()):
    return plan([("סלון", 4000, 3000)], [(0, w) for w in doors], [(0, w) for w in windows])


def ticked(report, note="not_in_plan"):
    return sorted(r.asked for r in report.rows if r.note == note and r.id in report.required_ticks)


def widths(report):
    return [(r.outcome, r.expected, r.actual) for r in report.rows
            if r.kind == "opening" and r.expected]


@pytest.mark.parametrize("text", [
    "סלון 4 על 3 מטר עם דלת וחלון", "סלון 4 על 3 מטר עם חלון ודלת",
])
def test_every_missing_opening_is_listed(text):
    assert ticked(check_numbers(text, living())) == ["door", "window"]


@pytest.mark.parametrize("text", [
    "סלון 4 על 3 מטר, דלת ברוחב 90 ס\"מ, וחלון", "סלון 4 על 3 מטר, דלת ברוחב 90 ס\"מ וחלון",
    "סלון 4 על 3 מטר, door 90cm, plus window", "door 90cm, plus window",
    "סלון 4 על 3 מטר, דלת ברוחב 90 ס\"מ ועוד חלון", "סלון 4 על 3 מטר, דלת 90 ס\"מ + חלון",
])
def test_a_missing_window_beside_a_sized_door_is_never_silent(text):
    report = check_numbers(text, living([900]))
    assert "window" in ticked(report)
    assert not any(r.outcome == "mismatch" for r in report.rows if r.kind == "opening")


@pytest.mark.parametrize("text", [
    "סלון 4 על 3 מטר, דלת ברוחב 90 ס\"מ וחלון", "סלון 4 על 3 מטר, דלת ברוחב 90 ס\"מ והחלון",
    "סלון 4 על 3 מטר, דלת ברוחב 90 ס\"מ וגם חלון",
])
def test_a_width_before_and_a_window_belongs_to_the_door(text):
    correct = check_numbers(text, living([900], [1500]))
    assert widths(correct) == [("match", (900,), (900,))] and not correct.blocking
    wrong = check_numbers(text, living([800], [900]))
    assert widths(wrong) == [("mismatch", (900,), (800,))]


def test_a_width_before_and_a_door_belongs_to_the_window():
    report = check_numbers("סלון 4 על 3, חלון ברוחב 120 ס\"מ ודלת", living([1200], [1500]))
    assert widths(report) == [("mismatch", (1200,), (1500,))]


@pytest.mark.parametrize("text", [
    "סלון 4 על 3, דלת 90 ס\"מ חלון", "4x3, door 90cm window",
])
def test_a_width_between_two_openings_needs_a_tick(text):
    for described in (living([900], [1500]), living([800], [900])):
        report = check_numbers(text, described)
        row, = [r for r in report.rows if r.kind == "opening" and r.expected]
        assert (row.outcome, row.note) == ("unbound", "which_opening")
        assert row.id in report.required_ticks


def test_a_width_between_two_openings_that_neither_has_blocks():
    report = check_numbers("סלון 4 על 3, דלת 90 ס\"מ חלון", living([800], [1500]))
    assert [r.outcome for r in report.blocking] == ["mismatch"]


def test_after_an_ambiguous_width_the_next_one_is_the_windows():
    report = check_numbers("סלון 4 על 3, דלת 90 ס\"מ חלון 120 ס\"מ", living([900], [1200]))
    assert widths(report)[1] == ("match", (1200,), (1200,))


def test_a_width_written_before_its_noun_still_binds_to_it():
    report = check_numbers("סלון 4 על 3, 90 ס\"מ דלת ו 120 ס\"מ חלון", living([900], [1200]))
    assert [w[0] for w in widths(report)] == ["match", "match"] and not report.blocking


@pytest.mark.parametrize("text", [
    "סלון 4 על 3 עם דלת בצפון ודלת בדרום", "living room 4x3 with a door and another door",
    "סלון 4 על 3, דלת 90 ס\"מ, ועוד דלת",
])
def test_a_second_door_that_the_plan_does_not_have_needs_a_tick(text):
    report = check_numbers(text, living([900]))
    assert any(r.note == "fewer_in_plan" and r.id in report.required_ticks for r in report.rows)


@pytest.mark.parametrize("text", [
    "סלון 4 על 3 עם דלת, הדלת ברוחב 90 ס\"מ", "living room 4x3 with a door, the door 90 cm",
])
def test_the_same_door_mentioned_again_is_not_a_second_one(text):
    assert not [r for r in check_numbers(text, living([900])).rows if r.note == "fewer_in_plan"]


def test_a_window_asked_for_in_the_second_room_is_looked_for_there():
    two = plan([("סלון", 4000, 3000), ("מטבח", 3000, 3000)], [(0, 900)], [(0, 1200)])
    report = check_numbers("דלת בסלון וחלון במטבח", two)
    assert [(r.asked, r.room) for r in report.rows
            if r.note == "not_in_plan" and r.id in report.required_ticks] == [("window", "מטבח")]


def test_each_width_is_checked_in_its_openings_room():
    two = plan([("סלון", 4000, 3000), ("מטבח", 3000, 3000)], [(0, 900)], [(1, 1200)])
    report = check_numbers("דלת 90 ס\"מ בסלון וחלון 120 ס\"מ במטבח", two)
    assert [o for o, _, _ in widths(report)] == ["match", "match"]
