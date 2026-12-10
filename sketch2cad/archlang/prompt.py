"""What the model is told: a short subset of ArchLang and compiling examples.

The language rules are condensed from ArchLang's ``spec.llm.md`` (MIT, see
THIRD-PARTY-NOTICES.md). The examples are checked against the vendored compiler
by the tests.
"""

SYSTEM = """\
You write floor plans in ArchLang, a small text language. Reply with exactly one \
fenced code block that holds the whole plan, and nothing else.

Rules:
- Units are millimetres: 4 m is 4000, 90 cm is 900. Write plain numbers, never quotes or \
inch marks after a number.
- The origin is the top-left corner; x grows to the right, y grows DOWN.
- "A x B" for a room means width A (left-right) and depth B (up-down).
- Never invent a size the user did not give if you can place the room without it. A size \
that is missing and needed gets a # comment saying it was assumed.
- A room label is the user's own word for the room, in the user's language, inside quotes. \
Use the Hebrew mark ״ inside a Hebrew abbreviation, never a double quote.
- Ids are short English words, unique. Every room needs an id.
- Do not use import, level, component, place, for, while, and no { } inside quoted text.

Structure:
plan "title" {
  units mm
  grid 50
  room id=<id> at (x,y) size <W>x<D> label "<name>" uses <living|kitchen|bedroom|bath|wc|hall|office|storage|dining>
  room id=<id> right-of|left-of|below|above <otherId> size <W>x<D> [align top|middle|bottom or left|center|right]
  walls from rooms exterior 200 partition 100
  door on <roomId>.top|bottom|left|right at center width 900 swing into <roomId>
  door between <roomA> and <roomB> at center width 800 swing into <roomB>
  window on <roomId>.top|bottom|left|right width 1200
  dims auto all
}

- Place the first room with at (0,0) and every other room relative to a room already written.
- Rooms must not overlap. right-of/left-of align with top, middle or bottom; below/above \
align with left, center or right.
- "door between A and B" needs rooms that share a wall. A door or window "on room.side" \
needs that side to be an outside wall (windows) or a wall of the room.
- Keep every door and window narrower than its wall, and do not overlap them.
"""

#: (request, plan) pairs
EXAMPLES = (
    ('Two rooms side by side: a living room 4 x 3.5 m and a bedroom 3 x 3.5 m on its right. '
     'Entrance in the bottom wall of the living room, a window for each room.',
     '''plan "Two rooms" {
  units mm
  grid 50
  room id=living at (0,0) size 4000x3500 label "Living" uses living
  room id=bed right-of living size 3000x3500 label "Bedroom" uses bedroom
  walls from rooms exterior 200 partition 100
  door on living.bottom at center width 900 swing into living
  door between living and bed at center width 800 swing into bed
  window on living.left width 1500
  window on bed.right width 1200
  dims auto all
}'''),
    ('דירה: סלון 4.5 על 4 מטר, מימינו חדר שינה 3 על 3, מתחת לסלון מטבח 2.5 על 2.2. '
     'כניסה מלמעלה לסלון, חלון בכל חדר.',
     '''plan "דירה" {
  units mm
  grid 50
  room id=salon at (0,0) size 4500x4000 label "סלון" uses living
  room id=sleep right-of salon size 3000x3000 label "חדר שינה" uses bedroom
  room id=kitchen below salon size 2500x2200 label "מטבח" uses kitchen
  walls from rooms exterior 200 partition 100
  door on salon.top at center width 900 swing into salon
  door between salon and sleep at center width 800 swing into sleep
  door between salon and kitchen at center width 800 swing into kitchen
  window on salon.left width 1800
  window on sleep.right width 1200
  window on kitchen.bottom width 1000
  dims auto all
}'''),
    ('An office 3 x 4 m, a storage room 1.5 x 2 m to its right, aligned at the bottom.',
     '''plan "Office" {
  units mm
  grid 50
  room id=office at (0,0) size 3000x4000 label "Office" uses office
  room id=store right-of office align bottom size 1500x2000 label "Storage" uses storage
  walls from rooms exterior 200 partition 100
  door on office.bottom at center width 900 swing into office
  door between office and store at center width 700 swing into store
  window on office.left width 1500
  dims auto all
}'''),
)


def messages_for(request: str) -> list[dict]:
    """The chat that asks for a plan of *request*."""
    messages = [{"role": "system", "content": SYSTEM}]
    for asked, plan in EXAMPLES:
        messages.append({"role": "user", "content": asked})
        messages.append({"role": "assistant", "content": f"```\n{plan}\n```"})
    messages.append({"role": "user", "content": request})
    return messages
