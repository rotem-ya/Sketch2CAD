# Third-party notices

Sketch2CAD is MIT-licensed (`LICENSE`). The repository contains the following third-party code.

## ArchLang

`third_party/archlang/` holds the built files of ArchLang (`@chanmeng666/archlang`), version
1.73.0, MIT License, Copyright (c) 2026 Chan Meng. The license text is in
`third_party/archlang/LICENSE`. Source maps and the bundled font are not included
(see `third_party/archlang/VERSION`).

ArchLang adapts parts of other projects (OpenPlan3D and ezdxf, both MIT). Their notices are in
`third_party/archlang/THIRD-PARTY-NOTICES.md`.

Python packages listed in `requirements.txt` are installed separately and are not part of this
repository; each keeps its own license.

The language rules that `sketch2cad/archlang/prompt.py` sends to a local model are condensed
from ArchLang's `spec.llm.md` (same license and copyright).
