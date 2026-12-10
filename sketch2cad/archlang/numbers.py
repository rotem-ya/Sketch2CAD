"""Number guard: do the sizes the user asked for appear in the compiled plan?

Deterministic (no model). Sizes are read from the user's words, tied to a room
and a side, converted to millimetres and compared with the compiler's
``describe --json`` of the source that produced the DXF. A plan that compiles can
still be wrong; whatever cannot be checked here is left for the user to tick.

Outcomes of a row: ``match``; ``mismatch`` (blocks); ``unit_unclear`` (blocks,
cannot be ticked); ``swapped``, ``assumed`` and ``unbound`` (need a tick).
"""

from __future__ import annotations

import re
from dataclasses import dataclass, replace

TOLERANCE_MM = 1.0
AREA_TOLERANCE_M2 = 0.05
MAX_UNITLESS_METRES = 50  # a larger number without a unit is "unit unclear"

BLOCKING = frozenset({"mismatch", "unit_unclear"})
NEEDS_TICK = frozenset({"swapped", "assumed", "unbound"})


@dataclass(frozen=True)
class Row:
    id: str
    kind: str  # size, side, length, area, opening, count, number
    outcome: str
    room: str = ""  # the plan's label, when the row is tied to a room
    asked: str = ""  # the user's own words
    expected: tuple[float, ...] = ()  # millimetres, m² for areas, a count for counts
    actual: tuple[float, ...] = ()
    note: str = ""  # unit_assumed, room_not_in_plan, not_in_plan, one_more_room, limit


@dataclass(frozen=True)
class Report:
    rows: tuple[Row, ...]
    number_words: bool = False  # sizes written in words: not read, so tick every row

    @property
    def blocking(self) -> tuple[Row, ...]:
        return tuple(r for r in self.rows if r.outcome in BLOCKING)

    @property
    def required_ticks(self) -> frozenset[str]:
        return frozenset(r.id for r in self.rows if r.outcome not in BLOCKING
                         and (self.number_words or r.outcome in NEEDS_TICK))


# --- words -------------------------------------------------------------------

_PREFIXES = "והבלשמכ"
_NUMBER_WORDS = frozenset(
    "אחד אחת שניים שתיים שנים שני שתי שלושה שלוש ארבעה ארבע חמישה חמש חמשה שישה שש ששה "
    "שבעה שבע שמונה תשעה תשע עשרה עשר עשרים שלושים ארבעים חמישים שישים שבעים שמונים "
    "תשעים מאה מאתיים חצי רבע שליש וחצי ורבע two three four five six seven eight nine "
    "ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen "
    "twenty thirty half quarter one forty fifty sixty seventy eighty ninety hundred thousand "
    "שלושת ארבעת חמשת ששת שבעת שמונת תשעת עשרת מאות אלף אלפיים "
    "שתים שלשה שלשת ששה ששת חמשה חמשת זוג זוגות שניהם שתיהם שתיהן שניהן "
    "both pair couple".split())

#: room words the user may use, beyond the labels of the plan
_GENERIC_ROOMS = (
    "חדר שינה", "חדר רחצה", "חדר אמבטיה", "חדר ילדים", "חדר הורים", "חדר עבודה",
    "חדר ארונות", "חדר שירות", "פינת אוכל", "סלון", "מטבח", "שירותים", "מקלחת",
    "אמבטיה", 'ממ"ד', "מרפסת", "משרד", "מחסן", "מסדרון", "מבואה", "חדר",
    "חניה", "מוסך", "garage",
    'ממד', "שרותים", "מזווה", "פינת עבודה", "חדר אורחים", "מרתף", "גינה",
    "pantry", "hallway", "guest room", "basement", "closet", "dressing room",
    "family room", "laundry room", "nursery", "shower",
    "living room", "dining room", "bedroom", "bathroom", "toilet", "wc", "kitchen",
    "office", "storage", "hall", "corridor", "balcony", "study", "laundry", "room",
)
_PLURALS = {"חדרי": "חדר", "חדרים": "חדר", "משרדים": "משרד", "מחסנים": "מחסן",
            "מרפסות": "מרפסת"}
#: too vague to say which room is meant
_ANY_ROOM = (("room",), ("חדר",))
#: after one of these, a room only says where something else is
_POSITIONAL = frozenset("מתחת מעל מימין משמאל ליד צמוד צמודה מאחורי מול אחרי "
                        "פונה שפונה הפונה לכיוון "
                        "of below above under beside behind to facing overlooking toward towards"
                        .split())
#: "another bedroom": one more than was already asked for
_ANOTHER_RE = re.compile(rf"(?<![\w])(?:another|a second|an additional)\s+[a-z]+(?: room)?|"
                         rf"(?<![\w])(?:עוד|ועוד)\s+(?:חדר(?: [א-ת]+)?|[א-ת]+)|"
                         rf"[א-ת]+\s+(?:נוסף|נוספת)(?![א-ת])", re.IGNORECASE)

_OPENING = (rf"(?<![\w])(?:[{_PREFIXES}]{{0,2}}(?P<he>דלתות|דלת|חלונות|חלון|פתחים|פתח)"
            rf"|(?P<en>doors?|windows?|openings?))(?![\w])")
_OPENING_RE = re.compile(_OPENING, re.IGNORECASE)
_OPENING_KINDS = {"דלת": "door", "דלתות": "door", "חלון": "window", "חלונות": "window",
                  "פתח": "opening", "פתחים": "opening"}
_SINGULAR = frozenset({"דלת", "חלון", "פתח", "door", "window", "opening"})
#: between a noun and a number: the number goes with what comes after
_JOINED_RE = re.compile(r"(?<![\w])(?:and|plus|with|also|then|ו|וגם|ועוד|וכן|עם|ועם)(?![\w])|[+&]",
                        re.IGNORECASE)

_NUM = r"(?<![\d.A-WYZa-wyz_])\d+(?:\.\d+)?(?![\d])"  # "4500x4000": x joins a pair
#: units that are not converted: a size in one of them is "unit unclear"
_FOREIGN = (r'(?:אינץ\'?|אינצ\'ים|רגליים|רגל(?![א-ת])|\'|"|'
            r"(?:feet|foot|ft|inch(?:es)?|yards?|yd)(?![A-Za-z]))")
_UNIT = (r'(?:in(?=\s*(?:$|[,.;\n]))|סמ(?![א-ת])|מ"מ|ס"מ|מילימטרים|מילימטר|מילים(?![א-ת])|סנטימטרים|סנטימטר|סנטים(?![א-ת])|'
         r'מטרים|מטר|מ\'|מ(?![א-ת"\'])|'
         r"(?:mm|cm|(?:milli|centi)?(?:meters?|metres?)|m)(?![A-Za-z0-9²])|" + _FOREIGN + ")")
_AREA = (r'(?:מ"ר|מטרים רבועים|מטר רבוע|(?:sqm|sq\.? ?m|m2|m²|square met(?:er|re)s?)'
         r"(?![A-Za-z]))")
_AREA_RE = re.compile(rf"(?P<n>{_NUM})\s*{_AREA}", re.IGNORECASE)
_PAIR_RE = re.compile(
    rf"(?P<a>{_NUM})\s*(?P<ua>{_UNIT})?\s*(?:x|×|\*|על(?![א-ת])|by(?![A-Za-z]))\s*"
    rf"(?P<b>{_NUM})(?:\s*(?P<ub>{_UNIT}))?", re.IGNORECASE)
#: a counted kind of room: how the user writes it, the singular wherever it
#: appears, the plan's names for it, and names that may or may not be one
_ROOM_KINDS = (
    (r"bed[\s\-]?rooms", r"bed[\s\-]?room", ("bedroom", "br", "חדר שינה"),
     ("חדר הורים", "חדר ילדים", "חדר אורחים", "kids room", "guest room", "nursery",
      'ממ"ד', "mamad", "safe room")),
    ("bathrooms", "bathroom", ("bathroom",), ("shower", "toilet", "wc")),
    ("toilets", "toilet", ("toilet", "wc"), ("bathroom",)),
    ("kitchens", "kitchen", ("kitchen",), ()),
    ("balconies", "balcon", ("balcony",), ()),
    ("offices", "office", ("office",), ("study",)),
    ("studies", "stud(?:y|ies)", ("study",), ("office",)),
    ("garages", "garage", ("garage",), ()),
    (r"living\s+rooms", r"living\s+room", ("living",), ()),
    ("שירותים", "שירותים", ("שירותים", "שרותים"), ("חדר רחצה", "חדר אמבטיה")),
    ("שרותים", "שרותים", ("שירותים", "שרותים"), ("חדר רחצה", "חדר אמבטיה")),
    ("סלונים", "סלון", ("סלון",), ()),
    ("מטבחים", "מטבח", ("מטבח",), ()),
    ("מרפסות", "מרפס", ("מרפסת",), ()),
    ("משרדים", "משרד", ("משרד",), ("חדר עבודה",)),
    ("מחסנים", "מחסן", ("מחסן",), ()),
    ("מקלחות", "מקלח", ("מקלחת",), ("חדר רחצה", "אמבטיה")),
    ("אמבטיות", "אמבטי", ("אמבטיה",), ("חדר רחצה", "חדר אמבטיה", "מקלחת")),
)
#: "חדרי X": names that are X, and names that may be
_HEBREW_ROOMS = {
    "שינה": (("חדר שינה", "bedroom", "br"), ("חדר הורים", "חדר ילדים", "חדר אורחים", 'ממ"ד')),
    "רחצה": (("חדר רחצה", "חדר אמבטיה"), ("אמבטיה", "מקלחת", "שירותים")),
    "אמבטיה": (("חדר אמבטיה", "חדר רחצה"), ("אמבטיה", "מקלחת")),
    "עבודה": (("חדר עבודה",), ("משרד",)),
    "ילדים": (("חדר ילדים",), ("חדר שינה",)),
    "הורים": (("חדר הורים",), ("חדר שינה",)),
}
#: words that do not change what kind of room a label names
_QUALIFIERS = frozenset(
    "master main small large big second first front back upper lower kids kid children guest "
    "north south east west a b c d ראשי ראשית קטן קטנה גדול גדולה עליון תחתון א ב ג ד".split())
_COUNT_RE = re.compile(
    rf"(?P<n>{_NUM})\s*(?:(?P<extra>more|additional|other)\s+"
    r"|(?:small|large|big|separate|identical)\s+"
    # a subset of the type ("2 kids bedrooms"): the user judges the count
    r"|(?P<subset>kids'?|children'?s?|master|guest|main|en[\s\-]?suite)\s+)?"
    rf"(?P<what>דלתות|חלונות|פתחים|חדרי[\s\-־]+(?P<type>[א-ת]+)|חדרי|חדרים|"
    + "|".join(kind[0] for kind in _ROOM_KINDS)
    + r"|(?:doors|windows|openings|rooms)(?![A-Za-z]))(?![א-ת])", re.IGNORECASE)
_EXTRA_AFTER = re.compile(r"^\s*(?:נוספים|נוספות|אחרים|אחרות)(?![א-ת])")
#: "at least 3x3": a limit, not the size itself
_LIMIT_BEFORE = re.compile(
    r"(?<![\w])(?:[ו]?(?:לפחות|לכל הפחות|לכל היותר|מינימום|מקסימום|מינימלית?|מקסימלית?|מעל|עד|"
    r"(?:לא )?(?:יותר|פחות) מ)|at least|at most|minimum|maximum|min\.?|max\.?|over|"
    r"(?:no )?(?:more|less) than|up to)(?:\s+(?:של|of))?\s*[:=]?(?:\s+(?:a|an|the))?\s*$",
    re.IGNORECASE)
_LIMIT_AFTER = re.compile(
    rf"^\s*(?:(?:{_UNIT})(?![\w])\s*)?(?:לפחות|לכל הפחות|לכל היותר|מינימום|מקסימום|ומעלה|"
    r"at least|minimum|maximum|or more|or larger|or bigger)(?=\s*(?:$|[).:]))", re.IGNORECASE)
_AT_MOST = re.compile(r"היותר|מקסימ|עד|לא יותר|פחות מ(?<!לא פחות מ)|at most|max|up to|"
                      r"(?<!no )less than|no more than")
_SINGLE_RE = re.compile(rf"(?P<n>{_NUM})(?:\s*(?P<u>{_UNIT}))?", re.IGNORECASE)
_WIDTH = r"(?:רוחבו|רוחבה|רוחב|width|wide)"
_DEPTH = r"(?:אורכו|אורכה|אורך|עומקו|עומקה|עומק|depth|deep|length|long)"
_SIDE_BEFORE = re.compile(rf"(?:(?P<w>{_WIDTH})|(?P<d>{_DEPTH}))(?:\s+(?:של|of|is))?\s*[:=]?\s*$",
                          re.IGNORECASE)
_SIDE_AFTER = re.compile(rf"^\s*(?:(?P<w>wide|in width|רוחב)|(?P<d>deep|long|in depth|אורך|עומק))"
                         r"(?![\w])", re.IGNORECASE)


#: the size of the whole dwelling, or a size that is being replaced, is no room's size
_NOT_A_ROOM_BEFORE = re.compile(
    rf"(?<![\w])(?:[{_PREFIXES}]{{0,2}}(?:דירה|דירת|בית|מגרש|יחידה)|house|apartment|flat|home|plot|"
    r"from|במקום|instead of)(?:\s+(?:של|בגודל|of|is|measuring))?\s*:?\s*$", re.IGNORECASE)
_NOT_A_ROOM_AFTER = re.compile(rf"^\s*(?:{_UNIT}\s*)?(?:house|apartment|flat|home|plot)(?![\w])",
                               re.IGNORECASE)
#: a number next to these says how far something is, not how wide
_DISTANCE_BEFORE = re.compile(r"(?:מרחק|distance|offset)(?:\s+(?:של|of))?\s*:?\s*$", re.IGNORECASE)
_DISTANCE_AFTER = re.compile(r"^\s*(?:(?:from|away|off)(?![\w])|מה?(?:פינה|פינת|קיר|קצה|דלת|חלון|צד)|"
                             r"משמאל|מימין)", re.IGNORECASE)


def _normalize(text: str) -> str:
    text = re.sub("[״”“]", '"', text)
    text = re.sub("[׳’‘`]", "'", text).replace("''", '"')
    text = re.sub(r"(?<=\d),(?=\d{3}(?!\d))", "", text)  # 1,200
    text = re.sub(r"(?<=\d),(?=\d{1,2}(?!\d))", ".", text)  # 4,5
    text = re.sub(r"""(["'])(\s*\d[\d.]*\s*(?:x|×|\*|על|by)\s*\d[\d.]*\s*)\1""",
                  r" \2 ", text)  # a quoted size, not feet or inches
    text = re.sub(r"""(\d+)\s*(?:m(?![a-z])|מטרים|מטר|מ')\s*(?:and |ו-?\s*)?(\d{1,2})\s*(?:cm|ס"מ)(?=\s*(?:$|[,.;
]|(?:x|×|\*|by|על)(?![A-Za-zא-ת])))""",
                  lambda m: f"{int(m[1]) + int(m[2]) / 100:g}m", text)  # 4m 50cm
    text = re.sub(r"(?<=[א-ת])-(?=\.?\d)", " ", text)  # ב-4
    text = re.sub(r"[^\S\n]{2,}", " ", text)  # long runs of spaces make the patterns crawl
    return re.sub(r"(?<![\w.])\.(?=\d)", "0.", text)  # .5


def _clauses(text: str) -> list[str]:
    parts = re.split(r"[;\n!?,]|\.(?!\d)", text)
    found: list[str] = []
    for part in parts:
        # "and" starts a new clause only after a size, so "between A and B" stays whole
        pieces = re.split(r"\s(?=(?:and|וגם)\s)|\s(?=ו(?:חדר|סלון|מטבח|שירותים|מקלחת|אמבטיה|"
                          r"ממ|מרפסת|משרד|מחסן|מסדרון|פינת))", part)
        current = pieces[0]
        for piece in pieces[1:]:
            if re.search(r"\d", current):
                found.append(current)
                current = piece
            else:
                current = f"{current} {piece}"
        found.append(current)
    return [c for c in found if c.strip()]


def _tokens(text: str) -> list[tuple[str, int, int]]:
    return [(m.group().lower(), m.start(), m.end())
            for m in re.finditer(r'[\w]+(?:["\'][\w]+)*', text)]


def _forms(word: str) -> set[str]:
    """The word as written and without Hebrew prefix letters or an English plural s."""
    forms = {word}
    for cut in (1, 2):
        if len(word) - cut >= 2 and all(c in _PREFIXES for c in word[:cut]):
            forms.add(word[cut:])
    forms |= {_PLURALS[f] for f in list(forms) if f in _PLURALS}
    forms |= {f[:-1] for f in list(forms) if f.isascii() and len(f) > 3 and f.endswith("s")}
    return forms


def _name(label: str) -> tuple[str, ...]:
    words = [w for w, _, _ in _tokens(_normalize(label))]
    if len(words) > 1 and words[-1] == "room":  # "living room" is "Living"
        words = words[:-1]
    return tuple(words)


def _same_word(written: str, wanted: str) -> bool:
    forms = _forms(written)
    return wanted in forms or (wanted.startswith("ה") and wanted[1:] in forms)


@dataclass
class _Mention:
    name: tuple[str, ...]
    start: int
    end: int
    reference: bool  # says where something is, not what is being sized
    attached: bool  # follows a preposition, so it may be an opening's place
    plural: bool


def _mentions(clause: str, names: list[tuple[str, ...]]) -> list[_Mention]:
    """Room words of *clause*; the plan's labels and the longest name win."""
    tokens = _tokens(clause)
    found: list[_Mention] = []
    i = 0
    while i < len(tokens):
        best: tuple[int, int, tuple[str, ...]] | None = None
        for rank, name in names_ranked(names):
            words = list(name)
            size = len(words)
            if words[-1:] != ["room"] and i + size < len(tokens) \
                    and tokens[i + size][0] == "room":
                words, size = [*words, "room"], size + 1  # "living room" for "Living"
            for candidate, length in ((words, size), (list(name), len(name))):
                if i + length <= len(tokens) and all(
                        _same_word(tokens[i + k][0], candidate[k]) for k in range(length)):
                    if best is None or (length, rank) > best[:2]:
                        best = (length, rank, name)
                    break
        if best is None:
            i += 1
            continue
        length, _, name = best
        first = tokens[i][0]
        before = [t[0] for t in tokens[max(0, i - 3):i]]
        while before and before[-1] in ("the", "a", "an"):
            before.pop()
        previous = before[-1] if before else ""
        reference = previous in _POSITIONAL or previous.lstrip("ו") in _POSITIONAL
        attached = reference or previous in ("in", "on", "and", "between", "בין") \
            or first[:1] in "לב" or first[:2] in ("ול", "וב", "וה", "מה", "של")
        written = [tokens[i + k][0] for k in range(length)]
        plural = any(w in _PLURALS or (w.isascii() and w.endswith("s")) for w in written)
        found.append(_Mention(name, tokens[i][1], tokens[i + length - 1][2], reference,
                              attached, plural))
        i += length
    return found


def names_ranked(names: list[tuple[str, ...]]) -> list[tuple[int, tuple[str, ...]]]:
    """Plan labels (rank 1) before the general room words (rank 0)."""
    plan = [(1, n) for n in names if n]
    generic = [(0, _name(g)) for g in _GENERIC_ROOMS]
    return plan + [(0, n) for _, n in generic if n not in names]


# --- the check ----------------------------------------------------------------

def _millimetres(value: float, unit: str | None) -> tuple[float | None, str]:
    """(millimetres, note); ``None`` when the unit cannot be told."""
    if unit is None:
        if value > MAX_UNITLESS_METRES:
            return None, ""
        return value * 1000, "unit_assumed"
    unit = unit.lower()
    if unit == "in" or re.fullmatch(_FOREIGN, unit):
        return None, ""
    if unit == "mm" or unit.startswith(('מ"מ', "מילי", "milli")):
        return value, ""
    if unit == "cm" or unit.startswith(('סמ', 'ס"מ', "סנטי", "centi")):
        return value * 10, ""
    return value * 1000, ""


def _near(a: float, b: float) -> bool:
    return abs(a - b) <= TOLERANCE_MM


class _Check:
    def __init__(self, described: dict):
        self.rooms = list(described.get("rooms") or [])
        self.doors = list(described.get("doors") or [])
        self.windows = list(described.get("windows") or [])
        self.openings = list(described.get("openings") or [])
        self.names = [_name(str(r.get("label") or r.get("id") or "")) for r in self.rooms]
        self.rows: list[Row] = []
        self.used: dict[tuple[str, ...], int] = {}  # sized mentions per name
        self.covered: set[tuple[int, str]] = set()  # (room, "w"/"d") the user sized
        self.covered_openings: set[str] = set()
        self.reported: set[tuple[str, str]] = set()  # (kind of opening, room) that has a row
        self.doubted: set[str] = set()  # kinds the user already has to look at

    def add(self, kind: str, outcome: str, **fields) -> None:
        self.rows.append(Row(f"r{len(self.rows)}", kind, outcome, **fields))

    def label(self, index: int) -> str:
        return str(self.rooms[index].get("label") or self.rooms[index].get("id") or "")

    def named(self, name: tuple[str, ...]) -> list[int]:
        """Rooms called *name*; failing that, its numbered ones ("Bedroom 1")."""
        return ([i for i, n in enumerate(self.names) if n == name]
                or [i for i, n in enumerate(self.names) if n[:-1] == name and n[-1].isdigit()])

    def targets(self, mention: _Mention) -> list[int]:
        """The rooms a sized mention speaks of; several rooms of one name go by order."""
        same = self.named(mention.name)
        if len(same) <= 1 or mention.plural:
            return same
        turn = self.used.get(mention.name, 0)
        self.used[mention.name] = turn + 1
        return same[turn:turn + 1]

    def sides(self, index: int) -> tuple[float, float] | None:
        """(width, depth) of a rectangular room."""
        room = self.rooms[index]
        box = room.get("bbox") or {}
        if not box:
            return None
        points = room.get("floor_polygon") or []
        if points:  # exactly the four corners of the box: a triangle is not a rectangle
            corners = {(x, y) for p in points
                       for x in (0, 1) if _near(p["x"], box["x"] + x * box["w"])
                       for y in (0, 1) if _near(p["y"], box["y"] + y * box["h"])}
            if len(points) != 4 or len(corners) != 4:
                return None
        return float(box["w"]), float(box["h"])

    def size(self, kind: str, mention: _Mention | None, asked: str,
             values: list[tuple[float, str | None]], side: str = "",
             unsure: bool = False) -> None:
        """``unsure``: the room is a guess, so a difference is for the user to judge."""
        converted = [_millimetres(v, u) for v, u in values]
        note = "unit_assumed" if any(n for _, n in converted) else ""
        targets = self.targets(mention) if mention else []
        if mention and not targets and mention.name in _ANY_ROOM:  # "a room 4 x 3"
            targets, mention = ([0], mention) if len(self.rooms) == 1 else ([], None)
        room = self.label(targets[0]) if targets else ""
        axes = ("w", "d") if kind == "size" else ((side,) if side else ())
        if any(mm is None for mm, _ in converted):
            self.covered.update((i, a) for i in targets for a in axes or ("w", "d"))
            self.add(kind, "unit_unclear", room=room, asked=asked,
                     expected=tuple(v for v, _ in values))
            return
        expected = tuple(mm for mm, _ in converted)
        if mention is None:
            self.add(kind, "unbound", asked=asked, expected=expected, note=note)
            return
        if not targets:  # the user sized a room the plan does not have
            self.add(kind, "mismatch", room=" ".join(mention.name), asked=asked,
                     expected=expected, note="room_not_in_plan")
            return
        for index in targets:
            sides = self.sides(index)
            actual = sides or ()
            if sides is None:
                outcome = "unbound"
            elif kind == "size":
                self.covered.update((index, a) for a in axes)
                if _near(sides[0], expected[0]) and _near(sides[1], expected[1]):
                    outcome = "match"
                elif _near(sides[0], expected[1]) and _near(sides[1], expected[0]):
                    outcome = "swapped"
                else:
                    outcome = "mismatch"
            elif side:
                self.covered.add((index, side))
                actual = (sides[0 if side == "w" else 1],)
                other = sides[1 if side == "w" else 0]
                outcome = ("match" if _near(actual[0], expected[0])
                           else "swapped" if _near(other, expected[0]) else "mismatch")
            else:  # a length with no side named: it must at least exist
                outcome = "unbound" if any(_near(s, expected[0]) for s in sides) else "mismatch"
            if unsure and outcome == "mismatch":
                outcome = "unbound"
            self.add(kind, outcome, room=self.label(index), asked=asked, expected=expected,
                     actual=actual, note=note)

    def area(self, mention: _Mention | None, asked: str, value: float) -> None:
        targets = self.targets(mention) if mention else []
        if mention and not targets and mention.name in _ANY_ROOM:
            targets, mention = ([0], mention) if len(self.rooms) == 1 else ([], None)
        if mention is None:
            self.add("area", "unbound", asked=asked, expected=(value,))
        elif not targets:
            self.add("area", "mismatch", room=" ".join(mention.name), asked=asked,
                     expected=(value,), note="room_not_in_plan")
        for index in targets:
            actual = float(self.rooms[index].get("area_m2") or 0)
            outcome = "match" if abs(actual - value) <= AREA_TOLERANCE_M2 else "mismatch"
            self.add("area", outcome, room=self.label(index), asked=asked, expected=(value,),
                     actual=(actual,))

    def _openings(self, kind: str, mention: _Mention | None,
                  other: _Mention | None = None) -> tuple[list[dict], str]:
        """The doors, windows or openings of the plan, or of one room of it."""
        found = {"door": self.doors, "window": self.windows, "opening": self.openings}[kind]
        if mention is None:
            return found, ""
        rooms = self.named(mention.name)
        ids = {str(self.rooms[i].get("id")) for i in rooms}
        near = [o for o in found
                if o.get("room") in ids or ids & set(o.get("between") or [])]
        if other is not None and kind != "window":  # "between A and B"
            others = {str(self.rooms[i].get("id")) for i in self.named(other.name)}
            near = [o for o in near if others & set(o.get("between") or [])]
        return near, self.label(rooms[0]) if rooms else " ".join(mention.name)

    def opening(self, kind: str, mention: _Mention | None, asked: str, value: float,
                unit: str | None, other: _Mention | None = None) -> None:
        found, room = self._openings(kind, mention, other)
        mm, note = _millimetres(value, unit)
        self.reported.add((kind, room))
        widths = tuple(float(o.get("width") or 0) for o in found)
        if mm is None:
            self.covered_openings.add(kind)
            self.add("opening", "unit_unclear", room=room, asked=asked, expected=(value,))
            return
        fits = [str(o.get("id")) for o in found if _near(float(o.get("width") or 0), mm)]
        free = [i for i in fits if i not in self.covered_openings]
        # one opening answers one request; asked again, the user says if it is the same one
        outcome = "match" if free else "unbound" if fits else "mismatch"
        if outcome != "match":
            self.doubted.add(kind)
        self.covered_openings.update(free[:1])
        self.add("opening", outcome, room=room, asked=asked, expected=(mm,), actual=widths,
                 note=note)

    def either(self, kinds: tuple[str, str], mention: _Mention | None, asked: str,
               value: float, unit: str | None) -> None:
        """A width written between two openings: the user says whose it is. It blocks
        only when neither of them has it."""
        mm, _ = _millimetres(value, unit)
        found, rooms = zip(*(self._openings(kind, mention) for kind in kinds))
        widths = tuple(float(o.get("width") or 0) for group in found for o in group)
        self.doubted.update(kinds)
        if mm is None:
            self.add("opening", "unit_unclear", room=rooms[0], asked=asked, expected=(value,))
            return
        outcome = "unbound" if any(_near(w, mm) for w in widths) else "mismatch"
        self.add("opening", outcome, room=rooms[0], asked=asked, expected=(mm,), actual=widths,
                 note="which_opening")

    def count(self, what: str, mention: _Mention | None, asked: str, value: float,
              each: bool) -> None:
        """Doors, windows and openings."""
        kind = _OPENING_KINDS.get(what) or what.rstrip("s")
        found, room = self._openings(kind, mention)
        self.reported.add((kind, "" if each else room))
        self.doubted.add(kind)
        if each:
            self.add("count", "unbound", asked=asked, expected=(value,),
                     actual=(float(len(self._openings(kind, None)[0])),))
            return
        outcome = "match" if len(found) == value else "mismatch"
        self.add("count", outcome, room=room, asked=asked, expected=(value,),
                 actual=(float(len(found)),))

    def rooms_named(self, names: tuple[str, ...]) -> tuple[set[int], set[int]]:
        """Rooms that are one of *names* ("Master bedroom 2"), and rooms whose label only
        mentions one ("Kitchen pantry")."""
        sure, mentioned = set(), set()
        for wanted in map(_name, names):
            for index in range(len(self.rooms)):
                # "Bedroom1" and "Bedroom_1" are numbered bedrooms
                name = _name(re.sub(r"(?<=[^\W\d_])(?=\d)|_", " ", self.label(index)))
                for start in range(len(name) - len(wanted) + 1):
                    if all(_same_word(name[start + k], word) for k, word in enumerate(wanted)):
                        rest = name[:start] + name[start + len(wanted):]
                        plain = all(w.isdigit() or w in _QUALIFIERS
                                    or (w.startswith("ה") and w[1:] in _QUALIFIERS) for w in rest)
                        (sure if plain else mentioned).add(index)
        return sure, mentioned - sure

    def room_count(self, match: re.Match, request: str, extra: bool) -> None:
        """"2 bedrooms": the rooms of that type, never all the rooms of the plan."""
        value, asked = float(match["n"]), match.group().strip()
        what, kind = match["what"].lower(), match["type"]
        if not kind and what in ("חדרים", "חדרי", "rooms"):
            # kitchens and the like may or may not be among "3 rooms"
            others = any(re.search(rf"(?<![\w])[{_PREFIXES}]{{0,2}}{re.escape(g)}(?![\w])",
                                   request, re.IGNORECASE)
                         for g in _GENERIC_ROOMS if g not in ("חדר", "room"))
            total = float(len(self.rooms))
            outcome = "match" if total == value and not others and not extra else "unbound"
            self.add("count", outcome, asked=asked, expected=(value,), actual=(total,))
            return
        if kind:
            if kind not in _HEBREW_ROOMS and kind.startswith("ה"):
                kind = kind[1:]
            exact, maybe = _HEBREW_ROOMS.get(kind, ((f"חדר {kind}", kind), ()))
            again = rf"חדרי?[\s\-־]+ה?{kind}"
            label = f"חדר {kind}"
        else:
            _, again, exact, maybe = next(k for k in _ROOM_KINDS
                                          if re.fullmatch(k[0], what, re.IGNORECASE))
            label = exact[0]
        sure, mentioned = self.rooms_named(exact)
        # a bare "חדר 2" may be a bedroom
        plain = {i for i, n in enumerate(self.names)
                 if n[:1] in (("חדר",), ("room",)) and all(w.isdigit() for w in n[1:])}
        maybes = set().union(*self.rooms_named(maybe))
        possible = (mentioned | maybes | (plain if "bedroom" in exact else set())) - sure
        repeated = len(re.findall(again, request, re.IGNORECASE)) > 1  # "…and one more"
        if len(sure) == value and not possible and not extra and not repeated:
            outcome = "match"
        elif extra or len(sure) <= value <= len(sure) + len(possible) \
                or (repeated and len(sure) > value):
            outcome = "unbound"
        else:
            outcome = "mismatch"
        self.add("count", outcome, room=label, asked=asked, expected=(value,),
                 actual=(float(len(sure)),))

    def limit(self, since: int, word: str) -> None:
        """The rows from *since* come from "at least ..." and the like. A plan on the
        wrong side of the limit stays a mismatch; anything else is for the user."""
        most = bool(_AT_MOST.search(word))
        for i in range(since, len(self.rows)):
            row = self.rows[i]
            if row.outcome == "mismatch" and row.actual and row.expected:
                asked, got = sorted(row.expected), sorted(row.actual)
                if len(asked) != len(got):
                    asked, got = [asked[0]], [got[0] if most else got[-1]]
                if any(g > a if most else g < a for a, g in zip(asked, got)):
                    continue
            if row.outcome != "unit_unclear" and row.note != "room_not_in_plan":
                self.rows[i] = replace(row, outcome="unbound", note="limit")

    def missing(self, rooms: list[_Mention], openings: list[tuple[str, _Mention | None]]) -> None:
        """Rooms and openings the user named that the plan does not have."""
        seen = {row.room for row in self.rows}
        for mention in rooms:
            name = " ".join(mention.name)
            if mention.name not in _ANY_ROOM and not self.named(mention.name) and name not in seen:
                seen.add(name)
                self.add("room", "unbound", room=name, asked=name, note="room_not_in_plan")
        for kind, mention in openings:
            found, room = self._openings(kind, mention)
            # only a row about this very kind of opening speaks for it
            if not found and (kind, room) not in seen and (kind, room) not in self.reported:
                seen.add((kind, room))
                self.add("opening", "unbound", room=room, asked=kind, note="not_in_plan")

    def fewer(self, text: str) -> None:
        """"a door here and a door there": named more often than the plan has it. A noun
        with "the" or a preposition speaks of one already named."""
        named: dict[str, int] = {}
        for m in _OPENING_RE.finditer(text):
            word = (m.group("he") or m.group("en")).lower()
            again = m.group()[:-len(word)] not in ("", "ו") if m.group("he") else \
                re.search(r"(?<![\w])(?:the|that|this|its)\s+$", text[:m.start()], re.IGNORECASE)
            if word in _SINGULAR and not again:
                kind = _OPENING_KINDS.get(word, word)
                named[kind] = named.get(kind, 0) + 1
        for kind, times in named.items():
            found, _ = self._openings(kind, None)
            if 0 < len(found) < times and kind not in self.doubted:
                self.add("opening", "unbound", asked=kind, note="fewer_in_plan")

    def assumed(self) -> None:
        """What the plan sizes although the user never did."""
        for index in range(len(self.rooms)):
            missing = [a for a in ("w", "d") if (index, a) not in self.covered]
            sides = self.sides(index)
            if missing:
                actual = () if sides is None else tuple(
                    sides[0 if a == "w" else 1] for a in missing)
                self.add("size" if len(missing) == 2 else "side", "assumed",
                         room=self.label(index), actual=actual)
        for kind, found in (("door", [*self.doors]), ("window", self.windows),
                            ("opening", self.openings)):
            if kind in self.covered_openings:
                continue
            widths = tuple(float(o.get("width") or 0) for o in found
                           if str(o.get("id")) not in self.covered_openings)
            if widths:
                self.add("opening", "assumed", asked=kind, actual=widths)


def _subject(mentions: list[_Mention], start: int, end: int,
             size_first: bool) -> _Mention | None:
    """The room a number at [start, end) speaks of."""
    own = [m for m in mentions if not m.reference]
    before = [m for m in own if m.end <= start]
    after = [m for m in own if m.start >= end]
    if size_first and after:
        return after[0]
    if before:
        return before[-1]
    return after[0] if after else None


def _clause(check: _Check, request: str, clause: str, previous: _Mention | None,
            named: list[_Mention], wanted: list) -> _Mention | None:
    """Rows of one clause; returns the room it was about."""
    mentions = _mentions(clause, check.names)
    nouns = [(m.start(), m.end(),
              _OPENING_KINDS.get(m.group("he") or "") or m.group("en").lower().rstrip("s"))
             for m in _OPENING_RE.finditer(clause)]
    # digits inside a room's own name ("חדר 2") are not sizes
    text = clause
    for m in mentions:
        text = text[:m.start] + re.sub(r"\d", "#", text[m.start:m.end]) + text[m.end:]
    # "kitchen 3x3 next to the salon 4x5": the salon has its own size
    for i, m in enumerate(mentions):
        if m.reference:
            since = max((o.end for o in mentions[:i] if not o.reference), default=0)
            m.reference = not (re.search(r"\d", text[since:m.start])
                               and re.search(r"\d", text[m.end:]))
    named.extend(mentions)
    places: dict[int, _Mention | None] = {}  # end of an opening noun -> its room
    for i, (start, end, kind) in enumerate(nouns):
        # the room written after it, else the last one before it
        following = nouns[i + 1][0] if i + 1 < len(nouns) else len(clause)
        near = ([m for m in mentions if end <= m.start < following]
                or [m for m in mentions if m.end <= start][::-1] or mentions)
        if len(nouns) < 2:  # "a window facing the garage": the room spoken of first
            near = mentions
        places[end] = near[0] if near else None
        wanted.append((kind, places[end]))
    unnamed = clause  # in "רוחב הסלון 4.5" the name is not between word and number
    for m in mentions:
        unnamed = unnamed[:m.start] + " " * (m.end - m.start) + unnamed[m.end:]
    own = [m for m in mentions if not m.reference]
    first = re.search(r"\d", text)
    size_first = bool(first and own and first.start() < own[0].start)
    # "..., אורכו 4" and "... and 3.5 m deep" go on about the last room
    inherited = previous if not mentions and re.match(
        rf"\s*(?:and\s+|וגם\s+)?(?:(?:a|the)\s+)?(?:[ו]?[בה]?(?:{_WIDTH}|{_DEPTH})|"
        rf"{_NUM}\s*(?:{_UNIT})?\s*(?:wide|deep|long)(?![\w]))",
        clause, re.IGNORECASE) else None

    def room(match: re.Match) -> _Mention | None:
        for m in mentions:  # "next to a 3x3 kitchen"
            if m.start >= match.end() and not clause[match.end():m.start].strip() \
                    and re.search(r"(?<![\w])an?\s+$", clause[:match.start()]):
                return m
        if mentions:
            return _subject(mentions, match.start(), match.end(), size_first)
        return inherited

    claimed: set[int] = set()  # opening nouns that already have their number

    def opening(match: re.Match) -> tuple[str, _Mention | None, str] | None:
        """(kind, its room, "") when the number is the width of a door or window. When
        it may be either of two, the third item is the other kind."""
        owner = following = None  # (position of the noun, kind) before and after
        gap = ""
        after = re.match(rf"\s*(?:(?:wide|רוחב)\s+)?{_OPENING}", text[match.end():], re.IGNORECASE)
        # "90 and a window", "90 וחלון": the noun after "and" starts something else
        if after and not after.group().split()[-1].startswith("ו"):
            kind = _OPENING_KINDS.get(after.group("he") or "") \
                or after.group("en").lower().rstrip("s")
            following = (match.end() + after.start("he" if after.group("he") else "en"), kind)
        before = [n for n in nouns if n[1] <= match.start()]
        if before:
            start, end, kind = before[-1]
            gap = clause[end:match.start()].replace("#", "")
            between = [m for m in mentions if start < m.start and m.end <= match.start()]
            # a digit: the door already has its number
            if not re.search(r"\d", gap) and all(m.attached for m in between):
                owner = (end, kind)
        if following:
            following = (next((n[1] for n in nouns if n[1] > following[0]), following[0]),
                         following[1])
        if owner and following and owner[0] not in claimed and owner[1] != following[1] \
                and not _JOINED_RE.search(gap):
            claimed.add(owner[0])
            return owner[1], places.get(owner[0]), following[1]
        chosen = following or owner
        if not chosen:
            return None
        claimed.add(chosen[0])
        return chosen[1], places.get(chosen[0]), ""

    def unsure(match: re.Match) -> bool:
        """"bedroom next to the living room 3x3": either may be meant."""
        return any(m.reference and m.end <= match.start()
                   and any(not o.reference and o.end <= m.start
                           and not re.search(r"\d", text[o.end:m.start]) for o in mentions)
                   for m in mentions)

    def whole(match: re.Match) -> bool:
        return bool(_NOT_A_ROOM_BEFORE.search(clause[:match.start()])
                    or _NOT_A_ROOM_AFTER.match(clause[match.end():]))

    def limited(match: re.Match, since: int) -> None:
        found = _LIMIT_BEFORE.search(unnamed[:match.start()]) \
            or _LIMIT_AFTER.match(clause[match.end():])
        if found:
            check.limit(since, found.group().lower())

    def take(match: re.Match) -> None:
        nonlocal text
        text = text[:match.start()] + " " * len(match.group()) + text[match.end():]

    for match in list(_AREA_RE.finditer(text)):
        since = len(check.rows)
        if whole(match):
            check.add("area", "unbound", asked=match.group().strip())
        else:
            check.area(room(match), match.group().strip(), float(match["n"]))
        limited(match, since)
        take(match)
    for match in list(_PAIR_RE.finditer(text)):
        unit_a, unit_b = match["ua"] or match["ub"], match["ub"] or match["ua"]
        asked = match.group().strip()
        around = opening(match)
        since = len(check.rows)
        if around or whole(match):  # width x height of a window, or the whole dwelling
            check.add("size", "unbound", asked=asked)
        else:
            check.size("size", room(match), asked,
                       [(float(match["a"]), unit_a), (float(match["b"]), unit_b)],
                       unsure=unsure(match))
        limited(match, since)
        take(match)
    for match in list(_COUNT_RE.finditer(text)):
        each = bool(re.search(r"(?<![\w])(?:כל|בכל|לכל|each|every)(?![\w])", clause))
        mention = mentions[0] if mentions else None
        what, since = match["what"].lower(), len(check.rows)
        if what in _OPENING_KINDS or what in ("doors", "windows", "openings"):
            check.count(what, mention, match.group().strip(), float(match["n"]), each)
        else:
            extra = bool(match["extra"] or match["subset"]
                         or _EXTRA_AFTER.match(clause[match.end():]))
            check.room_count(match, request, extra)
        limited(match, since)
        take(match)
    used = 0  # end of the last side word that followed its number
    def single(match: re.Match) -> None:
        nonlocal used
        value, unit, asked = float(match["n"]), match["u"], match.group().strip()
        take(match)
        # "4 וחצי" says more than the digits: not readable here
        if re.match(r"\s*(?:וחצי|ורבע|and a (?:half|quarter))", clause[match.end():]):
            check.add("number", "unbound", asked=clause[match.start():].strip())
            return
        if whole(match) or _DISTANCE_BEFORE.search(clause[:match.start()]) \
                or _DISTANCE_AFTER.match(clause[match.end():]):
            check.add("number", "unbound", asked=asked)
            return
        side_match = _SIDE_BEFORE.search(unnamed[used:match.start()])
        if not side_match:
            side_match = _SIDE_AFTER.match(clause[match.end():])
            if side_match:
                used = match.end() + side_match.end()
        side = ("w" if side_match["w"] else "d") if side_match else ""
        around = opening(match)
        if around:
            if side == "d":
                check.add("number", "unbound", asked=asked)
            elif around[2]:
                check.either((around[0], around[2]), around[1], asked, value, unit)
            else:
                between = re.search(r"(?<![\w])(?:between|בין)(?![\w])", clause)
                if between and len(mentions) > 1:
                    check.opening(around[0], around[1], asked, value, unit, mentions[1])
                else:  # "in the kitchen and in the salon a 120 window": each of them
                    # one noun per room: each width stays in the room of its own noun
                    for m in own if len(own) > 1 and len(nouns) < 2 else [around[1]]:
                        check.opening(around[0], m, asked, value, unit)
            return
        mention = room(match)
        if side or mention:
            check.size("side" if side else "length", mention, asked, [(value, unit)], side,
                       unsure(match))
        elif unit is None and value > MAX_UNITLESS_METRES:
            check.add("number", "unit_unclear", asked=asked, expected=(value,))
        else:
            check.add("number", "unbound", asked=asked)

    for match in list(_SINGLE_RE.finditer(text)):
        since = len(check.rows)
        single(match)
        limited(match, since)
    return own[-1] if own else previous


def check_numbers(request: str, described: dict) -> Report:
    """Compare the sizes in *request* with *described* (``describe --json``)."""
    check = _Check(described)
    text = _normalize(request)
    previous: _Mention | None = None
    named: list[_Mention] = []
    wanted: list = []
    for clause in _clauses(text):
        previous = _clause(check, text, clause, previous, named, wanted)
    check.missing(named, wanted)
    check.fewer(text)
    for match in _ANOTHER_RE.finditer(text):
        check.add("room", "unbound", asked=match.group(), note="one_more_room")
    check.assumed()
    words = any(_forms(w) & _NUMBER_WORDS for w, _, _ in _tokens(text))
    return Report(tuple(check.rows), words)
