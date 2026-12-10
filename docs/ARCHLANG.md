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

result = archlang.compile_dxf(source, "plan.dxf")
if not result.ok:
    print(result.kind, result.message, result.diagnostics)
```

A DXF is written only when the source check, the compiler's diagnostics and the check of the
finished drawing all pass. A file already at the destination is removed first, so after a failed
run there is no DXF there (if it cannot be removed, the result is `io_error`). `import`, `level`, `component`, `place`, loops and `{...}` inside text
are not supported. A quote mark right after a digit (an inch or feet mark) is refused.

Non-Latin text is stored in the DXF as `\U+XXXX` escapes. Sketch2CAD decodes them when it reads or
renders a drawing; the file itself is left as compiled.

## From a description (local model)

```python
from sketch2cad.archlang.generate import generate
from sketch2cad.llm import OllamaClient

client = OllamaClient()  # gemma3:12b, or the name of another installed model
result = generate("two rooms, 4 x 3 m and 3 x 3 m", client.chat, "plan.dxf")
```

In the model's reply, a double quote between two Hebrew letters is replaced by `״` before compiling.

`OllamaClient` talks only to an Ollama server on this computer (loopback address, standard port
unless another is given), with temperature 0, a fixed seed, a time limit per call, a total time
budget and one request at a time. Nothing is installed or downloaded by Sketch2CAD. Make a new
client for each request, so each has its own budget.

`generate` asks for a plan, compiles it, applies the compiler's own fixes and, if it is still
refused, sends the diagnostics back, at most 3 more times. It stops early when the same problem
returns. A DXF is written only when `result.kind` is `ok`; otherwise `result.source` and
`result.diagnostics` are the last plan and its problems, for editing. Edited text is filed with
`archlang.compile_dxf`, which applies the same checks. A plan that compiles is not proof that
it matches the description: check the drawing.

## Tests

`S2C_REQUIRE_NODE=1` makes the tests that need Node.js fail instead of being skipped. Every gate
run (before a merge or a release) must set it; without it a pass does not show that the compiler
was tested.

The tests need no model server. One live test runs only when `S2C_LIVE_OLLAMA_MODEL` names an
installed model.
