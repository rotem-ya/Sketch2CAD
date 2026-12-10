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
are not supported.

Non-Latin text is stored in the DXF as `\U+XXXX` escapes. Sketch2CAD decodes them when it reads or
renders a drawing; the file itself is left as compiled.

## Tests

`S2C_REQUIRE_NODE=1` makes the tests that need Node.js fail instead of being skipped. Every gate
run (before a merge or a release) must set it; without it a pass does not show that the compiler
was tested.
