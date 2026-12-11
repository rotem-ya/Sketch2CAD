# ArchLang: text plan to DXF

`sketch2cad.archlang` turns an ArchLang source (a text description of a floor plan) into a DXF
using the compiler vendored in `third_party/archlang`. This is a library only; there is no page
for it yet.

## Requirement

Node.js **24.22.1 or newer** (the version it was tested with). Node is not bundled or downloaded.
It is looked up in this order: the `S2C_NODE` environment variable (path of the executable),
`PATH`, the standard install folder. Without it, only this feature is unavailable.

## Use

```python
from sketch2cad import archlang

result, offer = archlang.build_offer(request, source)
if offer is None:
    print(result.kind, result.message, result.diagnostics)
else:
    ...  # show offer.svg and offer.report; the user ticks rows and confirms
    confirmation = archlang.confirm(offer, ticked_row_ids)
    path = archlang.finalize(offer, confirmation, "plan.dxf",
                             request=request_on_screen, source=source_on_screen)
```

`request` is the user's own description and `source` the ArchLang text. `build_offer` writes nothing
for the caller: the plan is compiled in a private temporary folder and the DXF is kept in memory.
`ok` means "can be offered", not "filed". `finalize` is the one way to a file. It refuses
(`archlang.Refused`, with a `kind`) without a preview, with a blocking row, without a tick for every
row that needs one, or when the request, the source or the offer is not the one that was confirmed.
Building an offer again (after an edit or a new generation) cancels the earlier confirmation. A
refusal leaves the destination as it was. `build_offer` takes an optional `threading.Event`; setting
it kills a running compile and gives `cancelled`.

A plan is offered only when the source check, the compiler's diagnostics and the check of the
finished drawing all pass. `import`, `level`, `component`, `place`, loops and `{...}` inside text
are not supported. A quote mark right after a digit (an inch or feet mark) is refused.

## Number guard

The sizes in the request are read by fixed rules, without a model, and compared with what the
compiled plan holds. Each row of `offer.report` has an outcome:

| outcome | meaning | effect |
|---|---|---|
| `match` | the plan has the size asked for | no tick |
| `swapped` | right sizes, width and depth the other way round | tick |
| `mismatch` | the plan differs | blocks |
| `unbound` | a number that cannot be tied to a room or checked, or a named room, door or window that the plan does not have | tick |
| `assumed` | a size in the plan that the user did not give | tick |
| `unit_unclear` | a large number without a unit, or a unit that is not converted (feet, inches, yards) | blocks |

Millimetres, centimetres and metres are converted. A small number without a unit is read as metres.
A count of one kind of room ("2 bedrooms") is compared with the rooms of that kind, not with all
the rooms; where a label may or may not be that kind, and for limits ("at least 3 x 3"), the row
needs a tick. The page that files drawings must keep only the latest offer of a session: an older
offer with unchanged texts can still be filed.
A distance ("2 m from the corner") and the size of the whole dwelling are not checked against a room.
Only a room with exactly four corners can match a size by width and depth. When number words (Hebrew or English) appear in
the request, `offer.report.number_words` is set and every row needs a tick; the page that shows the
rows should say so. A room whose name is neither in the plan nor in the checker's word list, given without a size,
is not noticed. The rules are simple and cannot understand every phrasing, so the check does
not replace looking at the drawing.

Non-Latin text is stored in the DXF as `\U+XXXX` escapes. Sketch2CAD decodes them when it reads or
renders a drawing; the file itself is left as compiled.

Not narrowed on purpose, so these still ask for a tick or block: "x2" / "2x", a count in
brackets with the word for units, and a count written after a colon.

## The page

`sketch2cad/archlang/page.py` is the "text to DXF" page of the app. It keeps one offer per session:
a new run, a re-compile or an edit of the description or the plan code drops it. Download and save
both go through `finalize`. Saving writes `.dxf`, `.png`, `.arch` and `.json` (model, attempts,
source hash, guard rows and ticks) into a drawing tagged `archlang`; saving into the same drawing
again makes a new revision. `S2C_T2D_STUB=1` replaces the model with a fixed plan, for tests only.

## From a description (local model)

```python
from sketch2cad.archlang.generate import generate
from sketch2cad.llm import OllamaClient

client = OllamaClient()  # gemma3:12b, or the name of another installed model
result = generate("two rooms, 4 x 3 m and 3 x 3 m", client.chat)
# result.offer is confirmed and filed as shown under "Use"
```

In the model's reply, a double quote between two Hebrew letters is replaced by `״` before compiling.

`OllamaClient` talks only to an Ollama server on this computer (loopback address, standard port
unless another is given), with temperature 0, a fixed seed, a time limit per call, a total time
budget and one request at a time. Nothing is installed or downloaded by Sketch2CAD. Make a new
client for each request, so each has its own budget.

`generate` asks for a plan, compiles it, applies the compiler's own fixes and, if it is still
refused, sends the diagnostics back, at most 3 more times. It stops early when the same problem
returns. It never writes a file: when `result.kind` is `ok`, `result.offer` is ready to be confirmed;
otherwise `result.source` and `result.diagnostics` are the last plan and its problems, for editing.
Edited text goes through `archlang.build_offer` again, which applies the same checks. Cancelling the
client (`client.cancel()`) also stops a running compile. A plan that compiles is not proof that it
matches the description: check the drawing.

## Tests

`S2C_REQUIRE_NODE=1` makes the tests that need Node.js fail instead of being skipped. Every gate
run (before a merge or a release) must set it; without it a pass does not show that the compiler
was tested.

The tests need no model server. One live test runs only when `S2C_LIVE_OLLAMA_MODEL` names an
installed model.
