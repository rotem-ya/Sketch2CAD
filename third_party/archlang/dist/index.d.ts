/**
 * The single source of truth for ArchLang's lexical grammar.
 *
 * Keyword categories, operators, and the comment/string/number rules live here
 * once. `scripts/gen-grammars.ts` generates the editor grammars
 * (`editors/archlang.tmLanguage.json` + the playground StreamLanguage) from this
 * file, and `src/parser.ts` derives its statement-start set from
 * {@link STATEMENT_STARTS}. CI regenerates and asserts no drift
 * (`test/grammar-drift.test.ts`), so editing a keyword here updates both editor
 * grammars. Borrows the one-grammar idea from Mermaid's `langium generate`.
 *
 * NB: the hand-written lexer (`src/lexer.ts`) emits every word as an `ident`;
 * keywords are recognised at parse time. So this file feeds the *parser* and the
 * *editor grammars* — it is the spec the lexer's operator/number/string rules
 * mirror, not a table the lexer indexes at runtime.
 */
/**
 * The `title { … }` block's field words, in the order the title block draws them — the one
 * list the parser, the formatter, Plan JSON, the GBNF and the spec all read.
 */
declare const TITLE_FIELDS: readonly ["project", "drawn_by", "date", "number", "revision"];
type TitleField = (typeof TITLE_FIELDS)[number];
/** Keyword categories, by highlighting role. Order within each is stable. */
declare const KEYWORDS: {
    /** Statement / declaration keywords → TextMate `keyword.control`, CM `keyword`. */
    readonly control: readonly ["plan", "component", "let", "theme", "title", "style", "import", "for", "if", "while", "else", "set", "strip", "level", "zone", "place", "axes", "schedule", "legend", "site", "notes", "keep"];
    /** Built-in element kinds → `storage.type.element`, CM `typeName`. */
    readonly element: readonly ["wall", "room", "door", "window", "opening", "furniture", "dim", "column", "stair", "elevator", "escalator", "roof", "void", "outdoor", "fence", "walls", "section"];
    /** Setting / attribute keywords → `keyword.other`, CM `propertyName` ({@link ATTRIBUTE_KEYWORDS}). */
    readonly attribute: readonly ["units", "grid", "paper", "scale", "north", "dims", "accTitle", "accDescr", "material", "angle", "at", "size", "polygon", "circle", "arc", "radius", "width", "thickness", "label", "hinge", "swing", "slide", "open", "offset", "text", "close", "id", "flight", "landing", "winders", "project", "drawn_by", "date", "number", "revision", "from", "as", "right-of", "left-of", "below", "above", "align", "gap", "uses", "floor", "rotate", "against", "segment", "side", "on", "into", "near", "anchor", "inset", "flush", "mirror", "height", "faces", "clear", "dir", "street", "hemisphere", "overhang", "rail", "boundary", "sill", "head", "except", "between", "and", "axis", "around", "facing", "containing", "equal", "depth", "stacked", "levels", "fixed", "status", "sheet", "slab", "look", "datum", "ground"];
    /** Enum value keywords → `constant.language`, CM `atom`. */
    readonly enum: readonly ["up", "down", "left", "right", "in", "out", "inward", "outward", "mm", "true", "false", "top", "middle", "bottom", "center", "corner", "centered", "start", "end", "top-left", "top-right", "bottom-left", "bottom-right", "auto", "overall", "rooms", "openings", "all", "net", "cw", "ccw", "major", "hinged", "sliding", "barn", "bifold", "pocket", "double", "glazed_sliding", "casement", "tilt", "tilt_turn", "A4", "A3", "A2", "A1", "A0", "landscape", "portrait", "hidden", "living", "kitchen", "dining", "bedroom", "bath", "wc", "hall", "circulation", "storage", "utility", "office", "entry", "south", "east", "west", "none", "front", "sides", "lawn", "planting", "paving", "deck", "gravel", "water", "driveway", "patio", "balcony", "sand", "soil", "picket", "panel", "post", "garage", "hard", "soft", "advisory", "existing", "demolish", "new"];
};
/**
 * `wall … status <s>` / `walls from rooms … status <s>` (preview-and-remodel B3a): what becomes of
 * the wall in a remodel. `existing` and `new` are walls like any other (a `new` one is drawn solid,
 * SR7.32); a `demolish` wall is drawn dashed (B3b) but encloses nothing, hosts nothing and counts in
 * no area. Absent, a wall is `existing`. The one list the parser, the printer, Plan JSON, the GBNF
 * and the spec read.
 */
declare const WALL_STATUSES: readonly ["existing", "demolish", "new"];
/** One of {@link WALL_STATUSES}. */
type WallStatus = (typeof WALL_STATUSES)[number];
/**
 * Door clause value sets — the ONE source for the `hinge` / `swing` / `slide`
 * allow-lists.
 *
 * Six places used to retype these two pairs: the parser's inline check and the
 * resolver's `set door(…)` allow-list (`src/elements/door.ts`), the Plan JSON
 * validator and the Plan JSON schema (`src/plan-json.ts`), and — the dangerous two —
 * `scripts/gen-gbnf.ts`'s door productions and `scripts/gen-llm-spec.ts`'s door
 * grammar line, where a retyped literal reproduces the same *wrong* text forever
 * while `check:drift` stays green (the hazard AGENTS.md names, and the one that
 * shipped a GBNF grammar which could not decode `polygon`/`arc`). Everything reads
 * this table now, both generators carry a guard that throws when a clause here has
 * no rendering, and `test/door-enums.test.ts` fails if a seventh copy appears.
 *
 * It **sits beside** {@link KEYWORDS}.enum rather than deriving from it or feeding
 * it. `KEYWORDS.enum` is the flat *highlighting* bucket — one bag of value words
 * shared across the language, where `left` is equally a `strip` direction and a
 * furniture `side` — while this is the *per-clause* semantic grouping, which the
 * bucket cannot express. The weld between them is a subset law (every value here
 * must appear in `KEYWORDS.enum`, so a new one can never ship unhighlighted),
 * enforced by `test/door-enums.test.ts`.
 *
 * The keys are the clause keywords themselves (`door … hinge <v>`, `door … swing
 * <v>`), which is what lets `gen-gbnf.ts` render one `<key>-val` production per key
 * and fail loudly when a key has none.
 */
declare const DOOR_ENUMS: {
    readonly hinge: readonly ["left", "right"];
    readonly swing: readonly ["in", "out"];
    readonly slide: readonly ["left", "right"];
};
/**
 * `hinge near start|end` — the same clause addressed by wall VERTEX instead of by
 * traversal direction. A second spelling of `hinge`, not a third clause, so it lives
 * beside {@link DOOR_ENUMS} rather than as a key of it (a key means "a clause of its
 * own", which is what both generators iterate).
 */
declare const DOOR_HINGE_NEAR: readonly ["start", "end"];
/**
 * `swing inward|outward` — the same clause addressed by the BUILDING instead of by the
 * wall's drawn direction: `inward` opens toward the one face of the host wall that has floor,
 * `outward` away from it. A second spelling of `swing` (the {@link DOOR_HINGE_NEAR} shape), so
 * it lives beside {@link DOOR_ENUMS} rather than as a key of it, and the resolver turns it into
 * the same internal `in|out` the wall-relative word would have named. A host with floor on both
 * faces (a partition) or on neither (a garden wall) has no building side: `E_SWING_SIDE`.
 */
declare const DOOR_SWING_BUILDING: readonly ["inward", "outward"];
/**
 * The door KINDS — the bare word that may lead a `door` statement
 * (`door pocket on w1 at 40% width 900 slide left`).
 *
 * It sits beside {@link DOOR_ENUMS} for the same reason {@link DOOR_HINGE_NEAR} does:
 * a key of that table means "a clause of its own", which is what both generators
 * iterate to emit `<key> rws <key>-val`. A kind is not a clause — it is the leading
 * shape word, the `room polygon` / `room circle` / `dim faces` precedent — so it gets
 * its own list, its own generator rendering and its own guard in each generator.
 *
 * `hinged` is the default and is EXACTLY equivalent to writing nothing: the resolver
 * drops it, so `door hinged …` and `door …` produce byte-identical output. Order is
 * the order both generators render; `double` (plan-soundness PS2.11e: two hinged leaves, each
 * half the width, hung on the two jambs and meeting in the middle) and `glazed_sliding` (a fixed
 * and a moving glass panel) come last, so every kind before them renders where it always did.
 */
declare const DOOR_KINDS: readonly ["hinged", "sliding", "barn", "bifold", "pocket", "garage", "double", "glazed_sliding"];
/**
 * The WINDOW kinds, the bare word that may lead a `window` statement after any `id=`
 * (`window casement on a.top width 1500 hinge left`), as a kind leads a `door` (issue #369).
 *
 * There is no word for the default: a window with no kind states nothing about how it opens,
 * and every payload of it is byte-identical to a plan written before kinds existed.
 *
 * The words are English trade words that read outside any one country's window market:
 * `tilt_turn` is "tilt and turn". The order is the order both generators render.
 */
declare const WINDOW_KINDS: readonly ["fixed", "casement", "tilt", "tilt_turn", "sliding"];
/** `hinge left|right`, relative to the host wall's traversal direction. */
type DoorHinge = (typeof DOOR_ENUMS.hinge)[number];
/** `swing in|out`, relative to the host wall's normal. */
type DoorSwingDir = (typeof DOOR_ENUMS.swing)[number];
/** `slide left|right`, relative to the host wall's traversal direction (like `hinge`). */
type DoorSlideDir = (typeof DOOR_ENUMS.slide)[number];
/** `swing inward|outward`, relative to the face of the host wall that has floor. */
type DoorSwingBuilding = (typeof DOOR_SWING_BUILDING)[number];
/** `hinge near start|end`. */
type DoorHingeNear = (typeof DOOR_HINGE_NEAR)[number];
/** The leading kind word of a `door` statement; `hinged` is the default. */
type DoorKind = (typeof DOOR_KINDS)[number];
/** The leading kind word of a `window` statement; a window with none has no kind. */
type WindowKind = (typeof WINDOW_KINDS)[number];
/** The paper sizes ArchLang can draw on. */
declare const PAPER_SIZES: readonly ["A4", "A3", "A2", "A1", "A0"];
type PaperSize = (typeof PAPER_SIZES)[number];
/** Sheet orientation. Floor plans are wide, so `landscape` is the default. */
declare const PAPER_ORIENTATIONS: readonly ["landscape", "portrait"];
type PaperOrientation = (typeof PAPER_ORIENTATIONS)[number];

/**
 * The ArchLang diagnostic catalog: every `E_*` / `W_*` code with its cause, fix,
 * and a tiny example. One source for `arch explain <CODE>` and the generated
 * `docs/error-codes.md` (see `scripts/gen-error-codes.ts`). The codes themselves
 * are raised across `src/` (validate/resolve/import/builtins/elements); this file
 * documents them.
 *
 * The entries live by family in `src/error-catalog/<family>.ts` (one `defineEntries({...})`
 * each, the code written once as its key); this file merges the families into one frozen
 * object. Key order reaches no output: `ERROR_CODES` is sorted, and every reader indexes by code.
 *
 * Where a NEW code goes: a lint rule's code goes in the family file whose header names its
 * `LintRule.family` (`test/error-catalog-families.test.ts` enforces it). Any other code goes in
 * the family whose prefix or subject it shares (`E_IMPORT_*` → `import.ts`, `E_*_LIMIT` →
 * `limits.ts`, storey/`level` codes → `vertical.ts`, parse/grammar → `language.ts`); when unsure,
 * the file an agent would open first. A new family file is imported and passed to `mergeFamilies` below.
 */
interface CatalogEntry {
    code: string;
    severity: "error" | "warning";
    /** One-line summary. */
    message: string;
    /** Why the compiler raises it. */
    cause: string;
    /** How to resolve it. */
    fix: string;
    /** A minimal snippet illustrating the cause (or the fix). */
    example: string;
    /**
     * `example` corrected, the "use instead" half of the pair (card AF5): it compiles with no error
     * and without this code (`test/error-catalog-examples.test.ts` runs both halves). Absent where
     * no snippet can show the fix honestly, every code whose example is excused from running there
     * among them.
     */
    fixed?: string;
}
/** The catalog, keyed by code. Frozen so it cannot be mutated at runtime. */
declare const ERROR_CATALOG: Readonly<Record<string, CatalogEntry>>;
/** All catalog codes, sorted (errors then warnings, by UTF-16 code unit within — never
 *  `localeCompare`, whose ICU collation is host data and puts `_` before letters).
 *  `@__PURE__`: the sort has no effect outside this value, and a bundler that cannot tell keeps the
 *  whole catalogue for it in a bundle that never reads a code (card RM0.7). */
declare const ERROR_CODES: readonly string[];
/** Render a catalog entry as a plain-text block for `arch explain`, or null. */
declare function explain(code: string): string | null;

/**
 * Diagnostics for the ArchLang compiler.
 *
 * A {@link Diagnostic} is the single, span-carrying problem record produced by
 * every compiler stage (lex/parse/validate). The legacy `{message, line, col}`
 * `errors`/`warnings` arrays on {@link import("./types.js").CompileResult} are
 * *derived* from these. {@link formatDiagnostic} renders a codespan-style,
 * caret-framed snippet — zero dependencies, pure, isomorphic.
 */

/** A half-open byte range `[start, end)` into the source string. */
interface Span {
    start: number;
    end: number;
}
type Severity = "error" | "warning";
/**
 * How confident a {@link FixSuggestion} is that applying it is correct — the
 * gate an automated applier (`applyFixes`, `arch fix`) uses to decide whether a
 * fix may be applied without human review. Mirrors rustfix / rustc's
 * `Applicability`.
 *
 * - `machine-applicable` — safe to apply automatically; the edit is correct and
 *   complete (this is the only tier applied by default).
 * - `maybe-incorrect` — likely correct but may need review; applied only when a
 *   caller widens the gate.
 * - `has-placeholders` — the `newText` contains `<...>` placeholders the user
 *   must fill in; **never** auto-applied (would produce invalid source).
 * - `unspecified` — confidence unknown; treated conservatively (never
 *   auto-applied).
 */
type Applicability = "machine-applicable" | "maybe-incorrect" | "has-placeholders" | "unspecified";
/**
 * A single atomic text replacement: replace the ORIGINAL-source bytes in
 * `span` (a half-open `[start, end)` range of offsets into the *unmodified*
 * source) with `newText`. An insertion is `span.start === span.end`.
 *
 * Structurally identical to (and unified with) the LSP {@link
 * import("./lsp.js").TextEdit}; both names name this one shape.
 */
interface FixEdit {
    span: Span;
    newText: string;
}
/**
 * A proposed fix for a {@link Diagnostic}: a titled bundle of one or more
 * {@link FixEdit}s.
 *
 * Semantics:
 * - **Multiple `fixes` on one diagnostic are mutually-exclusive ALTERNATIVES** —
 *   a tool picks at most one.
 * - **All `edits` within one suggestion are applied together, atomically** — if
 *   any edit of the suggestion cannot be applied (e.g. it overlaps an
 *   already-applied edit) the whole suggestion is rolled back and skipped.
 * - Every edit's `span` is in ORIGINAL-source coordinates (offsets into the
 *   source as first seen), never shifted for earlier edits — the applier
 *   ({@link import("./fix-apply.js").applyFixes}) accounts for shifts via a
 *   piece table.
 * - When `applicability` is `has-placeholders`, `newText` may contain `<...>`
 *   placeholders and the suggestion is never auto-applied.
 */
interface FixSuggestion {
    /** Human-readable label, e.g. `"add a window to the bedroom"`. */
    title: string;
    applicability: Applicability;
    edits: FixEdit[];
    /** Optional stable id grouping related suggestions (e.g. one lint rule). */
    fixId?: string;
    /**
     * The module path this suggestion's edit spans are offsets into, when that is NOT the
     * source being fixed — i.e. the defect lives in an `import`ed `.arch` file. Absent (the
     * overwhelmingly common case) means "the source you passed in", exactly as before.
     *
     * {@link import("./fix-apply.js").applyFixes} **refuses** to apply a suggestion that
     * carries one. Applying it would splice bytes measured in another file into this one —
     * an off-wall door inside an imported component would rewrite the middle of the
     * importer's `wall` statement. Append-only field.
     */
    file?: string;
}
/** A secondary source location that explains a diagnostic (e.g. the wall a
 *  misplaced door was expected to lie on). */
interface RelatedSpan {
    span: Span;
    message: string;
    /**
     * The module this span is measured in, when that is NOT the compiled source: the same rule
     * as {@link Diagnostic.file}, read per span, because one diagnostic can point into two
     * files (a defect inside an `import`ed component's body, plus the `place` statement in
     * the compiled source that put it there). Absent = the compiled source. `stampProvenance`
     * stamps it onto a body's own related spans when it stamps the diagnostic's `file`; a lint
     * rule names it through `LintContext.at`. Append-only field.
     */
    file?: string;
}
interface Diagnostic {
    severity: Severity;
    message: string;
    /** Source location; absent for whole-program problems (e.g. an empty plan). */
    span?: Span;
    /** Stable machine code, e.g. `"E_ROOM_SIZE"`. */
    code?: string;
    /** Optional follow-up suggestions, each rendered as a `= help:` line. */
    hints?: string[];
    /** Secondary locations that contextualize the problem (rendered as framed
     *  `note:` snippets after the primary span). */
    relatedSpans?: RelatedSpan[];
    /** Machine-applicable fix suggestions (append-only field). Each entry is a
     *  mutually-exclusive alternative; see {@link FixSuggestion}. Consumed by
     *  {@link import("./fix-apply.js").applyFixes} and projected to JSON by
     *  {@link import("./diagnostic-json.js").diagnosticToJson}. */
    fixes?: FixSuggestion[];
    /**
     * Which **storey** raised it, for a multi-storey plan (`level <n> { … }`) — the
     * authored level number, not an index. Absent for a single-storey plan and for
     * whole-file problems (lex/parse/link diagnostics, and the one sheet warning that
     * describes the building rather than a page), so existing output is unchanged.
     *
     * Append-only field. Every level resolves separately, so the same source span can be
     * reported once per storey (a shared `let` that fails, say); this is how a consumer
     * tells those apart and how `arch describe --level N` attributes a problem.
     */
    level?: number;
    /**
     * The FILE this diagnostic's `span` (and every `fixes[].edits[].span`) is measured in,
     * when that is not the compiled source: the module path of the `import`ed `.arch` file
     * whose component body raised it. Absent = the source passed to `compile()`.
     *
     * This exists because a component's body statements carry spans into the file they were
     * WRITTEN in, while the diagnostic is reported against the file being COMPILED. Without
     * it those offsets silently address unrelated bytes of the importer (verified: an
     * imported component's `W_DOOR_OFF_WALL` fix rewrote the middle of the importer's
     * `wall` statement). Consumers must treat a diagnostic with `file` as pointing into
     * that file, and never render it against the compiled source. Append-only field.
     */
    file?: string;
    /**
     * The `place … as <name>` instance whose expansion raised it — dotted for a nested
     * instance (`west.inner`). Absent for the root plan and for a legacy bare component
     * call (which has no instance identity by design). Append-only field.
     */
    instance?: string;
    /** The component the {@link instance} was made from. Append-only field. */
    component?: string;
    /**
     * The ROOT diagnostic this one follows from (RM9.4): set where it is raised, only when the
     * compiler knows the cause, e.g. a door with no wall to stand in, in rooms whose `walls from
     * rooms` refused to derive (`E_ROOMS_OVERLAP`). `code` and `span` (with `file` when the root is
     * measured in another module) name the root, which is listed before its first dependent
     * ({@link rootsFirst}). Append-only field.
     */
    cause?: {
        code: string;
        span: Span;
        file?: string;
    };
    /**
     * What the parser would have read at the token it stopped at (card AF4, after rustc's "expected
     * one of"): the token at {@link expectedAt} when that is given, else the one `span` starts at. Set
     * on an `E_PARSE` only where the parser knows the position's alternatives. Each entry is a word as
     * it is written (`at`, `right-of`), punctuation or an operator as it is typed (`}`, `,`, `+`), a
     * literal value as it is typed (`90` after `place … rotate`), or a class of tokens in `<…>`
     * (`<number>`, `<name>`, `<string>`, `<W>x<H>`; the lexer's token types, `TOKEN_TEXT` in
     * `src/grammar/tokens.ts`). First the position's own alternatives, then what an earlier clause,
     * statement or expression would still have read there (a room's next clause, `}`, the operators
     * that continue an expression), then the did-you-mean word when there is one. Append-only field.
     */
    expected?: string[];
    /** The byte offset of the token {@link expected} describes, when the diagnostic is spanned
     *  elsewhere (a missing clause is spanned on its statement; card AF4). Append-only field. */
    expectedAt?: number;
    /** How many entries of a long closed list (the `sheet text` keys) {@link expected} leaves out:
     *  it keeps the list's first 16 (card AF4). Append-only field. */
    expectedMore?: number;
}
/**
 * Convert a byte offset into a 1-based `{line, col}`. Offsets are clamped. `line` is one
 * more than the `\n`s before the offset; `col` one more than the bytes since the last of
 * them. O(log lines) per call after the source's first (see {@link lineStartsOf}).
 */
declare function offsetToLineCol(source: string, offset: number): {
    line: number;
    col: number;
};
/**
 * Render a diagnostic as a framed source snippet:
 *
 * ```text
 * error[E_ROOM_SIZE]: room "bed" must have a positive size
 *   --> 4:30
 *    |
 *  4 | room id=bed at (0,0) size 0x4000
 *    |                           ^^^^^^ width is 0
 *    = help: did you mean 3000x4000?
 * ```
 *
 * With no `span`, only the header line is produced.
 *
 * A diagnostic carrying `file` is measured in ANOTHER module's source (an imported
 * component's body — see {@link Diagnostic.file}), so `source` — the string this
 * function was handed — cannot be indexed for line/col or a source excerpt without
 * confidently pointing at the wrong bytes. That case prints `--> <file> [start..end]`
 * instead, no excerpt, matching the JSON projection's rule
 * ({@link import("./diagnostic-json.js").diagnosticToJson}: `file` present means no
 * `line`/`col`).
 */
declare function formatDiagnostic(source: string, d: Diagnostic): string;

type TokenType = "ident" | "number" | "string" | "dimension" | "lparen" | "rparen" | "lcurly" | "rcurly" | "comma" | "equals" | "colon" | "arrow" | "plus" | "minus" | "star" | "slash" | "percent" | "lbracket" | "rbracket" | "lt" | "gt" | "le" | "ge" | "eq" | "ne" | "bang" | "and" | "or" | "dotdot" | "eof";
interface Token {
    type: TokenType;
    value: string;
    /** For "number": the parsed value. For "dimension": w. */
    num?: number;
    /** For "dimension": h. */
    num2?: number;
    /** For "string": the exact source characters between the quotes (escapes
     *  intact), so the parser can find `{…}` interpolations. */
    raw?: string;
    line: number;
    col: number;
    /** Byte offset of the token's first character into the source. */
    start: number;
    /** Byte offset just past the token's last character. */
    end: number;
}
/** A piece of trivia: a line comment, kept so the formatter is non-destructive. */
interface Comment {
    /** Byte span covering the comment including its leading `#` (excludes the newline). */
    span: {
        start: number;
        end: number;
    };
    /** The comment text including the leading `#`. */
    text: string;
}

/**
 * Arithmetic expressions: a small Pratt parser + a pure evaluator.
 *
 * Expressions appear anywhere a number does (coordinates, sizes, widths,
 * thickness, offsets). They are parsed into an {@link Expr} AST and evaluated
 * during `resolve` against an {@link Env} of `let`/parameter bindings.
 *
 * It also owns the evaluation step meter (`MAX_EVAL_STEPS`, `chargeSteps`, `withStepMeter`) that
 * bounds every compile: one step per node evaluated, per binding copied, per item compared and per
 * character a string builds, each charged before the allocation it pays for.
 *
 * `ir.ts` stops the resolution at the crossing with one `E_STEP_LIMIT`.
 */

/** Binary operators, by category (arithmetic, comparison, equality, logical). */
type BinOp = "+" | "-" | "*" | "/" | "%" | "<" | ">" | "<=" | ">=" | "==" | "!=" | "&&" | "||";
type Expr = {
    t: "num";
    value: number;
} | {
    t: "bool";
    value: boolean;
}
/** String template: literal segments interleaved with interpolated exprs. A
 *  plain string is a single literal part. */
 | {
    t: "str";
    parts: (string | Expr)[];
    span?: Span;
} | {
    t: "arr";
    items: Expr[];
    span?: Span;
} | {
    t: "ref";
    name: string;
    span?: Span;
} | {
    t: "unary";
    op: "-" | "+" | "!";
    e: Expr;
    span?: Span;
} | {
    t: "bin";
    op: BinOp;
    l: Expr;
    r: Expr;
    span?: Span;
}
/** Half-open integer range `lo..hi` → `[lo, lo+1, …, hi-1]`. */
 | {
    t: "range";
    lo: Expr;
    hi: Expr;
    span?: Span;
}
/** `base[idx]` array indexing. */
 | {
    t: "index";
    base: Expr;
    idx: Expr;
    span?: Span;
}
/** `callee(args)` — user functions / built-ins. */
 | {
    t: "call";
    callee: string;
    args: Expr[];
    span?: Span;
}
/** A function literal from `let f(params) = body`; evaluates to an `fn` Value
 *  closing over the defining scope. */
 | {
    t: "fnlit";
    params: string[];
    body: Expr;
    span?: Span;
}
/** `if cond { then } else { else }` as an expression. */
 | {
    t: "if";
    cond: Expr;
    then: Expr;
    else: Expr;
    span?: Span;
};
/**
 * A runtime value of the expression language. The language is pure and
 * expand-time: every value is computed during `resolve`, never at runtime.
 * Numbers stay unitless millimetres (no Length/Ratio/Angle — one unit).
 */
type Value = 
/** `sq`/`sqOf`: set only on the value a binding times itself makes (`W*W`, AF10 step 2), on
 *  the one object that product allocates anyway: the binding's name and the value it read. A
 *  `let`, a parameter, a reference and a function's return carry the object unchanged; any
 *  other arithmetic makes a new one without them. Read by {@link squaredName} only. */
{
    t: "num";
    v: number;
    sq?: string;
    sqOf?: Value;
} | {
    t: "bool";
    v: boolean;
} | {
    t: "str";
    v: string;
} | {
    t: "arr";
    v: Value[];
}
/** A user value-function (closure): captures the bindings visible where it
 *  was defined. */
 | {
    t: "fn";
    params: string[];
    body: Expr;
    closure: Env;
}
/** A built-in function, dispatched by name through the frozen builtins map. */
 | {
    t: "builtin";
    name: string;
};
type Env = Map<string, Value>;
/**
 * How an expression is parsed in one particular slot.
 *
 * `noModulo` exists for the one slot where `%` is a SUFFIX rather than an operator:
 * an opening's `on <wall> at <pos>`, where `40%` means "40 per cent of the wall run".
 * The lexer emits `40%` as `number` + `percent`, so without this the shared Pratt
 * parser would read the suffix as a modulo and go looking for a right operand (in
 * `door on w1 at 40% width 900`, it finds the keyword `width` and takes it as a bare
 * reference). The rule the flag states is one line: **inside an attachment position,
 * `%` always terminates the expression.** Modulo is still reachable there inside
 * parentheses — a parenthesised sub-expression is parsed by a fresh {@link parseExpr}
 * with no options, and a `%` inside brackets cannot be the terminator anyway.
 */
interface ParseExprOpts {
    /** Treat `%` as a terminator rather than the modulo operator (see above). */
    noModulo?: boolean;
}

/**
 * Circular-arc math for **curved geometry** — arc wall edges and circular rooms.
 *
 * ONE tessellator, ONE containment rule, ONE tangent rule. Everything a curve needs
 * downstream (hosting an opening, walking a wall by run length, a nav-grid ring, a
 * poché band, a bounding box, a radius call-out) is derived here so no consumer
 * re-derives trig of its own.
 *
 * ## Orientation convention (read this before touching a sign)
 *
 * Coordinates are SCREEN millimetres: +x right, +y **down**. In that space
 * `atan2(y, x)` INCREASES clockwise as drawn, so this module states every rotation as
 * the reader sees it on the sheet:
 *
 * - `sweep > 0` — **clockwise on the drawn plan**.
 * - `sweep < 0` — **counter-clockwise on the drawn plan** (the language default).
 * - `normal(d)` (from `../geometry.js`) is 90° clockwise from `d`, i.e. the **right**
 *   of the direction of travel.
 *
 * Travelling clockwise around a circle keeps the centre on your right, so an
 * `arc` edge's centre sits on `+normal` for `cw` and `−normal` for `ccw`. `major`
 * flips that side: the long way round from `a` to `b` in a given rotational
 * direction is the short way round about the OTHER candidate centre.
 *
 * ## Determinism
 *
 * The centre is closed-form (perpendicular bisector + one `sqrt`) — no trig, no
 * iteration. The tessellation vertex COUNT comes from integer arithmetic on a fixed
 * angular step, and the first/last tessellated vertices are the authored endpoints
 * verbatim (never re-derived through `cos`/`sin`), so a chord's ends are exact. The
 * interior vertices use `Math.cos`/`Math.sin`, which every consumer then routes
 * through `fmt()` — the same trig precedent the door swing, the dimension text angle
 * and the fixture ellipse glyphs use.
 *
 * Nothing here reads a geometry backend, so an arc renders and measures IDENTICALLY
 * with and without the optional `clipper2-wasm` dependency.
 *
 * An arc's radius check is decided exactly, in `BigInt` on the 0.001 mm lattice, never on `hypot`.
 */

/**
 * A circular arc edge, fully determined. `a`/`b` are the exact authored endpoints
 * (they lie on the circle up to the centre solve); `sweep` is signed radians —
 * positive clockwise as drawn (see the module header).
 */
interface Arc {
    center: Point;
    r: number;
    a: Point;
    b: Point;
    /** Signed swept angle in radians: `+` clockwise on the sheet, `−` counter-clockwise. */
    sweep: number;
    /** Angle of `a` about the centre, `atan2(dy, dx)` in screen space. */
    start: number;
}

/**
 * Shared axis-aligned rectangle math for the analysis/repair layer.
 *
 * The same point-in-rect / rect-overlap / wall-intrusion arithmetic used to be
 * re-implemented (with identical expressions) in lint, repair, resolve and the
 * occupancy flood-fill. It lives here once. Every helper is a pure expression —
 * callers rely on the exact float behaviour, so change nothing lightly: lint
 * warnings, repair pushes and the W_ROOM_OVERLAP check are all byte-pinned by
 * the test suite.
 */

/** A millimetre bounding box (origin top-left, +x right, +y down). */
interface BBox {
    x: number;
    y: number;
    w: number;
    h: number;
}

/**
 * Pure geometry helpers. All coordinates in millimetres. Deterministic.
 *
 * `doorLeaves` gives each leaf's sector (a `double` door's two) and is shared by `door.render()`
 * and every swing measure; `doorSwing` is the hinged leaf and returns null for a `double`. On a
 * curved host both hang each leaf on a jamb of the cut (`arcCutJambs`).
 * `sectorsObstruct` is the exact two-sector test (separating axes, no sampling).
 */

interface Bounds {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
}
/** The hinge/leaf/arc geometry of a door swing, in plan space (mm). */
interface DoorSwing {
    /** Hinge point (arc centre). */
    hinge: Point;
    /** Far jamb — the other side of the opening; the closed-leaf position. */
    farJamb: Point;
    /** Tip of the leaf at the fully-open (90°) position. */
    leafEnd: Point;
    /** Quarter-disc radius (= door width). */
    radius: number;
    /** SVG sweep flag for the minor arc from `leafEnd` to `farJamb` about `hinge`. */
    sweep: 0 | 1;
}
/** Minimal door shape the swing geometry needs (a resolved door). */
interface DoorLike {
    at: Point;
    width: number;
    hinge: DoorHinge;
    swing: DoorSwingDir;
    host: {
        a: Point;
        b: Point;
        thickness: number;
        arc?: Arc;
    } | null;
    /**
     * The door's kind, when it is not the default `hinged`. OPTIONAL on
     * purpose: every existing caller and fixture omits it and behaves exactly as
     * before, and the one new rule below is a two-line early return.
     */
    doorKind?: DoorKind;
}
/**
 * Hinge, far jamb, open-leaf tip and minor-arc orientation of a door's swing.
 * Computed **once** from the host wall so the renderer (leaf slab + arc primitive, every
 * backend) and every measure (the swing-clearance lint rules, `repair()`, `describe`'s
 * symmetry facts, the 3D package) agree on the exact quarter-disc the leaf sweeps. Returns
 * `null` for an unhosted door.
 *
 * On a CURVED host the leaf hangs on a jamb of the joinery's cut ({@link arcCutJambs}, the
 * span `openingCut` severs the wall along), on the wall's centreline, and closes along the
 * CHORD to the other jamb: a leaf is straight, as wide as that chord, and opens a
 * quarter-disc that wide to the `swing` side of the chord's direction (the tangent at the
 * doorway's direction, the chord being symmetric about it). So the leaf is measured where it
 * is drawn (card ARC1b). `hinge left|right` keeps its meaning — it is relative to the
 * direction of travel along the wall, which on an arc is the direction the arc turns (`ccw`
 * by default). Where the joinery makes no annular cut (`r ≤ t/2`) or the span closes on
 * itself (a door as wide as half the circle's run), the leaf is swung along the tangent at
 * the doorway, as on a straight run along the run's direction.
 *
 * Returns `null` for every NON-HINGED kind: a `double` door's two leaves are
 * {@link doorLeaves}'s, and a bypass, barn, bifold or pocket leaf sweeps no quarter-disc, so there is no hinge, no leaf radius and no arc to
 * report. Every caller already handles `null` — the renderer draws no leaf,
 * `W_SWING_OBSTRUCTED` stops flagging it (correctly: there is nothing to obstruct) and
 * `repair()` has one fewer obstacle. This is the ONE place the kind reaches the swing
 * model; nothing else about a door's geometry is kind-dependent.
 *
 * Public from the package root (ADR 0031); a consumer that needs every leaf calls
 * {@link doorLeaves}.
 */
declare function doorSwing(d: DoorLike): DoorSwing | null;
/**
 * Every leaf a door sweeps, as {@link doorSwing} draws one: a hinged door's one leaf; a `double`
 * door's two (plan-soundness PS2.11e), each half the width, hung on its own jamb and closing onto
 * the other at the doorway's centre, both to the `swing` side — exactly the pair
 * {@link isDoubleDoorPair} reads as one assembly. On a curved host the two hang on the cut's
 * jambs ({@link arcCutJambs}) and meet at the chord's middle. `[]` for an unhosted door and for
 * every kind that sweeps no quarter-disc. The drawing and every swing measure (the swing and
 * door–door lint rules, the clear zones, `repair`, `finish`, the symmetry facts, the 3D package)
 * read the leaves through this, so a `double` door is measured leaf by leaf, as drawn. Public
 * from the package root (ADR 0031).
 */
declare function doorLeaves(d: DoorLike): DoorSwing[];
interface WallSegment {
    a: Point;
    b: Point;
    thickness: number;
    category: string;
    /** Id of the wall this segment belongs to (so a host knows *which* wall). */
    wallId: string;
    /** Index of this segment within its wall's point list (0-based). */
    index: number;
    /**
     * Present only when this edge is a circular **arc** (`arc (x,y) radius R`).
     * `a`/`b` stay the CHORD endpoints, so every consumer written against a straight
     * run still reads a truthful, in-place edge and degrades gracefully; a consumer
     * that must be exact on a curve reads this and generalises (or declines with a
     * catalogued diagnostic — never silently approximates).
     */
    arc?: Arc;
    /**
     * True on EVERY segment of a wall that carries at least one `arc` edge — including its
     * straight ones.
     *
     * **Informational; no renderer reads it.** The joinery pass cuts every opening on
     * every host, curved or not, so there is nothing to branch on. Kept as a truthful fact
     * about the segment (and pinned by `test/curves.test.ts`) rather than removed from a
     * shape other code reads.
     */
    arcWall?: boolean;
}

/**
 * The fixture vocabulary and the dispatch to each category's drawn plan symbol.
 *
 * Furniture renders as a labelled rectangle, which reads as an empty box for a WC or a
 * shower. {@link fixtureGlyph} returns a small set of Scene primitives drawing a
 * recognizable plan symbol for known fixture categories, in the same drawing vocabulary as
 * the door arcs and window panes. `furniture.render()` calls this first and falls back to the
 * plain rectangle when it returns `null` — so a category with no symbol yet costs nothing and
 * changes no output.
 *
 * The symbols themselves live in the `glyphs-*.ts` domain modules beside this one; this file
 * is the vocabulary table plus the dispatch. Keeping the dispatch HERE is load-bearing:
 * `test/cli-manifest.test.ts` scrapes the `case "…"` labels out of this very file and
 * set-equates them with {@link FIXTURE_CATEGORIES}, which is what stops a category from being
 * advertised by `arch manifest` and then not drawn (or drawn and not advertised).
 *
 * Symbols are drawn with their "back" (the side placed against a wall) along the top edge of
 * the footprint, which matches the standard library sizes in `examples/lib/fixtures.arch`.
 * Pure and deterministic (no clock, no randomness).
 *
 * Dispatch, plus the single-source `FIXTURE_FAMILIES`; `glyph-lib.ts` holds the shared drawing
 * helpers, `glyphs-*.ts` the art by domain and `fixtures-catalog.ts` the semantics.
 */

/**
 * The materials a fixture family can be made of: the closed vocabulary the `rendered` theme tints
 * by (`Theme.materialTints`) and `packages/archlang-3d` shades by. It is that package's material
 * slots (`MATERIAL_SLOTS` in `packages/archlang-3d/src/materials.ts`) without `body`, its untagged
 * default, so a family's material names the same thing in 2D and 3D (visual-assets V-D2);
 * `test/material-vocabulary.test.ts` holds the two lists equal.
 */
declare const FIXTURE_MATERIALS: readonly ["wood", "wood_dark", "fabric", "cushion", "linen", "wool", "ceramic", "stone", "metal", "glass", "appliance", "screen", "paint", "rubber", "foliage", "bark", "soil", "water"];
type FixtureMaterial = (typeof FIXTURE_MATERIALS)[number];
/**
 * What a fixture family is made of: a PAIR of materials (one {@link FixtureMaterial} each).
 *
 * `primary` is the material of the symbol's body — the top a plan looks down on (a counter's
 * worktop, a bed's covers, a sofa's upholstery). `secondary`, where a family has one, is the
 * material of a second part (a sofa's cushions, a sink's bowl, a hot tub's water, a car's glass,
 * a bunk bed's mattress, a bicycle's tyres). The glyph decides which of its parts that is: most
 * fill their inner part with `GlyphCtx.basin`, which takes the secondary tint; a glyph whose
 * inner part is something else names it with `blank` or `fillFor`. A glyph reads both through its
 * `GlyphCtx`, never from here.
 */
interface FamilyMaterials {
    readonly primary: FixtureMaterial;
    readonly secondary?: FixtureMaterial;
}
/**
 * Every canonical family's material (visual-assets V-D2): a property of the FAMILY, never read
 * from a `label`, never a language keyword. An alias resolves through its family
 * ({@link familyMaterials}). Exported so the 3D package reads this table instead of retyping it;
 * `test/rendered-theme.test.ts` holds its keys equal to {@link CANONICAL_FIXTURES}. Frozen, on a
 * null prototype, so a consumer can neither edit it nor read an inherited key off it.
 */
declare const FIXTURE_FAMILY_MATERIALS: Readonly<Record<string, FamilyMaterials>>;
/** The materials of `category`'s family (an alias resolves through its family), or `undefined`
 *  for a word that is not catalogued. */
declare function familyMaterials(category: string): FamilyMaterials | undefined;

/**
 * Theme: colours, line-weight, and font for the rendered drawing.
 *
 * Resolution order (later wins): {@link DEFAULT_THEME} → the plan's `theme { … }`
 * directive → `CompileOptions.theme`. Merging is a shallow override, so any
 * subset of keys may be supplied at either layer.
 */

interface Theme {
    bg: string;
    pocheBase: string;
    pocheHatch: string;
    wallStroke: string;
    roomFill: string;
    roomLabel: string;
    areaLabel: string;
    furnitureStroke: string;
    furnitureFill: string;
    furnitureLabel: string;
    opening: string;
    doorLeaf: string;
    windowPane: string;
    dim: string;
    annotation: string;
    annotationMuted: string;
    column: string;
    /**
     * The ground tints — the flat colour an `outdoor` surface is filled with,
     * UNDER its hatch. Three, not eleven: the eleven `OUTDOOR_KINDS` map onto them
     * (`src/elements/outdoor.ts`'s `GROUND` table) because a palette entry per kind would
     * be eleven numbers to keep consistent across four themes for a distinction the eye
     * reads from the hatch anyway. `lawn` covers the planted surfaces, `water` open water,
     * `paving` every hard and timber surface (and a balcony, which takes no hatch).
     */
    lawn: string;
    water: string;
    paving: string;
    /** Outline + label ink for an `outdoor` surface and a `fence`. Muted on purpose: a
     *  ground edge is site information and must not compete with the building's fabric. */
    outdoorStroke: string;
    /** Multiplier on all stroke widths (1 = default). */
    lineWeight: number;
    /** SVG `font-family`. */
    font: string;
    /**
     * A soft fill per material, which a fixture symbol paints its body (and, where its family names
     * a secondary material, its inner part) with in place of `furnitureFill`/`opening`
     * (`GlyphCtx.fillFor`, `src/elements/glyph-lib.ts`; the family table is
     * `FIXTURE_FAMILY_MATERIALS`, `src/elements/fixtures-glyphs.ts`).
     *
     * Only the `rendered` theme has it (ADR 0023, the 2026-11-04 amendment): every other theme,
     * and the default, leaves it absent, so their symbols draw exactly as before. It is not a
     * directive key (`theme { … }` cannot set it); a layer that sets `furnitureFill` without it —
     * `theme rendered { furniture … }`, `style furniture { fill … }` — drops it, so an author's
     * one furniture colour still wins ({@link mergeTheme}).
     */
    materialTints?: Readonly<Partial<Record<FixtureMaterial, string>>>;
}
declare const DEFAULT_THEME: Theme;
/**
 * Named theme bases. `theme <name> { … }` merges the named base over the default
 * (and the block's overrides over that). These are *additions* over
 * {@link DEFAULT_THEME}; the default — and therefore default output — is
 * untouched. A one-liner `theme blueprint` looks finished with no block.
 */
declare const THEMES: Record<string, Partial<Theme>>;
/** Per-element style overrides, by element kind, as resolved Theme partials. */
type StyleMap = Record<string, Partial<Theme>>;
/** Parse `#rrggbb` (or `rrggbb`) to HSL in [0,1]; null if not a 6-digit hex. */
declare function hexToHsl(hex: string): {
    h: number;
    s: number;
    l: number;
} | null;
/** HSL in [0,1] → `#rrggbb` (deterministic rounding). */
declare function hslToHex(h: number, s: number, l: number): string;
/**
 * Derive a finished poché from a single wall colour (`theme from "#color"`):
 * the wall keeps its colour; the fill is a light tint of that hue and the hatch
 * a mid tint. Opt-in only — never fires unless `theme from` is written — so
 * existing plans (which carry the default poché) stay byte-identical.
 */
declare function derivePoche(wall: string): Partial<Theme>;
/**
 * Shallow-merge theme layers (later overrides earlier); ignores undefined.
 *
 * One rule beyond "later wins": a layer that sets `furnitureFill` and not `materialTints` drops
 * the tints an earlier layer brought. The tints are the theme's own furniture fills, so an
 * author's single furniture colour (`theme rendered { furniture … }`, `style furniture { fill … }`,
 * a `CompileOptions.theme` naming another base) replaces them rather than losing to them. A
 * theme without tints has nothing to drop, so for it this is the plain merge it always was.
 */
declare function mergeTheme(...layers: (Partial<Theme> | undefined)[]): Theme;

/**
 * Optional polygon-geometry backend seam.
 *
 * ---------------------------------------------------------------------------
 * **DEPRECATED: not consulted by the renderer.** Retained for API
 * compatibility only.
 *
 * `src/wall-lowering.ts` joins every wall — orthogonal, angled and curved alike —
 * in one closed-form, zero-dependency pass (`geometry/joinery.ts`). Nothing in the
 * rendering path calls a `GeometryBackend` any more, so registering one changes no
 * byte of any output; `test/union.test.ts` and `test/miter-limit.test.ts` assert
 * exactly that, in both directions. `clipper2-wasm` has moved from
 * `optionalDependencies` to `devDependencies`, where it survives as the ANGLED
 * ORACLE in `test/joinery-oracle.test.ts` — nothing zero-dependency can answer an
 * oblique or curved boolean, so the property suite still needs it.
 *
 * These exports are kept because `src/index.ts` is append-only and a plugin may hold
 * them. **Removing them is a MAJOR**, deferred by name in ADR 0018. See that ADR for
 * why the seam existed and what replaced it.
 * ---------------------------------------------------------------------------
 *
 * The zero-dependency core handles the common case — axis-aligned wall
 * rectangles unioned (and openings subtracted) by `geometry/union.ts`'s
 * rectilinear boolean — entirely without this seam. For *angled* (non
 * axis-aligned) walls a true polygon boolean is needed to merge segment
 * rectangles into one seamless outline; that is what a `GeometryBackend`
 * provides.
 *
 * A backend was **opt-in**: nothing loaded unless a caller registered one via
 * {@link setGeometryBackend}, and the CLI did that by lazily loading the
 * `clipper2-wasm` adapter. It no longer does — `src/cli/serialize.ts` stopped calling
 * `tryLoadGeometryBackend`, and that helper is gone.
 *
 * The registry is a synchronous module-level slot so the pure, synchronous
 * `toScene()`/`compile()` pipeline can consult it without becoming async: the
 * (async) WASM instantiation happens once, ahead of time, in the caller. Feeding
 * the engine deterministic coordinates keeps its output stable.
 *
 * Prior art: Clipper2 (`Union`/`Difference`/`InflatePaths`, integer-coordinate
 * robustness) and D2's pluggable `LayoutGraph` seam shape.
 */

/** How a polygon path is offset at its corners (Clipper2 `JoinType`). */
type JoinKind = "miter" | "bevel" | "round";
/**
 * A polygon boolean/offset engine. All paths are closed loops of absolute
 * millimetre points (the first point is **not** repeated at the end); results
 * follow the same convention. Implementations must be deterministic for a given
 * input so the compiler stays byte-for-byte reproducible.
 */
interface GeometryBackend {
    /** Union of all input polygons → boundary loops (outer CCW + holes). */
    union(polys: Point[][]): Point[][];
    /** `(⋃ subj) \ (⋃ clip)` → boundary loops. */
    difference(subj: Point[][], clip: Point[][]): Point[][];
    /** Offset a single path by `delta` mm (positive = outward) → boundary loops. */
    offset(path: Point[], delta: number, join: JoinKind): Point[][];
}
/** Register (or clear, with `null`) the active polygon-geometry backend. */
declare function setGeometryBackend(backend: GeometryBackend | null): void;
/** The active backend, or `null` when none is registered (the default). */
declare function getGeometryBackend(): GeometryBackend | null;

/**
 * Material hatch patterns — a small named hatch *library*. Each material maps to
 * an SVG `<pattern>` builder (for the SVG backend), a natural rotation, and a
 * predefined DXF HATCH pattern name (so the hatch survives to CAD as a real
 * `HATCH` entity, not just boundary lines).
 *
 * Zero-dependency and deterministic. `poche` is the default (a 45° hatch);
 * the rest are selectable via `wall <kind> thickness N material <name> { … }`,
 * optionally scaled/rotated with `material <name> scale <s> angle <a>`. Patterns
 * are monochrome (base + line colours) so they stay theme-driven.
 *
 * A {@link HatchSpec} (material + scale + angle) is the data the Scene carries;
 * `scale` multiplies the tile size and `angle` is added to the pattern's natural
 * rotation. The default spec (`scale 1`, `angle 0`) renders byte-identically to
 * the unparameterised hatch.
 */
interface HatchCtx {
    fmt: (n: number) => string;
    /** Hatch module size in user units (derives from refDim). */
    gap: number;
    /** A thin stroke width. */
    thin: number;
    base: string;
    line: string;
    /** Tile-size multiplier (DSL `scale`; default 1). */
    scale: number;
    /** Extra rotation in degrees added to the pattern's natural angle (DSL `angle`; default 0). */
    angle: number;
}
/** Builds the inner markup of a `<pattern>` (id + attributes are added by caller). */
type HatchDef = (id: string, c: HatchCtx) => string;
/**
 * The patterns `room … floor` takes, from the three lists above. A pattern and not a colour: it is
 * monochrome and theme-driven, reaches DXF as a `HATCH` and has a legend row. The words of
 * {@link KNOWN_MATERIALS} here are drawn with no base ({@link HatchSpec.bare}), so a tiled room
 * does not take the tint of a wall; a ground or floor-only pattern paints no base anyway.
 */
declare const FLOOR_MATERIALS: readonly ["tile", "paving", "deck", "concrete", "timber", "carpeting", "stone"];
/** One `room … floor` pattern. */
type FloorMaterial = (typeof FLOOR_MATERIALS)[number];
/** A concrete hatch request: which pattern, scaled and rotated how. */
interface HatchSpec {
    material: string;
    scale: number;
    angle: number;
    /** A floor's: the wall pattern of this name, drawn with no base. Absent on every other spec. */
    bare?: true;
    /** A wall's under `style wall { fill | hatch }`: the base and line its pattern is drawn in, in place
     *  of the drawing's. No wall pattern id is shared with a ground or floor pattern, so the walls'
     *  `<pattern>` (and the legend swatch reusing it) takes the walls' ink and nothing else does. */
    ink?: {
        base: string;
        line: string;
    };
}
/** The hatch spec a wall fills with (material + scale + angle). */
declare function hatchOf(w: {
    material: string;
    hatchScale: number;
    hatchAngle: number;
}): HatchSpec;
/** Stable grouping key for a hatch spec (walls sharing it union together). */
declare function hatchKey(h: HatchSpec): string;

/**
 * Instance frames — the rigid transform behind `place` (component v2).
 *
 * A component is authored in LOCAL coordinates from `(0,0)`; a `place` names where that
 * origin lands and, optionally, a quarter-turn and an axis reflection. This module is the
 * one place that transform lives:
 *
 *  - {@link Frame} is a 2×2 integer matrix plus a translation. Every entry is `-1|0|1`
 *    and `|det| = 1`, so a frame is EXACT — no trig, no floats introduced, and the
 *    composition of two frames is another such frame (nested `place` just multiplies).
 *    Its linear part is an element of the group D4 (`src/algebra/d4.ts`).
 *  - {@link transformElement} maps a resolved element from its instance's local frame to
 *    plan-global coordinates. It is applied to the element the resolver already produced,
 *    NOT to the resolver's inputs — see the note below. Each element module owns its own
 *    action (`ElementDef.transform`, handed a {@link makeTransformCtx} facade).
 *
 * **Why transform the OUTPUT and not the input coordinates.** Every derived-geometry rule
 * in the resolver is stated in world terms — `anchor top-left` names a corner of the page,
 * `against wall … side left` names a face, `hinge left` names a side of the wall's
 * traversal direction, `dims auto` measures page axes. Feeding pre-rotated coordinates
 * into those rules would silently mean something different, so every element resolver
 * would have to learn what a frame is. Resolving the instance in its own frame and then
 * applying one rigid transform keeps all of that code untouched and is exactly
 * equivalent, because a rotation/reflection is an isometry of the rectilinear world: the
 * only rules that are not equivariant are the handed ones, and each element's `transform`
 * flips those explicitly (a door's `swing`, a `dim`'s signed `offset`, a fixture's
 * quarter-turn).
 *
 * **Grid snapping happens in the author's frame, BEFORE the transform**, so a round-half-up
 * tie (`50` on a 100 grid snaps to `100`, and `mirror x` then carries it to `-100`, where
 * authoring `-50` in plan space would have snapped to `0`) is a property of the authored
 * frame, not a defect of the group action.
 *
 * Determinism: pure integer arithmetic on the matrix; the only division is the `/ 2`
 * already present in the resolved geometry. `transform(transform(p, f), inverse(f)) === p`
 * byte-for-byte.
 *
 * Each element carries itself across through `ElementDef.transform` (a `TransformCtx` facade); a
 * plugin kind without one is refused inside a `place` (`E_INSTANCE_NO_TRANSFORM`), never thrown.
 * `place` resolves an instance in its own frame, then this carries it into plan coordinates; never
 * pre-transform a resolver's input.
 */

/**
 * A placed instance's coordinate frame: `p_global = M · p_local + t`.
 *
 * `M = [a b; c d]` is a signed permutation matrix (a quarter-turn optionally composed
 * with an axis reflection). `prefix` is the dotted instance path every id born inside the
 * instance is namespaced with.
 */
interface Frame {
    a: number;
    b: number;
    c: number;
    d: number;
    tx: number;
    ty: number;
    /** Dotted instance path (`west`, `west.inner`) — the id namespace. */
    prefix: string;
    /** Component name the instance was made from (for `describe()`). */
    component: string;
    /** The authored quarter-turn, for `describe()`/diagnostics (composed, mod 360). */
    rotate: 0 | 90 | 180 | 270;
    /** The authored reflection, when the composed frame has one. */
    mirror?: "x" | "y";
    /** Byte span of the `place` statement, in the file the `place` was written in. */
    span?: Span;
    /** The file the `place` statement lives in (absent = the compiled source). */
    file?: string;
    /**
     * For a NESTED instance only: the enclosing instance's frame, and this `place`'s own
     * frame relative to it (what {@link makeFrame} built before {@link composeFrame}). Absent
     * on a top-level instance, whose frame is its own local frame. The resolver walks these
     * to express a descendant in an ancestor's local frame by composing the authored frames,
     * with the same arithmetic the ancestor's body gets when it is compiled as the plan.
     * Resolver-internal: {@link makeTransformCtx} strips both, so an element's `transform`
     * (a plugin's included) never sees them.
     */
    parent?: Frame;
    local?: Frame;
}

/**
 * The dihedral group D4 — the eight symmetries of a square: four quarter-turns and four
 * axis reflections — with ONE encoding and ONE normal form.
 *
 * Every rectilinear direction fact in the compiler is an action of this group: a `place`
 * frame's linear part, a fixture's quarter-turn and back edge, a rail edge, a facade side,
 * a compass letter. They used to be re-encoded site by site as switches and look-up
 * tables; this module is the one place the group and its actions live.
 *
 * **Conventions.** Page coordinates: +x right, +y DOWN. So the generator `R` is a quarter
 * turn CLOCKWISE on screen, `(x, y) ↦ (−y, x)`, and `Fx` negates x, `(x, y) ↦ (−x, y)`.
 * **Normal form:** every element is `R^k · Fx^f` (reflect first, then turn) — exactly the
 * `(rotate, mirror x)` pair `frame.ts`'s `composeFrame` re-derives for `describe()`.
 * `mirror y` is not a new element: `Fy = R² · Fx`.
 *
 * A domain-free LEAF: it imports nothing at runtime and only types from `../ast.js`
 * (`test/algebra-leaf.test.ts`). Everything is integer table arithmetic — no trig, and
 * every table is written with literal zeros, so no `-0` is ever introduced here.
 */

/** A quarter-turn count, CLOCKWISE on screen (+y down). */
type QuarterTurn = 0 | 1 | 2 | 3;
/** One element of D4 in normal form: `R^k · Fx^f`. */
interface D4 {
    readonly k: QuarterTurn;
    readonly f: 0 | 1;
}
/** A side of an axis-aligned rectangle (= fixture-orientation's `RectEdge`, the AST's
 *  `RailSide`, the facade model's `Side`). `top` is −y (the page's top). */
type Side = "top" | "right" | "bottom" | "left";

/**
 * The datum table (ADR 0028 §1): what one resolution group's rooms and grid axes expose as
 * lines, frozen after every room is placed and before any wall resolves.
 *
 * A group is the root plan or one `place`d instance (ADR 0016). Its table holds every room
 * the group can see — its own and its descendants', carried into its frame under their
 * relative ids (`west.main`) — because that is exactly the room list the group resolves
 * against. A rectangular room contributes its four edge lines and its centre, in the frame
 * the group is resolved in (`+y` down, so `top` is the smaller `y`). A `polygon` or `circle`
 * room, a room that could not be placed, and a room of no positive size contribute no
 * lines; the table records why, so a later reader can refuse with the right code rather
 * than report an unknown name. A rectilinear polygon contributes its ring as well: its sides
 * are read from the ring at the read ({@link edgeOfRoom}), one run or a refusal, so a plan that
 * reads none pays nothing, and `door|opening between` takes the ring where it would take lines.
 *
 * The table is built and frozen here and read by the room-edge datums of the language
 * (`hall.top`, ADR 0028 §2) through the readers below, which the resolver installs on the
 * evaluator (`withDatumReader`, `src/expr.ts`) for the phase it is in. Building it is new
 * work, so it is charged to the step meter before it allocates.
 *
 * The same readers answer a positioning axis by its label (`axis.3`, `axis.B`, {@link axisRead}).
 * The axes are evaluated before the root group's rooms, so unlike an edge an axis also reads in
 * the room pass. They read every plan-level `let`, so like an edge it never reads at expansion;
 * and an instance sees none, because a component's coordinates are its own frame's (ADR 0016 §3).
 */

/** A rectangular room's lines: edges and centre, in the group's own frame (mm). */
interface RoomDatums {
    readonly top: number;
    readonly bottom: number;
    readonly left: number;
    readonly right: number;
    readonly cx: number;
    readonly cy: number;
}
/** Why a room the group can see exposes no lines. */
type DatumRefusal = "polygon" | "circle" | "unplaced" | "degenerate";
/** One positioning axis of the plan's `axes` block (root group only). */
interface DatumAxis {
    readonly axis: "x" | "y";
    /** The axis's derived label (`1`, `2`, … for `x`; `A`, `B`, … for `y`). */
    readonly label: string;
    /** Its position, grid-snapped as the axis is drawn (mm). */
    readonly pos: number;
}
/** A group's frozen datum table. Every level of it is read-only and `Object.freeze`d. */
interface DatumTable {
    /** Rectangular rooms by id, in the order the group sees them. */
    readonly rooms: ReadonlyMap<string, RoomDatums>;
    /** Rooms the group can see that expose no lines, by id, with the reason. */
    readonly refused: ReadonlyMap<string, DatumRefusal>;
    /** The rectilinear polygons among `refused`, by id, each with its ring (the room's own, in the
     *  group's frame). `null` for a ring the room itself refused: that room has reported it. */
    readonly rings: ReadonlyMap<string, readonly Point[] | null>;
    /** The plan's positioning axes, sorted and labelled as drawn; empty in an instance. */
    readonly axes: readonly DatumAxis[];
}

/**
 * Openings by relation (ADR 0028 §5): where a `door|window|opening` stands when its position
 * is written against the rooms rather than against a wall.
 *
 * - `between <A> and <B> [at <pos>]` (door, cased opening): the one wall body on the shared
 *   edge run of two rooms, rectangular or rectilinear, derived or authored, at a position
 *   measured along that run. A polygon can share several runs with a room: the position then
 *   has to pick one, which only `<mm> from <room>.<edge>` can, and any other is refused.
 * - `on <room>.<edge> [at <pos>]` (door, window, cased opening): the one EXTERIOR wall body on
 *   that edge of the room, at a position measured along the edge. An edge can carry several
 *   bodies, say part exterior, part partition. The position is still measured along the whole
 *   edge, and names one point of it before any wall is read, so where the opening lands is
 *   arithmetic: its whole span on one exterior body and no other wall stands there, and any
 *   other landing refuses.
 * - The datum positions on the existing `on <wall> at …` form: `<mm> from start|end`,
 *   `<mm> from <room>.<edge>`, `axis <label>` ({@link datumAccess}, read by `attach.ts`).
 *
 * A position is `center`, `<mm> from start|end` (the run runs from its end with the smaller
 * coordinate, ADR 0028 §3), `<mm> from <room>.<edge>` (an edge perpendicular to the run
 * through one of its ends: the offset runs from that end into the run) or `axis <label>`
 * (a positioning axis crossing the run). Every offset is to the opening's CENTRE, as `on
 * <wall> at <mm>` always measured. A door and a cased opening must write one; a window
 * defaults to `center`. Nothing is chosen: every case with no single answer refuses.
 *
 * **The nib is enforced, never slid.** A relational opening whose jamb comes nearer than
 * `max(100 mm, host thickness / 2)` to a meeting wall's face (the measure and the default
 * values of `W_OPENING_AT_JUNCTION`, `src/opening-junctions.ts`), runs into a meeting wall,
 * or runs past the end of its run or its host, is refused with `E_OPENING_NIB` naming the
 * nearest legal position. An `open between` boundary voided over its whole clear span is no
 * meeting wall ({@link standingJunctionSpans}). Step meter (`MAX_EVAL_STEPS`, `src/expr.ts`):
 * every scan is charged before it runs, one step per wall segment, wall point, run or axis it reads.
 *
 * `window on <room>.<edge> at corner <room>.<edge>` ({@link placeCorner}) runs a window out to a
 * corner of the two walls. Its span ends on the other wall's outer face, so `at ± width / 2` is
 * still the span, and with the window on that wall the two ordinary cuts cover the block the walls
 * make there. What is not a true corner of two walls refuses (`E_WINDOW_CORNER`).
 */

/** What the resolver lends a relational opening: the group's frozen datum table, and a read
 *  of a dotted datum name through the group's own reader (its refusals included). */
interface DatumAccess {
    table: DatumTable;
    /** The value of `name` read as a datum: `undefined` when it is not one, `null` when the
     *  reader refused it (the diagnostic is already pushed, through `reword` when one is given).
     *  One step, charged by the caller. */
    read(name: string, span: Span | undefined, reword?: (d: Diagnostic) => Diagnostic): number | null | undefined;
    /** Whether a bare compass word may stand for a frame direction in this group (the root of a
     *  plan whose `north` is `up`, ADR 0028 §2), and why not when it may not: what `segment
     *  north` reads (`src/segment-select.ts`). Absent = refused. */
    compass?: {
        aliases: boolean;
        why: string;
    };
}

/**
 * **`sheet text { … }`** — the words a sheet draws, and the decimal mark of its numbers, as the plan
 * writes them (issue #403).
 *
 * Authored, never shipped: the core holds no translation, only the English words a sheet has always
 * drawn ({@link SHEET_WORDS}). A key the plan does not write keeps its English word, so a plan with no
 * block is {@link PLAIN_SHEET_TEXT}, which returns the bytes every site returned before this module.
 *
 * It reaches the drawing and nothing else. `toScene` reads it from the resolved plan; `describe()` never
 * does, and a `lint()` message never quotes it. Only the two drafting rules that read the drawn sheet see
 * these strings, as they see any other drawn text (`W_ANNOTATION_OVERLAP`, `W_TITLE_OVERFLOW`).
 *
 * Pure: what it reads is the source. No environment, `Intl` or `toLocaleString`.
 *
 * The plan's decimal mark is `num-format.ts` `drawnDecimal`; only `toScene` reads the words, and
 * `PLAIN_SHEET_TEXT` is a plan with none.
 */

/** One `key "value"` line of a `sheet text` block. */
interface SheetTextEntry {
    key: string;
    value: string;
    span: Span;
}
/** What the drawing asks of a plan's wording. */
interface SheetText {
    /** The word drawn for `key`: the plan's, else the English. An unkeyed word (`-`) is itself. */
    word(key: string): string;
    /** Did the plan write this key? A column widens only for a word the plan wrote. */
    has(key: string): boolean;
    /** A number already printed, with the plan's decimal mark. For drawn text only. */
    num(printed: string): string;
    /** A length in mm, as a drawn dimension prints it: `fmt2`, with the plan's decimal mark. */
    mm(n: number): string;
    /** A number this sheet drew, with the decimal point again: lint messages stay English. */
    plain(drawn: string): string;
}

/**
 * Element registry: the single extension point. Each element type is one module
 * exporting an {@link ElementDef}; parse/resolve/render iterate the registry
 * rather than a hard-coded switch. Adding an element = one new module + one
 * `register` line in `elements/index.ts`.
 */

/** Parser facade handed to `ElementDef.parse` — the existing recursive-descent helpers. */
interface ParseCtx {
    peek(o?: number): Token;
    next(): Token;
    eat(type: Token["type"]): Token;
    eatKeyword(kw: string): Token;
    eatIdent(): Token;
    eatNumber(): number;
    eatString(): string;
    isKeyword(kw: string, o?: number): boolean;
    isType(type: Token["type"]): boolean;
    /** Is `value` a keyword that begins a plan/body statement (for parse recovery)? */
    isStatementStart(value: string): boolean;
    /** Parse a `(expr, expr)` point. */
    parsePoint(): ExprPoint;
    /** Parse an arithmetic expression. `opts` tunes the shared Pratt parser for one
     *  slot — see {@link import("./expr.js").ParseExprOpts}; there is deliberately no
     *  second expression grammar. */
    parseExpr(opts?: ParseExprOpts): Expr;
    /** Parse a size: either a `WxH` dimension literal or `<expr> x <expr>`. */
    parseDimensions(): {
        w: Expr;
        h: Expr;
    };
    /** Parse a string literal as an expression (a string-interpolation template),
     *  evaluated to text at resolve via {@link ResolveCtx.evalStr}. */
    parseStringExpr(): Expr;
    parseIdOpt(): string;
    /** The span from byte `start` to the end of the last token read. */
    spanFrom(start: number): Span;
    /** Report a fatal parse error at `t` (defaults to the current token); never returns. */
    fail(msg: string, t?: Token): never;
    /** {@link fail} reported at `span` (a whole statement), with the current token's hints. */
    failAt(msg: string, span: Span): never;
    /** {@link fail} where `t` (the current token by default) should have been one of `near`,
     *  reported at `span` (`t`'s own by default): a misspelling of one of them gets a did-you-mean
     *  hint and a fix that rewrites `t` alone (AF2). Optional, so a caller's own `ParseCtx` stays
     *  valid; the built-in elements fall back to `fail`/`failAt` without it. */
    failNear?(msg: string, near: readonly string[], t?: Token, span?: Span): never;
    /** {@link fail} with what the grammar would have read at `at.t` (the current token by default;
     *  AF4, `Diagnostic.expected`): words as written, punctuation as typed and token classes as
     *  `TOKEN_TEXT` writes them (`src/grammar/tokens.ts`). `at.span` is reported (the token's own by
     *  default), and `at.near` gives {@link failNear}'s did-you-mean. Optional, as `failNear` is:
     *  `failExpected` (`src/clause-order.ts`) falls back to `fail`/`failAt`/`failNear` without it. */
    failExpected?(msg: string, expected: readonly string[], at?: {
        t?: Token;
        span?: Span;
        near?: readonly string[];
    }): never;
    /** Report a catalogued diagnostic and keep parsing (a duplicate clause, `E_DUP_CLAUSE`). */
    diag(d: Diagnostic): void;
}
/** Semantic-analysis facade handed to `ElementDef.resolve`. */
interface ResolveCtx {
    grid: number;
    snap(v: number): number;
    snapPt(p: Point): Point;
    /**
     * Evaluate an expression against the current binding environment. A context the compiler
     * builds sets this and the deprecated member below to one function; the built-in elements
     * call whichever of the two a wrapping plugin replaced (`evaluatorOf`, `src/evaluator.ts`).
     * Code that builds a `ResolveCtx` itself provides it (or spreads a context it was given).
     */
    evaluate(e: Expr): number;
    /**
     * @deprecated Use {@link ResolveCtx.evaluate}, the same function on every context the
     * compiler builds. Kept for third-party plugins (ADR 0018, the surface is append-only); removed
     * only at a MAJOR. A method, as it always was (its parameter checks bivariantly); the name is
     * quoted so the declaration holds no `eval` call pattern for code scanners to flag
     * (`test/no-dynamic-code.test.ts`), and the formatter is told to keep the quotes.
     */
    "eval"(e: Expr): number;
    /** Evaluate an expression to a string (for interpolated labels/text). */
    evalStr(e: Expr): string;
    /** Evaluate an expression-point to a concrete point. */
    evalPt(p: ExprPoint): Point;
    /** Resolved id of the element currently being resolved. */
    id: string;
    /**
     * This storey's floor-to-floor height in mm (the vertical datum layer) — the
     * `level`'s own `height`, else the plan's, else `STOREY_HEIGHT` (`src/datum.ts`).
     *
     * It is on the context rather than looked up per element because the fallback chain must
     * have exactly one implementation: a wall with no `height` clause is this tall, and an
     * element that re-derived it would be the second place to get it wrong.
     */
    storeyHeight: number;
    /** Resolved walls, ready before openings resolve (walls resolve first). */
    walls: RWall[];
    /** Resolved rooms (absolute ones carry final coords; relational ones are placed
     *  after resolve, so their `at` is still a placeholder here). */
    rooms: RRoom[];
    hostSegment(at: Point, ref?: string): WallSegment | null;
    isOnWall(at: Point, ref?: string): boolean;
    /**
     * Is a span measured in `file` (another element's `_file`; absent = the compiled source)
     * measured in the same source as the statement now resolving? A related span is read in
     * its diagnostic's source, so one pointing at another element is offered only when this
     * holds: a wall carried in from an imported component's instance has offsets into that
     * module, not into the importer (card AF1).
     */
    sameFile(file: string | undefined): boolean;
    /** Active `set <kind>(…)` overrides for the element being resolved (by attr
     *  name), or undefined when none are in scope. Elements apply these only to
     *  attributes the user left unspecified. */
    defaults?: ReadonlyMap<string, Value>;
    /** Current time from the {@link import("./world.js").World} seam, when provided.
     *  Absent unless the caller supplied a World with `now` — so time-dependent
     *  output is always injectable (never a hidden `Date.now()`) and stays
     *  deterministic in tests. */
    now?(): Date;
    diag(d: Diagnostic): void;
    /** Report a mistake read off the source text, not off an evaluated value (arithmetic on a
     *  declared axis): it stands as a root cause when its element is dropped for reading the
     *  error value (AF3), where a {@link diag} report goes with the element. Absent: `diag`. */
    rootDiag?(d: Diagnostic): void;
    /**
     * Record `d`, an error already reported with which a wall-deriving statement (`walls from rooms`)
     * refused to derive any wall from `rooms` (RM9.4), as the root of what follows from it in this
     * group ({@link refusedDerivation}); `overlaps` are the pairs of rooms it refused for overlapping,
     * as `"a b"`. Optional (append-only).
     */
    derivationRefused?(d: Diagnostic, rooms: ReadonlySet<string>, overlaps?: ReadonlySet<string>): void;
    /**
     * The root, as a {@link Diagnostic.cause}, of an opening with no wall to stand in on an edge of one
     * of `rooms`: the first refusal {@link derivationRefused} recorded in this group whose rooms hold
     * one; with `overlap`, of two rooms that share no edge: the first that refused `rooms[0]` and
     * `rooms[1]` for overlapping. Undefined when there is none. Optional (append-only).
     */
    refusedDerivation?(rooms: readonly string[], overlap?: boolean): NonNullable<Diagnostic["cause"]> | undefined;
    /**
     * The elements of the group being resolved (the root plan, or one `place`d instance) that
     * have resolved so far, in source order, in the group's own frame: its own statements
     * only, never a descendant's (ADR 0016). Optional because this interface is append-only;
     * the resolver behind `compile()` always provides it.
     */
    group?(): readonly ResolvedElement[];
    /**
     * Count `n` elements the statement being resolved is about to DERIVE toward the plan's
     * element budget (`MAX_ELEMENTS`), beyond what was charged for it at expansion. Returns false
     * once the budget is crossed: the statement must then derive nothing and report
     * `E_ELEMENT_LIMIT`. Optional (append-only); absent means no budget.
     */
    elementBudget?(n: number): boolean;
    /**
     * The group's frozen datum table and a read of a datum name through the group's own reader
     * (ADR 0028 §2), for the relational openings of §5 (`between <A> and <B>`, `on
     * <room>.<edge>`, `from <room>.<edge>`, `axis <label>`). Present for every statement that
     * resolves after the group's rooms. Optional (append-only).
     */
    datums?: DatumAccess;
    /**
     * Is `ref` the id of a wall this group sees that a pairwise form (`wall … between|around`,
     * ADR 0028 §4) refused? Such a wall has no points and is in no wall list, so a reference to
     * it says the wall could not be placed rather than that no wall has that id. Optional
     * (append-only).
     */
    unplacedWall?(ref: string): boolean;
    /**
     * The plan's `north`, for an element that turns a compass word into a page direction (a
     * `section`'s `look`). Optional (append-only); absent means `up`.
     */
    north?: NorthDir;
    /**
     * The binding a length expression squares (`W*W`, or a name bound to a value `W*W` made), read
     * off the current environment without evaluating anything (`squaredName`, `src/expr.ts`); for
     * `W_AREA_AS_LENGTH` (AF10 step 2, first slice). Optional (append-only); absent means never.
     */
    squaredName?(e: Expr): string | undefined;
    /**
     * How many imperial literals (`12ft`, `6in`) the plan's source and the modules it imports hold,
     * each rounded to a whole millimetre on its own: a relational opening's line that misses a wall by
     * at most half a millimetre per literal (5 mm at most) is then said to be maybe that rounding
     * (UF.13). Optional (append-only); absent means none.
     */
    imperial?: number;
}
/**
 * Render facade handed to `ElementDef.render`. Elements emit positioned
 * primitives ({@link SceneNode}) — no string building — so they need only the
 * resolved theme (colours), derived sizes (font/stroke numbers), and the drawing
 * bounds. Number formatting + XML escaping now live in the backends.
 */
interface RenderCtx {
    theme: Theme;
    sizes: RenderSizes;
    bounds: Bounds;
    /**
     * Deterministic millimetre formatter for *computed label text* (e.g. a
     * dimension's measured length when no explicit `text` is given). Rounds to 2
     * decimals and strips trailing zeros, so the value an element bakes into a
     * `text` primitive reads identically in every backend (SVG, DXF, …).
     */
    fmt(n: number): string;
    /**
     * `true` when the wall lowering will **subtract every opening from the wall
     * solid** — i.e. the wall lowering has already opened a real hole at each
     * door/opening, jamb end-caps included, with the floor continuous through it.
     *
     * **`toScene` always sets it.** The joinery pass (`wall-lowering.ts`) cuts every
     * opening on every host — straight, angled and curved alike — so there is no shape of
     * plan whose passages are unvoided.
     *
     * The field stays because {@link RenderCtx} is append-only, and it stays OPTIONAL
     * because absent must keep meaning "assume nothing was voided" — a hand-built
     * `RenderCtx` (a plugin, a unit test) then keeps the safe opaque behaviour rather
     * than silently drawing a passage over solid wall.
     */
    openingsVoided?: boolean;
    /**
     * Is `p` INSIDE the building on the storey being drawn — on a room's floor, or in a
     * `void` (a stair well or double-height space has no floor here, but it is not outside)?
     * Asked of every room's own shape (its ring when it has one) and every void's rectangle,
     * after relational placement and after every `place` frame — the drawing's rooms, not
     * the partial list a resolver sees.
     *
     * A window asks it one wall thickness off its wall's CENTRELINE on each side (half a
     * thickness clear of each face) to find its EXTERIOR side — the side where the answer is
     * no — the probe `windowFacingPage` (`src/site.ts`) makes. Optional because this
     * interface is append-only: absent means "unknown", and an element must then draw
     * nothing that depends on the answer.
     */
    floorAt?(p: Point): boolean;
    /**
     * `schedule rooms net`: the area figure a room's stamp prints, as the room schedule's NET AREA
     * column holds it (m², two decimals), or `undefined` for a room with no net figure. Absent
     * (every plan without the word) means the stamp is the centreline area, as it always was.
     * Optional because this interface is append-only.
     */
    netAreaOf?(id: string): number | undefined;
    /**
     * The plan's `sheet text`: the words and the decimal mark an element's drawn text takes. Absent
     * (a hand-built context) means the English, as `fmt` above carries the mark for a measured
     * length. Optional because this interface is append-only.
     */
    text?: SheetText;
}
/**
 * Frame facade handed to `ElementDef.transform` — the rigid map a `place`d instance
 * applies to its resolved elements, so an element module (or a plugin) carries its own
 * fields across without importing `frame.ts`.
 *
 * The frame is a signed permutation plus a translation: exact, no trig, no float
 * introduced. Every method maps LOCAL (instance) coordinates to PLAN coordinates. Handed
 * facts — a door's swing, a dim's signed offset, a symbol's chirality — are the element's
 * own business: flip them when {@link TransformCtx.reflected} is true.
 */
interface TransformCtx {
    /** The instance frame (read it; never mutate it). */
    readonly frame: Readonly<Frame>;
    /** The element's id, already namespaced by the instance path (`west.main`). */
    readonly id: string;
    /** Does the frame reverse orientation (`det < 0`)? */
    readonly reflected: boolean;
    /** Does the frame swap the x and y axes (a 90°/270° turn)? Then a centred `w`/`h` swap. */
    readonly swapsAxes: boolean;
    /** Map a point. */
    point(p: Point): Point;
    /** Map an axis-aligned rectangle given as TOP-LEFT + size (re-cornered, extents swapped). */
    rect(at: Point, size: {
        w: number;
        h: number;
    }): {
        at: Point;
        size: {
            w: number;
            h: number;
        };
    };
    /** Map a solved arc (sweep reverses under a reflection). */
    arc(a: Arc): Arc;
    /** Map a wall segment (a hosted opening's resolved host), namespacing its wall id. */
    segment(s: WallSegment): WallSegment;
    /** Carry a fixture's quarter-turn through the frame (the rotation part only). */
    quarterTurn(d?: number): 0 | 90 | 180 | 270;
    /** The side a rectangle side becomes (its outward normal pushed through the frame). */
    side(s: Side): Side;
    /** Namespace an id with the instance prefix (`main` → `west.main`). */
    nsId(id: string): string;
}
/**
 * Documentation for one element parameter — the single source consumed by the
 * LSP (hover, completion, signature help) and the docs. `optional` params render
 * in `[brackets]` in the synthesized signature.
 */
interface ParamDoc {
    name: string;
    /** A short type hint, e.g. "point", "number", "string", "left|right". */
    type: string;
    /** Whether the parameter may be omitted. */
    optional?: boolean;
    /** Default applied at resolve when omitted (shown in hover). */
    default?: string;
    /** One-line human description. */
    doc: string;
}
/**
 * One element type. `TNode`/`TResolved` are the concrete node/IR types; the
 * registry stores these widened to the unions, and each module narrows via the
 * `kind` discriminant.
 */
interface ElementDef {
    /** Discriminant used for id-assignment, resolve, and scene dispatch. Built-ins
     *  use the {@link ElementKind} union; third-party plugins may introduce a new
     *  string kind (dispatch is by string equality, so any unique value works). */
    kind: ElementKind | (string & {});
    keyword: string;
    /**
     * A CONTEXTUAL keyword: the statement starts here only when this answers true, with the keyword
     * as the current token. Otherwise the word is read as it always was (a binding, an assignment, a
     * macro call), and it is never a statement start for parse recovery, so `room id=<keyword>` keeps
     * parsing. Absent: the keyword is reserved, and every statement it begins is this element's.
     */
    contextual?(ctx: ParseCtx): boolean;
    /**
     * A plan-level statement only: written in a `level`, `zone`, `component` or control-flow body it
     * is consumed and refused with this catalogued `code`. Absent: legal wherever a statement is.
     */
    planLevelOnly?: {
        code: string;
    };
    /**
     * What a message or a report calls a resolved element of this kind, when that is not its element
     * id: a `section` mark's own name (`A`), where its id is an auto-id. Absent: its id.
     */
    nameOf?(resolved: ResolvedElement): string;
    parse(ctx: ParseCtx): AstElement;
    /** Auto-id prefix (e.g. "room", or a wall/furniture's category). */
    idPrefix(node: AstElement): string;
    /**
     * Resolve one statement. Every expression it evaluates through `ctx` is charged to the
     * plan's evaluation-step budget (`MAX_EVAL_STEPS`, `E_STEP_LIMIT`). A plugin that calls
     * `compile()` (or `resolve()`) from in here starts a nested resolution with a FRESH budget
     * of its own: its work is not charged to the outer plan, and the outer budget resumes when
     * it returns. A step-limit crossing in the outer plan unwinds through this method; do not
     * catch what you did not throw.
     */
    resolve(node: AstElement, ctx: ResolveCtx): ResolvedElement;
    /** Points this element contributes to the drawing bounds. */
    bounds(resolved: ResolvedElement): Point[];
    /**
     * Every resolved coordinate and length of this element that {@link bounds} does not
     * already list (an opening's centre and width, a wall's thickness and arc radii, a
     * dimension's offset, a room's label anchor). The resolver holds these and the bounds to
     * the modelling range (`MODEL_RANGE_MM`, `E_OUT_OF_RANGE`). Optional: without it only the
     * bounds are checked.
     */
    measures?(resolved: ResolvedElement): number[];
    /**
     * An upper bound on the drawing primitives {@link render} emits for this element (a room
     * 3, a run its treads plus its arrow, a fixture its glyph). `compile()` sums every
     * element's estimate, plus one unit per point it reports in {@link bounds}, over the whole
     * building and refuses a plan past the drawing budget before anything is drawn
     * (`MAX_DRAW_UNITS`, `E_DRAWING_LIMIT`, `src/draw-budget.ts`). Optional: without it an
     * element is estimated at `DEFAULT_DRAW_COST` (72), which covers a fixed-size glyph; a kind
     * whose drawing grows with its size must declare it.
     */
    drawCost?(resolved: ResolvedElement): number;
    /** Emit positioned drawing primitives for this element (the Scene IR). */
    render(resolved: ResolvedElement, ctx: RenderCtx): SceneNode[];
    /**
     * What the annotation passes read in place of {@link render}'s nodes, when the drawing departs
     * from the geometry those passes are built on (card ARC-W1: an opening on a curved wall is drawn
     * on the curve, while the label, tag and north-arrow placement keep reading the tangent drawing
     * and the model's swing). No more nodes than {@link render} draws for the same element; the
     * drawing is put back once those passes are done. Optional: without it, or when it returns
     * `undefined`, the passes read the drawing itself.
     */
    annotationFootprint?(resolved: ResolvedElement, ctx: RenderCtx): SceneNode[] | undefined;
    /**
     * What this element is to a CAD file ({@link Scene.parts}): a block, or a dimension. It only says
     * how the nodes {@link render} drew are grouped, and adds none. Optional: without it, or when it
     * returns `undefined`, the element's nodes are written as flat entities.
     */
    cadPart?(resolved: ResolvedElement): CadPart | undefined;
    /** Parameter schema — one source for the LSP (hover/completion/signature) and
     *  the docs. Optional so third-party plugins need not provide it. */
    params?: readonly ParamDoc[];
    /** Keys `set <kind>(…)` refuses, each with why: a fact only the element's own statement may
     *  state. Every other key parses, whether or not anything reads it. */
    setRefuses?: Readonly<Record<string, string>>;
    /** The bare words `set <kind>(key: word)` reads, by key: the defaults the element applies.
     *  A bare word for any other key, or outside its list, is read as text and does nothing, and
     *  the parser says so (`W_SET_VALUE_WORD`). Every built-in declares it (`{}` when its resolver
     *  reads no bare word from `ctx.defaults`). Absent: a plugin kind, which may read any word, so
     *  its bare words are not checked. */
    setWords?: Readonly<Record<string, readonly string[]>>;
    /** One-line summary of what the element draws (for hover). */
    doc?: string;
    /**
     * Carry a resolved element from a `place`d instance's local frame into plan
     * coordinates, returning a NEW element (never mutate `el`: a door's `host` aliases its
     * wall's points). Use `t.id` as the new id; `transformElement` stamps `_instance` /
     * `_component` afterwards. Optional for a plugin: a plugin that replaces a built-in
     * kind inherits the built-in's action, and a new kind without one is refused inside a
     * `place` with `E_INSTANCE_NO_TRANSFORM` (the element is dropped, never drawn
     * untransformed). An inherited action reads the BUILT-IN's resolved shape (its `at`,
     * `size`, `points`, …), so a replacement whose `resolve` returns a different shape must
     * provide its own `transform`.
     */
    transform?(el: ResolvedElement, t: TransformCtx): ResolvedElement;
    /**
     * The walls this element DERIVES (`walls from rooms`, ADR 0028 §3), or none. A kind that
     * declares it changes its group's resolve order, and only in a group that holds one: the
     * rooms (and their relational placement), then the {@link ElementDef.dependsOn} kinds,
     * then the authored walls, then this kind — whose derived walls join the group's wall
     * list at once, so every opening hosts against the final set — then every other kind in
     * registry order. A group without one resolves exactly as before. Derived walls enter
     * `ResolvedPlan.walls`, never `elements`.
     */
    yieldsWalls?(resolved: ResolvedElement): readonly RWall[];
    /** The kinds a {@link ElementDef.yieldsWalls} kind reads, resolved before the walls in a
     *  group that holds it (`void` and `outdoor`, the hole covers). */
    dependsOn?: readonly string[];
    /**
     * Refresh what this element derived from the group's walls, once a
     * {@link ElementDef.yieldsWalls} kind has added its walls. Called only for a kind that
     * resolved EARLY (a {@link ElementDef.dependsOn} kind) in a group that derives walls, so
     * it sees the final wall set as it would have resolving in registry order (a balcony's
     * derived rail). It may update `resolved` in place: it was made in this resolution.
     */
    rewall?(resolved: ResolvedElement, walls: readonly RWall[]): void;
    /**
     * The ELEMENTS this element derives (the openings of `walls from rooms`' `open between`
     * clauses, ADR 0028 §3), or none. They enter `ResolvedPlan.elements` right after it, as
     * ordinary elements of their own kinds (drawn, counted toward the drawing budget, read by
     * `describe()` and `lint()`), and are carried by this element's own `transform`.
     */
    yieldsElements?(resolved: ResolvedElement): readonly ResolvedElement[];
    /** The authored ids (`open id=<name> between …`) the {@link ElementDef.yieldsElements} of
     *  this statement will carry, with their spans: checked for duplicates with every other id
     *  (`E_DUP_ID`, on the later name) when ids are assigned. */
    authoredChildIds?(node: AstElement): ReadonlyArray<{
        id: string;
        span: Span;
    }>;
    /**
     * Judge the rest of the group once every kind has resolved: called for a
     * {@link ElementDef.yieldsWalls} kind with the group's own resolved elements (source order,
     * its own frame), after the last pass. `walls from rooms` refuses an authored door, window
     * or opening hosted on a run its `open between` clause voids (`E_WALL_BETWEEN_OPEN`). Its
     * diagnostics are reported with this kind's own.
     */
    auditGroup?(resolved: ResolvedElement, own: readonly ResolvedElement[], diag: (d: Diagnostic) => void): void;
    /**
     * Settle what this element derives from OTHER elements of its group once every kind has
     * resolved (`furniture … facing <id>`, ADR 0029 §3, reads its target's rectangle, which may
     * come later in source). Called for each element of the kind, in source order, with the
     * group's own resolved elements (its own frame), after the last pass and before the group
     * crosses its frame. It charges its own steps and may update `resolved` in place: it was
     * made in this resolution. Its diagnostics are reported with this kind's own.
     */
    settle?(resolved: ResolvedElement, own: readonly ResolvedElement[], diag: (d: Diagnostic) => void): void;
    /**
     * Wall ids a {@link ElementDef.yieldsWalls} kind gives its derived walls that an identifier
     * CAN spell (`exterior`). In a group that holds the kind, an authored wall with one of these
     * ids is refused (`E_WALL_ID_RESERVED`), so a wall id names one wall there.
     */
    reservedIds?: readonly string[];
    /**
     * What a statement that DERIVES geometry from rooms counts toward the plan's element budget
     * (`MAX_ELEMENTS`) beyond itself, charged at expansion before anything resolves, with the
     * phrase the `E_ELEMENT_LIMIT` refusal quotes (`wall … around`: a ring of up to 4 vertices
     * per listed room, ADR 0028 §4). A statement past the cap is removed, as a
     * {@link ElementDef.yieldsWalls} statement is. Absent or `undefined`: nothing beyond itself.
     */
    expansionCharge?(node: AstElement): {
        count: number;
        what: string;
    } | undefined;
}
/**
 * A per-call element registry. Parsing dispatches by **keyword**; id assignment,
 * resolve, and scene-building look up by **kind**; `order` fixes id/resolve order
 * (walls first → openings host against them). Built via {@link createRegistry},
 * never mutated, so it is safe to key the compile cache on plugin identity.
 */
interface Registry {
    byKeyword: ReadonlyMap<string, ElementDef>;
    byKind: ReadonlyMap<ElementKind | string, ElementDef>;
    order: readonly ElementDef[];
}
/**
 * Build a fresh registry from the static built-ins plus optional `plugins`. A
 * plugin whose `kind` matches a built-in **replaces it in the built-in's slot**
 * (so wall-first ordering is preserved and a kind is never resolved twice); a
 * plugin with a new kind appends after the built-ins. Always returns new objects
 * cloned from the frozen `BUILTIN_DEFS` — there is no global mutation.
 */
declare function createRegistry(plugins?: readonly ElementDef[]): Registry;
/** The default registry (built-ins only). Used whenever no `plugins` are supplied. */
declare const BUILTIN_REGISTRY: Registry;
/**
 * Per-call extension context threaded into scene-building. Bundles the element
 * {@link Registry} with optional per-call overrides (geometry backend; named
 * hatches/themes are consumed by later stages). All optional fields default to
 * the existing global/built-in behavior, so an absent runtime is byte-identical.
 */
interface Runtime {
    registry: Registry;
    /**
     * Per-call geometry backend; overrides the module-global `getGeometryBackend()`.
     *
     * **DEPRECATED: nothing reads it.** `toScene` does not look a backend up,
     * because `wall-lowering.ts` joins every wall in closed form. Setting it is a no-op for
     * rendering; the field stays because {@link Runtime} is append-only. See ADR 0018.
     */
    backend?: GeometryBackend | null;
    /** Per-call named themes, selectable via `theme <name>` (override built-in THEMES). */
    themes?: ThemePlugin[];
}
/**
 * Validate + pass through a third-party element. The headline extension point:
 * `compile(src, { plugins: [registerElement(myDef)] })` (or just the bare def)
 * adds an element with zero core edits. Throws on a malformed def so mistakes
 * surface at registration, not deep in the parser.
 */
declare function registerElement(def: ElementDef): ElementDef;
/** A named theme contributed per call; resolved by `theme <name> { … }` (T4.4). */
interface ThemePlugin {
    readonly kind: "theme";
    readonly name: string;
    readonly theme: Partial<Theme>;
}
/** Register a named theme available to the importing compile (not a global). */
declare function registerTheme(name: string, theme: Partial<Theme>): ThemePlugin;
/** The shape a custom hatch supplies (mirrors the built-in hatch metadata). */
interface HatchMetaInput {
    /** Natural rotation (deg) baked in before the user `angle`. */
    natural: number;
    /** DXF HATCH pattern name (group code 2) for CAD export. */
    dxfPattern: string;
    /** Builds the inner `<pattern>` markup. */
    build: HatchDef;
}
/** A named hatch contributed per call, selectable via `material <name>`. */
interface HatchPlugin extends HatchMetaInput {
    readonly kind: "hatch";
    readonly name: string;
}
/** Register a named hatch material available to the importing compile. */
declare function registerHatch(name: string, def: HatchMetaInput): HatchPlugin;
/** Validate + pass through a per-call geometry backend (overrides the global). */
declare function registerBackend(backend: GeometryBackend): GeometryBackend;

/**
 * The `World` seam — the compiler's single window onto its environment.
 *
 * `compile()` is pure, synchronous, and isomorphic: it must run identically in
 * Node, the browser, and tests. Anything environmental — reading an imported
 * `.arch` file, asking for the current time — would break that, so it all flows
 * through a `World` the caller supplies:
 *
 *   - **Node** builds one over `fs` (see `makeNodeWorld` in `cli.ts`);
 *   - the **browser** passes a virtual map ({@link makeVirtualWorld});
 *   - **tests** inject a frozen World (a fixed file map + a fixed `now`) so output
 *     stays deterministic.
 *
 * When no World is supplied, {@link NULL_WORLD} is used: `read` returns `null`
 * (no module resolves) and `now` is absent. A plan with no imports therefore
 * compiles byte-identically whether or not a World is present.
 */
interface World {
    /** Resolve a (already canonicalized) module path to its source, or `null` if absent. */
    read(path: string): string | null;
    /**
     * Why the last {@link World.read} of `path` returned `null`, when the World REFUSED it rather
     * than not finding it (the Node CLI's World refuses a module outside its import root, one that
     * is not `.arch`, or one above its size cap). Optional: a World without it reports every `null`
     * as `E_IMPORT_NOT_FOUND`.
     */
    refusal?(path: string): WorldRefusal | undefined;
    /** The current time, when the caller wants time-dependent output to be injectable. */
    now?(): Date;
}
/** A World's reason for not serving a module: a catalogued `E_IMPORT_*` code and its message. */
interface WorldRefusal {
    code: string;
    message: string;
}
/** The default World: nothing readable, no clock. Keeps import-free compiles pure. */
declare const NULL_WORLD: World;
/**
 * A World backed by an in-memory `{ path: source }` map — the browser/test path.
 * Lookup is exact on the given keys, with a leading `./` tolerated, so callers
 * can register `"lib/furniture.arch"` and import `"./lib/furniture.arch"`. Path
 * canonicalization (relative joins, `@local/…` specs) is the importer's job; this
 * is a plain, deterministic byte store.
 */
declare function makeVirtualWorld(files: Record<string, string>, now?: () => Date): World;

/**
 * The **vertical datum layer** — the heights a floor plan implies but has never written
 * down.
 *
 * ArchLang draws a horizontal cut through a building. Every coordinate in the language is
 * a plan coordinate, and until now the third dimension existed nowhere: a wall had a
 * thickness and no height, a window had a width and no sill, and a consumer asking "how
 * tall is this?" had nothing to read. This module is the answer, and it is deliberately a
 * **datum, not a feature**: nothing here draws, nothing here moves a line, and a plan that
 * writes no height clause is byte-identical in SVG, `describe()` and `lint()` to the same
 * plan compiled before this file existed.
 *
 * ## What the numbers are, and where they come from
 *
 * They are drafting conventions, not physics, and each is the value a set of construction
 * drawings would carry if the author said nothing:
 *
 *  - **{@link STOREY_HEIGHT} 3000 mm** — floor-to-floor for a dwelling. GB 50352-2019 §5.2
 *    puts the residential floor-to-floor at 2800 mm and the clear height at not less than
 *    2400 mm; 3000 is the common drawn figure once a slab and a finish are allowed for, and
 *    it is what a plan is read at when nothing else is declared.
 *  - **{@link DOOR_HEAD} 2100 mm** — the standard leaf head. A 2000 mm leaf on a 100 mm
 *    frame is the ordinary door in both the GB and the ISO worlds.
 *  - **{@link WINDOW_SILL} 900 mm** — GB 50352-2019 requires a residential external window
 *    sill to be **at least 900 mm** above the floor (below that it wants a guard), so 900
 *    is the floor of the convention and therefore the honest default.
 *  - **{@link WINDOW_HEAD} 2100 mm** — heads align with doors on an ordinary elevation,
 *    which is why the two numbers are equal and not a coincidence to be "tidied" apart.
 *  - **{@link CASED_OPENING_HEAD} = {@link STOREY_HEIGHT}** — a cased opening with no leaf
 *    is drawn full height unless the author says otherwise. Its default is therefore not a
 *    constant at all but *the host wall's own height*, and the constant here is only the
 *    value that falls out when the wall is the default one.
 *
 * **There is no slab thickness in v1.** A storey height is floor-to-floor and a wall runs
 * the full storey; separating structural depth from clear height needs a second number and
 * a rule for which one every consumer means, and inventing that without a consumer is how a
 * datum becomes a feature. Deferred by name.
 *
 * ## The gating rule
 *
 * `describe()` emits its height keys **only when the plan authored at least one height
 * clause** — anywhere: a wall, a level, an opening, an imported module. {@link
 * plansAuthorHeights} is the single predicate that decides, and it is the reason the
 * byte-identity law holds for every plan written before this layer existed. It is the
 * `describe().doors[].kind` precedent (present only when not the default) applied to a
 * whole block rather than one field.
 */

/** Floor-to-floor height of a storey, in mm, when the plan declares none. */
declare const STOREY_HEIGHT = 3000;
/** Head height of a door leaf, in mm, when the statement declares none. */
declare const DOOR_HEAD = 2100;
/** Sill height of a window, in mm, when the statement declares none. */
declare const WINDOW_SILL = 900;
/** Head height of a window, in mm, when the statement declares none. */
declare const WINDOW_HEAD = 2100;
/**
 * Head height of a leaf-less cased opening when neither the statement nor its host wall
 * declares anything — i.e. a full-height opening in a default-height storey.
 *
 * The *rule* is "as tall as the wall it sits in"; this constant is only what that rule
 * evaluates to in the default case, and a consumer should read the resolved number rather
 * than this one.
 */
declare const CASED_OPENING_HEAD = 3000;
/**
 * The largest height, in mm, any clause may name — 100 m.
 *
 * A cap, not a judgement about architecture: it exists so a typo (`height 30000000`, a
 * misplaced unit) is REFUSED with a span rather than silently accepted into a datum
 * everything downstream trusts. Anything genuinely taller than this is outside what a
 * single floor-plan storey models.
 */
declare const MAX_HEIGHT = 100000;
/**
 * The elevation of a storey above the building's lowest floor, in mm: the sum of the
 * heights of the storeys below it.
 *
 * **This is an accumulation, not `level × storeyHeight`.** Because `level <n> height <h>`
 * lets each storey declare its own height, a building whose ground floor is 3600 and whose
 * upper floors are 3000 puts level 2 at 3600 — a closed form multiplying the level number
 * by one height would report 6000 and be wrong for exactly the plans the clause exists for.
 * When every storey does share a height the two agree, which is what
 * `test/datum.test.ts` pins.
 *
 * The lowest storey is the datum, so a single-storey plan (and the ground floor of any
 * plan) is elevation `0`.
 */
declare function elevationOf(heightsBelow: readonly number[]): number;
/**
 * Is `h` a height a storey can be built at — finite, strictly positive, within
 * {@link MAX_HEIGHT}?
 *
 * The `> 0` is strict: a wall or a head at zero is not a low one, it is a missing one, and
 * accepting it would put a nonsense number into a datum every later consumer trusts. A
 * window's SILL is the one height that may legitimately be `0` (a floor-length window), so
 * it is checked with {@link isPlacedHeight} instead.
 */
declare function isDrawableHeight(h: number): boolean;
/** {@link isDrawableHeight} for a height measured FROM the floor, where `0` is the floor
 *  itself and therefore legal — a window sill flush with the slab. */
declare function isPlacedHeight(h: number): boolean;
/**
 * Why a storey of a multi-storey plan reports no clear height
 * (`describe().heights[].clear_height_omitted`). Never a guess (MF-D1): without the author's
 * `clear`, a storey's clear height is its own `height` less the `slab` the storey above writes,
 * and each word names the missing half. A single-storey plan has no reason word: it can write
 * no `slab`, so without a `clear` it writes neither clause and reports nothing (MF-D1 item 2).
 */
type ClearHeightOmitted = "top-storey" | "no-slab-above" | "default-storey-height" | "slab-above-too-thick";
/** One storey's `slab` and clear height, on a plan that writes a `slab` or a `clear` anywhere. */
interface CeilingFacts {
    /** The storey's own `slab`, as written. */
    slab?: number;
    /** The storey's `height`, when written and accepted (its `level` header's, else the plan's): the
     *  height a derived clear height is taken from. */
    height?: number;
    /** The storey's own `level` header wrote that `height`: only then does its Plan JSON `level` row
     *  quote it. */
    ownHeight?: true;
    /** The clear height, floor to ceiling; with {@link source}. */
    clearHeight?: number;
    /** `authored` (the storey's `clear`) or `derived` (its `height` less the `slab` above). */
    source?: "authored" | "derived";
    /** Why there is no {@link clearHeight}. */
    omitted?: ClearHeightOmitted;
}
/**
 * Did this plan author a height anywhere?
 *
 * The predicate behind the `describe()` gating rule. It walks the WHOLE tree — every
 * level, zone, loop, conditional and component body, and (because `import` is linked
 * before resolve) every imported module's statements too — and answers true the moment it
 * meets a vertical clause.
 *
 * **`strip … height <mm>` is deliberately NOT one of them.** That clause shares the
 * keyword and means the strip's cross-axis extent *in plan*: counting it would switch the
 * height block on for four shipped examples that say nothing about the third dimension at
 * all, which is precisely the byte-identity failure this predicate exists to prevent.
 */
declare function plansAuthorHeights(plan: PlanNode): boolean;

/**
 * The **band** of a wall: its two faces, its corners and its caps, as exact edge loops.
 *
 * A wall's solid has always been available as an area (`segmentSolid` gives the
 * square-capped rectangle of a straight run and the tessellated ring of a curve), but
 * only per SEGMENT — which is why two segments of the same wall draw a face line
 * straight through their shared corner. This module produces the whole wall as one
 * closed boundary instead, mitred at every interior vertex, with true arcs where the
 * wall curves. `./joinery.ts` then intersects bands with each other to remove the lines
 * that fall inside a neighbouring wall.
 *
 * ## The edge vocabulary
 *
 * An {@link EdgeLoop} is a closed sequence of {@link Edge}s — a straight `line` or a
 * true `arc` — where **consecutive edges share the same interned `Point` OBJECT**, not
 * merely equal coordinates. That identity is the whole point: the joinery layer chains
 * sub-edges by vertex key, and a corner that arrives from two directions as two
 * near-equal-but-distinct points is a corner the chainer cannot close. {@link PointInterner}
 * is the single place a positional tolerance is applied ({@link SNAP_MM}, via a
 * quantised key — see its comment for why that number and not a finer one); nothing
 * downstream compares coordinates with an epsilon of its own.
 *
 * ## The offset-sign convention, and how it is pinned
 *
 * A side is `σ ∈ {+1, −1}`, meaning `σ·h` along `perp(direction of travel)` — the
 * y-down screen rotation `../geometry.js`'s `normal()` applies. For a straight run that
 * is a plain translation. For an arc it is a CONCENTRIC offset, and the radius change
 * depends on which side of travel the centre is: travelling clockwise keeps the centre
 * on `+perp`, so moving along `+perp` moves TOWARD the centre. Hence
 *
 *     δ = −sign(sweep) · σ · h
 *
 * and the test that pins it is not an assertion about `δ` but about CONTINUITY: the
 * `σ = +1` face of a straight segment and of a tangent-continuous arc that follows it
 * must be one unbroken curve. Get the sign backwards and the two faces jump `2h` apart
 * at the join, which that test sees and a golden SVG would not.
 *
 * ## Mitre or bevel
 *
 * At an interior vertex the two adjacent faces on a side are extended to their meeting
 * point `M` (line–line, line–circle or circle–circle, all closed form in
 * `./intersect.js`; the nearest candidate to the original vertex wins). A mitre grows as
 * `1/sin(θ/2)`, so an acute joint shoots a needle out of the building: past
 * `MITER_LIMIT · h` — the same cap `scene.ts` puts on the stroke join, so the fill and
 * the stroke agree about where a spike stops — the corner is BEVELLED instead, keeping
 * both faces at their own offset endpoints and inserting a straight edge between them.
 * A tangent-continuous join mitres at a point that already IS both endpoints, so no
 * bevel edge appears; a zero-length bevel is dropped rather than emitted.
 *
 * ## Deliberate difference from `arcBandRing`
 *
 * `arcBandRing` caps a lone curved segment by MOVING its first and last tessellated
 * vertices out along the end tangents. That is a tessellation artifact — the first chord
 * then runs from the cap point to the second vertex, cutting the corner. Here the same
 * construction is expressed exactly: a straight cap TAIL of length `h` along the tangent,
 * then the full offset arc. The cap points are identical; the curve between them is a
 * real arc rather than a polyline whose first chord has been dragged. A lone STRAIGHT
 * segment, by contrast, reproduces `segmentRectangle`'s four points exactly — as a
 * cycle; see the orientation law on {@link wallBand} for why the direction is normalised.
 */

/** One boundary edge: a straight run, or a true circular arc (exact signed sweep). */
type Edge = {
    t: "line";
    a: Point;
    b: Point;
} | {
    t: "arc";
    arc: Arc;
};
/**
 * A closed boundary. The closing edge is present (edge `n−1` ends where edge `0`
 * starts); consecutive edges share the same interned `Point` object. A full circle is a
 * legal single-edge loop, with `a === b`.
 */
type EdgeLoop = Edge[];
/** What {@link wallBand} needs of a resolved wall — id and category are not read. */
interface BandWall {
    thickness: number;
    points: readonly Point[];
    arcs?: ReadonlyArray<Arc | undefined>;
    closed: boolean;
}

interface RBase {
    kind: ElementKind;
    id: string;
    span?: Span;
    /**
     * Dotted path of the innermost `zone` block this element was written inside
     * (`"west"`, `"west.galleries"`), or absent when it sits in no zone. Pure declared
     * metadata — read by `describe().zones` and the grouped room schedule, never by any
     * geometry. Internal: set during resolve, never serialized into the Scene/SVG/exports
     * (the `_` prefix keeps it out), so a zoned plan renders byte-identically to the same
     * plan with the wrappers deleted.
     *
     * A `place`d instance IS implicitly a zone (see {@link RBase._instance}), so an element
     * inside one carries the instance path here too — an author who composes by wing gets
     * the grouping for free from the composition already written.
     */
    _zone?: string;
    /**
     * The `place … as <name>` instance this element was born inside (dotted for a nested
     * one), or absent at the root — which includes every legacy bare component call.
     * Internal: set when the instance is transformed into plan coordinates, surfaced by
     * `describe()`, never serialized into the Scene/SVG/exports (the `_` prefix keeps it out).
     */
    _instance?: string;
    /** The component {@link RBase._instance} was made from. Internal, as above. */
    _component?: string;
    /**
     * The `.arch` file this element's {@link RBase.span} — and every fix edit derived from
     * it — is measured in, when the statement came in through an `import`. Absent = the
     * compiled source, which is the overwhelmingly common case.
     *
     * This is the resolve-stage {@link import("./ir.js").Entry.file} carried past the element
     * boundary, where it used to be dropped. It exists because LINT runs after resolve and so
     * never passes through `stampProvenance`: without it a lint fix on an imported element
     * carries no `Diagnostic.file`/`FixSuggestion.file`, and `applyFixes` — which skips
     * exactly on that field — spliced the module's offsets into the middle of the IMPORTER's
     * source. Internal: set during resolve, never serialized into the Scene/SVG/exports (the
     * `_` prefix keeps it out), so a plan with no `import` is byte-identical everywhere.
     */
    _file?: string;
}
/**
 * A `zone` block as the resolver sees it: the declaration, not its contents. Zones are
 * collected in first-declaration order during expansion (a `zone` re-opened by a `for`
 * loop is recorded once), so the list is deterministic.
 */
interface RZone {
    /** The zone's own id — the last segment of {@link path}. */
    id: string;
    /** Dotted path from the outermost enclosing zone (`"west.galleries"`). Its identity. */
    path: string;
    /** Printed name from `zone west "West wing"`, when the source gave one. */
    label?: string;
    /**
     * True when this zone is a `place`d instance's IMPLICIT namespace rather than an
     * author-written `zone` block.
     *
     * An instance is a zone so that `describe().zones` and `describe --zone <name>` can
     * address its contents without a second bookkeeping path — and that stays exactly as it
     * was. What it must NOT be is a **grouping level in a table**: a plan that places one
     * consult room six times printed six one-row groups with six subtotals, which is why
     * `examples/clinic.arch` shipped a `legend` and no `schedule`. The room schedule reads
     * this flag and groups by the innermost zone the AUTHOR declared instead (see
     * `groupRoomsByZone` in `sheet-tables.ts`).
     */
    instance?: boolean;
}
/**
 * A `place`d component instance as a resolved FACT: where its local origin landed in plan
 * coordinates and which rigid transform it carries. Not a {@link ResolvedElement} — an
 * instance draws nothing of its own; it is the frame its contents were drawn in.
 */
interface RInstance {
    /** Dotted instance path — also the id namespace of everything inside it. */
    name: string;
    component: string;
    /** Where the component's local `(0,0)` landed, in plan coordinates. */
    at: Point;
    rotate: 0 | 90 | 180 | 270;
    mirror?: "x" | "y";
}
/** An opening (door/window) registered on a wall — voids the wall solid. */
interface Opening {
    /** Centre point of the opening (on the wall centerline). */
    at: Point;
    /** Opening width along the wall. */
    width: number;
    /**
     * Which of the three opening elements this is. Append-only, and the wall
     * lowering does not read it: the hole a door cuts and the hole a window cuts are the
     * same hole.
     *
     * It is here because the {@link Opening} list is the ONLY place a wall knows what is in
     * it, and the vertical datum makes that worth knowing — a 2.5D slice through a wall at
     * a given height has to ask whether each hole is a door (open from the floor) or a
     * window (open between {@link sill} and {@link head}).
     */
    kind?: "door" | "window" | "opening";
    /** The opening element's own id, so a consumer can join this back to `describe()`. */
    ownerId?: string;
    /** Bottom of the opening above this storey's floor, in mm. `0` for a door and a cased
     *  opening; the glazing's sill for a window. */
    sill?: number;
    /** Top of the opening above this storey's floor, in mm. */
    head?: number;
}
interface RWall extends RBase {
    kind: "wall";
    category: string;
    thickness: number;
    /** Resolved hatch material (always a known material; defaults to "poche"). */
    material: string;
    /** Hatch tile-size multiplier (default 1). */
    hatchScale: number;
    /** Extra hatch rotation in degrees (default 0). */
    hatchAngle: number;
    points: Point[];
    /**
     * Solved curved edges, indexed by SEGMENT index: entry `k` is the arc from
     * `points[k]` to `points[k+1]`. Solved ONCE here at resolve (centre, radius, signed
     * sweep) so no consumer re-derives a curve. Absent for an all-straight polyline, so
     * a straight wall's bytes do not depend on arcs existing.
     */
    arcs?: Array<Arc | undefined>;
    closed: boolean;
    /**
     * How tall this wall stands, in mm (the vertical datum layer) — **always
     * resolved**, never absent: the authored `height` clause, else this storey's height,
     * else the plan's, else {@link import("./datum.js").STOREY_HEIGHT}.
     *
     * It is a required number rather than an optional one on purpose. An optional field
     * makes every consumer re-implement the fallback chain, and the fallback is exactly the
     * thing that must not have two implementations. Nothing in scene-build reads it, so a
     * plan that declares no height renders the same bytes with a 3000 sitting here.
     *
     * Deliberately NOT grid-snapped. `grid` snaps plan coordinates so rooms line up with
     * each other; a storey height shares no axis with them, and snapping `height 2850` to a
     * 100 mm grid would silently redraw the section nobody asked for.
     */
    height: number;
    /**
     * True when {@link RWall.height} came from this wall's OWN `height` clause rather than
     * being inherited from the storey or the plan.
     *
     * It exists for one diagnostic. `E_OPENING_ABOVE_WALL` fires once per opening, and when
     * the wall inherited its height the author's mistake is a plan-level `height`, not any
     * of the openings named in the errors — so the message has to say where the number
     * really came from or it sends them to the wrong line. Internal: set during resolve,
     * never serialized into the Scene/SVG/exports (the `_` prefix keeps it out).
     */
    _heightAuthored?: boolean;
    /**
     * `status existing|demolish|new` as written on the wall, or on the `walls from rooms` statement
     * that derived it (preview-and-remodel B3a). Absent unless written; absent is `existing`. A
     * `demolish` wall is drawn (B3b) but is left out of {@link ResolvedPlan.walls} and
     * {@link ResolvedPlan.elements}: it encloses nothing, hosts nothing and counts in no area.
     */
    status?: WallStatus;
    /** Byte span of an authored hatch `scale` EXPRESSION (a bare literal has none), so the
     *  drawn-tile range check (`checkDrawnSizes`) blames the clause. Internal; never in the
     *  Scene/SVG/exports (the `_` prefix keeps it out). */
    _hatchScaleSpan?: Span;
    /** Openings (doors/windows) hosted on this wall; subtracted from its solid. */
    openings: Opening[];
    /** True when this wall's `id` was author-declared, not an assigned positional
     *  auto-id (`<category>_<n>`). Lets `suggestTopology` reference the wall by a
     *  STABLE ref that can't re-bind. Internal: set during resolve, never serialized
     *  into the Scene/SVG/exports (the `_` prefix keeps it out). */
    _idAuthored?: boolean;
    /**
     * Present only on a wall DERIVED by a `walls from rooms` statement (ADR 0028 §3), never on
     * an authored one. Such a wall has no author-facing id: its {@link RBase.id} is an internal
     * name no identifier can spell (`exterior`, `exterior#2`, `A|B`, `A|B#2` for a pair's later
     * run, with `~2`… for a run an authored wall split off), and its {@link RBase.span} is the
     * statement's. So a lint fix or
     * hint never quotes it and never edits its span, `arch fix`/`suggest` never emit it, and
     * `roof overhang` counts only the outer ring. Internal (the `_` prefix keeps it out of the
     * SVG and the exports; the Scene carries `from`, and an empty `open` on an `open between` run,
     * for the joinery alone, and nothing is promised about it).
     */
    _derived?: {
        from: "rooms";
        /** Rings only: the outer ring, or a courtyard ring. */
        ring?: "outer" | "inner";
        /** Partitions only: the two rooms it stands between, in source order. */
        between?: [string, string];
        /** Partitions only: the run is voided by an `open between` clause (its span), so a
         *  relational `door|opening between` the pair is refused (`E_WALL_BETWEEN_OPEN`). `whole`
         *  when it is voided over its whole clear span, which leaves nothing for a jamb to meet
         *  (`openBoundaryIds`, `src/opening-junctions.ts`). */
        open?: {
            span?: Span;
            whole?: true;
        };
    };
    /**
     * Present only on an AUTHORED wall written in a pairwise form (ADR 0028 §4): the rooms as
     * written (namespaced inside a `place`), `between` two or `around` a list. The wall is an
     * ordinary authored wall otherwise (its own id, span and hosting); this is read only by
     * `describe()` (`derived_walls[]`, `freedom.walls.relational`). Internal.
     */
    _relation?: WallRelation;
}
/** A pairwise wall's relation as written ({@link RWall._relation}). */
type WallRelation = {
    between: [string, string];
} | {
    around: string[];
};
/** A resolved relational-placement constraint carried on an unplaced room until
 *  `placeRelational` computes its absolute `at` in dependency order. */
interface RelConstraint {
    dir: RelDir;
    /** Id of the reference room this one is placed against. */
    ref: string;
    align?: RelAlign;
    /** Resolved spacing (mm) along the placement axis. */
    gap: number;
    span?: Span;
}
/**
 * How an element's position was authored vs derived by the resolver — the
 * degrees-of-freedom marker read by `describe().freedom` (facts only, ADR 0005).
 * Internal: set during resolve, never serialized into the Scene/SVG/exports.
 */
type RoomPlacement = "absolute" | "relational" | "strip";
/** `relational`: `between <A> and <B>` or `on <room>.<edge>` (ADR 0028 §5, §6). */
type OpeningPlacement = "attached" | "absolute" | "relational";
/** A relational opening's placement as written (ADR 0028 §5): `between <a> and <b>` or `on
 *  <room>.<edge>`, and its `at` position text (absent when none is written). */
interface OpeningRelation {
    between?: [string, string];
    edge?: string;
    at?: string;
}
type FurniturePlacement = "anchored" | "against-wall" | "absolute" | "relational";
/**
 * The furniture placement an author actually WROTE, with every expression already
 * evaluated — the room-relative or wall-anchored clause, never the coordinate it
 * resolved to.
 *
 * It exists because a projection that re-emits a DERIVED position as an authored
 * `at (x,y)` is not a faithful projection: `grid` snaps the numbers an author writes,
 * so a derived coordinate that is not already on the grid MOVES
 * on the way back in. Carrying the clause lets `planToJson` hand back the statement
 * rather than its result, so the round-trip re-derives the same position instead of
 * re-snapping a different one. Internal: set during resolve, never serialized into
 * the Scene/SVG/exports, and dropped when an element crosses a `place` frame (see
 * `transformElement` — the clause names local ids in local coordinates).
 */
type FurnitureAuthored = {
    mode: "centered";
} | {
    mode: "anchor";
    anchor: FurnitureAnchor;
    inset?: number;
} | {
    mode: "against";
    wall: string;
    segment?: number;
    offset?: number;
    side?: "left" | "right";
    /** A segment selector as written (`north`, `containing r.left`); `segment` is then the
     *  index it resolved to (PS3.5), absent when it resolved to none. */
    segmentSelect?: string;
} | {
    mode: "against-edge";
    edge: string;
    offset?: number;
};
interface RRoom extends RBase {
    kind: "room";
    /** `floor <pattern>`, read only by the drawing and the legend. Never reaches `describe()` or `lint()`. */
    floor?: FloorMaterial;
    /** Top-left of the room. For a {@link RRoom.poly} room this is the ring's BOUNDING
     *  BOX corner, so a rect-shaped consumer still reads a truthful extent. */
    at: Point;
    /** Extent of the room — the ring's bounding box for a {@link RRoom.poly} room. */
    size: {
        w: number;
        h: number;
    };
    /**
     * The room's floor as an explicit, implicitly-closed simple polygon (`room polygon
     * (x,y) …`). Absent for a rectangular room, which is what keeps every existing
     * plan byte-identical: a consumer must read this before assuming `at`/`size` IS the
     * floor. Vertices are grid-snapped, in source order, with no repeated last point.
     * It is the floor's DISCRETISED ring (a circle's tessellation, below): an area, a
     * boundary integral, an extent or a vertex chain shown to a reader goes through the
     * room-ring seam (`src/geometry/room-ring.ts`), never straight to this.
     */
    poly?: Point[];
    /**
     * A CIRCULAR floor (`room circle at (cx,cy) radius R`) — the exact centre and
     * radius. When present, {@link RRoom.poly} also holds the 48-gon tessellation (so every
     * ring consumer works unchanged) and `at`/`size` the bounding box; the AREA must be
     * taken from this in closed form (πR²), never from the tessellation.
     */
    circle?: {
        c: Point;
        r: number;
    };
    /**
     * The EXACT boundary of a `room polygon` ring with an `arc` edge (card ARC2): one edge per
     * written edge, in ring order, closing edge last (the `Edge` of `src/geometry/band.ts`). When
     * present, {@link RRoom.poly} holds the ring's fixed-step tessellation (every vertex plus each
     * arc's interior points, so every ring consumer works unchanged) and `at`/`size` the bounding
     * box of these edges, bulges included. Area, extent and a vertex chain shown to a reader are
     * read from these through the room-ring seam. Absent on every other room.
     */
    edges?: EdgeLoop;
    /** Explicit label/area anchor (`label "…" at (x,y)`); absent = the derived centre.
     *  Recorded for EVERY room shape — dropping a rectangle's would silently disable both
     *  the anchor and `W_ROOM_LABEL_OUTSIDE` there. */
    labelAt?: Point;
    /** Byte span of the `at (x,y)` clause behind {@link RRoom.labelAt}, so a diagnostic
     *  raised about it blames the clause and not the whole `room` statement. Recorded on
     *  the RECTANGULAR paths only, because they are the ones whose containment check is
     *  deferred out of the resolver — a relational room does not know its own floor until
     *  {@link placeRelational} runs, and by then the AST node is gone. Internal; never
     *  rendered, never in `describe()`. */
    _labelAtSpan?: Span;
    label?: string;
    /** Declared function(s) from `uses …`; absent when the room is untagged. */
    uses?: UseKind[];
    /** Present only when the room used a relational clause (`right-of`/…); its
     *  `at` above is a placeholder until {@link placeRelational} resolves it. */
    _rel?: RelConstraint;
    /** Set by {@link placeRelational} on a room that ended without a real position (failed,
     *  unplaced or on a cycle). Survives the instance transform so an enclosing pass treats
     *  it as unplaced; `checkRoomOverlaps` skips it. Internal; never rendered. */
    _unplaced?: true;
    /** Set (with {@link _unplaced}) on a room that read the error value (AF3, `src/expr.ts`): it is
     *  dropped, so nothing may be placed against it, and a datum read off it is the error value,
     *  silently. Survives the instance transform. Internal; never rendered. */
    _errorValue?: true;
    /** Set on a `polygon` room that reported its own ring (`E_ROOM_POLY_DEGENERATE`,
     *  `E_ROOM_POLY_SELF_INTERSECT`): it has no floor anything can be derived from, and the plan
     *  already says why. Internal; never rendered. */
    _ringRefused?: true;
    /** How the position was authored (`absolute` `at`, `relational` clause, or
     *  `strip` sugar). Internal marker for `describe().freedom`; never rendered. */
    _placement?: RoomPlacement;
    /** True when this room's `id` was author-declared, not an assigned positional auto-id
     *  (`room_<n>`, which shifts when a room is inserted before it). Lets `diffPlans` tell a
     *  stable id from a positional one without guessing from the id's spelling. Internal:
     *  set during resolve, never serialized into the Scene/SVG/exports or `describe()`. */
    _idAuthored?: boolean;
}
interface RDoor extends RBase {
    kind: "door";
    at: Point;
    width: number;
    hinge: DoorHinge;
    swing: DoorSwingDir;
    host: WallSegment | null;
    /** The author wrote this door's `id=` (set only then). Read by lint's door–door hint, which
     *  quotes an id only when the author wrote one. Internal. */
    _idAuthored?: true;
    /**
     * The door's kind, present ONLY when it is not the default `hinged` — so every
     * kind-free door (and every explicit `door hinged …`) carries no field
     * at all and every downstream payload is byte-identical. A kind changes what is
     * drawn in the reveal and whether a swing arc exists; it changes nothing else
     * (the wall boolean, the opening cover, adjacency and the walk-through landing
     * are all kind-independent by contract).
     */
    doorKind?: DoorKind;
    /** Which way the panel travels to open, along the host wall's traversal direction.
     *  Present only on a non-hinged door (defaulted at resolve). */
    slide?: DoorSlideDir;
    /** How far the panel is DRAWN open, 0–1. Present only on a non-hinged door. A
     *  drawing fact: no measured output may read it (see `E_DOOR_OPEN_RANGE`). */
    open?: number;
    /**
     * This door's instance frame REFLECTS (`place … mirror`). XOR-composed by `door.transform`.
     * Read only by a `sliding` door, whose fixed panel's track is the product of `slide` and the
     * wall's LEFT normal — a handed choice a reflection reverses while `slide` (measured along
     * the traversal) does not. Internal; never reaches `describe()` or Plan JSON.
     */
    _mirror?: true;
    /**
     * `swing inward|outward` as written, present only when written on a kind that takes `swing`.
     * `swing` above is already the wall-relative word it resolved to, which is all the drawing,
     * `describe()` and `lint()` read; this is kept only so Plan JSON can export the word as written
     * (`swing_building`). Frame-invariant, so a `place` frame carries it unchanged.
     */
    _swingBuilding?: DoorSwingBuilding;
    /** Byte span of the authored `slide` clause, or the zero-width insertion point —
     *  see {@link import("./ast.js").DoorNode.slideSpan}. Internal: never in the Scene. */
    _slideSpan?: Span;
    /** `attached` (`on <wall> at <pos>`) vs `absolute` (`at (x,y)`) vs `relational`
     *  (`between A and B …`, `on <room>.<edge> …`). Internal marker for `describe().freedom`;
     *  never rendered. */
    _placement?: OpeningPlacement;
    /** A relational opening's placement as written (`between a and b at 800 from end`, `on
     *  r.top at center`), in the frame it is written in: `describe()`, hints and Plan JSON quote
     *  it, never the internal name of its derived host. Internal. */
    _relation?: OpeningRelation;
    /** The `at <pos>` clause a `W_DOORWAY_BLOCKED` move rewrites (card AF9), present only when the
     *  position is a literal offset (`from` names the end of a hosted wall it is measured from).
     *  Internal: lint reads it; nothing draws or reports it. */
    _lead?: {
        span: Span;
        from?: "start" | "end";
    };
    /**
     * The whole `door` statement re-emitted with the hinge on the OTHER jamb — the
     * machine-applicable fix text for `W_SWING_OBSTRUCTED`. Computed in `door.resolve`
     * (the only place the AST node is in scope) and read by `doorHingeFlipFix`; absent
     * for a door with no span. Internal: never reaches the Scene, so it changes no bytes.
     */
    _flipHingeText?: string;
    /**
     * Top of the doorway above this storey's floor, in mm — always resolved, the
     * authored `head` clause or {@link import("./datum.js").DOOR_HEAD}. A door's sill is
     * `0` by definition (you walk through it), so there is no `sill` here.
     */
    head: number;
}
/** A window run out to a corner of two walls (`at corner <room>.<edge>`): its span ends on the
 *  other wall's outer face, so with the window on that wall no wall stands at the corner. */
interface WindowCorner {
    /** Where the two centrelines meet. */
    at: Point;
    /** The other wall's segment, which ends at {@link WindowCorner.at}. */
    other: WallSegment;
    /** The window on that wall, once the group has settled (`windowEl.settle`). */
    with?: string;
}
interface RWindow extends RBase {
    kind: "window";
    at: Point;
    width: number;
    host: WallSegment | null;
    /** The window's kind, present ONLY when written, so a kind-free window carries no field and
     *  every downstream payload is byte-identical. */
    windowKind?: WindowKind;
    /**
     * The hinged jamb, relative to the host wall's traversal direction as a door's is, so it rides
     * a `place` frame with the carried segment. Present ONLY when written, on a kind that takes it:
     * absent means the source does not say, and the symbol then states no hand.
     */
    hinge?: DoorHinge;
    /** The author wrote this window's `id=` (set only then). Read by `W_HOB_UNDER_WINDOW`'s hint,
     *  which quotes an id only when the author wrote one. Internal. */
    _idAuthored?: true;
    /** `attached` vs `absolute` — see {@link RDoor._placement}. */
    _placement?: OpeningPlacement;
    /** See {@link RDoor._relation}. */
    _relation?: OpeningRelation;
    /** Present only on a window placed `at corner`. Internal: the drawing, `lint()` and `describe()`
     *  read it, and it never reaches the Scene. */
    _corner?: WindowCorner;
    /** Written `at corner` and refused there, as written: `on` the one edge, to the `to` edge. The
     *  window that names those two the other way round is not alone: this one was written, and its
     *  own error says what is wrong with it. Internal. */
    _cornerRefused?: {
        on: string;
        to: string;
    };
    /** Bottom of the glazing above this storey's floor, in mm — always resolved,
     *  the authored `sill` or {@link import("./datum.js").WINDOW_SILL}. */
    sill: number;
    /** The statement wrote a `sill` clause, so {@link RWindow.sill} is the plan's word and not the
     *  default: `W_BALCONY_NO_DOOR` takes a window at it. Internal: never reaches the Scene. Plan JSON
     *  does not keep it: under the heights gate it writes a `sill` for every window, so a plan rebuilt
     *  from its JSON reads every window's sill as authored. */
    _sillAuthored?: true;
    /** Top of the glazing, in mm — the authored `head` or
     *  {@link import("./datum.js").WINDOW_HEAD}. Always above {@link RWindow.sill}. */
    head: number;
}
interface ROpening extends RBase {
    kind: "opening";
    at: Point;
    width: number;
    host: WallSegment | null;
    /** `attached` vs `absolute` — see {@link RDoor._placement}. */
    _placement?: OpeningPlacement;
    /** See {@link RDoor._relation}. */
    _relation?: OpeningRelation;
    /** See {@link RDoor._lead}. */
    _lead?: RDoor["_lead"];
    /**
     * Present only on an opening an `open between` clause of `walls from rooms` DERIVED (ADR
     * 0028 §3): the two rooms it joins, in source order, and whether the clause gave it an
     * `id=`. Its span is the clause's, so no lint fix edits it, and a hint quotes its id only
     * when the author wrote one (the derived default, `A|B:open`, cannot be spelled). Internal.
     */
    _derived?: {
        from: "rooms";
        between: [string, string];
        idAuthored: boolean;
        /** The two rooms as the clause writes them, in its own (component) frame: never namespaced. */
        written: [string, string];
    };
    /**
     * Top of the cased opening above this storey's floor, in mm — always resolved.
     * Its default is the HOST WALL's own height (a leaf-less opening is drawn full height),
     * falling back to the storey height when the opening sits on no wall at all.
     */
    head: number;
}
interface RFurniture extends RBase {
    kind: "furniture";
    category: string;
    at: Point;
    size: {
        w: number;
        h: number;
    };
    label?: string;
    /** Quarter-turn rotation of the drawn symbol (0|90|180|270), default 0. */
    rotate?: number;
    /** Declared owning room id (`in <roomId>`), if any. */
    room?: string;
    /** The author wrote `flush`: this piece's anchored edge(s) are measured from the
     *  backing wall's inner face, not the room rectangle's centerline edge. Position is
     *  already resolved into {@link RFurniture.at} — this records *how*, for tooling. */
    flush?: boolean;
    /** `anchored` (`in <room> anchor|centered`), `against-wall` (`against wall …`),
     *  or `absolute` (`at (x,y)`). Internal marker for `describe().freedom`. */
    _placement?: FurniturePlacement;
    /** The authored placement CLAUSE, expressions evaluated — see {@link FurnitureAuthored}.
     *  Absent for the absolute `at (x,y)` form, whose coordinate IS what the author wrote. */
    _authored?: FurnitureAuthored;
    /** Byte span of the authored `rotate` clause, or the zero-width point where one
     *  can be inserted — copied from {@link import("./ast.js").FurnitureNode.rotateSpan}
     *  so an orientation lint fix can rewrite it. Internal; never reaches the Scene. */
    _rotateSpan?: Span;
    /** The literal `size` token's byte span and its two numbers swapped (`2200x900` for
     *  `900x2200`), from {@link import("./ast.js").FurnitureNode.sizeSpan}, so
     *  `W_FOOTPRINT_TRANSPOSED` can offer the swap. Absent for an expression size or none.
     *  Internal; never reaches the Scene, `describe()` or Plan JSON. */
    _sizeSwap?: {
        span: Span;
        text: string;
    };
    /**
     * This piece is reflected, by its own `mirror` or an instance frame's (`place … mirror`), so its
     * drawn symbol is the mirror image of the one the catalogue draws. Set by `furniture.resolve()`,
     * XOR-composed by its `transform`, and read by `furniture.render()`, which
     * reflects the glyph about its own vertical centre line before applying the derived
     * quarter-turn. A symbol with a vertical mirror axis is unaffected at every footprint,
     * because the reflection is DERIVED from the drawing rather than declared per family
     * (see `elements/glyph-chirality.ts`). `describe()` reads it only as a symmetry fact's `hand`;
     * Plan JSON carries it as `mirror`.
     */
    _mirror?: true;
    /** `against <room>.<edge>` as written (`against r_bed.left offset 1500`, ADR 0029 §2), for
     *  `describe()`'s `relation`. Present only on that form. */
    _relation?: string;
    /** `facing <id>` (ADR 0029 §3): the target's id, namespaced by a `place` frame as the piece's
     *  own id is. The derived turn is {@link RFurniture.rotate}. Present only when declared. */
    _facing?: string;
    /** The `facing` clause's byte span, for the settle pass's refusals. */
    _facingSpan?: Span;
    /** `clear front|sides <mm>` (ADR 0029 §4), evaluated. Present only when declared. */
    _clear?: {
        front?: number;
        sides?: number;
    };
    /** The author wrote this piece's `id=` (set only then). Read by lint's seat hint. Internal. */
    _idAuthored?: true;
    /** `against wall <id|category>`: the id of the one wall it resolved to, namespaced by a
     *  `place` frame as the piece's own id is. Read only by `describe --facts depends`. Internal. */
    _againstWall?: string;
}
/** A resolved `section` mark (RM6.1): its cut line, measured verbatim like a `dim`'s ends. */
interface RSection extends RBase {
    kind: "section";
    /** The mark's own name (`A`, `1`); its element {@link RBase.id} is an auto-id. */
    name: string;
    from: Point;
    to: Point;
    /** The compass word written after `look`. */
    look: CompassWord;
    /** The PAGE direction the section looks in, a unit axis vector (`{x: 1, y: 0}` is page-right):
     *  the `look` word turned by the plan's `north`. `null` when it does not cross the cut line
     *  (`E_SECTION_LOOK`) or the line is no axis-aligned run (`E_SECTION_AXIS`). */
    toward: Point | null;
    /** The plan's `north` as clockwise quarter-turns, read by `transform` to name a turned
     *  direction. Internal. */
    _northTurns?: 0 | 1 | 2 | 3;
}
interface RDim extends RBase {
    kind: "dim";
    from: Point;
    to: Point;
    offset: number;
    text?: string;
    /**
     * Where each extension (witness) line STARTS, when that is not the measured
     * endpoint itself.
     *
     * A dimension CHAIN measures along one straight baseline, so its endpoints are
     * projections of the building onto that baseline — on a stepped or angled facade
     * the wall being pointed at is somewhere else entirely, and a witness line drawn
     * from the endpoint begins over blank page. `dims auto` therefore hands each
     * synthesized chain the facade point every tick should terminate on (see
     * `facadeAt` in `scene-build.ts`); `from`/`to` stay on the baseline, so the
     * dimension line, its ticks and its measured text are untouched.
     *
     * Set only by `dims auto` synthesis — a written `dim` statement never carries it
     * (its endpoints ARE the points it names), and it is never part of describe()
     * or Plan JSON.
     */
    witness?: {
        from: Point;
        to: Point;
    };
    /**
     * Draw this dimension's NUMBER on the far side of its dimension line — the GB/T 50104 /
     * ISO 129 remedy for a chain of narrow spans whose values would otherwise overprint each
     * other (twelve 200 mm bays cannot each hold a 300 mm-wide "200").
     *
     * Purely a drawing fact: the measured endpoints, the dimension line, its station ticks
     * and the text itself are all unchanged — only which side of the line the text rides on.
     * It therefore never reaches `describe()`, Plan JSON or the measured value.
     *
     * Set only by `dims auto` chain synthesis (`emitChain` in `scene-build.ts`), and only for
     * a chain that is actually crowded; a written `dim` statement never carries it (the
     * author owns their own annotation — a crowded pair of hand-written dims is reported as
     * `W_DIM_OVERLAP` instead, never silently re-staged; ADR 0005).
     */
    stagger?: boolean;
    /**
     * When the number cannot fit BETWEEN the two stations and is written past one of them
     * instead (`outsideStations` in `elements/dim.ts` — the ISO 129-1 remedy for a
     * measurement too small to letter), write it past the `from` end rather than the `to`
     * end. Absent means the `to` end, which is what every dim did before this existed.
     *
     * A separate flag rather than "swap the endpoints", because the endpoint ORDER also
     * decides the text's reading direction: a vertical dimension's number reads bottom-to-top
     * in one order and top-to-bottom in the other, and only the first is the drafting
     * convention. Set only by the wall-thickness call-out, which picks the side of the wall
     * that has floor under it. Purely a drawing fact — never reaches `describe()` or the
     * measured value.
     */
    calloutFrom?: boolean;
    /**
     * The whole `dim` statement re-emitted with its two endpoints SWAPPED — the
     * machine-applicable fix text for `W_DIM_INSIDE`. Computed in `dim.resolve`
     * (where the AST expressions still exist) because lint sees only the IR.
     * Internal: never rendered, never part of describe()/Plan JSON.
     */
    _swapText?: string;
    /**
     * Byte span of the authored `offset` clause, or the zero-width point where one can be
     * inserted — copied from {@link import("./ast.js").DimNode.offsetSpan} so the
     * `W_DIM_OVERLAP` lint fix can re-tier the dimension. Internal; never reaches the Scene.
     */
    _offsetSpan?: Span;
    /**
     * Byte span of the authored `text "…"` string literal, quotes included — set only when the
     * text is ONE literal with no `{…}` interpolation, so the `W_DIM_TEXT_MISMATCH` lint fix can
     * rewrite it without baking a literal over an authored expression. Internal; never reaches
     * the Scene, `describe()` or Plan JSON.
     */
    _textSpan?: Span;
    /**
     * This dim's instance frame REFLECTS (`place … mirror`). XOR-composed by `dim.transform`.
     * The transform already negates `offset`, which carries the line and a non-zero offset's
     * number; this bit is what carries a ZERO-offset call-out's number to the mirrored side.
     * Internal; never reaches `describe()` or Plan JSON.
     */
    _mirror?: true;
}
interface RColumn extends RBase {
    kind: "column";
    at: Point;
    size: {
        w: number;
        h: number;
    };
}
/** One rectangle of a block stair. */
interface RStairPiece {
    at: Point;
    size: {
        w: number;
        h: number;
    };
    /** A block stair's landing divided into this many tapered steps (`landing … winders <n>`);
     *  absent on a level landing and on every flight. */
    winders?: number;
}
/** One flight of a block stair: its rectangle and the edge it is entered across on THIS storey. */
interface RStairFlight extends RStairPiece {
    tail: Side;
}
/**
 * A resolved stair. `width` is always concrete (defaulted to the footprint's cross-axis extent at
 * resolve), so nothing downstream re-derives it. A straight flight is one rectangle, `at` and
 * `size`. A block stair (`flights`, `landings`) is several, in climbing order on every storey, and
 * its `at` and `size` are their bounding box, which holds floor that is no stair: read the pieces
 * through `src/vertical.ts` (`flightsOf`, `piecesOf`).
 */
interface RStair extends RBase {
    kind: "stair";
    at: Point;
    size: {
        w: number;
        h: number;
    };
    dir: VerticalDir;
    /** Flight width across the run (mm). */
    width: number;
    /** The straight stair's statement writes `width` (absent when it is the footprint's default):
     *  read by a hint that quotes the clause to edit (`W_PATH_TOO_NARROW`, RM1.3b). Internal. */
    _widthAuthored?: true;
    /**
     * The footprint edge the run is entered across, in PLAN coordinates, once a `place` frame
     * has carried it: the local tail (`tailEdge`) acted on by the frame. Absent at the root,
     * where `tailEdge` applies its fixed page rule; a block stair always has it, the tail of the
     * flight boarded on this storey. Internal; never reaches `describe()`.
     */
    _tail?: Side;
    /** A block stair's flights, in climbing order. Absent on a straight stair. */
    flights?: RStairFlight[];
    /** A block stair's landings: `landings[i]` stands between `flights[i]` and `flights[i + 1]`. */
    landings?: RStairPiece[];
    /**
     * The frame REFLECTS, so the break line's diagonals (the one handed part of the symbol)
     * read their mirror. XOR-composed by `stair.transform`. Internal; never reaches `describe()`.
     */
    _mirror?: true;
}
/** A resolved lift shaft. */
interface RElevator extends RBase {
    kind: "elevator";
    at: Point;
    size: {
        w: number;
        h: number;
    };
    /** The entry edge the frame carried — see {@link RStair._tail}. */
    _tail?: Side;
}
/** A resolved escalator run. */
interface REscalator extends RBase {
    kind: "escalator";
    at: Point;
    size: {
        w: number;
        h: number;
    };
    dir: VerticalDir;
    /** The tail edge the frame carried — see {@link RStair._tail}. */
    _tail?: Side;
}
/**
 * A resolved roof projection. The ring is ALWAYS concrete — the `overhang` sugar is
 * discharged at resolve into the same explicit vertex list the `polygon` form writes —
 * so nothing downstream re-derives an offset or needs to know which spelling was used.
 * Implicitly closed, no repeated last vertex (the `RRoom.poly` convention).
 */
interface RRoof extends RBase {
    kind: "roof";
    ring: Point[];
    /** The `overhang` form: the id of the closed wall ring it follows, named or inferred.
     *  Read only by `describe --facts depends`. Internal. */
    _follows?: string;
}
/** A resolved floor void. `at` is the TOP-LEFT of the opening (the `room`/`column`
 *  convention), never its centre. */
interface RVoid extends RBase {
    kind: "void";
    /** Top-left; on the `polygon` spelling, of the ring's bounding box (an index, never a datum:
     *  a reader of the hole reads {@link RVoid.parts} through `voidPieces`). */
    at: Point;
    size: {
        w: number;
        h: number;
    };
    /** The `polygon` spelling: the authored ring, snapped. Absent on the rectangle. */
    poly?: Point[];
    /** The `polygon` spelling: the rectangles the ring is made of (`ringParts`), cut once at
     *  resolve. Every reader of the floor hole reads these, never the box. */
    parts?: {
        at: Point;
        size: {
            w: number;
            h: number;
        };
    }[];
    /** The rectangle's railed sides (`rail top left`), canonical order. Absent = no railing. */
    rail?: RailSide[];
    /** The ring's railed edges (`rail 0 3`): edge `n` runs from point `n` to `n+1`. Ascending. */
    railEdges?: number[];
}
/**
 * A resolved ground surface. Like {@link RRoom}, it carries BOTH a rectangle and — for
 * the `polygon` spelling — the ring that is the honest datum.
 *
 * `at`/`size` are always populated, because a great deal of downstream code (the frame
 * transform, the balcony rail derivation, the grid index the lint rules use) is written
 * on a box; but they are the polygon's BOUNDING box when `poly` is set, and **no derived
 * position may be taken from them in that case**: area comes from the shoelace, the label point from
 * `polygonLabelPoint`, containment from `pointInPolygon`. The bbox is for indexing only.
 */
interface ROutdoor extends RBase {
    kind: "outdoor";
    /** Which ground surface — the hatch, the tint and the CAD layer all follow from it. */
    surface: OutdoorKind;
    /** Top-left of the extent (the polygon's bbox corner on the `polygon` spelling). */
    at: Point;
    size: {
        w: number;
        h: number;
    };
    /** The floor ring, present only for the `polygon` spelling. Implicitly closed, no
     *  repeated last vertex (the {@link RRoom.poly} convention). */
    poly?: Point[];
    label?: string;
    /** Which edges carry a railing — `balcony` only, and always CONCRETE by resolve: the
     *  authored `all`/`none`/edge list is discharged here, and an omitted clause is
     *  replaced by the derived set (every edge with no wall behind it). */
    rail?: RailSide[];
    /** True when the rail set above was DERIVED rather than written. `describe()` does not
     *  report this — it is what `arch fmt` reads to decide whether to re-emit the clause. */
    railDerived?: boolean;
}
/**
 * A resolved fence run. Deliberately NOT an {@link RWall}: no thickness, no material, no
 * openings, no place in the access graph or the wall joinery.
 */
interface RFence extends RBase {
    kind: "fence";
    style: FenceStyle;
    points: Point[];
    closed: boolean;
}
type ResolvedElement = RWall | RRoom | RDoor | RWindow | ROpening | RFurniture | RDim | RColumn | RStair | RElevator | REscalator | RRoof | RVoid | ROutdoor | RFence | RWallsFromRooms | RSection;
/** One `describe().derived_walls[]` row: a derived wall before coexistence (ADR 0028 §6). */
interface DerivedWallRow {
    /** `rooms` for a wall `walls from rooms` derived; `between`/`around` for an authored wall
     *  written in a pairwise form (ADR 0028 §4, §6). */
    from: "rooms" | "between" | "around";
    /** The internal name (`exterior`, `exterior#2`, `A|B`, `A|B#2`), namespaced inside a `place`;
     *  for a pairwise wall, its authored id. */
    name: string;
    between?: [string, string];
    /** `around` only: the rooms the ring goes round, as written. */
    around?: string[];
    /** The spans an authored wall took over (its id in `by`), in the wall's direction. */
    dropped?: Array<{
        x1: number;
        y1: number;
        x2: number;
        y2: number;
        by: string;
    }>;
}
/**
 * A resolved `walls from rooms` statement. It draws nothing of its own: its derived walls
 * ({@link RWallsFromRooms._derivedWalls}) enter `ResolvedPlan.walls`, where every wall is
 * drawn, hosted on and measured, but never `elements` (so nothing reads a derived wall as
 * an authored statement). Empty when the statement was refused.
 */
interface RWallsFromRooms extends RBase {
    kind: "walls";
    /** The exterior ring's thickness (mm). */
    exterior: number;
    /** The partitions' thickness (mm). */
    partition: number;
    /** The rooms left out of the derivation. */
    except: string[];
    /** `status <s>` as written (B3a); every derived wall carries it too. Absent unless written. */
    status?: WallStatus;
    /** The derived walls, in derivation order: the outer ring, the courtyard rings, the
     *  partitions (by their rooms' source order). Internal. */
    _derivedWalls: RWall[];
    /** The facts row of each derived wall (ADR 0028 §6). Internal. */
    _derivedRows: DerivedWallRow[];
    /** The openings its `open between` clauses derive, in run order. They enter
     *  `ResolvedPlan.elements` right after the statement (`ElementDef.yieldsElements`), where
     *  they are ordinary openings. Internal. */
    _derivedOpenings: ROpening[];
    /** The pair clauses as resolved (rooms, thickness, width), for Plan JSON. Absent when the
     *  statement has none. */
    pairs?: Array<{
        kind: "open";
        between: [string, string];
        id?: string;
        width?: number;
    } | {
        kind: "thickness";
        between: [string, string];
        thickness: number;
    }>;
}
/**
 * One resolved **positioning axis** (定位轴线): an author-declared datum line at `pos`
 * mm, with the label GB/T 50001 gives it. Not a {@link ResolvedElement} — an axis is a
 * plan-level datum, not a drawable element, so it never enters `elements`, gets no id,
 * and cannot be referenced by a door/room clause.
 *
 * `label` is **always derived** from sorted position by {@link import("./axes.js").numberAxes}
 * — `"1"`, `"2"`, … for `x`; `"A"`, `"B"`, … for `y`, bottom-to-top.
 */
interface RAxis {
    axis: "x" | "y";
    /** x coordinate for an `x` axis, y coordinate for a `y` axis (mm, grid-snapped). */
    pos: number;
    /** The derived GB/T label drawn in the axis bubble. */
    label: string;
}
interface ResolvedPlan {
    name: string;
    units: "mm";
    grid: number;
    /**
     * The EFFECTIVE scale, e.g. "1:50". With a `paper` declaration this is always set —
     * either as authored or as auto-fit chose it — and it is what the title block and
     * {@link sheet} report. Without `paper` it is the authored value (annotation only).
     */
    scale?: string;
    /**
     * The resolved sheet (`paper …` + the operative scale denominator), or absent when
     * the plan declares no `paper`. Computed once here so scene-build, `describe()` and
     * the diagnostics can never disagree about which scale is in force. See `src/sheet.ts`.
     */
    sheet?: ResolvedSheet;
    north: NorthDir;
    /** The sheet marks the plan hides. Absent unless written, and read only by the sheet. */
    hide?: ChromeHide;
    /**
     * `site { street … [hemisphere …] }` — carried through untouched from the AST, absent
     * when the plan declares none (so an existing IR, its Scene and its bytes are
     * unchanged). Semantics only: nothing in scene-build reads it. `describe()` derives the
     * direction names from it (`src/site.ts`) and one lint rule reads it; it is a plan-level
     * setting, so a multi-storey plan carries the same site on every storey. A block with no
     * `street` (RM-D144) is {@link siteWithoutStreet} instead.
     */
    site?: SiteNode;
    /** A `site` block with no `street` (RM-D144), carried like {@link site}; never beside it. */
    siteWithoutStreet?: SiteNodeWithoutStreet;
    /**
     * The `site { boundary … }` LOT LINE, resolved: expressions evaluated,
     * grid-snapped, implicitly closed, no repeated last vertex.
     *
     * Separate from {@link site} — which stays the verbatim AST node — because this is the
     * one part of `site` that has GEOMETRY, and scene-build must not evaluate expressions.
     * Absent when the plan declares no boundary (or when the ring was refused), which is
     * what keeps a plan with only `street`/`hemisphere` drawing exactly nothing.
     */
    siteBoundary?: Point[];
    /** `dims auto …` — synthesize dimension strings at scene-build (presentation only). */
    autoDims?: "overall" | "rooms" | "walls" | "all";
    /**
     * Resolved positioning axes (定位轴线) in **label order** — `x` axes `1…n` left-to-right,
     * then `y` axes `A…` bottom-to-top. Absent when the plan declares no `axes` block (or
     * declares an empty one), so a plan without axes is byte-identical to before.
     */
    axes?: RAxis[];
    /**
     * `schedule rooms` — the sheet schedule table the drawing carries. Presentation only:
     * copied straight from the AST, never derived, and absent unless the plan opts in.
     */
    schedule?: "rooms";
    /** `schedule rooms net` — the room stamp reads the schedule's net area. Copied from the AST. */
    scheduleNet?: boolean;
    /** `schedule openings` — draw the door/window tags and the DOOR & WINDOW SCHEDULE.
     *  Presentation only, copied from the AST, absent unless the plan opts in. */
    openingSchedule?: boolean;
    /** `legend` — draw the derived legend (hatches, wall status, opening kinds). Presentation only. */
    legend?: boolean;
    /** `legend all` — the legend also lists the fixture symbols. Presentation only, copied from the AST. */
    legendAll?: boolean;
    /** `notes "…"` — the sheet's general notes, in source order. Presentation only. */
    notes?: string[];
    /** `sheet text { … }` — the sheet's wording, read by the drawing alone. Copied from the AST. */
    sheetText?: SheetTextNode;
    title?: TitleNode;
    /** Explicit accessible title (`accTitle "…"`), overriding the plan name in the
     *  accessible-SVG `<title>`. Metadata only — never affects default output. */
    accTitle?: string;
    /** Explicit accessible description (`accDescr "…"`), overriding the derived
     *  caption in the accessible-SVG `<desc>`. Metadata only. */
    accDescr?: string;
    theme?: Partial<Theme>;
    /** Named theme base (`theme <name>`), resolved to colours at lowering. */
    themeBase?: string;
    /** Wall colour for opt-in poché derivation (`theme from "#color"`). */
    themeFrom?: string;
    /** Per-element style overrides (`style <kind> { … }`), applied at lowering. */
    styles?: Record<string, Partial<Theme>>;
    /**
     * Which **storey** this IR is, for a multi-storey plan (`level <n> { … }`): the authored
     * level number. Absent for a single-storey plan, so its IR — and therefore its Scene and
     * bytes — is unchanged. Derived page identity, never authored on the AST: it is what
     * stamps the `LEVEL` title-block row so a drawing SET is readable.
     */
    level?: number;
    /** The storey's name (`level 1 "Ground floor"`), when one was given. */
    levelName?: string;
    /**
     * The `zone` blocks this plan declares, in first-declaration order — the wing/department
     * grouping. Absent when the plan declares none, so an existing IR (and therefore
     * its Scene and its bytes) is unchanged. Each element's membership rides on
     * {@link RBase._zone}; nothing here has geometric meaning.
     */
    zones?: RZone[];
    /**
     * This storey's floor-to-floor height, in mm — always resolved: the `level`'s
     * own `height`, else the plan's, else {@link import("./datum.js").STOREY_HEIGHT}. It is
     * what every wall on this storey inherits when it declares none.
     */
    storeyHeight: number;
    /**
     * This storey's floor level above the building's LOWEST floor, in mm — `0` for a
     * single-storey plan and for the ground storey of any plan.
     *
     * The sum of the heights of the storeys below, not `level × storeyHeight`: `level 1
     * height 3600` puts level 2 at 3600 however tall the storeys above it are. See
     * `elevationOf` in `src/datum.ts`.
     */
    elevation: number;
    /**
     * Did the SOURCE author a height anywhere — this storey's or any other's, a wall's, an
     * opening's, an imported module's?
     *
     * The gate behind the byte-identity law: `describe()` emits its height block only when
     * this is true, so every plan written before the datum layer produces the summary it
     * always did. It is whole-PLAN rather than per-storey on purpose — a building whose
     * second floor declares a height and whose ground floor does not should report heights
     * for both, or the two pages disagree about whether the third dimension exists.
     * Internal: never serialized into the Scene/SVG/exports.
     */
    _heightsAuthored: boolean;
    /**
     * This storey's `slab` and clear height (MF-D1, RM-D17), present only when the plan writes a
     * `slab` or a `clear` somewhere: what `describe().heights` reports beside the storey height.
     * Internal: it draws nothing and is never serialized into the Scene/SVG/exports.
     */
    _ceiling?: CeilingFacts;
    /**
     * How many storeys the plan has, when it has more than one: what a per-plan count is divided
     * by, since each storey is drawn on its own (`fitWork`, `src/label-fit.ts`). Internal: never
     * serialized into the Scene/SVG/exports.
     */
    _storeyCount?: number;
    /**
     * Every `while` statement that ran at least one iteration in THIS resolve, keyed by
     * {@link whileSpanKey} (its own span, qualified by the file it was written in).
     *
     * The non-vacuity gate for W7's `while`→`for` machine fix (`src/while-fix.ts`): a
     * candidate shape is proved only for a `while` this compile actually reached and
     * entered — never one inside a component this file never instantiates (a library
     * compiled standalone, or an unreachable branch of `place`), never one inside a dead
     * `if` branch (which `expandScope` never visits), and never one whose own condition was
     * false on entry (an empty loop proves nothing about the body it never ran).
     * Internal: never serialized into the Scene/SVG/exports/Plan JSON.
     */
    _executedWhileSpans?: ReadonlySet<string>;
    /** Resolved elements, in source order (for rendering). Without the `status demolish` walls:
     *  the drawing reads {@link ResolvedPlan.drawn} (see {@link drawnView}). */
    elements: ResolvedElement[];
    /** Resolved walls (for bounds/hosting), in source order. Without the `status demolish` walls
     *  (preview-and-remodel B3a): every analysis reads the plan after the demolition. */
    walls: RWall[];
    /**
     * The storey AS DRAWN, present only when a wall on it is `status demolish` (B3a): every element
     * and every wall in source order, the demolished ones included (but not an opening a demolished
     * `walls from rooms` statement derived: it goes with its wall). `elements`/`walls` above are the
     * plan after the demolition (what `describe()`, `lint()`, net area, circulation, enclosure,
     * keeps and every other analysis read), while the drawing (`toScene`, the drawing budget, the
     * sheet fit, `finish`) reads this, through {@link drawnView}. `toScene` draws its demolished
     * walls dashed and its standing walls, schedule and overlay from the plan after the demolition
     * (B3b).
     */
    drawn?: {
        elements: ResolvedElement[];
        walls: RWall[];
    };
    /**
     * The plan's `place`d component instances, in source order. Absent when the plan places
     * none, so a component-free plan's IR — and therefore its Scene and its bytes — is unaffected.
     */
    instances?: RInstance[];
}
/**
 * A **resolved storey** of a multi-storey plan: the level's own {@link ResolvedPlan} (one
 * drawing) plus the diagnostics it raised, each tagged with {@link Diagnostic.level}.
 */
interface ResolvedLevel {
    /** The authored level number (integer; 0/negative legal). */
    level: number;
    /** The storey's name, when the source gave one. */
    name?: string;
    ir: ResolvedPlan;
    diagnostics: Diagnostic[];
}
/**
 * The whole result of resolving a plan, single- or multi-storey.
 *
 * `ir` is the PRIMARY plan — for a multi-storey plan, the LOWEST level (page 1), which is
 * what `compile().svg`/`scene` and `describe()`'s top-level facts mean. `diagnostics`
 * aggregates every storey's problems, so nothing a level raised can hide from a gate.
 * `levels` is empty for a single-storey plan (the historical shape).
 */
interface PlanResolution {
    ir: ResolvedPlan;
    diagnostics: Diagnostic[];
    levels: ResolvedLevel[];
}

/** Where the reported residual stands. */
interface KeepAt {
    target: string;
    level?: number;
    edge?: "left" | "top" | "right" | "bottom";
}
/** One residual of a keep that compares several things (`align`, `equal`, `stacked`). */
interface KeepResidual {
    target: string;
    level?: number;
    edge?: KeepAt["edge"];
    /** Half-lattice units. */
    h: number;
}
/** Why `min clear` did not read a wall segment that meets the room, by count. */
interface KeepSkipped {
    /** A straight run that does not span the room on the joined outline. */
    not_spanning?: number;
    /** A straight run that ends in a curved or oblique wall, which carries no run (so it does not
     *  span the room, whatever it ends in). */
    ends_in_curved_or_oblique?: number;
    /** A curved segment (an arc is never a cut). */
    curved?: number;
    /** An oblique straight segment (never a cut). */
    oblique?: number;
}
/** One accepted keep, measured. */
interface KeepResult {
    node: KeepNode;
    /** The statement as `arch fmt` prints it, without `keep` and the grade. */
    keep: string;
    form: string;
    grade: KeepGrade;
    /** The storey it was measured on, on a multi-storey plan (absent for a `stacked` keep). */
    level?: number;
    /** The targets as written. */
    targets: string[];
    holds: boolean;
    /** The reported residual, half-lattice units. */
    h: number;
    at?: KeepAt;
    /** `min clear`: the measured clear span, half-lattice units. */
    measuredH?: number;
    /** Every residual, for a keep that compares several things. */
    residuals?: KeepResidual[];
    /** `min clear`: the wall segments that meet the room and could not be read. */
    skippedWalls?: number;
    /** `min clear`: why they were not read, when any were. */
    skipped?: KeepSkipped;
    /** When broken: the id-free message and its hints (the `W_KEEP_VIOLATED` text for any grade). */
    message?: string;
    hints?: string[];
    /** Internal, read by the static facts (`--facts depends`): whether the lines `align`, `on
     *  axis`, `offset` and `fixed` compare are vertical (their values are x) or horizontal. */
    vertical?: boolean;
    /** Internal, read by the static facts and `impact`: a `stacked` keep's levels as evaluated. */
    levels?: number[];
    /** Internal, read by the static facts: the keep's own `<mm>` (`offset`, `min clear`, `fixed`),
     *  half-lattice units, never snapped. */
    valueH?: number;
    /** The same value in mm, as evaluated. */
    value?: number;
    /** Internal, read by {@link violationOf}: on a broken hard keep, where each element it names was
     *  placed (AF7), in the compiled source only. Never in a serialised row. */
    placed?: RelatedSpan[];
}
/** One `describe().keeps[]` row (PS4.3 design §3.3). */
interface KeepSummary {
    keep: string;
    form: string;
    grade: KeepGrade;
    level?: number;
    targets: string[];
    holds: boolean;
    residual_mm: number;
    at?: KeepAt;
    measured_mm?: number;
    residuals?: {
        target: string;
        level?: number;
        edge?: KeepAt["edge"];
        residual_mm: number;
    }[];
    skipped_walls?: number;
    skipped?: KeepSkipped;
}

/**
 * Intermediate representation + `resolve(ast)`.
 *
 * `resolve` is the single place semantics live: it grid-snaps coordinates,
 * assigns ids, hosts openings, and runs semantic checks — producing a NEW
 * immutable IR (the input AST is never mutated). `render` consumes IR only.
 *
 * This file holds the entry points and the orchestration: `resolve`, `resolveAll`, the stage
 * memo, the multi-storey pass (`resolveLevelsImpl`) and `resolveBody`'s numbered steps. The
 * stages it calls live in `src/ir/` (`types`, `expand`, `side-tables`, `groups`, `checks`,
 * `sheet`), and this module re-exports their public names, so importers read them from here.
 *
 * Step meter (`MAX_EVAL_STEPS`, `src/expr.ts`): each resolution runs under `withStepMeter`,
 * starting where the storey below it stopped. `resolveBody` charges one step per root `keep`,
 * `DIAGNOSTIC_STEPS` per diagnostic it records, and the size of each id set or element list it
 * builds (an instance's ids, `ctx.group()`, a deriver's audit, the authored ids) before building
 * it; the plan's `stacked` keeps charge `DIAGNOSTIC_STEPS` per report. A crossing is
 * `E_STEP_LIMIT`, and the plan then resolves to no elements.
 */

declare function resolve(ast: PlanNode, registry?: Registry, world?: World): {
    ir: ResolvedPlan;
    diagnostics: Diagnostic[];
};
/**
 * Resolve a plan, honouring `level` blocks: one {@link ResolvedPlan} per storey.
 *
 * This is the entry point every consumer that cares about pages uses (`compile`,
 * `describe`, `lint`); {@link resolve} is the narrow historical projection of it. For a
 * plan with no `level` block it is exactly the old single resolution, memoized as before.
 *
 * For a multi-storey plan each level's body is resolved as its OWN plan — sharing the plan
 * settings, components, imports and plan-global `let`/`set`, but with per-level element
 * namespaces (so `stair` may exist on every floor and mean vertical identity, and auto-ids
 * restart per storey). Levels come back sorted ASCENDING, so the lowest is page 1.
 */
declare function resolveAll(ast: PlanNode, registry?: Registry, world?: World): PlanResolution;
/**
 * The plan's `level` blocks in DRAWING order — ascending by level number, and with a
 * duplicate number kept only once (the first block wins; the parser already reported
 * `E_LEVEL_DUP`, and resolving a second storey with the same number would emit a second
 * page claiming to be the same floor). Empty for a single-storey plan. The sort is stable
 * on source order, so it is deterministic.
 */
declare function levelBlocks(ast: PlanNode): LevelNode[];

/**
 * **The axonometric camera** — the two projections the opt-in 3D view is drawn through,
 * and nothing else.
 *
 * ## The coordinate frame
 *
 * The plan's own, extended upward. `x` runs right, `y` runs **down** the page (ArchLang's
 * plan convention — `src/scene.ts`), and `z` runs **up** off the page, measured from the
 * building's lowest floor in the same millimetres. Screen coordinates are SVG's: `sx`
 * right, `sy` **down**.
 *
 * Both cameras look from the plan's **bottom-left and above** — south-west, reading the
 * page as a map with north at the top. That is the conventional architectural viewpoint
 * and it is the same for both presets on purpose: switching preset must change the
 * *drafting convention*, never which corner of the building you are standing at.
 *
 * ## No trigonometry, and why that is a hard rule
 *
 * `Math.sin`/`cos`/`tan`/`atan` are **implementation-defined** in ECMAScript — the spec
 * requires only an "implementation-approximated" result, so two engines (or two versions
 * of one) may differ in the last bits. This repository's CI spans Windows and Linux
 * across Node 18/20/22 and its whole verification system rests on byte-identical output,
 * so a projection built on `Math.cos` would be a determinism hazard sitting under every
 * rendered face.
 *
 * `Math.sqrt` is **exactly rounded** (IEEE-754 requires it), as are `+`, `-`, `*` and
 * `/`. Every constant below is therefore written as a square-root expression, which is
 * both exact and honest about where the angle came from. `test/iso-camera.test.ts` greps
 * this directory for the four trig functions and fails on a hit.
 *
 * ## `iso` — a true isometric, viewed from the south-west
 *
 * The orthonormal basis, as rows of the 3 × 3 matrix `(sx, sy, depth) = M · (x, y, z)`:
 *
 * ```
 *   sx    = ( x + y) / √2
 *   sy    = −(x − y + 2z) / √6
 *   depth = ( x − y −  z) / √3
 * ```
 *
 * It is the yaw-then-pitch camera of the reference implementation with the signs settled:
 * yaw −45° (`sin = −√2/2`, `cos = √2/2`) and pitch `atan(1/√2)` (`sin φ = 1/√3`,
 * `cos φ = √(2/3) = 2/√6`), composed so that the image is a genuine view rather than its
 * mirror. Each row is a unit vector and the three are mutually orthogonal, so `depth` is
 * the third row of the *same* basis and not a second, disagreeing, ordering rule.
 *
 * It is isometric in the strict sense: the three axis unit vectors all project to length
 * `√(2/3)`, `ẑ` projects to a purely vertical screen line, and each plan axis leaves the
 * horizontal at 30°.
 *
 * ## `axon` — the 30°/60° plan oblique (planometric)
 *
 * The other convention an architect draws, and deliberately a different *kind* of
 * projection rather than a second angle: the plan is **rotated on the page and kept at
 * true shape and true size**, and heights rise straight up, also true size.
 *
 * ```
 *   with cos ψ = √3/2, sin ψ = −1/2   (ψ = −30°)
 *   sx    =  x·cos ψ − y·sin ψ = ( √3·x + y) / 2
 *   sy    =  x·sin ψ + y·cos ψ − z = (−x + √3·y) / 2 − z
 *   depth = −(x·sin ψ + y·cos ψ + z) / √2 = (x − √3·y − 2z) / (2·√2)
 * ```
 *
 * A plan drawn this way can still be measured with a rule and a protractor, which is the
 * whole point of the convention — but the view as a whole is illustrative all the same,
 * and nothing in `describe()` or `lint()` knows it exists.
 *
 * ## Depth, and the culling sign
 *
 * `depth` grows **away from the viewer** in both presets, so the painter's algorithm
 * draws in descending depth. The projection's kernel — the direction along which two
 * points collide on screen — is `row_sx × row_sy` in both cases, and in both it points at
 * the viewer. A planar face traversed right-handed about its outward normal `n` therefore
 * projects to a signed screen area proportional to `n · (row_sx × row_sy)`, which is
 * positive exactly when the face turns towards the viewer. So for **both** cameras the
 * front-facing test is the same one — *projected signed area > 0* — which is what
 * {@link Camera.frontSign} records and `test/iso-sort.test.ts` proves rather than assumes.
 */

/**
 * A point in the plan's frame, lifted: plan `x`/`y` in mm, `z` up from the lowest floor.
 *
 * @deprecated illustrative only; removed in 2.0 — ArchLang draws plans. See ADR 0021.
 */
interface Point3 {
    x: number;
    y: number;
    z: number;
}
/**
 * The two presets. There are no free angles — see the module header.
 *
 * @deprecated illustrative only; removed in 2.0 — ArchLang draws plans. See ADR 0021.
 */
declare const VIEW_NAMES: readonly ["iso", "axon"];
/**
 * A view preset name.
 *
 * @deprecated illustrative only; removed in 2.0 — ArchLang draws plans. See ADR 0021.
 */
type ViewName = (typeof VIEW_NAMES)[number];
/**
 * Is `s` one of the two view names? The CLI's and `compile()`'s one gate.
 *
 * @deprecated illustrative only; removed in 2.0 — ArchLang draws plans. See ADR 0021.
 */
declare function isViewName(s: string): s is ViewName;
/**
 * A projected point in SVG screen millimetres (`x` right, `y` down).
 *
 * @deprecated illustrative only; removed in 2.0 — ArchLang draws plans. See ADR 0021.
 */
type Projected = Point;
/**
 * One camera: a linear map from the lifted plan frame to (screen, depth).
 *
 * Both members are pure functions of their three arguments — no state, no tolerance, no
 * accumulated transform — so a face's projection cannot depend on how many faces were
 * projected before it.
 *
 * @deprecated illustrative only; removed in 2.0 — ArchLang draws plans. See ADR 0021.
 */
interface Camera {
    readonly name: ViewName;
    /** Screen position, in SVG millimetres. */
    project(x: number, y: number, z: number): Projected;
    /** Distance ordering: **larger is farther**, so the painter draws in descending order. */
    depth(x: number, y: number, z: number): number;
    /**
     * The sign a **front-facing** loop's projected signed area carries. `+1` for both
     * presets (see the module header); it is a field rather than a constant so a future
     * camera cannot silently inherit a sign it does not have.
     */
    readonly frontSign: 1 | -1;
}
/**
 * The camera for a view name. Two presets, one lookup, no free angles.
 *
 * @deprecated illustrative only; removed in 2.0 — ArchLang draws plans. See ADR 0021.
 */
declare function cameraFor(view: ViewName): Camera;
/**
 * Twice the signed area of a projected loop, by the shoelace sum.
 *
 * Twice, not once: the halving is a division by a constant that cannot change the sign,
 * and the only consumer is a sign test. Screen coordinates run `y` **down**, so a
 * positive value is a *clockwise* loop as the reader sees it — which is the convention
 * {@link Camera.frontSign} is stated in.
 *
 * It is {@link polygonSignedArea2}, the one shoelace sum, under this name and signature.
 *
 * @deprecated illustrative only; removed in 2.0 — ArchLang draws plans. See ADR 0021.
 */
declare function projectedArea2(pts: readonly Projected[]): number;

/**
 * **`schedule openings`** — the door and window TAGS drawn beside each opening, and the rows
 * of the DOOR & WINDOW SCHEDULE table the sheet carries (`sheet-tables.ts` lays the table
 * out and lowers it; this module derives what it says and where each tag sits).
 *
 * Opt-in like every sheet table: a plan that does not write `schedule openings` never calls
 * anything here, so its drawing is byte-identical. Presentation only — `describe()` and
 * `lint()` never read it; every fact the table prints is already in `describe().doors[]` /
 * `windows[]` (the rooms, by the same derivation) or in the source (width, kind).
 *
 * **Rows are derived, never authored** (ADR 0005). Doors are tagged `D01, D02, …` and
 * windows `W01, W02, …` in element order, per storey (each page tabulates its own openings,
 * as `schedule rooms` does); the number is zero-padded to a uniform width.
 *
 * **A tag's position comes from the opening's shape and its host wall** — never a bounding
 * box or a centroid. Each side of the wall is probed one wall thickness off the centreline
 * (`wallFaceProbes`) and asked whether it is floor (the room/void rings, `pointInRoomBox`):
 *
 * - A **window** tag's first place is centred on the window, just off the face that HAS floor
 *   — inside the building, clear of the `dims auto` chains (every chain is outside) and of the
 *   sill nose (drawn on the face with no floor). Only when every inside place is taken may it
 *   take the outside face, and then only where that is clear of the chains too (below).
 * - A **door** tag sits BESIDE the doorway, never in front of it: past one jamb, just off a
 *   wall face. That keeps it out of the passage (the doorway's clear zone) on both sides and
 *   clear of the leaf's quarter-disc by construction — the disc is centred on the hinge with
 *   the opening's width as radius, so it reaches along the wall exactly to the far jamb and
 *   never behind the hinge. The face is one with floor that the door does not draw into
 *   (a hinged leaf, a barn panel, a bifold, a garage projection all occupy the `swing` face);
 *   the jamb is the hinge jamb, or for a non-hinged kind the jamb opposite where the panel
 *   parks.
 *
 * Those are the FIRST choices. A tag must also be clear of everything else on its storey —
 * every opening as far as it draws (a leaf's quarter-disc, a panel, a sill nose; the passage
 * itself only to the faces), every straight wall's poché, everything already drawn (furniture,
 * stairs, dimension and axis lines and numbers) and every tag already placed — so each tag
 * tries its candidates in order (a door: both jambs on its preferred face, then on the other
 * face, then one tag-depth further out on the preferred face; a window: centred, beside each
 * jamb, the other face, then the preferred face one tag-depth further out) and takes the
 * first that is clear — so a tag reaches the outside face of an exterior wall only when that
 * place is clear of the dimension chains and everything else.
 * When none is, two tags must still never overlap: it takes the first candidate clear of every
 * other tag — which may be over other ink — and only when none is, its first choice. So a tag
 * moves off ink only to a place free of everything, and off another tag to a place free of
 * tags. The work is bounded (a grid of obstacles, a capped probe per candidate), so it is
 * linear in the tags.
 *
 * What it does not do: step past a room's name (the label pass moves the name instead, once
 * it is buried far enough), or find room where every candidate is taken — the corpus guard
 * (`test/opening-tags-corpus.test.ts`) pins each such tag.
 *
 * Text is ASCII (`D01`, `hinged`, `left`, a dash for "none"), so the PNG backend's bundled
 * font draws all of it, unless the plan's `sheet text` writes its own words, which the table lays
 * out; numbers print through {@link fmt2}.
 */

/** One DOOR & WINDOW SCHEDULE line. Every cell is the string drawn, in English; `sheet-tables.ts`
 *  words `width`, `type` and `hand` for a plan with `sheet text`, as it lays them out. */
interface OpeningRow {
    /** `D01…` / `W01…` — the tag drawn beside the opening. */
    tag: string;
    kind: "door" | "window";
    /** The opening's resolved id (not drawn; the handle back to `describe()`). */
    id: string;
    /** The room(s) it opens onto, by name (`label`, else id), joined by ` / `; `exterior`
     *  for the outside; `-` when it sits on no room edge. */
    rooms: string;
    /** Nominal width in mm, through {@link fmt2}. */
    width: string;
    /** A door's kind (`hinged` when none was written); a window's, or `window` when none was. */
    type: string;
    /** A hinged door's hand (`left`/`right`, see {@link doorHand}); `-` otherwise. */
    hand: string;
}

/**
 * **Sheet tables** — the ROOM SCHEDULE and the derived LEGEND, and beside them the DOOR &
 * WINDOW SCHEDULE (`schedule openings`, rows from `opening-schedule.ts`) and the authored
 * NOTES (`notes "…"`), each drawn only when the plan writes it.
 *
 * A professional floor-plan sheet is not just the drawing: it carries tabular blocks in
 * the margin that let a reader audit the plan without measuring it. GB/T 50104 sheets
 * pair the plan with a room schedule (房间明细表 — number, name, area) and a legend of the
 * hatches and symbols actually used. Both are **opt-in plan settings** (`schedule rooms`,
 * `legend`); a plan that sets neither renders byte-identically to before.
 *
 * Two halves, split the same way {@link import("./axes.js")} splits positions from labels:
 *
 * - **The rows are DERIVED, closed-form, from what the plan already contains** — never
 *   authored, never guessed (ADR 0005: facts, no invisible architect). Schedule rows are
 *   the rooms in source order; legend rows are exactly the hatch specs the walls use and
 *   exactly the fixture categories the furniture draws a symbol for. Nothing appears in a
 *   table that is not in the drawing, and nothing in the drawing is silently left out.
 * - **The opt-in is authored.** The compiler never decides a sheet wants a schedule.
 *
 * Everything is emitted as ordinary Scene primitives on the `annotations` pass, so all
 * four backends (SVG, PNG, PDF, DXF) draw the tables from the one implementation here
 * rather than each re-deriving the geometry the way the title block still is. The ASCII
 * backend reads only the fabric layers, so `-f txt` stays chrome-free.
 *
 * Pure and deterministic: sizes all step off {@link RenderSizes}, so a future
 * paper/scale-driven `sizes` flows through unchanged, and numbers route through
 * {@link fmt2}. Text is drawn in ASCII + `m²` only — the PNG backend rasterizes with a
 * bundled Roboto that carries no CJK, the same portability constraint that keeps the axis
 * bubbles off `①`/`Ⓐ` — unless the plan's `sheet text` writes its own words
 * (`src/sheet-text.ts`). Those reach the drawing here, in layout and lowering, never in
 * {@link roomSchedule}, which `describe()` also reads: the rows stay the plan's facts.
 */

/** One ROOM SCHEDULE line: the drawn number, the room it names, and its area. */
interface ScheduleRow {
    /**
     * The schedule number as drawn — 1-based source position, zero-padded to a uniform
     * width across the whole table (`01 … 09`, `001 … 100`), so the column reads as a
     * column. Level-prefixed numbers (`1-01`) belong with the levels feature; when it
     * lands, prefix here rather than renumbering.
     */
    no: string;
    /** The room's resolved id (the handle every other `describe()` fact keys off). */
    id: string;
    /** The printed name: the room's `label`, falling back to its id when unlabelled. */
    name: string;
    /** Floor area in m², rounded to 2dp — byte-identical to `describe().rooms[].area_m2`. */
    area_m2: number;
    /**
     * Net internal area in m², rounded to 2dp — byte-identical to `describe().rooms[].net_area_m2`,
     * and absent exactly when that is (the drawn cell then reads `-`).
     */
    net_area_m2?: number;
    /**
     * Dotted path of the **innermost** `zone` the room was declared in, when the
     * plan declares zones. Absent for an unzoned room and for every plan that declares no
     * zone at all, so an existing schedule is unchanged.
     */
    zone?: string;
}
/**
 * One group of a zone-grouped ROOM SCHEDULE: a run of consecutive {@link ScheduleRow}s
 * that share an innermost zone, plus the subtotal row that closes it.
 *
 * Groups **partition** the rooms — every room is in exactly one, keyed on its innermost
 * zone — so the subtotals add up to the table's TOTAL. (`describe().zones` is the other
 * view: a rollup where a nested zone's rooms count toward its ancestors too.)
 */
interface ScheduleGroup {
    /** The zone path this group is, or absent for the trailing un-zoned rooms. */
    path?: string;
    /** The printed heading: the zone's label, else its path (else "(no zone)"). */
    name: string;
    /** How many consecutive rows belong to it (they start where the previous group ended). */
    count: number;
    /** Sum of this group's rounded areas, rounded the same way {@link RoomSchedule.total_m2} is. */
    subtotal_m2: number;
    /** Sum of this group's rounded NET areas, rounded the same way; absent when any row's is. */
    net_subtotal_m2?: number;
}
/** The whole ROOM SCHEDULE as data: its rows plus the total that closes it. */
interface RoomSchedule {
    rows: ScheduleRow[];
    /**
     * Sum of the rows' (already-rounded) areas, re-rounded — computed exactly the way
     * `describe().totals.floor_area_m2` is, so the drawn TOTAL and the JSON total can
     * never disagree by a rounding step.
     */
    total_m2: number;
    /**
     * Sum of the rows' rounded NET areas, re-rounded — `describe().totals.net_floor_area_m2`.
     * Absent when any row's net area is, never a sum over a subset.
     */
    net_total_m2?: number;
    /**
     * Zone groups, when the plan declares zones AND at least one room sits in one. Empty
     * otherwise — which is what keeps an unzoned plan's table (and its bytes) unchanged.
     */
    groups: ScheduleGroup[];
}
/**
 * Derive the room schedule from the resolved rooms. Pure tallying: area is the room's own
 * area in m² and the net area that shape less what the bands of `walls` (the storey's walls)
 * cover, the same two expressions `describe()` uses, so the table and the semantic summary
 * are one set of numbers.
 *
 * **Without zones** the rows are the rooms in **source order** — unchanged, byte for byte.
 *
 * **With zones** (`zones` given and some room declared inside one) the rows are grouped:
 * one block per innermost zone in the plan's zone-declaration order, then a trailing block
 * of un-zoned rooms. `no` is then the row's position in the TABLE (which is what the
 * number labels), not in the source. A zone that owns no room directly gets no block — a
 * heading with nothing under it would be a lie about the drawing.
 */
declare function roomSchedule(rooms: readonly RRoom[], zones?: readonly ZoneRef[], walls?: readonly BandWall[]): RoomSchedule;
/** The zone facts the schedule needs — structurally `RZone` from the IR, restated here so
 *  this module keeps depending only on data it actually reads. */
interface ZoneRef {
    path: string;
    label?: string;
    /** A `place`d instance's implicit namespace, not an author-written `zone` block. */
    instance?: boolean;
}
/** One LEGEND line: a drawn swatch plus what it means. */
interface LegendEntry {
    /** `material` draws the wall hatch pattern; `fixture` draws the fixture plan symbol;
     *  `demolished` draws a dashed wall outline (a `status demolish` wall, as the plan draws it);
     *  `new` a solid swatch in the wall pen (a `status new` wall, as the plan draws it);
     *  `opening` draws a window kind's or a `glazed_sliding` door's own symbol. */
    kind: "material" | "fixture" | "demolished" | "new" | "opening";
    /** Stable identity (the hatch pattern id, the fixture category, `demolish`, `new`, or the kind word). */
    key: string;
    /** The printed name. */
    name: string;
    /** The hatch to fill the swatch with (`material` entries only). */
    hatch?: HatchSpec;
    /** The fixture category whose glyph fills the swatch (`fixture` entries only). */
    category?: string;
    /** The window kind whose symbol fills the swatch; absent on the door's row (`opening` entries). */
    windowKind?: WindowKind;
    /**
     * The pen a `demolished` or `new` swatch is drawn in, when the walls are drawn in a pen other than
     * the drawing's (`style wall { stroke }`), so the swatch is the wall as drawn. Absent, the
     * theme's `wallStroke`.
     */
    pen?: string;
}
/**
 * Derive the legend from what the drawing actually contains:
 *
 * 1. **Materials** — one row per distinct hatch spec in use, in the Scene's own stable
 *    (key-sorted) `hatches` order, so the swatch can reuse the very `<pattern>` the walls
 *    are filled with. A plan with one poché gets one row.
 * 2. **Fixtures** — one row per distinct furniture category present that
 *    {@link fixtureGlyph} draws a dedicated symbol for, in {@link FIXTURE_CATEGORIES}
 *    (catalog) order — NOT source order, so the legend reads as a stable reference list
 *    while the schedule reads as the plan. A category with no symbol draws a plain
 *    labelled rectangle in the plan, which needs no legend row, so it gets none; a plan
 *    with no fixtures at all yields no fixture rows.
 *
 * That last rule is why the filter is `hasFixtureGlyph` and not membership of
 * `FIXTURE_CATEGORIES`. The two used to be the same set — every catalogued category drew a
 * symbol — and they no longer are: a category can be catalogued (a footprint, a wall
 * requirement, lint semantics) with its symbol not written yet. Keying the legend off
 * membership would print a row with an empty swatch beside a piece the drawing renders as a
 * labelled box, which is exactly the "needs no legend row" case this rule already excluded.
 *
 * 3. **Demolition and new work** — one `demolished` row after the materials when the storey
 *    draws a `status demolish` wall (`demolished`), then one `new` row when it draws a
 *    `status new` wall (`newWalls`, card SR7.32), and neither otherwise, so a plan that writes no
 *    status keeps its legend. `hatches` are then the hatched walls' alone: a demolished wall draws
 *    no poché, and a new wall draws the solid wall pen in place of its material's.
 * 4. **Opening kinds** — one row per window kind present, in {@link WINDOW_KINDS} order, then one
 *    for a `glazed_sliding` door, each with its own symbol: those marks say nothing to a reader
 *    who has no row for them. A plan that writes none has no such row, and the older door kinds
 *    have none, which keeps their legends where they are.
 *
 * `text` words each row. An opening row with an authored kind is that word alone: German compounds,
 * so a word + ` window` would be wrong, and the row's swatch already shows which it is.
 *
 * `fixtures` is `legend all` (card SR7.34). A plain `legend` lists what the drawing needs
 * explained (1, 3 and 4) and leaves the furniture to its symbols, which read on a plan without a
 * key: its rows are `legend all`'s, in the same order, less the fixture rows. The default, true,
 * keeps a caller that passes nothing on the full list.
 */
declare function legendEntries(hatches: readonly HatchSpec[], furniture: readonly RFurniture[], demolished?: boolean, openings?: readonly {
    kind: string;
    windowKind?: string;
    doorKind?: string;
}[], text?: SheetText, newWalls?: boolean, fixtures?: boolean): LegendEntry[];
/** One schedule column: its heading, width in mm, and how its cells are aligned. */
interface TableColumn {
    heading: string;
    w: number;
    align: "start" | "middle" | "end";
}
/** Geometry shared by both tables (a framed, ruled box of uniform rows). */
interface TableBox {
    x0: number;
    y0: number;
    w: number;
    h: number;
    /** Uniform row height (the caption, headings, every data row and the total row). */
    rowH: number;
    /** Body text size; headings render at 0.8× (matching the title block). */
    fs: number;
    /** Horizontal cell padding. */
    pad: number;
    /** The all-caps caption drawn in the merged first row. */
    caption: string;
}
interface ScheduleTableBox extends TableBox {
    cols: TableColumn[];
    rows: ScheduleRow[];
    total_m2: number;
    net_total_m2?: number;
    /** Zone groups, in row order; empty for an unzoned plan (which draws the flat table). */
    groups: ScheduleGroup[];
}
interface LegendTableBox extends TableBox {
    entries: LegendEntry[];
    /** Width of the swatch column; the swatch itself is inset within it. */
    swatchW: number;
}
/** The DOOR & WINDOW SCHEDULE (`schedule openings`): one row per tagged opening. */
interface OpeningTableBox extends TableBox {
    cols: TableColumn[];
    rows: OpeningRow[];
}
/** The NOTES table (`notes "…"`): a number column and the note text, one drawn line per row. */
interface NotesTableBox extends TableBox {
    /** Width of the number column (`1.`, `2.`, …). */
    noW: number;
    /** One entry per drawn line: the number on a note's first line (empty on a continuation
     *  line of a note written with `\n`), then the text. */
    lines: {
        no: string;
        text: string;
    }[];
}
/** The laid-out sheet tables, plus the box they occupy (what the margins must contain). */
interface SheetTables {
    schedule: ScheduleTableBox | null;
    /** Present only when the plan wrote `schedule openings`, so an existing layout's object
     *  (and the bytes drawn from it) is unchanged. */
    openings?: OpeningTableBox;
    legend: LegendTableBox | null;
    /** Present only when the plan wrote `notes`. */
    notes?: NotesTableBox;
    /** Left-most x any table starts at (both share it — they sit in one row). */
    left: number;
    /** Top y of the row (both tables share it). */
    top: number;
    /** Bottom-most y any table reaches. */
    bottom: number;
    /** Right-most x any table reaches. */
    right: number;
}

/**
 * Shared page-chrome layout — the deterministic geometry of the **scale bar** and
 * **title block** in the bottom page margin, and how far the bottom margin must
 * grow to contain them. Both the SVG and PDF backends build their chrome from this
 * one source so the two never drift, and — crucially — so the title block is laid
 * out *below* the bottom dimension band rather than being crossed by it (the
 * "title block obscured by the 7000 dimension" bug).
 *
 * Pure and deterministic: closed-form arithmetic over the resolved scene, no I/O.
 * The north arrow sits in the top margin, never part of the bottom collision; where it
 * goes is {@link northArrowBox}, which `toScene` runs once the page is known.
 */

interface TitleRow {
    k: string;
    v: string;
    /**
     * The caption and the value are set one above the other, the caption in the row's upper part and
     * the value in its lower part, because side by side they would print over each other
     * ({@link titleRowStacks}). Absent on a row set side by side, as every row was before (card SR7.74d).
     */
    stacked?: true;
}
interface ScaleBarBox {
    x0: number;
    y0: number;
    barLen: number;
    hgt: number;
    fs: number;
    /** The length's words with the plan's decimal mark. Absent with no `sheet text`, as it always was. */
    label?: string;
    /** `scale … hidden`: laid out for no one. Backends draw nothing and the band keeps no room for it. */
    hidden?: true;
}
interface TitleBlockBox {
    x0: number;
    y0: number;
    w: number;
    h: number;
    rowH: number;
    fs: number;
    pad: number;
    rows: TitleRow[];
}
/** Per-side page margins (mm); each ≥ baseMargin, grown to contain annotations. */
interface PageMargins {
    top: number;
    right: number;
    bottom: number;
    left: number;
}
interface ChromeLayout {
    /** Per-side page margins, grown so dims and the bottom chrome never clip. */
    margin: PageMargins;
    scaleBar: ScaleBarBox;
    titleBlock: TitleBlockBox | null;
    /**
     * The opt-in sheet tables (`schedule rooms` / `legend`), laid out in a row **below**
     * the scale bar + title block band — or just **above** it once the band is re-anchored
     * to a paper sheet's corners (see {@link anchorChromeToSheet}). Absent entirely when
     * the plan opts into neither, so an existing drawing's chrome object — and therefore
     * its bytes — is unchanged. Named `tables` rather than `sheet` to keep it clear of the
     * paper layer's {@link import("./scene.js").SceneSheet}, a different thing entirely.
     * Lowered to Scene primitives by `sheetTableNodes`, not by the backends.
     */
    tables?: SheetTables;
    /**
     * Where the north arrow is drawn, present exactly when {@link northArrowBox} put it somewhere
     * other than its historical spot (so its `spot` is `corner`, `right`, `top` or `grown`).
     * Absent when the arrow stands at the historical spot (that spot is clear, or a sheet has no
     * room elsewhere), with `north … hidden`, and on a hand-built Scene. The backends then draw it
     * at {@link historicalNorth}`(scene.bounds, scene.sizes.margin, scene.sizes.refDim)`, where it
     * always stood; an absent field keeps that drawing's Scene byte-identical to before.
     */
    north?: NorthArrowBox;
}
/**
 * Which rule of {@link northArrowBox} placed the arrow: its historical spot (`historical`),
 * the page's top-right corner square beyond both dimension bands (`corner`), the top of the
 * strip right of the right-hand band (`right`), the right end of the strip above the top band
 * (`top`), a corner square the page grew to make (`grown`, never on a sheet), or, on a sheet
 * where nothing fits, the historical spot although it is not clear (`blocked`). `toScene`
 * records the placement on `ChromeLayout.north` only for the four that move the arrow, so a
 * Scene never carries `historical` or `blocked`.
 */
type NorthSpot = "historical" | "corner" | "right" | "top" | "grown" | "blocked";
/** Where the north arrow is drawn, and the ink it puts on the page. */
interface NorthArrowBox {
    /** The triangle's centre, which it turns about. */
    cx: number;
    cy: number;
    /** The triangle's radius: its tip is `r` from the centre. */
    r: number;
    /** The label's font size; the label is centred `r + 0.8 * fs` from the centre, toward north. */
    fs: number;
    /** The drawn ink's axis-aligned extent: the turned triangle and the upright label. */
    box: BBox;
    spot: NorthSpot;
}
/**
 * The arrow's historical spot: its right edge on the drawing's right bound, its centre a little
 * over half the base margin above the drawing. Where every arrow stood before AL1, and where it
 * still stands when that spot is clear of the dimension bands. The same arithmetic, in the same
 * order, as the backends always ran, so a plan whose arrow stays keeps its bytes. Public: a
 * consumer reading a Scene with no `chrome.north` finds the arrow here, from `scene.bounds`,
 * `scene.sizes.margin` and `scene.sizes.refDim`.
 */
declare function historicalNorth(bounds: Bounds, baseMargin: number, refDim: number): {
    cx: number;
    cy: number;
    r: number;
    fs: number;
};

/**
 * Ordered draw layers. Nodes are bucketed by `layer` and emitted in this order,
 * preserving collection order within a layer — this reproduces the canonical
 * global draw order (all wall fills, then all wall faces, doors before windows,
 * labels above fills, …). Doubles as the discriminant of {@link SceneNode.layer}.
 */
declare const RENDER_PASSES: readonly ["floor", "axes", "furniture", "wallFill", "wallFace", "doors", "openings", "windows", "labels", "dims", "annotations"];
type RenderPass = (typeof RENDER_PASSES)[number];
/**
 * Named line-weight steps (a CAD pen ramp). A backend maps each to a concrete
 * stroke width via the drawing's reference dimension + theme `lineWeight`, so the
 * weight *hierarchy* is defined once and stays consistent across SVG/DXF/PDF.
 */
declare const LINE_WEIGHTS: readonly ["heavy", "medium", "thin", "extraThin"];
type LineWeight = (typeof LINE_WEIGHTS)[number];
/** Named line types (dash conventions). `continuous` is the default solid line. */
declare const LINE_TYPES: readonly ["continuous", "dashed", "center", "hidden"];
type LineType = (typeof LINE_TYPES)[number];
/**
 * The sheet a paper-mode drawing is laid out on: the resolved paper + operative scale
 * (see `src/sheet.ts`), plus the **page rectangle in plan millimetres** the drawing is
 * centred on. Present only when the plan declares `paper`; absent → the backends size
 * the page from the drawing extent + margins exactly as before (byte-identical).
 */
interface SceneSheet extends ResolvedSheet {
    /** The page in plan mm: `w`/`h` are the paper mm × the scale denominator. */
    page: {
        x: number;
        y: number;
        w: number;
        h: number;
    };
    /** True when the laid-out drawing overflowed the sheet and the page grew to fit. */
    grown: boolean;
}
/** Render-derived sizes (in mm), scaled from the drawing's reference dimension. */
interface RenderSizes {
    refDim: number;
    wallStroke: number;
    thin: number;
    roomFont: number;
    areaFont: number;
    dimFont: number;
    furnFont: number;
    margin: number;
    hatchGap: number;
}
interface Paint {
    /** A colour, `"none"`, or an SVG pattern ref like `"url(#poche)"`. */
    fill?: string;
    stroke?: string;
    /** Raw stroke width in mm (backend applies its own number formatting). */
    width?: number;
    /** `stroke-dasharray` pair in mm (e.g. door swing arc). */
    dash?: [number, number];
    linecap?: "square";
    linejoin?: "miter";
    /**
     * Cap on a mitred join's spike, as a multiple of the stroke width. A mitre grows as
     * `1 / sin(θ/2)`, so at an ACUTE wall joint the point runs away — 12× the line weight
     * at 10°. Beyond the limit the renderer bevels the corner instead. Carried on the
     * paint (not hardcoded per backend) because the backends' own defaults DISAGREE: SVG
     * defaults to 4, PDF to 10, so the same drawing spiked in one export and not the other.
     */
    miterLimit?: number;
    fillRule?: "nonzero";
}
/**
 * One edge of a {@link PathLoop}: a straight run to `to`, or a **minor** circular arc to
 * `to` about `center`. `sweep` is the SVG sweep flag — `1` = clockwise as drawn, the same
 * sense the {@link ScenePrim} `arc` variant carries, so the two never disagree.
 */
type PathEdge = {
    t: "line";
    to: Point;
} | {
    t: "arc";
    to: Point;
    center: Point;
    r: number;
    sweep: 0 | 1;
};
/**
 * One closed loop of a `path` primitive: a start point and the edges that walk back to
 * it. The closing edge is PRESENT (the last edge's `to` is the loop's `start`), so no
 * backend has to synthesise it — `Z` merely confirms what the last edge already drew.
 */
interface PathLoop {
    start: Point;
    edges: PathEdge[];
}
/**
 * A positioned drawing primitive. Coordinates are absolute millimetres in the
 * plan's space (origin top-left, +x right, +y down — SVG convention); backends
 * apply their own transforms (e.g. DXF's Y-flip).
 */
type ScenePrim = 
/** A filled/stroked closed polygon (room, furniture, column, opening cover, per-segment wall fill). */
{
    t: "polygon";
    pts: Point[];
}
/** A single straight segment (wall face, door leaf, window pane, dimension lines/ticks). */
 | {
    t: "line";
    a: Point;
    b: Point;
}
/**
 * A multi-loop closed region drawn as one path (`fill-rule` nonzero), used for
 * unioned orthogonal walls so the poché fills with proper holes and the outline
 * has no internal seams.
 */
 | {
    t: "region";
    loops: Point[][];
}
/**
 * A multi-loop closed region **whose edges may CURVE** — the `region` primitive
 * generalised from polylines to a real path. Emitted by the wall-joinery layer, which
 * produces one boundary for a whole set of walls and cannot express a curved facade as
 * a polygon without faceting it.
 *
 * `region` is kept, not replaced: a rectilinear plan's boundary is all straight edges,
 * and routing it through `region` is what keeps those drawings byte-identical.
 *
 * Every `arc` edge is a MINOR arc of at most 120°, exactly as the {@link ScenePrim}
 * `arc` variant is — the SVG and PDF serializers hardcode the large-arc flag to `0`
 * and the DXF one calls `minorArcDegrees`, so a longer curve must arrive already cut
 * into pieces (`arcPieces` does the cutting). Do not widen this contract without
 * widening `arc`'s at the same time; two primitives disagreeing about what a stored
 * sweep means is how a backend comes to draw the complement of the intended curve.
 */
 | {
    t: "path";
    loops: PathLoop[];
}
/**
 * A circular arc (door swing). Carries the `center`/`r` a CAD backend needs to
 * emit a native arc, plus the explicit `start`/`end` points + `sweep` flag an
 * SVG `A` command needs — so neither backend re-derives endpoints from trig.
 */
 | {
    t: "arc";
    center: Point;
    r: number;
    start: Point;
    end: Point;
    sweep: 0 | 1;
}
/**
 * A full circle (an axis bubble). Kept distinct from `arc` so a CAD backend emits one
 * native `CIRCLE` entity rather than two half-arcs, and so a raster/vector backend
 * needs no sweep bookkeeping. The only other is the dot that ends a room label's leader (card
 * AL3b, `src/label-fit.ts`), filled.
 */
 | {
    t: "circle";
    center: Point;
    r: number;
}
/**
 * A hatched (poché) region: closed loops filled with a named material pattern,
 * scaled and rotated. The SVG backend bakes `scale`→tile size and `angle`→
 * `patternTransform`; the DXF backend emits a real `HATCH` entity. `origin` is
 * the optional pattern anchor (defaults to the drawing origin) and `zoom` an optional
 * scale of the tile about it (default 1): the SVG backend honours both — they re-frame the
 * one shared `<pattern>` for a single region (a legend swatch) without a second pattern —
 * and a node that sets neither draws exactly as it always has.
 */
 | {
    t: "hatch";
    region: Point[][];
    material: string;
    scale: number;
    angle: number;
    origin?: Point;
    zoom?: number;
}
/** A text label. `value` is the raw (unescaped) string; backends escape on emit. */
 | {
    t: "text";
    at: Point;
    value: string;
    size: number;
    anchor: "start" | "middle" | "end";
    baseline: "central";
    /** SVG `font-weight` (e.g. 600 for a room name). */
    weight?: number;
    /** Rotation in degrees about `at` (e.g. dimension text along its line). */
    rotate?: number;
    /**
     * A name WRAPPED onto several lines (`relocateLabels`' wrap step, `src/label-placement.ts`):
     * `lines` drawn `pitch` apart and centred on `at`, which stays where the one-line text
     * would have been centred. `value` keeps the whole one-line name, so whatever reads a
     * text node's string (the ASCII backend, a font planner) still reads the name. Never set
     * together with `rotate`. Every backend places the lines through `textLines`
     * (`src/text-layout.ts`), so none of them can disagree about where a line goes; a node
     * without it draws exactly as before.
     */
    block?: {
        lines: readonly string[];
        pitch: number;
    };
};
/** One drawable: a primitive on a layer, with paint and an optional source span.
 *
 * `lineWeight`/`lineType`/`layerName` are optional *semantic* style metadata.
 * When `lineWeight` is set a backend derives the stroke width from the named ramp (overriding `paint.width`); when `lineType` is set
 * (and not `continuous`) it derives the dash pattern. `layerName` names the CAD
 * layer (AIA) the node belongs to. All are additive: a node that sets none
 * renders exactly as before. */
interface SceneNode {
    layer: RenderPass;
    prim: ScenePrim;
    paint: Paint;
    lineWeight?: LineWeight;
    lineType?: LineType;
    layerName?: string;
    span?: Span;
    /** Resolved element id (e.g. "room_1", user-provided via `id=`). Annotate mode only. */
    elementId?: string;
    /** Element kind ("room" | "door" | ...). Annotate mode only. */
    elementKind?: string;
    /**
     * The element's human NAME — the authored `label` (the very string the drawing's
     * own `<text>` prints), falling back to the furniture `category` / outdoor
     * `surface`, which is the only name the compiler knows for an unlabelled one.
     * Absent when the plan names the element nothing at all (every door, window and
     * cased opening). Annotate mode only; metadata, never read by geometry.
     */
    elementLabel?: string;
    /**
     * The {@link SceneNode.elementLabel} came from the CATALOGUE (a fixture's `category`,
     * a surface's `surface`) rather than from an authored `label`. Read only by the SVG
     * backend's composed `aria-label`, which capitalises a catalogue word because that
     * string is a sentence read aloud, and leaves an authored one as the author cased it.
     * Annotate mode only.
     */
    elementLabelDerived?: true;
    /**
     * This room's position among the rooms the plan never NAMED — 1, 2, 3 … in element
     * order. Present only on an unlabelled room, so several of them are still told apart by
     * ear. It is not a `data-arch-label` (the plan calls the room nothing, and that
     * attribute reports what the plan calls things) — it reaches the SVG only through the
     * composed `aria-label`. Annotate mode only.
     */
    elementOrdinal?: number;
    /**
     * The label of the room this element sits IN — furniture only, from the declared
     * `in <room>` clause, and only when that room is itself labelled. It exists so a
     * consumer can say "Bed, Kitchen" without a second index of the plan. Annotate
     * mode only.
     */
    elementRoomLabel?: string;
    /**
     * Set on **exactly one node per `elementId`**: the shape a consumer should make
     * clickable/focusable. It is the element's first non-`text` primitive — the floor
     * polygon of a room, the symbol outline of a fixture — so a drawn name is never
     * the thing that carries a control's role. Annotate mode only.
     */
    elementPrimary?: true;
}
/**
 * A complete, backend-neutral drawing. `nodes` is the geometry; the remaining
 * fields are the page-level context backends need (viewBox sizing, theme colours
 * for chrome, north/scale/title block, hatch materials in use). Theme is baked
 * into node paint already — it is carried here only for the page chrome.
 */
interface Scene {
    /** Padded page width/height in mm (drawing extent + annotation margin — or the
     *  sheet, when {@link sheet} is set). */
    width: number;
    height: number;
    /** Tight drawing bounds (before margin), for chrome placement. */
    bounds: Bounds;
    nodes: SceneNode[];
    theme: Theme;
    sizes: RenderSizes;
    north: NorthDir;
    /** The north arrow's word, when the plan's `sheet text` writes one; else `N`. */
    northLabel?: string;
    /** `north … hidden`: no arrow is drawn. The other two marks live on {@link Scene.chrome}. */
    northHidden?: true;
    scale?: string;
    title?: TitleNode;
    /**
     * The plan name. In accessible mode (`compile(src, { accessible: true })`) it is
     * the effective accessible title — the plan name, or an explicit `accTitle "…"`
     * override — which the SVG backend emits as `<title>`. Read nowhere else, so the
     * override is invisible to default output.
     */
    name: string;
    /**
     * Deterministic natural-language caption for the accessible `<desc>`: the
     * `describe()` sentence, or an explicit `accDescr "…"` override. Set by `toScene`
     * only in accessible mode (`compile(src, { accessible: true })`). Absent by
     * default → output unchanged.
     */
    caption?: string;
    /** Distinct hatch specs in use (stable order), so the SVG backend can emit a `<pattern>` per spec. */
    hatches: HatchSpec[];
    /**
     * Page-chrome layout computed by `toScene` (the margins already shape
     * `width`/`height`). Backends use it when present instead of re-running
     * `layoutChrome`; optional so hand-built Scenes keep working (append-only).
     */
    chrome?: ChromeLayout;
    /**
     * The sheet this drawing is issued on (`paper …`), with the page rectangle the
     * backends must use for the viewBox / PDF page instead of deriving one from the
     * drawing extent. Absent for a plan with no `paper` — optional so hand-built Scenes
     * and every existing plan keep working (append-only).
     */
    sheet?: SceneSheet;
    /**
     * The axonometric view this Scene draws, or absent for the ordinary plan —
     * which is every Scene `toScene` has ever produced, so existing output is untouched.
     *
     * It is a **presentation flag for the page chrome, and nothing else**: the backends
     * skip the north arrow, the scale bar and the title block when it is set, because all
     * three are false on a pictorial view (an arrow points at a compass direction on a
     * drawing whose plan has been turned; a scale bar measures a foreshortened axis; a
     * title block makes a drawing look issuable, which this one must never be). No
     * geometry reads it — every face is already an ordinary Scene primitive by the time it
     * gets here. See `src/view/`.
     */
    view?: ViewName;
    /**
     * The walls the `wallFill`/`wallFace` nodes were lowered from, in the order they were
     * lowered (the joinery's tie-break order), so re-joining the list reproduces those nodes.
     * A storey with a `status demolish` wall is lowered in two calls, the standing walls (as the
     * plan after the demolition has them) and the demolished ones (drawn dashed); the list is the
     * standing walls then the demolished ones, each in source order, so each call's walls are its
     * sublist by `status`.
     * `toScene` sets it on a plan with walls, as a lazy getter (`attachSceneWalls`,
     * `src/wall-lowering.ts`): a compile that never exports DXF never projects it.
     * **Export metadata, never drawn**: no backend draws from it — the drawing is the nodes. It exists for an export that must know WHICH wall drew a
     * face, which the joined outline no longer says: the DXF re-files the wall nodes onto its
     * exterior and interior wall layers through `classifyWallSet` (`src/wall-lowering.ts`).
     * Absent on a hand-built Scene, whose wall nodes then export exactly as before.
     */
    walls?: readonly SceneWall[];
    /**
     * Which runs of {@link nodes} are one door, window, catalogued fixture or dimension, so the DXF
     * can write them as a `BLOCK` and an `INSERT`, or a `DIMENSION`. **Export metadata, never drawn**,
     * and non-enumerable: it is not part of the Scene as data, so `JSON.stringify(scene)` does not
     * show it, and a copy of a Scene does not carry it and exports flat. `toScene` sets it as a lazy
     * getter (`attachSceneParts`, `src/scene-build.ts`): a compile that never exports DXF never
     * computes it. The runs are in node order and never overlap.
     */
    parts?: readonly ScenePart[];
}
/**
 * A dimension's tick, as a fraction of {@link RenderSizes.refDim}: half its length along the slant,
 * so a drawing's tick is `scene.sizes.refDim * DIM_TICK`. Public from the package root (ADR 0031,
 * amendment 2026-12-04), so an embedding editor draws its own dimensions with the drawing's ticks;
 * a change to the value is a change to every dimension drawn.
 */
declare const DIM_TICK = 0.012;
/** A turn by a whole number of quarters, counter-clockwise as the sheet reads. */
type CadTurn = 0 | 90 | 180 | 270;
/**
 * What an element is to a CAD file ({@link Scene.parts}), which its own module declares
 * (`ElementDef.cadPart`). A `block` is a shape stood at a point: `name` is the stem of its block
 * name, and `turn` takes the block's own frame to the plan. An element whose frame is not a
 * quarter-turn has `turn` 0, and its block is simply drawn as the plan has it.
 */
type CadPart = {
    t: "block";
    name: string;
    at: Point;
    turn: CadTurn;
}
/**
 * A rotated linear dimension: the extent of `a`–`b` along `angle` (degrees, counter-clockwise as
 * the sheet reads), on the line through `line`. `text` is what a plan wrote or a call-out derived;
 * without it the number is the measure.
 */
 | {
    t: "dimension";
    a: Point;
    b: Point;
    line: Point;
    angle: number;
    text?: string;
};
/** A {@link CadPart} and the run of {@link Scene.nodes} it drew, `from` up to but not including `to`. */
type ScenePart = CadPart & {
    from: number;
    to: number;
};
/**
 * A wall as {@link Scene.walls} carries it: what the joinery reads (band, hatch, the
 * openings cut through it — each only its `at`/`width`) plus the `category` and the written
 * `status` an export classifies by. Plain data with no id, so two plans that draw the same walls
 * carry the same walls (in statement order, which may differ), with one exception: `_derived`,
 * present only on a derived wall, as `{ from }`, with an empty `open` on an `open between` run,
 * which the joinery reads to clear a crossing. Its underscore means what it means on the IR: no
 * public promise (ADR 0031).
 * `status` is present only when the plan wrote one.
 */
type SceneWall = Pick<RWall, "category" | "status" | "_derived" | "thickness" | "points" | "arcs" | "closed" | "material" | "hatchScale" | "hatchAngle" | "openings">;

/**
 * **Paper size + operative drawing scale** — the sheet layer.
 *
 * Without a `paper` setting every drawn size is a fraction of the drawing's own
 * reference dimension (`refDim = max(drawW, drawH)`, see `scene-build.ts`). That is
 * self-similar and looks right at one building size, but it is not drafting: a 100 m
 * museum gets 3 m room labels, 280 mm wall strokes and 17 m page margins, because the
 * annotations grow with the building instead of staying fixed on the sheet.
 *
 * `paper A1 landscape` + `scale 1:200` flips that around, the way a drawing board
 * does: **every annotation size is a constant number of millimetres ON THE SHEET**,
 * multiplied by the scale denominator to land in plan millimetres. A 3.5 mm room label
 * is 3.5 mm of ink whether the building is 7 m or 100 m across; only how much building
 * fits on the sheet changes.
 *
 * This module owns that arithmetic, and nothing else:
 *
 * - {@link PAPER_SIZES} — the ISO 216 table (portrait mm), in ONE place.
 * - {@link SHEET_MM} — the paper-millimetre constant table (GB/T-style drafting
 *   practice): label heights, the heavy/thin pen pair, hatch pitch, page margin.
 * - {@link sizesFromPaper} — the second `RenderSizes` constructor. It produces the
 *   *same struct* the refDim path produces, so every downstream renderer is agnostic
 *   to which constructor ran.
 * - {@link fitsOnSheet} / {@link chooseScaleDenominator} — the closed-form fit test and
 *   the 4-candidate auto-fit, both pure functions of the building's outer-face extent.
 *
 * **The compatibility contract:** a plan with no `paper` never reaches this module.
 * The refDim formulas run unchanged and output is byte-identical (`scale` alone stays
 * annotation-only, exactly as before). `paper` is the opt-in that makes `scale`
 * operative.
 *
 * `drawingBounds` and `renderSizes` are shared by `scene-build.ts` and the resolver, so a size is
 * checked on the drawing that is drawn.
 */

/** ISO 216 trimmed sizes in millimetres, PORTRAIT (short × long). One table, once. */
declare const PAPER_MM: Record<PaperSize, {
    w: number;
    h: number;
}>;
/** The sheet dimensions in millimetres with the orientation applied. */
declare function paperMm(size: PaperSize, orientation: PaperOrientation): {
    w: number;
    h: number;
};
/**
 * Drafting constants in **millimetres on the sheet** (GB/T 50001 / ISO 128 practice).
 * Multiplied by the scale denominator to reach plan millimetres. Tuned so a small
 * dwelling on `paper A4` + `scale 1:50` reads close to the historical refDim look
 * (a 7 m studio's 3.5 mm label lands at 175 plan mm where refDim gave 210), while a
 * 100 m building on `paper A1` + `scale 1:200` gets the SAME 3.5 mm of ink instead of
 * a 3 m label.
 */
declare const SHEET_MM: {
    /** Room name text height. */
    readonly roomLabel: 3.5;
    /** Room area text height (the smaller second line). */
    readonly areaText: 2.5;
    /** Dimension text height. */
    readonly dimText: 2.5;
    /** Furniture / fixture label text height. */
    readonly furnLabel: 2;
    /** The heavy pen: cut wall outlines (`lineWeight: "heavy"`). */
    readonly heavy: 0.5;
    /** The thin pen: dimensions, witness lines, glazing, chrome rules. */
    readonly thin: 0.18;
    /** Poché hatch pitch. */
    readonly hatchGap: 1.2;
    /** Page margin on every side (before the annotation bands grow it). */
    readonly margin: 15;
    /**
     * The annotation REFERENCE length: how much sheet the historical `refDim * <fraction>`
     * chrome formulas are read against in paper mode. `refDim = 100 mm × denominator`
     * turns every one of those tuned fractions into a plain drafting millimetre — the
     * scale bar's `refDim * 0.014` bar height becomes 1.4 mm, the north arrow's
     * `refDim * 0.045` radius 4.5 mm, the dimension tick's `refDim * 0.012` 1.2 mm — so
     * the chrome and the tick marks are paper-sized for free, with no second code path.
     */
    readonly ref: 100;
};
/** The scale denominators auto-fit may choose from, finest first. */
declare const AUTO_SCALE_DENOMINATORS: readonly [50, 100, 200, 500];
/** A `paper A1 [landscape|portrait]` declaration, as authored. */
interface PaperSpec {
    size: PaperSize;
    orientation: PaperOrientation;
}
/**
 * The resolved sheet: the declared paper plus the **operative** scale denominator
 * (authored, or chosen by auto-fit) and whether the building actually fits at it.
 * Computed once in `resolve()` — see {@link resolveSheetSpec} — so `describe()`,
 * `toScene()` and the diagnostics all read one answer.
 */
interface ResolvedSheet extends PaperSpec {
    /** Sheet width/height in mm, orientation applied. */
    widthMm: number;
    heightMm: number;
    /** The operative scale denominator (`1:<denom>`). */
    denom: number;
    /** True when the denominator came from auto-fit rather than a `scale` statement. */
    auto: boolean;
    /** Does the building's outer-face extent fit the sheet at this denominator? */
    fits: boolean;
    /**
     * Does **everything the plan draws** fit that same drawing area?
     *
     * {@link fits} is a claim about the BUILDING, and deliberately stays one: it is what
     * auto-fit chooses a denominator against and what `W_SCALE_OVERFLOW` reports. But a plan
     * draws more than its building — an `outdoor` surface, a `fence`, a `site … boundary`,
     * a `roof` eaves line, a hand-written `dim`'s line and number (measured at the scale in
     * force, as the page margin measures them), an axis set past the building — and none of that is in the building's outer-face extent, so
     * none of it can make `fits` say no. Without this, a 4 × 3 m cottage with a 40 m yard
     * reports `fits: true` on a page 57% taller than the A4 it declares, with no diagnostic.
     *
     * **Same ruler, different extent.** This is the fit rule again ({@link drawingOverrun}),
     * on the extent of everything drawn, with one correction: the `dims auto` band is
     * reserved only where the drawing does not already hold it. The chains stand off the
     * building's outer faces, so where ground reaches past a facade the band lies on that
     * ground, inside the drawn extent, and reserving it again beyond the ground counted it
     * twice. `fits === false` still implies `drawingFits === false`, and the interesting
     * case is the other one — `fits` true, `drawingFits` false, which raises
     * `W_DRAWING_OVERFLOW`.
     *
     * **It is still not "the page grew", and must never be renamed to suggest it is.** It is
     * decided without a Scene, against the drawing area the layout will leave (the margins it
     * grows around the chains, the axis bubbles, the title block and the tables:
     * {@link drawingOverrun}), so where that model is exact the two agree —
     * `test/fixtures/storeys-eaves-overflow.arch`'s eaves overrun by 1050 plan mm at 1:75 and its
     * upper page comes out 1050 mm taller — but it is not exact everywhere: the sheet reserves the
     * `dims auto` band along a facade no chain runs along (a curved one, or a top or right one
     * with no opening under `dims auto all`) and the deepest storey's margin-table row on every
     * storey, so it can quote more than the page grows, or warn on a page that came out
     * paper-sized. The measured page fact is `SceneSheet.grown` (`src/scene.ts`), which
     * needs a laid-out Scene and therefore cannot exist here; `describe()` never builds one.
     *
     * Reporting the residual rather than widening `fits` is deliberate. Feeding ground into
     * the fit extent would change which denominator auto-fit picks on every site plan and
     * raise `W_SCALE_OVERFLOW` on drawings that are perfectly issuable today — a
     * false-positive generator. See {@link resolveSheetSpec}.
     */
    drawingFits: boolean;
}
/** What the fit test needs to know about a plan besides its size. */
interface SheetFitInput {
    /** The building's extent on its OUTER wall faces, in plan mm. */
    extent: {
        w: number;
        h: number;
    };
    /**
     * The `dims auto` mode, or whether it is on: each side its chains stand on then reserves
     * their band ({@link chainBand}); `true` reserves the deepest band on all four sides.
     */
    autoDims: boolean | AutoDimsMode;
    /** How many rows the title block will carry (0 = none drawn). */
    titleRows: number;
    /** `scale … hidden`: no scale bar in the bottom band. */
    scaleBarHidden?: boolean;
    /**
     * How many rows the MARGIN-TABLE band will carry — the taller of the `schedule rooms`
     * and `legend` tables, `0` when the plan opted into neither. Counted by
     * {@link import("./sheet-tables.js").tableBandRows}.
     *
     * Required, not optional, on purpose: a table invisible to this rule lets a plan be
     * issued taller than its own declared paper with `sheet.fits === true`. A caller that
     * cannot forget the field cannot introduce that.
     */
    tableRows: number;
    /**
     * Does the plan draw `x` positioning axes (bubbles below the drawing, the line's lead above
     * it) and `y` ones (bubbles left, lead right)? Absent: none. The bubbles stand past the
     * dimensions, and the page margin grows to hold them, so the fit reserves them too.
     */
    axes?: {
        x: boolean;
        y: boolean;
    };
}
/**
 * The drawable area of the sheet in **plan millimetres** at `denom`: the paper less, on
 * each side, the margin the page layout gives that side around the building and its
 * `dims auto` chains, and below the building the bottom chrome (scale bar / title block)
 * and the margin-table row too (see {@link drawingOverrun}, which this is with nothing
 * drawn past the building). Never negative. The plan’s `axes` bubbles are reserved too when
 * `input` carries them (the first member of the union is the published parameter type).
 *
 * This is the ONE fit rule. It is a closed-form function of the IR (no rendered
 * geometry), so `resolve()` can decide the scale, raise `W_SCALE_OVERFLOW` and stamp
 * `describe().sheet.fits` without building a Scene — and `toScene()` never re-derives
 * a second, subtly different answer.
 *
 * Every band the layout draws — the table row included — must be reserved here, because
 * everything in this module is a promise about the bytes: a band the layout draws and the
 * rule does not reserve is a page taller than its own `paper` with `fits === true` on it.
 * And no more than the layout draws: a margin reserved on top of a band the layout lets
 * stand in that margin is a warning on a page that came out paper-sized.
 */
declare function usablePlanMm(widthMm: number, heightMm: number, denom: number, input: Pick<SheetFitInput, "autoDims" | "titleRows" | "tableRows" | "scaleBarHidden"> | Pick<SheetFitInput, "autoDims" | "titleRows" | "tableRows" | "scaleBarHidden" | "axes">): {
    w: number;
    h: number;
};
/** Does the building fit the sheet at this denominator? (See {@link usablePlanMm}.) */
declare function fitsOnSheet(widthMm: number, heightMm: number, denom: number, input: SheetFitInput): boolean;
/**
 * Auto-fit: the **finest** scale that still fits, from the fixed candidate list
 * {@link AUTO_SCALE_DENOMINATORS} (a smaller denominator draws the building bigger).
 * Closed form — four fit tests, no search. When even the coarsest candidate overflows
 * it returns that coarsest one with `fits: false`, so the drawing is still produced
 * (and `W_SCALE_OVERFLOW` explains why it is tight).
 */
declare function chooseScaleDenominator(widthMm: number, heightMm: number, input: SheetFitInput): {
    denom: number;
    fits: boolean;
};
/** Parse `"1:50"` → 50. Returns null for anything that is not `<n>:<n>` with n > 0. */
declare function scaleDenominator(scale: string | undefined): number | null;
/**
 * Resolve a declared `paper` (+ optional `scale`) against a plan's extent: pick the
 * operative denominator and record whether it fits.
 *
 * An authored `scale` is **never overridden** — a drawing is issued at the scale the
 * author put in the title block. If it does not fit, the caller raises the advisory
 * `W_SCALE_OVERFLOW` and the page grows to contain the drawing.
 *
 * `drawn` is the extent of everything the plan DRAWS — the building, plus the ground,
 * fences, lot line and eaves the building extent does not contain. It decides
 * {@link ResolvedSheet.drawingFits} and **nothing else**: the denominator, `fits` and
 * `W_SCALE_OVERFLOW` are all measured on `input.extent` exactly as before, so widening
 * what a page reports cannot move what a page IS. It is a positional parameter rather
 * than a field on {@link SheetFitInput} for that reason — the fit test must not be able
 * to reach it — and it is required rather than optional for the reason `tableRows` is
 * (see there): a caller that can forget it is how the gap opened.
 *
 * This public form knows only the drawn SIZE, not how far it reaches past the building,
 * so it gives no `dims auto` band back ({@link NOTHING_BEYOND}). `resolve()` calls
 * {@link resolveSheetDrawn} with each storey's measured reach.
 */
declare function resolveSheetSpec(paper: PaperSpec, scale: string | undefined, input: SheetFitInput, drawn: {
    w: number;
    h: number;
}): ResolvedSheet;
/**
 * The second {@link RenderSizes} constructor: every size a fixed number of sheet
 * millimetres × the scale denominator. Same struct as the refDim path, so nothing
 * downstream branches on which one ran.
 *
 * `lineWeight` is the theme's pen multiplier, applied to the strokes only (exactly as
 * the refDim path applies it), so `theme { lineWeight: … }` keeps working.
 */
declare function sizesFromPaper(sheet: ResolvedSheet, lineWeight: number): RenderSizes;

/** Abstract syntax tree for an ArchLang `plan`. All distances are in millimetres.
 *
 * The AST is the raw, immutable output of parsing: `resolve()` (see ir.ts) reads
 * it and produces a separate IR — nothing here is mutated after parse.
 */

interface Point {
    x: number;
    y: number;
}
/** A point whose coordinates are expressions (evaluated during resolve). */
interface ExprPoint {
    x: Expr;
    y: Expr;
}
/**
 * The four page directions `north <dir>` accepts as a word (the other form is a bare
 * bearing in degrees). Canonical order — parser, diagnostic message and `spec.llm.md`
 * all render THIS array rather than retyping it, because a set typed a second time
 * inside a generator reproduces the same wrong text forever while `check:drift` stays
 * green (the standing "a generator's TEMPLATE can go stale" law).
 */
declare const NORTH_DIRS: readonly ["up", "down", "left", "right"];
/** A `north <word>` page direction — the non-numeric half of {@link NorthDir}. */
type NorthCardinal = (typeof NORTH_DIRS)[number];
/** North orientation: a cardinal keyword or an explicit bearing in degrees. */
type NorthDir = NorthCardinal | {
    deg: number;
};
/**
 * `dims auto [<mode>]` — which chains the automatic dimensioning pass draws. Canonical
 * order; `all` is the default when the mode word is omitted. One source for the
 * parser's accept-list and the spec's grammar line.
 */
declare const AUTO_DIMS_MODES: readonly ["overall", "rooms", "walls", "all"];
/** A `dims auto <mode>` selector. */
type AutoDimsMode = (typeof AUTO_DIMS_MODES)[number];
/** Discriminant identifying an element's type (also its registry keyword). */
type ElementKind = "wall" | "room" | "door" | "window" | "opening" | "furniture" | "dim" | "column" | "stair" | "elevator" | "escalator" | "roof" | "void" | "outdoor" | "fence" | "walls" | "section";
/** Fields every element AST node carries. */
interface NodeBase {
    id: string;
    line: number;
    /** Byte-offset span from the leading keyword to the last consumed token. */
    span?: Span;
}
interface WallNode extends NodeBase {
    kind: "wall";
    /** Free-form category, e.g. "exterior" or "partition". Also a door/window ref. */
    category: string;
    /** Wall thickness in mm. */
    thickness: Expr;
    /** The written thickness expression, for `W_GRID_SNAPPED` (RM1.4). No semantics. */
    thicknessSpan?: Span;
    /** Optional hatch material (e.g. "brick"); defaults to the poché hatch. */
    material?: string;
    /** Optional hatch tile-size multiplier (`material … scale <n>`); defaults to 1. */
    materialScale?: Expr;
    /** Optional extra hatch rotation in degrees (`material … angle <n>`); defaults to 0. */
    materialAngle?: Expr;
    /** Polyline vertices in order. */
    points: ExprPoint[];
    /**
     * Curved edges (`arc (x,y) radius R [cw|ccw] [major]`), indexed by SEGMENT
     * index: entry `k` describes the edge from `points[k]` to `points[k+1]`. Absent for
     * an all-straight polyline — that absence is what keeps a straight wall's geometry and
     * bytes identical to a plan with no arcs at all.
     */
    arcs?: Array<WallArcNode | undefined>;
    /**
     * `height <expr>` — how tall this wall stands, in mm (the vertical datum layer).
     *
     * Absent unless the author wrote it, in which case the wall inherits its storey's
     * height, then the plan's, then {@link import("./datum.js").STOREY_HEIGHT}. **It draws
     * nothing**: a floor plan is a horizontal cut, so no 2D byte moves either way. It is a
     * FACT — read by `describe()` and Plan JSON, and the number an opening's `head` is
     * checked against (`E_OPENING_ABOVE_WALL`).
     */
    height?: Expr;
    /** Byte span of the `height` clause, for `E_HEIGHT_RANGE`. */
    heightSpan?: Span;
    /**
     * `status existing|demolish|new` — what becomes of the wall in a remodel (preview-and-remodel
     * B3a). Absent unless written, and absent means `existing`. A `demolish` wall is drawn dashed
     * (B3b) but encloses nothing, hosts nothing and counts in no area (`ResolvedPlan.drawn`); a `new`
     * wall is drawn solid in the wall pen (SR7.32).
     */
    status?: WallStatus;
    /** Whether the polyline closes back to its first vertex. */
    closed: boolean;
    /**
     * The pairwise forms (ADR 0028 §4): `between <A> and <B>` (the two rooms' shared run) or
     * `around [<A> …]` (the outline of their union, one closed ring), written in place of the
     * point list, which is then empty. Absent on a wall typed as points, so such a wall parses
     * to the node it always did.
     */
    relation?: WallRelationNode;
}
/** A wall's pairwise form (ADR 0028 §4); `span` covers the clause from its keyword. */
type WallRelationNode = {
    kind: "between";
    a: WallsPairRoom;
    b: WallsPairRoom;
    span: Span;
} | {
    kind: "around";
    rooms: WallsPairRoom[];
    span: Span;
};
/** The two rotational directions an `arc` clause may name, as the reader sees them on
 *  the sheet. Canonical order — the wall parser, `geometry/arc.ts`'s `ArcDir` and the
 *  spec's `wall` grammar line all derive from this one array. */
declare const ARC_DIRS: readonly ["cw", "ccw"];
/** Which way round the plan an `arc` edge travels. */
type ArcDirWord = (typeof ARC_DIRS)[number];
/**
 * One `arc … radius R [cw|ccw] [major]` clause, attached to the vertex it arrives at.
 * `dir` is the turn as the reader sees it on the sheet (default `ccw`), and `major`
 * takes the long way round. Together they pick which of the two circles of radius `R`
 * through the two endpoints is meant — see `src/geometry/arc.ts`.
 */
interface WallArcNode {
    radius: Expr;
    dir?: ArcDirWord;
    major?: boolean;
    /** Byte span of the `arc …` clause, for `E_ARC_RADIUS` (a wall) or `E_ROOM_ARC_RADIUS` (a room ring). */
    span?: Span;
}
/** Relational-placement direction: the side of the reference room to sit on.
 *  Canonical order — the parser's accept-set, the element's own parameter doc and the
 *  spec's `room` grammar line all read this array. */
declare const REL_DIRS: readonly ["right-of", "left-of", "below", "above"];
/** Relational-placement direction: the side of the reference room to sit on. */
type RelDir = (typeof REL_DIRS)[number];
/**
 * The three alignment edges of each cross AXIS, in **leading → centre → trailing**
 * order. This table is the owner: {@link REL_ALIGNS} is concatenated from it, so the
 * six-word set and its per-axis partition cannot drift apart.
 *
 * The positional ordering is load-bearing, not cosmetic. Index `i` of one axis is the
 * exact counterpart of index `i` of the other — `left`(h,leading) ↔ `top`(v,leading),
 * `right`(h,trailing) ↔ `bottom`(v,trailing) — which is what lets
 * {@link relAlignCounterpart} answer an axis mismatch with a TRANSLATION rather than a
 * guess. Reorder a row and that correspondence silently breaks.
 */
declare const AXIS_ALIGNS: Readonly<{
    /** Vertical cross axis — used by the HORIZONTAL relations `right-of`/`left-of`. */
    readonly v: readonly ["top", "middle", "bottom"];
    /** Horizontal cross axis — used by the VERTICAL relations `below`/`above`. */
    readonly h: readonly ["left", "center", "right"];
}>;
/** The cross axis each relational direction aligns ON. A horizontal relation
 *  (`right-of`/`left-of`) offsets its room vertically, so its alignment edge is a
 *  vertical one, and vice versa. Read by `elements/room.ts`'s `E_ROOM_ALIGN_AXIS`
 *  check; it mirrors the `"v"`/`"h"` argument `layout.ts`'s `place()` passes to
 *  `alignOffset`, and the two are pinned equal by test. */
declare const REL_DIR_AXIS: Readonly<{
    readonly "right-of": "v";
    readonly "left-of": "v";
    readonly below: "h";
    readonly above: "h";
}>;
/**
 * The centring edge of each axis. `layout.ts`'s `alignOffset` honours **both spellings
 * on both axes** (`if (align === "middle" || align === "center")`), so a centring word
 * is never an axis mismatch — it is the one place the two rows of {@link AXIS_ALIGNS}
 * deliberately overlap, and the reason the per-direction accept-sets are 4/4 rather
 * than a clean 3/3 split.
 */
declare const REL_ALIGN_CENTERS: readonly string[];
/** Every {@link RelAlign}, canonical order — one source for the element's parameter
 *  doc, the spec's grammar line, and the parser's ACCEPT-SET (`E_ROOM_ALIGN`).
 *  Concatenated from {@link AXIS_ALIGNS} so the set has exactly one owner. */
declare const REL_ALIGNS: readonly ["top", "middle", "bottom", "left", "center", "right"];
/** Edge to align with the reference room. Horizontal placement
 *  (`right-of`/`left-of`) uses `top|middle|bottom`; vertical placement
 *  (`below`/`above`) uses `left|center|right` (`center`≡`middle`, honoured on both). */
type RelAlign = (typeof REL_ALIGNS)[number];
/**
 * The edge `dir` should have been given instead of `word`, or `null` when `word` is
 * already legal for `dir`.
 *
 * This is the predicate behind `E_ROOM_ALIGN_AXIS`. An **in-set word on the wrong
 * axis** — `right-of a align left`, `below a align top` — passed the membership check
 * `1213e08` added and then matched no branch of `alignOffset`, falling through to the
 * leading edge: the same silent-wrong-position defect one level down, and a likelier
 * one, because the offending words are VALID SPELLINGS rather than typos.
 *
 * The answer is a translation, not a suggestion. A mismatched word is always the
 * leading or trailing edge of the *other* axis (the centring words are legal on both),
 * so its counterpart is the same index on this axis, and the author's evident intent —
 * leading, or trailing — is carried across exactly. That is what earns the fix
 * `machine-applicable` without the edit-distance hedging `roomAlignFix` needs.
 */
declare function relAlignCounterpart(dir: RelDir, word: RelAlign): RelAlign | null;
/**
 * A room's declared function(s). Explicit `uses` make the analysis layer's room
 * classification authored intent instead of a label-regex guess (see `roomUses` in
 * analyze.ts); a room may have several (a studio is `living kitchen`). Classification
 * only — it does not imply physical enclosure.
 */
type UseKind = "living" | "kitchen" | "dining" | "bedroom" | "bath" | "wc" | "hall" | "circulation" | "storage" | "utility" | "office" | "entry" | "garage";
/** Every {@link UseKind}, in canonical order — the parser/formatter/grammar source. */
declare const USE_KINDS: readonly UseKind[];
/** `DIR REF [align EDGE] [gap EXPR]` — a room's position relative to another room.
 *  Resolved to absolute coordinates by pure arithmetic in dependency order. */
interface RoomRel {
    dir: RelDir;
    /** Id of the reference room this one is placed against. */
    ref: string;
    align?: RelAlign;
    /**
     * Byte span of the alignment WORD itself (not the `align` keyword, not the clause),
     * recorded whenever {@link align} is set so resolve can raise `E_ROOM_ALIGN_AXIS`
     * against the offending word and its fix can rewrite exactly those bytes.
     *
     * Separate from {@link alignBad} because an axis mismatch is a LEGAL word: `align`
     * stays a real {@link RelAlign}, so `format.ts` and `layout.ts` need no branch for it.
     */
    alignSpan?: Span;
    /**
     * An `align <word>` whose word is NOT in {@link REL_ALIGNS}, recorded verbatim with
     * its own byte span so resolve can raise `E_ROOM_ALIGN` against the OFFENDING WORD
     * (and `format.ts` can re-emit the source it was given rather than deleting it).
     *
     * Without it the parser would have to cast the word to `RelAlign` unchecked, and
     * `align sideways` would match no branch of `layout.ts`'s `alignOffset` and fall
     * through to the leading edge — the plan drawing itself as `align top` with **zero
     * diagnostics**, a silent wrong position.
     * Mutually exclusive with {@link align} — a legal word sets that and leaves this
     * undefined.
     */
    alignBad?: {
        word: string;
        span: Span;
    };
    /** Spacing (mm) between the two rooms along the placement axis; default 0. */
    gap?: Expr;
    span?: Span;
}
/** `floor <pattern>` on a room, the word as written: resolve holds it to the patterns. */
interface FloorClause {
    word: string;
    span: Span;
}
interface RoomNode extends NodeBase {
    kind: "room";
    /** `floor tile`: a hatch over the room's floor. A drawing fact. */
    floor?: FloorClause;
    /** Absolute top-left corner. Mutually exclusive with {@link RoomNode.rel} and
     *  {@link RoomNode.polygon}; exactly one of the three is present. The absolute path
     *  is the default and is unchanged. */
    at?: ExprPoint;
    /** Relational placement clause (when `at` is absent). */
    rel?: RoomRel;
    /**
     * `room polygon (x,y) (x,y) (x,y) …` — an explicit, implicitly-closed simple polygon.
     * Mutually exclusive with `at`/`rel`, and it replaces `size` (the room's
     * extent IS its vertex ring), so `size` is absent exactly when this is present.
     */
    polygon?: ExprPoint[];
    /**
     * The ring's curved edges (card ARC2), indexed as a wall's: `arcs[k]` is the edge from
     * `polygon[k]` to `polygon[k + 1]`, written `arc (x,y) radius R [cw|ccw] [major]` on the vertex
     * it arrives at. A ring that ends `arc (x0,y0) …` back on its first vertex curves its closing
     * edge (the resolver drops the repeated vertex). Absent on a ring with no `arc`, so every
     * straight ring parses to the node it always did.
     */
    arcs?: Array<WallArcNode | undefined>;
    /**
     * `room circle at (cx,cy) radius R` — a circular floor. Mutually exclusive
     * with `at`/`rel`/`polygon`, and it replaces `size`. Its area is measured in CLOSED
     * FORM (πR²), never from the tessellation the grids use.
     */
    circle?: {
        c: ExprPoint;
        r: Expr;
    };
    /** Width × height — absent only on the {@link RoomNode.polygon}/{@link RoomNode.circle} forms. */
    size?: {
        w: Expr;
        h: Expr;
    };
    /** The written `size`, for `W_GRID_SNAPPED` and `W_LENGTH_IN_METRES` (RM1.4). No semantics. */
    sizeSpan?: Span;
    /** Label as a string-interpolation template, evaluated at resolve. */
    label?: Expr;
    /** Explicit label/area anchor (`label "…" at (x,y)`) — for a concave polygon whose
     *  centroid falls outside the floor. Absent = the derived centre. */
    labelAt?: ExprPoint;
    /** Byte span of the `label … at (x,y)` override, for its own diagnostic. */
    labelAtSpan?: Span;
    /** Declared function(s) — explicit room classification (`uses bedroom`, …). */
    uses?: UseKind[];
}
/** Where along a named wall an opening attaches (`… on <wall> at <pos>`). The
 *  position walks the wall polyline: a percentage of its total length, an
 *  absolute millimetre distance from its start, or its midpoint. Resolved to an
 *  absolute point + host segment in `src/attach.ts` (bypasses nearest-wall
 *  search, so an attached opening can never be "off wall"). Append-only optional. */
interface OpeningAttach {
    /** Host wall id (or category) whose polyline is walked. */
    wall: string;
    /** The position along the wall. `value` is a full {@link Expr}, not a literal, so a
     *  `for`-generated run of openings can place itself (`door on w1 at bay * i + 600`);
     *  `center` carries none. A literal evaluates to the number it always did, which is
     *  what keeps every pre-existing plan byte-identical. */
    pos: AttachPos;
    span?: Span;
    /** The byte span of the {@link wall} name, and of the `at <pos>` clause when one is written
     *  (from `at` to the position's end): where a fix rewrites one without touching the rest
     *  (card AF9). No semantics. */
    wallSpan?: Span;
    posSpan?: Span;
}
/**
 * Where a datum offset is measured from (ADR 0028 §5): an end of the run (`from start|end`,
 * in the direction of ADR 0028 §3), or a room edge (`from <room>.<edge>`, the dotted name as
 * written, with its byte span).
 */
type AttachFrom = {
    word: "start" | "end";
} | {
    datum: string;
    span: Span;
};
/**
 * An opening's position along its run. The first three are the original `on <wall> at`
 * forms; the rest are ADR 0028 §5's datum forms: `<mm> from start|end|<room>.<edge>`,
 * `axis <label>` (a positioning axis crossing the run), `corner <room>.<edge>` (a window run
 * out to the corner that edge makes, `src/opening-relation.ts`) and `default` (no `at` written,
 * the `on <room>.<edge>` form only).
 */
type AttachPos = {
    kind: "percent" | "mm" | "center";
    value?: Expr;
} | {
    kind: "from";
    value: Expr;
    from: AttachFrom;
} | {
    kind: "axis";
    label: string;
    span: Span;
} | {
    kind: "corner";
    edge: string;
    span: Span;
} | {
    kind: "default";
};
/**
 * `door|opening … between <A> and <B> [at <pos>]` (ADR 0028 §5): the opening is hosted on
 * the one wall body on the shared edge run of two rooms, derived or authored,
 * at a position measured along that run. Exclusive with `at (x,y)` and `on <wall>`.
 */
interface OpeningBetween {
    a: WallsPairRoom;
    b: WallsPairRoom;
    pos: AttachPos;
    /** From `between` to the end of the position. */
    span: Span;
    /** The `at <pos>` clause, when one is written: see {@link OpeningAttach.posSpan}. */
    posSpan?: Span;
}
interface DoorNode extends NodeBase {
    kind: "door";
    /**
     * The leading kind word (`door pocket on w1 …`), when one was written. `hinged`
     * is the default and the resolver drops it, so an omitted word and an explicit
     * `hinged` are indistinguishable downstream — the byte-identity law.
     */
    doorKind?: DoorKind;
    /** Absolute hinge/center position. Absent when {@link DoorNode.attach} is used. */
    at?: ExprPoint;
    /** The written `(x, y)` of {@link DoorNode.at}, for `W_GRID_SNAPPED` (RM1.4). No semantics. */
    atSpan?: Span;
    /** Wall-attached placement (`on <wall> at <pos>`). Exclusive with `at`. */
    attach?: OpeningAttach;
    /** Relational placement (`between <A> and <B> at <pos>`). Exclusive with `at`/`attach`. */
    between?: OpeningBetween;
    width: Expr;
    /** Optional wall (id or category) the door is hosted by (in `at` mode). */
    wall?: string;
    /** Hinge/swing are explicit-only here; the default (and any `set door(...)`
     *  override) is applied at resolve so user-specified values always win. */
    hinge?: DoorHinge;
    swing?: DoorSwingDir;
    /** `swing into <room>` — resolve chooses in/out so the leaf opens toward that
     *  room's side of the host wall. Exclusive with `swing`. */
    swingInto?: string;
    /** `swing inward|outward` — resolve chooses in/out so the leaf opens toward (`inward`) or
     *  away from (`outward`) the one face of the host wall that has floor. Exclusive with
     *  `swing` and `swingInto`; `swingBuildingSpan` is the value word's bytes (`E_SWING_SIDE`). */
    swingBuilding?: DoorSwingBuilding;
    swingBuildingSpan?: Span;
    /** `hinge near start|end` — hinge at the door-segment end nearer the wall's
     *  start/end point, independent of traversal wording. Exclusive with `hinge`. */
    hingeNear?: DoorHingeNear;
    /** `slide left|right` — which way the panel travels to open, measured along the
     *  host wall's traversal direction exactly as `hinge` is. Sliding family only. */
    slide?: DoorSlideDir;
    /**
     * Byte span of the authored `slide` clause, or the zero-width point where one can
     * be inserted (the end of the placement or of `width`/`wall`/`hinge`/`swing`, whichever is
     * latest: a clause boundary, so the inserted clause parses in any order) —
     * the `fixtureRotateFix` precedent, so `W_POCKET_RUN`'s reverse-slide fix can
     * rewrite exactly that clause instead of the whole statement.
     */
    slideSpan?: Span;
    /** `open <0..1>` — how far the panel is DRAWN open. A drawing fact only: nothing
     *  measured (lint, `describe()`, the intent channel) may ever read it. */
    open?: Expr;
    /**
     * `head <expr>` — the top of the doorway above this storey's floor, in mm.
     * Absent unless authored, in which case it defaults to
     * {@link import("./datum.js").DOOR_HEAD}. Draws nothing; a fact for `describe()` and
     * Plan JSON, refused above its host wall's height (`E_OPENING_ABOVE_WALL`).
     */
    head?: Expr;
    /** Byte span of the `head` clause, for its two refusals. */
    headSpan?: Span;
}
interface WindowNode extends NodeBase {
    kind: "window";
    /** The leading kind word (`window fixed on a.top …`), when one was written. */
    windowKind?: WindowKind;
    at?: ExprPoint;
    attach?: OpeningAttach;
    width: Expr;
    wall?: string;
    /** `hinge left|right`, as a door's: relative to the host wall's traversal direction. Written
     *  or absent, never defaulted; only a kind that hangs on a jamb takes it. */
    hinge?: DoorHinge;
    /**
     * `sill <expr>` — the bottom of the glazing above this storey's floor, in mm.
     * Absent unless authored, in which case it defaults to
     * {@link import("./datum.js").WINDOW_SILL} — 900, which is GB 50352-2019's minimum for a
     * residential external window rather than a taste. `0` is legal and means a
     * floor-length window; a negative sill is `E_HEIGHT_RANGE`.
     */
    sill?: Expr;
    /** Byte span of the `sill` clause, for `E_HEIGHT_RANGE`/`E_SILL_ABOVE_HEAD`. */
    sillSpan?: Span;
    /** `head <expr>` — the top of the glazing, in mm; defaults to
     *  {@link import("./datum.js").WINDOW_HEAD}. Must sit above {@link WindowNode.sill}
     *  (`E_SILL_ABOVE_HEAD`) and no higher than the host wall (`E_OPENING_ABOVE_WALL`). */
    head?: Expr;
    /** Byte span of the `head` clause. */
    headSpan?: Span;
}
/** `opening [id=] (at (x,y) [wall ref] | on <wall> at <pos>) width N` — a leaf-less
 *  cased opening: a gap in the wall (no door, no glazing) that still connects the
 *  two spaces. */
interface OpeningNode extends NodeBase {
    kind: "opening";
    at?: ExprPoint;
    attach?: OpeningAttach;
    /** Relational placement (`between <A> and <B> at <pos>`). */
    between?: OpeningBetween;
    width: Expr;
    wall?: string;
    /**
     * `head <expr>` — the top of the cased opening, in mm. Absent unless authored,
     * and its default is **the host wall's own height** rather than a constant: a leaf-less
     * opening is drawn full height unless the author says otherwise
     * ({@link import("./datum.js").CASED_OPENING_HEAD} is only what that rule evaluates to
     * in a default storey).
     */
    head?: Expr;
    /** Byte span of the `head` clause. */
    headSpan?: Span;
}
/**
 * A segment selector, written where `segment <n>` is: `segment north|south|east|west` (the one
 * straight segment of a closed ring whose outward face looks that way) or `segment containing
 * <room>.<edge>` (the one straight segment lying on that room edge's line). It aliases the
 * number it resolves to (`src/segment-select.ts`); `span` covers the selector's words.
 */
type SegmentSelect = {
    kind: "compass";
    dir: "north" | "south" | "east" | "west";
    span: Span;
} | {
    kind: "containing";
    edge: string;
    span: Span;
};
/** `against wall <id> [segment <n>] [offset <d>] [side left|right]` — anchor a fixture
 *  flush to a wall face. The renderer position + quarter-turn are computed from it
 *  at resolve (closed-form). Mutually exclusive with {@link FurnitureNode.at}. */
interface FurnitureAgainst {
    /** Host wall id to back onto. */
    wall: string;
    /** The byte span of the {@link wall} reference token, for a diagnostic about that wall. */
    wallSpan?: Span;
    /** Which segment of a multi-segment wall (0-based); required when the wall has >1. */
    segment?: Expr;
    /** `segment north|south|east|west` / `segment containing <room>.<edge>` in place of the
     *  number (never both); resolves to the index the number would name. */
    segmentSelect?: SegmentSelect;
    /** Distance (mm) along the segment from its start to the fixture's along-wall centre; default = segment midpoint. */
    offset?: Expr;
    /** Which face of the wall — left/right of the segment's start→end direction. */
    side?: "left" | "right";
    span?: Span;
}
/** Anchor position inside a room box for `furniture … in <room> anchor <a>`. */
type FurnitureAnchor = "top-left" | "top" | "top-right" | "left" | "center" | "right" | "bottom-left" | "bottom" | "bottom-right";
/** Every {@link FurnitureAnchor}, canonical order — parser/formatter/grammar source. */
declare const FURNITURE_ANCHORS: readonly FurnitureAnchor[];
/**
 * `in <room> centered` | `in <room> anchor <a> [flush] [inset N]` — closed-form
 * placement of a fixture inside a resolved room's box. The `in <room>` also owns the
 * fixture (sets {@link FurnitureNode.room}). Exclusive with `at`/`against`.
 *
 * `flush` changes what `inset` is measured **from**: the room rectangle's edges are
 * wall *centerlines*, so `inset 0` alone leaves the piece half a wall thickness inside
 * the solid. With `flush`, each anchored edge that has a wall behind it is referenced
 * from that wall's **inner face** instead (centerline + thickness/2, toward the room),
 * so `inset` starts at the plaster. It is carried on the `centered` variant too only so
 * resolve can report the meaningless combination (`E_FURN_FLUSH`) instead of a bare
 * parse error; `flushSpan` is the `flush` keyword's own byte span, for that diagnostic.
 */
type FurniturePlace = {
    mode: "centered";
    flush?: boolean;
    flushSpan?: Span;
} | {
    mode: "anchor";
    anchor: FurnitureAnchor;
    inset?: Expr;
    flush?: boolean;
    flushSpan?: Span;
};
interface FurnitureNode extends NodeBase {
    /**
     * `mirror`: the symbol's left and right swap, in its own frame and before its quarter-turn, so
     * its back stays where `rotate`, `facing` or `against` put it. The same bit a reflecting `place` sets.
     */
    mirror?: true;
    kind: "furniture";
    /** Free-form category, e.g. "bed" or "sofa". */
    category: string;
    /** Absolute top-left corner. Mutually exclusive with {@link FurnitureNode.against}. */
    at?: ExprPoint;
    /** Wall-anchored placement (computes at/size/rotation). Exclusive with `at`. */
    against?: FurnitureAgainst;
    /** Room-relative placement (`in <room> centered|anchor …`). Exclusive with `at`/`against`. */
    place?: FurniturePlace;
    /** In `at`/`in` mode: plan-axis width×height. In `against` mode: wall-relative along×depth.
     *  Optional, under any placement, for a fixture that has a catalogued default footprint. */
    size?: {
        w: Expr;
        h: Expr;
    };
    /**
     * Byte span of the `size` clause's value when it is ONE literal dimension token
     * (`900x2200`), absent for an expression pair (`w x h`). Recorded so `W_FOOTPRINT_TRANSPOSED`
     * can offer to swap the two numbers. It carries no semantics and never reaches the drawing,
     * `describe()` or Plan JSON; like {@link rotateSpan} it does appear in `archlang ast --json`.
     */
    sizeSpan?: Span;
    /** The written `size` (a literal or an expression pair), for `W_GRID_SNAPPED` (RM1.4). */
    sizeValueSpan?: Span;
    /** Label as a string-interpolation template, evaluated at resolve. */
    label?: Expr;
    /** Quarter-turn rotation of the drawn symbol (0|90|180|270 degrees), evaluated at resolve. */
    rotate?: Expr;
    /**
     * Byte span the `rotate` clause occupies in the ORIGINAL source — the authored
     * `rotate <expr>` run, or the **zero-width** point where one can be inserted
     * (`start === end`, the end of the placement, `size` or `label`, whichever is later: a
     * clause boundary, so the inserted clause parses in any order). Recorded by the parser purely so a diagnostic
     * fix can rewrite the fixture's orientation with correct offsets
     * ({@link import("../fix-producers.js").fixtureRotateFix}); it carries no
     * semantics and never affects output.
     */
    rotateSpan?: Span;
    /** Declared owning room id (`in <roomId>`) — the room this fixture belongs to. */
    room?: string;
    /** `against <room>.<edge> [offset <mm>]` (ADR 0028 §5a, ADR 0029 §2): back the piece onto a
     *  room's own edge. Exclusive with `at`/`against`/`place`. */
    againstEdge?: FurnitureAgainstEdge;
    /** `facing <id>` (ADR 0029 §3): the quarter-turn is derived from the target. */
    facing?: {
        target: string;
        span: Span;
    };
    /** `clear front <mm>` / `clear sides <mm>` (ADR 0029 §4): declared free depths, read by lint
     *  and `describe()` only. */
    clear?: FurnitureClear;
}
/** `against <room>.<edge> [offset <mm>]`, as written. */
interface FurnitureAgainstEdge {
    /** The dotted room-edge datum (`r_bed.left`), read through the group's datum reader. */
    edge: string;
    /** Along the edge, from its start corner to the piece's centre; default the midpoint. */
    offset?: Expr;
    span: Span;
}
/** The `clear` clauses of a furniture statement, as written. */
interface FurnitureClear {
    front?: Expr;
    frontSpan?: Span;
    sides?: Expr;
    sidesSpan?: Span;
    /** The span of a repeated `clear front` or `clear sides` clause, refused at resolve. */
    dupSpan?: Span;
}
/** The two `clear` zones, canonical order (`clear front <mm>`, `clear sides <mm>`). */
declare const CLEAR_ZONES: readonly ["front", "sides"];
type ClearZone = (typeof CLEAR_ZONES)[number];
/** The two endpoint-reference words a `dim` may lead with, canonical order — one source
 *  for the `dim` parser and the spec's grammar line. */
declare const DIM_REFS: readonly ["faces", "clear"];
/** How a `dim`'s endpoints are referenced to the walls they touch.
 *  Absent = the written points are used verbatim (the historical behaviour). */
type DimRef = (typeof DIM_REFS)[number];
/**
 * A `dim radius <wallId> [segment <n>]` / `dim diameter <roomId>` call-out — the
 * GB/T form for a round thing, which a linear chain cannot express. The measured geometry
 * is looked up from the referenced element at resolve, so the author never retypes a
 * radius the compiler already knows (and the two can never disagree).
 */
interface DimCurve {
    what: "radius" | "diameter";
    /** Wall id (for `radius`) or room id (for `diameter`). */
    ref: string;
    /** Which arc edge of a multi-segment wall — required only when it has several. */
    segment?: Expr;
    /** A selector written in place of the number: always refused here, since a selector
     *  picks a straight segment and `dim radius` measures an arc. */
    segmentSelect?: SegmentSelect;
    span?: Span;
}
interface DimNode extends NodeBase {
    kind: "dim";
    /**
     * `dim radius|diameter <ref>` — a curve call-out instead of two written endpoints.
     * When present, `from`/`to` are DERIVED at resolve (centre → arc midpoint for a radius,
     * the horizontal diameter for a circle) and the text is `R<r>` / `phi<d>`.
     */
    curve?: DimCurve;
    /** `dim faces …` / `dim clear …` — push each endpoint OUTWARD onto the hosting
     *  wall's outer face (an outside-to-outside span), or INWARD onto its inner face
     *  (a clear width), instead of measuring the written centerline points. */
    ref?: DimRef;
    /** Written start point. A placeholder on the {@link DimNode.curve} form, which derives it. */
    from: ExprPoint;
    /** Written end point. A placeholder on the {@link DimNode.curve} form, which derives it. */
    to: ExprPoint;
    /** Perpendicular offset of the dimension line from the measured segment, mm. */
    offset: Expr;
    /**
     * Byte span the `offset` clause occupies in the ORIGINAL source — the authored
     * `offset <expr>` run, or the **zero-width** point where one can be inserted
     * (`start === end`, always *before* the optional trailing `text "…"`, which the
     * grammar requires to come last). Recorded by the parser purely so a diagnostic
     * fix can re-tier the dimension with correct offsets
     * ({@link import("../fix-producers.js").dimBumpFix}); it carries no semantics and
     * never affects output.
     */
    offsetSpan?: Span;
    /** Override text (string-interpolation template); defaults to measured length. */
    text?: Expr;
}
interface ColumnNode extends NodeBase {
    kind: "column";
    at: ExprPoint;
    size: {
        w: Expr;
        h: Expr;
    };
}
/**
 * Which way a run of vertical circulation goes **from the storey it is drawn on**:
 * `up` rises toward the next level (the plan symbol reads UP), `down` descends toward
 * the previous one (DN). It is declared PER STOREY and never inferred across levels —
 * the only cross-level inference ArchLang makes is identity (same id ⇒ same shaft), see
 * ADR 0005.
 */
declare const VERTICAL_DIRS: readonly ["up", "down"];
/** See {@link VERTICAL_DIRS}. */
type VerticalDir = (typeof VERTICAL_DIRS)[number];
/**
 * `stair [id=] at (x,y) size WxH dir up|down [width <expr>]` — a straight flight of
 * stairs, drawn as the conventional plan symbol (tread lines, a mid-flight break line,
 * a direction arrow labelled UP/DN).
 *
 * `at` is the footprint's TOP-LEFT corner (as for `room`/`furniture`, not `column`'s
 * centre). `width` is the FLIGHT width across the run; it defaults to the footprint's
 * cross-axis extent and may not exceed it (`E_STAIR_WIDTH`). A narrower `width` leaves the
 * rest of the footprint as an un-drawn return/void.
 *
 * The block form, `stair [id=] dir up|down width <expr> { flight … landing … flight … }`, is one
 * stair of authored rectangles in climbing order (issue #362). It has `pieces` and no `at` or
 * `size`; the straight form has exactly the reverse, and the word after the id decides which.
 */
interface StairNode extends NodeBase {
    kind: "stair";
    /** Top-left of the footprint; absent on the block form. */
    at?: ExprPoint;
    /** The footprint; absent on the block form. */
    size?: {
        w: Expr;
        h: Expr;
    };
    dir: VerticalDir;
    /** Flight width across the run (mm); defaults to the footprint's cross extent. The block form
     *  requires it (`E_STAIR_PIECES`). */
    width?: Expr;
    /** The block form's flights and landings, in climbing order. */
    pieces?: StairPiece[];
}
/** One rectangle of a block `stair`: `flight|landing at (x,y) size WxH [winders <n>]`. */
interface StairPiece {
    kind: "flight" | "landing";
    at: ExprPoint;
    size: {
        w: Expr;
        h: Expr;
    };
    /** On a landing only: the tapered steps (winders) it is divided into, instead of a level
     *  landing. A quarter turn of `width` × `width`; a winder is never a true helix. */
    winders?: Expr;
    span: Span;
}
/** `elevator [id=] at (x,y) size WxH` — a lift shaft: the car rectangle with the
 *  conventional crossed diagonals. No `dir` — a lift serves every storey it appears on. */
interface ElevatorNode extends NodeBase {
    kind: "elevator";
    at: ExprPoint;
    size: {
        w: Expr;
        h: Expr;
    };
}
/** `escalator [id=] at (x,y) size WxH dir up|down` — a moving stair: parallel chevrons
 *  along the run plus a direction arrow labelled UP/DN. */
interface EscalatorNode extends NodeBase {
    kind: "escalator";
    at: ExprPoint;
    size: {
        w: Expr;
        h: Expr;
    };
    dir: VerticalDir;
}
/**
 * `roof overhang <mm> [wall <id>]` — or `roof polygon (x,y) (x,y) (x,y) …` — the eaves
 * projection line: the outline of what oversails the plan, drawn dashed and measured by
 * nothing.
 *
 * Two spellings of ONE element, exactly as `room` has `at`+`size` / `polygon` / `circle`.
 * The sugar derives its ring from a CLOSED wall ring — the named `wall <id>`, or the
 * plan's single closed `exterior` wall when there is exactly one — by pushing each face
 * out `thickness/2 + overhang` along its own outward normal and re-cornering by exact
 * line–line intersection. The explicit form takes the ring verbatim, implicitly closed,
 * for the roof whose edge is not the building's (a hip cut back over a terrace, a canopy).
 * Never both: the parser takes whichever word follows `roof`.
 */
interface RoofNode extends NodeBase {
    kind: "roof";
    /** Projection past the wall's OUTER face, in mm (`roof overhang <mm>`). */
    overhang?: Expr;
    /** The closed wall ring to derive from; absent = infer the one closed `exterior` wall. */
    wall?: string;
    /** An explicit, implicitly-closed ring (`roof polygon …`) — mutually exclusive with
     *  {@link RoofNode.overhang}. */
    polygon?: ExprPoint[];
}
/**
 * `void [id=] at (x,y) size WxH` — a hole in THIS storey's floor plate: a stair well, a
 * double-height living room, an atrium.
 *
 * Drawn as the conventional dashed rectangle with both diagonals, and it OBSTRUCTS
 * circulation (you cannot walk across a hole) while leaving the room's area alone — the
 * area a schedule reports is the floor area of the *room*, and subtracting the well would
 * make the drawing and the table disagree about a number neither of them measured. Two
 * spellings, the `outdoor` pair: `at`+`size`, or a `polygon` ring whose every edge is
 * horizontal or vertical (an L, a U); a slanted ring is refused (`E_VOID_POLY`).
 */
interface VoidNode extends NodeBase {
    kind: "void";
    /** Top-left corner; absent exactly when {@link VoidNode.polygon} is present. */
    at?: ExprPoint;
    /** Width × height; absent exactly when {@link VoidNode.polygon} is present. */
    size?: {
        w: Expr;
        h: Expr;
    };
    /** An explicit, implicitly-closed rectilinear ring — mutually exclusive with `at`+`size`. */
    polygon?: ExprPoint[];
    /** `rail <edges>` — which edges carry a railing, as written: side words (and `all`/`none`)
     *  on the rectangle, `all`/`none` or 0-based edge numbers on the ring. Absent = no railing. */
    rail?: (RailEdge | number)[];
    /** Byte span of the `rail` clause itself, for `E_VOID_RAIL`. */
    railSpan?: Span;
}
/**
 * The ground surfaces `outdoor <kind>` draws, in canonical order.
 *
 * A closed value set, so it lives here once and INTERPOLATES into every description of
 * itself (the spec line, the GBNF production, the parser's accept-list, the diagnostic
 * that refuses an unknown word). `test/closed-vocabularies.test.ts` discovers it by
 * walking this module's exports, so every value must also appear in `KEYWORDS.enum` or
 * that test goes red — which is the point: a word the parser accepts and no renderer
 * highlights is the `dims auto overall` defect.
 *
 * `balcony` is deliberately IN this list rather than an element of its own. It is a
 * ground surface like the rest — it takes the same `at`/`size`, the same label, the same
 * `describe()` row — and differs only in carrying a railing and a plain tint instead of a
 * material hatch. A separate keyword would have duplicated the whole statement grammar to
 * express one extra clause.
 */
declare const OUTDOOR_KINDS: readonly ["lawn", "planting", "paving", "deck", "gravel", "water", "driveway", "patio", "balcony", "sand", "soil"];
/** One `outdoor <kind>` ground surface. */
type OutdoorKind = (typeof OUTDOOR_KINDS)[number];
/**
 * The edges a `rail <edges>` clause may name, canonical order.
 *
 * `all` and `none` are the two whole-rectangle answers and are mutually exclusive with a
 * per-edge list; the other four are the rectangle's sides in page terms (`top` is the
 * smaller-y edge), which is what every other rectangle clause in the language means by
 * them. Under a `place … rotate`/`mirror` they are remapped by the frame — see
 * `src/frame.ts` — because an edge name is a page fact and a frame turns the page.
 */
declare const RAIL_EDGES: readonly ["top", "bottom", "left", "right", "all", "none"];
/** One `rail` edge word. */
type RailEdge = (typeof RAIL_EDGES)[number];
/** The four sides of a balcony rectangle, the subset {@link RAIL_EDGES} that names an
 *  actual edge (`all`/`none` are quantifiers over these four, not members of them). */
declare const RAIL_SIDES: readonly ["top", "bottom", "left", "right"];
/** One side of a balcony rectangle. */
type RailSide = (typeof RAIL_SIDES)[number];
/**
 * `outdoor [id=] <kind> (at (x,y) size WxH | polygon (x,y) …) [label "…"] [rail <edges>]`
 * — a ground surface OUTSIDE the building: lawn, paving, a deck, a pool, a balcony.
 *
 * Two spellings of one element, exactly as `room` has `at`+`size` / `polygon`: `at`+`size`
 * for the rectangle that most terraces are, `polygon` for the ring that a garden edge
 * usually is. Never both — the parser takes whichever word follows the kind.
 *
 * `rail` is `balcony`-only and rectangle-only; every other kind refuses it
 * (`E_OUTDOOR_RAIL`) rather than ignoring it, the `E_DOOR_KIND_CLAUSE` precedent.
 */
interface OutdoorNode extends NodeBase {
    kind: "outdoor";
    /** Which ground surface this is — decides the hatch, the tint and the CAD layer. */
    surface: OutdoorKind;
    /** Top-left corner; absent exactly when {@link OutdoorNode.polygon} is present. */
    at?: ExprPoint;
    /** Width × height; absent exactly when {@link OutdoorNode.polygon} is present. */
    size?: {
        w: Expr;
        h: Expr;
    };
    /** An explicit, implicitly-closed ring — mutually exclusive with `at`+`size`. */
    polygon?: ExprPoint[];
    /** Label as a string-interpolation template, evaluated at resolve. */
    label?: Expr;
    /** `rail <edges>` — which edges of a balcony carry a railing. Absent = derived (every
     *  edge with no wall behind it). An empty-meaning `none` is stored as the literal word
     *  so `arch fmt` can re-emit what the author wrote. */
    rail?: RailEdge[];
    /** Byte span of the `rail` clause itself, for `E_OUTDOOR_RAIL`. */
    railSpan?: Span;
}
/**
 * The three fence styles, canonical order. Default `picket`.
 *
 * They are NOT called `rail`: `rail` is the balcony clause introducer above and lives in
 * `KEYWORDS.attribute`, and no word in `src/grammar/tokens.ts` may appear in two
 * categories (the generators build flat alternations and would have to learn about
 * duplicates). `post` names what the style draws — posts at a derived pitch carrying one
 * line — so the drawing and the word agree.
 */
declare const FENCE_STYLES: readonly ["picket", "panel", "post"];
/** One `fence <style>` word. */
type FenceStyle = (typeof FENCE_STYLES)[number];
/**
 * `fence [id=] [<style>] { (x,y) (x,y) … [close] }` — a boundary line on the ground.
 *
 * The style word LEADS, like a door kind and like `room polygon`, rather than trailing as
 * `… style picket`: a trailing `style` word is ambiguous with the `style <kind> { … }`
 * plan statement, and a fence parser that consumed it greedily would eat the next
 * statement.
 *
 * A fence is emphatically NOT a thin wall: it hosts no opening, has no poché, never
 * appears in `describe().walls`, and takes no part in the access graph or the room
 * boolean. It draws and it measures, and that is all.
 */
interface FenceNode extends NodeBase {
    kind: "fence";
    /** How it draws; `picket` when the word is omitted (stored resolved). */
    style: FenceStyle;
    /** Polyline vertices in order (at least two). */
    points: ExprPoint[];
    /** Whether the run closes back to its first vertex. */
    closed: boolean;
    /**
     * Byte span of the FIRST `arc … radius …` clause written in the body, when one was.
     *
     * The clause is fully CONSUMED at parse (a point, a radius and up to two modifier
     * words) and refused at resolve with `E_FENCE_CURVED`, rather than failed at parse.
     * Two reasons, and both matter: a parse failure would carry `E_PARSE` and so could not
     * be selected with `arch lint --code` or explained with `arch explain`; and skipping
     * the clause without consuming it would leave the radius to be read as the next
     * vertex, which turns one clear refusal into a cascade of shapeless ones.
     */
    arcSpan?: Span;
}
/** One room child of a `strip` block. It carries its main-axis extent and an
 *  optional cross-axis override; the strip supplies the shared cross dimension
 *  when the child omits it. Expanded into an ordinary absolute {@link RoomNode}
 *  during resolve. */
interface StripRoomChild {
    /** `floor <pattern>`, carried to the room the strip expands to. */
    floor?: FloorClause;
    id: string;
    /** Main-axis extent (width for a right/left strip, height for a down/up strip). */
    main: Expr;
    /** Optional cross-axis extent — overrides the strip's shared `height`/`width`. */
    cross?: Expr;
    label?: Expr;
    uses?: UseKind[];
    line: number;
    span?: Span;
}
/** The four fill axes a `strip` may run along, canonical order — one source for the
 *  parser's accept-list, its diagnostic and the spec's grammar line. */
declare const STRIP_DIRS: readonly ["right", "left", "down", "up"];
/** A `strip <dir>` fill axis. */
type StripDir = (typeof STRIP_DIRS)[number];
/**
 * `strip <dir> at (x,y) gap G (height|width) H { room … }` — a row/column of rooms
 * laid out end to end. `dir` is the fill axis (`right`/`left`/`down`/`up`); each
 * room's main-axis offset is the running sum of prior extents plus `gap`, and the
 * shared cross dimension is the strip's `height` (horizontal) or `width` (vertical),
 * overridable per room. Expanded to ordinary absolute-placed rooms in resolve, so
 * everything downstream is unchanged. A top-level block only (no nesting).
 */
interface StripNode extends NodeBase {
    kind: "strip";
    dir: StripDir;
    /** Origin corner (top-left of the first room). */
    at: ExprPoint;
    /** Spacing (mm) between consecutive rooms along the fill axis. */
    gap: Expr;
    /** Shared cross-axis dimension (`height` for horizontal, `width` for vertical). */
    cross?: Expr;
    rooms: StripRoomChild[];
}
/**
 * `level <n> ["Name"] { … }` — one **storey** of a multi-storey building.
 *
 * A plan is either single-storey (no `level` block anywhere, the historical shape) or
 * entirely made of level blocks: a drawable statement sitting beside a level block is
 * `E_LEVEL_MIX`. Plan-level *settings* ({@link PLAN_SETTING_KEYWORDS}), the plan-global scope
 * (`let`/`set`/`component`/`import`), a `keep stacked` and a plan-level-only element (the
 * `section` mark) stay OUTSIDE the levels and apply to every one of them — one building, one
 * sheet spec, one set of components.
 *
 * `level` is an integer: `0` and negatives are legal (`level -1 "Basement"`). Numbers must
 * be unique (`E_LEVEL_DUP`) and are drawn in ASCENDING order — the lowest level is page 1
 * (`compile().svg`, `describe()`'s top-level facts). Ids are unique *within* a level, so
 * the same id on two levels is legal and means vertical identity (a stair, a riser).
 *
 * Everything stays expand-time (ADR 0003): each level's body resolves to its own
 * {@link import("./ir.js").ResolvedPlan} and its own Scene, so a storey is one drawing.
 */
interface LevelNode extends NodeBase {
    kind: "level";
    /** The storey number as authored (integer; 0/negative legal). */
    level: number;
    /** Optional storey name (`level 1 "Ground floor"`) — a fact + a title-block row. */
    name?: string;
    /**
     * `level 2 ["Name"] height <expr> { … }` — this storey's floor-to-floor height, in mm.
     * It sits in the HEADER, before the block, because the body is an ordinary
     * statement list and a plan-level setting inside it would be `E_LEVEL_MIX`.
     *
     * Absent unless authored, in which case the storey takes the plan's `height`, then
     * {@link import("./datum.js").STOREY_HEIGHT}. It is what every wall on this storey
     * inherits, and what the storeys ABOVE it are elevated by — which is why elevation
     * accumulates rather than multiplying (see `elevationOf`).
     */
    height?: Expr;
    /** Byte span of the `height` clause, for `E_HEIGHT_RANGE`. */
    heightSpan?: Span;
    /**
     * `slab <expr>` — the total depth of the floor construction UNDER this storey's floor, finish
     * included, in mm (MF-D1). It sits after `height` in the header. It draws nothing: it is what
     * the storey BELOW reads to derive its clear height.
     */
    slab?: Expr;
    /** Byte span of the `slab` clause. */
    slabSpan?: Span;
    /** `clear <expr>` — this storey's clear height, floor to ceiling, in mm, after `slab` (RM-D17). */
    clear?: Expr;
    /** Byte span of the `clear` clause. */
    clearSpan?: Span;
    body: Statement[];
}
/**
 * `zone <id> ["Label"] { … }` — a **wing / department / departmental grouping**: a purely
 * LEXICAL container that labels the statements written inside it.
 *
 * It has **zero geometric semantics**. Every statement in the body resolves *exactly* as
 * if the `zone … { }` wrapper were not written — same coordinates, same ids, same
 * auto-id numbering, same `let`/`set` visibility (a zone is deliberately **not** a scope,
 * which is what makes that law total), byte-identical Scene and SVG. The only thing it
 * adds is metadata: every element born inside it records the zone's dotted **path**, and
 * `describe().zones` reports the grouping.
 *
 * Membership is by **DECLARATION, never by geometry** (ADR 0005 — facts, no invisible
 * architect): a room is in a wing because the author wrote it in that wing's block, not
 * because the compiler noticed it sits on the west side of the building.
 *
 * Zones **nest**: a `room` inside `zone west { zone galleries { … } }` records the path
 * `west.galleries`, and the innermost zone is the one it belongs to directly. A zone may
 * be written wherever a statement may (plan level, inside a `level` block, inside a
 * `for`/`if`/`while` body, inside a `component`); re-declaring the same path (a `zone` in
 * a `for` loop, say) MERGES — the first declaration's label wins.
 */
interface ZoneNode extends NodeBase {
    kind: "zone";
    /** Optional printed name (`zone west "West wing"`), a fact + a schedule group heading. */
    label?: string;
    body: Statement[];
}
/** Discriminated union of all element AST nodes (registry-dispatchable). */
type AstElement = WallNode | RoomNode | DoorNode | WindowNode | OpeningNode | FurnitureNode | DimNode | ColumnNode | StairNode | ElevatorNode | EscalatorNode | RoofNode | VoidNode | OutdoorNode | FenceNode | WallsFromRoomsNode | SectionNode;
/**
 * `section <id|int> (x,y)->(x,y) look <compass>` — a plan's section mark (RM6.1; design
 * `docs/plans/product-roadmap/design/slab-and-section.md` §2): where a section cuts the building and
 * which way it looks. A plan-level statement only, parsed into the lowest storey and drawn on that
 * page. `section` is no reserved word: the parser reads it only at a statement start, followed by a
 * name or a whole number and then `(`. The name is the mark's own (`describe().sections[].id`), in
 * a namespace of its own like an axis label, so the node's {@link NodeBase.id} stays empty and the
 * element takes an auto-id.
 */
interface SectionNode extends NodeBase {
    kind: "section";
    /** The mark's name as written: an identifier, or a positive whole number printed by `fmt0`. */
    name: string;
    /** Byte span of the name, for `E_SECTION_DUP`. */
    nameSpan: Span;
    /** The cut line's two ends, as written. */
    from: ExprPoint;
    to: ExprPoint;
    /** `look <compass>`: the compass direction the section looks in. */
    look: CompassWord;
    /** Byte span of the `look` clause, for `E_SECTION_LOOK`. */
    lookSpan: Span;
}
/**
 * `walls from rooms exterior <t_ext> partition <t_int> [{ except <room> … }]` — one statement
 * that derives the whole wall set of the group it is written in from the rooms resolved there
 * (ADR 0028 §3): the exterior ring on the outline of the room union and a partition on every
 * shared edge run, less the pairs its clauses name: `open [id=<name>] between <A> and <B>
 * [width <mm>]` voids the pair's run with a derived leaf-less opening, and `between <A> and
 * <B> thickness <mm>` sets that one partition's thickness.
 */
interface WallsFromRoomsNode extends NodeBase {
    kind: "walls";
    /** The exterior ring's thickness. */
    exterior: Expr;
    /** The written exterior thickness, for `W_GRID_SNAPPED` (RM1.4). No semantics. */
    exteriorSpan?: Span;
    /** The partitions' thickness. */
    partition: Expr;
    /** The written partition thickness, for `W_GRID_SNAPPED` (RM1.4). No semantics. */
    partitionSpan?: Span;
    /** The rooms left out of the derivation, in source order, each with its own span. */
    except: Array<{
        id: string;
        span: Span;
    }>;
    /** The `open between` / `between … thickness` clauses, in source order. Absent when the
     *  statement has none, so a statement without them parses to the node it always did. */
    pairs?: WallsPairClause[];
    /** `status <s>` after the thicknesses: the status of every wall the statement derives
     *  (preview-and-remodel B3a; {@link WallNode.status}). Absent unless written. */
    status?: WallStatus;
}
/** One room named by a `walls from rooms` pair clause, with its own span. */
interface WallsPairRoom {
    id: string;
    span: Span;
}
/** A pair clause of `walls from rooms` (ADR 0028 §3); `span` covers the whole clause. */
type WallsPairClause = {
    kind: "open";
    /** The authored `id=` of the derived opening, with the name's span. */
    id?: {
        id: string;
        span: Span;
    };
    a: WallsPairRoom;
    b: WallsPairRoom;
    width?: Expr;
    span: Span;
} | {
    kind: "thickness";
    a: WallsPairRoom;
    b: WallsPairRoom;
    thickness: Expr;
    span: Span;
};
/** `let NAME = <expr>` — a binding statement. */
interface LetNode extends NodeBase {
    kind: "let";
    name: string;
    value: Expr;
}
/** `NAME(args)` — instantiate a component (expanded during resolve). */
interface InstanceNode extends NodeBase {
    kind: "instance";
    name: string;
    args: Expr[];
}
/** A quarter-turn a `place` may apply to a component instance. */
type PlaceRotate = 0 | 90 | 180 | 270;
/**
 * `place NAME(args) as <name> at (x,y) [rotate 0|90|180|270] [mirror x|y]` —
 * instantiate a component as an **addressable, transformed instance** (component v2).
 *
 * This is the counterpart of the bare call `NAME(args)`, which stays a **legacy macro**:
 * it splices the body into the caller's coordinate system and the caller's id space, with
 * global per-kind auto-id counters. `place` instead treats the component as a closed
 * world authored in LOCAL coordinates from `(0,0)`:
 *
 *  - `as <name>` is REQUIRED — the instance is addressable, and every id born inside it is
 *    namespaced `<name>.<id>` (auto-id counters restart per instance, so two instances are
 *    order-independent).
 *  - `at (x,y)` is REQUIRED — where the component's local origin lands. There is no
 *    implicit placement: a component that must be positioned by the caller says so.
 *  - `rotate`/`mirror` are a **rigid transform of the whole instance**, applied to the
 *    resolved sub-plan. Both are exact (quarter turns + axis reflections, integer
 *    arithmetic — never trig), so output stays byte-stable.
 *
 * `mirror x` flips the instance LEFT↔RIGHT (its x coordinates negate); `mirror y` flips it
 * TOP↔BOTTOM. A mirror is a real physical reflection: door swings come out mirror-image.
 */
interface PlaceNode extends NodeBase {
    kind: "place";
    /** Component (or whole-file import alias) being instantiated. */
    name: string;
    args: Expr[];
    /** The `as <name>` instance name — required; also the id namespace prefix. */
    alias: string;
    /** Byte span of the alias token, for the duplicate-instance diagnostic. */
    aliasSpan?: Span;
    /** Where the component's local origin lands in the caller's coordinates. */
    at: ExprPoint;
    /** Quarter-turn applied to the instance (default 0). */
    rotate?: PlaceRotate;
    /** Axis reflection applied to the instance before the rotation. */
    mirror?: "x" | "y";
}
/** `for NAME in <expr> { body }` — expanded over the iterable during resolve. */
interface ForNode extends NodeBase {
    kind: "for";
    varName: string;
    iter: Expr;
    body: Statement[];
}
/** `if <expr> { then } [else { else }]` — control flow, expanded during resolve. */
interface IfNode extends NodeBase {
    kind: "if";
    cond: Expr;
    then: Statement[];
    else?: Statement[];
}
/** `while <expr> { body }` — bounded loop, expanded during resolve. */
interface WhileNode extends NodeBase {
    kind: "while";
    cond: Expr;
    body: Statement[];
}
/** `NAME = <expr>` — reassign an existing binding (expand-time, makes `while`
 *  loops terminate). Distinct from `let`, which declares. */
interface AssignNode extends NodeBase {
    kind: "assign";
    name: string;
    value: Expr;
}
/** One `key: value` override inside a `set` rule. */
interface SetOverride {
    key: string;
    value: Expr;
}
/** `set <kind>(key: value, …)` — override defaults for subsequent elements of
 *  that kind, scoped to the enclosing block. */
interface SetNode extends NodeBase {
    kind: "set";
    target: ElementKind;
    over: SetOverride[];
}
/**
 * One target of a `keep` (ADR 0033, PS4.3): a datum or an element, as written.
 *
 * - `room`: `<room>.<word>`, a rectangular room's edge or centre (`a.right`, `west.main.left`), the
 *   word being a frame word or a compass alias (ADR 0028 §2);
 * - `axis`: `axis <label>`, a positioning axis;
 * - `el`: a bare id (`p`, `west.p`), optionally `segment <n>`: a straight wall read as its
 *   centreline, or, where the form allows one, a room, an opening, a piece of furniture or a
 *   vertical element. Which it is, is decided when the keep is measured.
 */
type KeepRef = {
    t: "room";
    room: string;
    word: string;
    span: Span;
} | {
    t: "axis";
    label: string;
    span: Span;
} | {
    t: "el";
    id: string;
    segment?: number;
    span: Span;
};
/** The grade of a `keep` (the IFC `IfcConstraintEnum` ladder); `hard` is the default. */
type KeepGrade = "hard" | "soft" | "advisory";
/** The seven forms of a `keep`, by their measure. */
type KeepForm = {
    form: "align";
    refs: KeepRef[];
} | {
    form: "equal";
    measure: "width" | "depth";
    refs: KeepRef[];
} | {
    form: "offset";
    x: KeepRef;
    from: KeepRef;
    mm: Expr;
} | {
    form: "min-clear";
    room: KeepRef;
    mm: Expr;
} | {
    form: "on-axis";
    axis: KeepRef;
    wall: KeepRef;
} | {
    form: "stacked";
    target: KeepRef;
    levels: Expr[];
} | {
    form: "fixed";
    datum: KeepRef;
    mm: Expr;
};
/**
 * `keep <form> [hard|soft|advisory]` — a declared invariant `compile()` checks and never solves
 * (ADR 0033). A control statement, not an element: it has no id, draws nothing and moves
 * nothing. `grade` is the written grade, absent for the default `hard`.
 */
type KeepNode = NodeBase & {
    kind: "keep";
    grade?: KeepGrade;
} & KeepForm;
/**
 * A statement the parser could not parse. Instead of silently dropping the
 * broken region, the parser emits one of these (capturing the skipped span and
 * the diagnostic message), so the tree stays lossless and tooling can see the
 * hole. It carries no geometry; `resolve` skips it.
 */
interface ErrorNode extends NodeBase {
    kind: "error";
    message: string;
}
/** A plan-body statement in source order. */
type Statement = AstElement | LetNode | InstanceNode | PlaceNode | ForNode | IfNode | WhileNode | AssignNode | SetNode | StripNode | LevelNode | ZoneNode | KeepNode | ErrorNode;
/**
 * Statement kinds that may sit at plan level in a MULTI-STOREY plan (beside the `level`
 * blocks): the plan-global scope only — `let` bindings, `set` defaults, an `assign`, and
 * an already-reported parse `error` — and a `keep`, which draws nothing: a `stacked` keep
 * belongs at the root, and any other form there is refused at resolve (`E_KEEP_PLACEMENT`, ADR
 * 0033), once for the plan rather than per storey. Anything else draws, so it belongs to exactly one
 * storey and mixing it with levels is `E_LEVEL_MIX`. (Settings, `component`s and
 * `import`s are not body statements at all — they are plan fields — so they are always
 * shared.)
 */
declare const LEVEL_SHARED_KINDS: readonly Statement["kind"][];
/**
 * The plan-level **settings**: every keyword the plan-body switch in `src/parser.ts` reads into a
 * plan field rather than a body statement, plus `sheet text`, read before that switch. They are
 * one per sheet, so they stay beside the `level` blocks and an imported module's are ignored.
 * `E_LEVEL_MIX`'s remedy is built from this list, and `test/levels.test.ts` fails when the
 * parser's switch reads a setting this list does not name.
 */
declare const PLAN_SETTING_KEYWORDS: readonly ["units", "grid", "paper", "scale", "height", "north", "site", "dims", "title", "axes", "schedule", "legend", "notes", "accTitle", "accDescr", "theme", "style", "sheet text"];
/**
 * What may stay beside the `level` blocks, as one phrase: the settings ({@link PLAN_SETTING_KEYWORDS}),
 * the declarations, the plan-global scope ({@link LEVEL_SHARED_KINDS}), a `keep stacked` and the
 * plan-level-only element (the `section` mark). `E_LEVEL_MIX`'s catalogue remedy (`LEVEL_MIX_FIX`,
 * `src/level-mix-fix.ts`) reads it, and `test/levels.test.ts` fails when a plan-level form is missing from it.
 */
declare const LEVEL_MIX_STAYS_OUTSIDE: string;
/** `component NAME(params) { body }` — a reusable parameterised sub-plan. */
interface ComponentDef {
    name: string;
    params: string[];
    body: Statement[];
    line: number;
    span?: Span;
    /**
     * The module path this definition was parsed from, when it came in through an
     * `import`. Its `body`'s spans (and therefore every fix edit derived from them) are
     * offsets into THAT file, not into the compiled source — so every diagnostic raised
     * while expanding this body carries it as {@link import("./diagnostics.js").Diagnostic.file},
     * and `applyFixes` refuses to splice a foreign-file edit into the importer. Absent for
     * a component declared in the compiled source (the historical case).
     */
    file?: string;
    /**
     * The component map this body's calls resolve against, when it is not the importing
     * plan's. Set for the synthetic whole-file component built by `import "x.arch" as N`,
     * so a module that calls its OWN private helpers still expands after being imported by
     * name alone. Absent = resolve against the instantiating plan's components.
     */
    scope?: Map<string, ComponentDef>;
    /**
     * True for the synthetic component `import "<file>" as <name>` builds out of a
     * module's top-level drawable statements — the "one file authors one room/area"
     * form. Recorded for diagnostics only.
     */
    wholeFile?: boolean;
}
/** One named item in an `import` list, optionally renamed with `as`. */
interface ImportItem {
    name: string;
    alias?: string;
}
/**
 * `import "<spec>" : a, b as c` (named items) or `import "<spec>" : *` (all).
 * `spec` is a module reference — a relative `.arch` path or a namespaced
 * `@local/name:1.0.0` — resolved through the {@link import("./world.js").World}
 * at link time. Imports bring the module's **components** into this plan.
 */
interface ImportNode {
    kind: "import";
    spec: string;
    items: ImportItem[];
    /** `import "x": *` — bring in every exported component. */
    star: boolean;
    /**
     * `import "wing.arch" as wing` (no `:` item list) — **whole-file instantiation**: the
     * module's own top-level DRAWABLE statements become one implicit zero-parameter
     * component bound to this name, so a file that draws a room IS a component. The
     * module's plan-level settings (`units`/`grid`/`paper`/`scale`/`north`/`site`/`title`/…) are
     * deliberately IGNORED — settings come from the root plan, because one drawing is
     * issued on one sheet at one scale.
     */
    wholeAs?: string;
    line: number;
    span?: Span;
}
/** The {@link TitleNode} key each `title { … }` field word (`TITLE_FIELDS`) fills. */
declare const TITLE_FIELD_KEY: Readonly<Record<TitleField, "project" | "drawnBy" | "date" | "number" | "revision">>;
interface TitleNode {
    project?: string;
    drawnBy?: string;
    date?: string;
    /** `number "A-101"` — the drawing number, a title-block row. Absent unless authored. */
    number?: string;
    /** `revision "B"` — the drawing's revision, a title-block row. Absent unless authored. */
    revision?: string;
    line: number;
    span?: Span;
}
/** A `sheet text { … }` block: its entries, in written order (`src/sheet-text.ts`). */
interface SheetTextNode {
    entries: readonly SheetTextEntry[];
    line: number;
    span: Span;
}
/**
 * `axes { x at <expr>, … y at <expr>, … }` — the plan's **positioning axes**
 * (定位轴线, GB/T 50001): author-declared structural datum lines the whole drawing
 * is measured from. Two lists of positions in mm: `x` are vertical lines (read
 * left-to-right, numbered ①②③…), `y` are horizontal ones (read bottom-to-top,
 * lettered ⒶⒷⒸ…).
 *
 * Positions are {@link Expr}s so they evaluate at expand time like every other
 * coordinate (`let W = 6000` then `x at 0, W, 2*W` is legal). They are **datums the
 * author declares, never geometry the compiler derives from walls** (ADR 0005: facts,
 * no invisible architect) — and the labels are the reverse: always derived from
 * sorted position, never authored.
 *
 * Repeated `axes` blocks merge (both lists append), like `theme`.
 */
interface AxesNode {
    /** Vertical axis positions (x coordinates), in source order. */
    x: Expr[];
    /** Horizontal axis positions (y coordinates), in source order. */
    y: Expr[];
    line: number;
    span?: Span;
}
/**
 * What a `schedule <subject>` statement tabulates: `rooms` (the ROOM SCHEDULE) or
 * `openings` (door and window tags plus the DOOR & WINDOW SCHEDULE). The keyword takes an
 * explicit subject so the surface grows without a second keyword or a respelling. An
 * unrecognised subject is a parse error with a did-you-mean over this list, never a
 * silently ignored word. The two subjects are independent opt-ins: a plan may write both.
 */
declare const SCHEDULE_SUBJECTS: readonly ["rooms", "openings"];
type ScheduleSubject = (typeof SCHEDULE_SUBJECTS)[number];
/**
 * The four compass words a `site { street … }` may name. Source spells WORDS; every
 * machine surface keeps the LETTERS the tree already uses (`describe().windows[].facing`
 * is `"N"|"S"|"E"|"W"`), so one concept never gets two JSON spellings — the single
 * word→letter mapping is `compassLetter` in `src/site.ts`.
 *
 * Pinned against `KEYWORDS` by `test/site.test.ts`, which also pins that `north` is
 * deliberately NOT in `KEYWORDS.enum` (it already lives in `KEYWORDS.attribute`, because
 * `north up` is a statement — see that test for why the asymmetry is on purpose).
 */
declare const COMPASS_DIRECTIONS: readonly ["north", "south", "east", "west"];
type CompassWord = (typeof COMPASS_DIRECTIONS)[number];
/** Which hemisphere the building sits in — the ONE input that decides which way the
 *  equator lies (`south` in the north, `north` in the south). Not a latitude: no number
 *  here, and nothing downstream computes a sun path from it (see `src/site.ts`). */
declare const HEMISPHERES: readonly ["north", "south"];
type Hemisphere = (typeof HEMISPHERES)[number];
/** The field words of a `site { … }` block, in the order `arch fmt` prints them; the one list the
 *  parser reads them by and `W_SETTING_REPEATED` names them from (RM-D145). */
declare const SITE_FIELDS: readonly ["street", "hemisphere", "boundary", "ground"];
type SiteField = (typeof SITE_FIELDS)[number];
/**
 * The settings a plan writes once, where a second statement silently overrides the first (last
 * wins): each one a second time is `W_SETTING_REPEATED` (RM-D145), spanned on the later statement
 * with the earlier one `related`. The plan-level statements by the words that start them, then every
 * field of one `site { … }` block and of one `title { … }` block (`TITLE_FIELDS`,
 * `src/grammar/tokens.ts`). What repeats legitimately (lists that append, flags that only turn on,
 * keyed maps that merge) or is refused already is not here; `test/tables/setting-repeats.ts` says
 * which, and `test/setting-repeated.test.ts` checks this list against the parser's own words.
 */
declare const REPEATED_SETTING_SLOTS: readonly ["units", "grid", "paper", "scale", "height", "datum level", "north", "dims auto", "title", "theme", "theme from", ...("site … street" | "site … hemisphere" | "site … boundary" | "site … ground" | "title … number" | "title … project" | "title … drawn_by" | "title … date" | "title … revision")[]];
type RepeatedSettingSlot = (typeof REPEATED_SETTING_SLOTS)[number];
/**
 * `site { street north|south|east|west [hemisphere north|south] }` — where the building
 * sits relative to its street, so a brief can name a direction instead of a letter.
 *
 * A plan-level setting, like `north`, which it composes with: `street` is a TRUE compass
 * direction, and every name derived from it (`back`, `equator_side`, `sunrise_side`,
 * `sunset_side` — see `src/site.ts`) is a compass letter too. Declaring it draws NOTHING
 * and changes no geometry; a plan with no `site` is byte-identical everywhere.
 *
 * `hemisphere` defaults to `north` and is stored resolved, so nothing downstream carries
 * the default a second time.
 */
interface SiteNode {
    /** The compass direction the building's street frontage faces. Required. */
    street: CompassWord;
    /** Which hemisphere the building sits in; `north` unless the source says otherwise. */
    hemisphere: Hemisphere;
    /**
     * `boundary (x,y) (x,y) …` — the LOT LINE: an implicitly-closed ring naming the piece
     * of ground the building sits on. The one part of `site` that DRAWS anything (a
     * dash-dot property line on `C-PROP`) and the one part that joins the page bounds.
     *
     * Absent unless written, which is what keeps the `site` byte-identity law intact: a
     * `site` block with only `street`/`hemisphere` still draws nothing at all.
     */
    boundary?: ExprPoint[];
    /** Byte span of the `boundary` clause, for its two refusals. */
    boundarySpan?: Span;
    /**
     * `ground <mm>` (BW11) — one constant outdoor ground level, in mm relative to the datum
     * storey's finished floor (up is positive, so a ground below ±0 is negative). A signed
     * literal within ±{@link import("./datum.js").MAX_HEIGHT} (`E_GROUND_RANGE`). Reported on
     * every storey's `describe().heights.ground`; it draws nothing.
     */
    ground?: number;
    /** Byte span of the `ground` clause. */
    groundSpan?: Span;
    line: number;
    /** Byte span of the whole `site { … }` block, for the site diagnostics. */
    span?: Span;
}
/**
 * A `site` block that writes no `street` (RM-D144): at least one of `hemisphere`, `boundary` and
 * `ground`. It is `PlanNode.siteWithoutStreet`, never `PlanNode.site`, so {@link SiteNode} keeps its
 * required `street` and every reader of `site` keeps its promise. It names no direction in
 * `describe()`; its `hemisphere`, when written, orients the plan for the orientation rules only
 * (`siteOrientation`, `src/site.ts`). The fields mean what they mean on {@link SiteNode}.
 */
interface SiteNodeWithoutStreet {
    /** The hemisphere, present only when written (no default: with no street it is the orientation). */
    hemisphere?: Hemisphere;
    boundary?: ExprPoint[];
    boundarySpan?: Span;
    ground?: number;
    groundSpan?: Span;
    line: number;
    span?: Span;
}
/**
 * Which marks of a sheet a plan does not draw. The fact stays: a hidden north keeps its bearing and a
 * hidden scale stays operative. Each key is present only when written.
 */
interface ChromeHide {
    north?: true;
    scale?: true;
    title?: true;
}
interface PlanNode {
    name: string;
    /** Only "mm" is supported. */
    units: "mm";
    /** Snap module in mm; 0 disables snapping. */
    grid: number;
    /**
     * `paper A1 [landscape|portrait]` — the sheet the drawing is issued on. Declaring it
     * makes {@link scale} **operative**: every annotation size becomes a fixed number of
     * millimetres on that sheet instead of a fraction of the drawing's own size. Absent
     * (the default) → the historical reference-dimension sizing, byte-for-byte.
     */
    paper?: PaperSpec;
    /** Byte span of the `paper` statement, for the sheet diagnostics. */
    paperSpan?: Span;
    /**
     * e.g. "1:50". Annotation-only (a title-block row) on its own; with {@link paper} it
     * is the operative drawing scale every size is derived from.
     */
    scale?: string;
    /** Byte span of the `scale` statement, for the sheet diagnostics. */
    scaleSpan?: Span;
    /**
     * `height <expr>` — the building's default floor-to-floor height, in mm (the vertical
     * datum layer). A plan-level SETTING beside `units`/`grid`/`paper`/`scale`, so
     * it applies to every storey; a `level` may override it and a `wall` may override that.
     *
     * Absent unless authored, in which case the datum is
     * {@link import("./datum.js").STOREY_HEIGHT}. **Nothing here draws.** A floor plan is a
     * horizontal cut, so declaring a height moves no 2D byte; it makes the number readable
     * from `describe()` and Plan JSON, and it is the prerequisite for the views that do use
     * it.
     */
    height?: Expr;
    /** Byte span of the `height` statement, for `E_HEIGHT_RANGE`. */
    heightSpan?: Span;
    /**
     * `height <expr> clear <expr>` — a single-storey plan's clear height, floor to ceiling, in mm
     * (RM-D17). Absent unless written. In a multi-storey plan it is `E_CLEAR_SCOPE`: each `level`
     * writes its own in its header. Like every height, it draws nothing.
     */
    clear?: Expr;
    /** Byte span of the `clear` clause. */
    clearSpan?: Span;
    /** A synthetic per-level plan's `level … slab <expr>` (`levelPlanFor`, `src/ir.ts`); never parsed. */
    slab?: Expr;
    /** Byte span of that `slab` clause. */
    slabSpan?: Span;
    /** Set on a synthetic per-level plan (`levelPlanFor`) of a plan that writes a `slab` or a `clear`:
     *  the storey resolves its own clauses, and its clear height is completed once every storey has
     *  resolved (`deriveCeilings`, `src/datum.ts`). Never parsed. */
    _storey?: {
        ownHeight: boolean;
    };
    north: NorthDir;
    /** Byte span of the plan's `north` statement (`north <dir>`, `north … hidden`), the last one written;
     *  absent when it writes none, and the sheet's arrow then takes the default `up` (read by the
     *  `validate --stage drafting` hint, RM1.2a). Nothing draws, describes or lints from it. */
    northSpan?: Span;
    /** The sheet marks the plan hides (`north … hidden`, `scale … hidden`, `title hidden`). Absent unless written. */
    hide?: ChromeHide;
    /**
     * `site { street … [hemisphere …] }` — the building's relation to its street, and the
     * hemisphere the derived direction names are read in. Absent unless the plan declares
     * it, so an existing plan is byte-identical (nothing here draws or moves anything). A block
     * with no `street` (RM-D144) is {@link siteWithoutStreet} instead; at most one of the two is set.
     */
    site?: SiteNode;
    /** A `site` block that writes no `street` (RM-D144); absent unless written, and never beside {@link site}. */
    siteWithoutStreet?: SiteNodeWithoutStreet;
    /**
     * `datum level <n>` (BW11) — the storey whose finished floor is ±0: `describe().heights[].elevation`
     * is measured from it, so the storeys below it report negative elevations. Absent unless written,
     * and then the datum is the lowest storey, as it always was. The last one written wins, as for
     * `height`; kept only when it names a declared `level` (`E_DATUM_LEVEL`). Like every height, it draws
     * nothing, and the resolved storeys' own `elevation` (the 3D preview's) stays measured from the
     * lowest floor.
     */
    datum?: {
        level: number;
        span: Span;
    };
    /** `dims auto [overall|rooms|walls|all]` — synthesize dimension strings at render. */
    autoDims?: AutoDimsMode;
    /** `axes { x at … y at … }` — author-declared positioning axes (定位轴线). */
    axes?: AxesNode;
    /**
     * `schedule rooms` — draw the ROOM SCHEDULE table in the sheet's bottom band.
     * Absent unless the plan opts in, so an existing drawing is byte-identical.
     * Only ever `"rooms"`: `schedule openings` is its own flag, {@link PlanNode.openingSchedule},
     * so the two subjects compose rather than overwrite each other.
     */
    schedule?: "rooms";
    /**
     * `schedule rooms net` — the room stamp prints the schedule's NET AREA figure (suffixed
     * `net`) instead of the centreline area. Only ever set together with {@link PlanNode.schedule};
     * absent unless written, so an existing drawing is byte-identical.
     */
    scheduleNet?: boolean;
    /**
     * `schedule openings` — tag every door (`D01`…) and window (`W01`…) beside it and draw
     * the DOOR & WINDOW SCHEDULE table in the sheet's bottom band. Presentation only; absent
     * unless the plan opts in, so an existing drawing is byte-identical.
     */
    openingSchedule?: boolean;
    /**
     * `legend` — draw the LEGEND table, derived closed-form from the plan: the conventions the
     * drawing needs explained (its hatches, the `status` walls, the window kinds and a
     * `glazed_sliding` door), never the furniture, whose symbols explain themselves. Absent unless
     * the plan opts in.
     */
    legend?: boolean;
    /**
     * `legend all` — the LEGEND also lists every fixture symbol the drawing uses. Only ever set
     * together with {@link PlanNode.legend}; absent unless written.
     */
    legendAll?: boolean;
    /**
     * `notes "…" ["…" …]` — the sheet's general NOTES, one entry per string in source
     * order (repeated statements append). Drawn as a numbered NOTES table in the sheet's
     * bottom band; presentation only, never read by `describe()` or `lint()`. Absent
     * unless authored.
     */
    notes?: string[];
    /**
     * `sheet text { … }` — the words the sheet draws and the decimal mark of its numbers, as the
     * plan writes them (`src/sheet-text.ts`). Presentation only, never read by `describe()`; absent
     * unless authored, so an existing drawing is byte-identical.
     */
    sheetText?: SheetTextNode;
    title?: TitleNode;
    /** Explicit accessible title (`accTitle "…"`) — overrides the plan name in the
     *  accessible-SVG `<title>` (`compile(src, { accessible: true })`). Metadata only. */
    accTitle?: string;
    /** Explicit accessible description (`accDescr "…"`) — overrides the derived
     *  caption in the accessible-SVG `<desc>`. Metadata only. */
    accDescr?: string;
    /** Theme overrides from the `theme { … }` directive. */
    theme?: Partial<Theme>;
    /** Byte span of the authored theme `lineWeight` value, for the drawn-pen range check. */
    lineWeightSpan?: Span;
    /** Byte span of the `plan "…"` header: where a plan-level fact with no source span of its
     *  own is reported (a `lineWeight` passed through the compile options). */
    headerSpan?: Span;
    /** Named theme base from `theme <name> { … }` (resolved at lowering). */
    themeBase?: string;
    /** Byte span of the `theme <name>` word, present only when that name is no built-in theme
     *  (`W_UNKNOWN_THEME`, raised by `compile()`, which knows the themes the call registers). */
    themeBaseSpan?: Span;
    /** Wall colour for `theme from "#color"` — opt-in poché derivation. */
    themeFrom?: string;
    /** Per-element style overrides (`style <kind> { … }`), by kind → Theme partial. */
    styles?: Record<string, Partial<Theme>>;
    /** Component definitions, by name. */
    components: Map<string, ComponentDef>;
    /** Module imports (header-level), resolved at link time before resolve. */
    imports: ImportNode[];
    /** All statements (elements, `let`s, instances), in source order. */
    body: Statement[];
    /** Line comments captured as trivia (for the formatter / LSP); not semantic. */
    comments?: Comment[];
    /** How many imperial literals the source holds, and after `link` the modules it imports too
     *  ({@link import("./lexer.js").LexResult.imperial}); absent when none. Read only by a near-miss
     *  hint (UF.13). Not carried by `arch fmt`, which writes millimetres, nor by `astToJson`. */
    imperial?: number;
    /** Byte offset just past the body's opening `{` — lets the formatter tell
     *  file-header comments (before it) from in-body comments. */
    bodyStart?: number;
}

interface CompileError {
    /** Human-readable message. */
    message: string;
    /** 1-based source line, when known. */
    line?: number;
    /** 1-based source column, when known. */
    col?: number;
}
type CompileWarning = CompileError;
/**
 * Fine control over {@link CompileOptions.accessible}. Passing `true` is exactly
 * `{ idPrefix: "arch" }` — the historical, fixed ids.
 */
interface AccessibleOptions {
    /**
     * Prefix for the `<title>`/`<desc>` element ids, which are emitted as
     * `<prefix>-title` and `<prefix>-desc` and referenced by `aria-labelledby`.
     * Defaults to `"arch"`.
     *
     * An id may not contain whitespace (it would split the `aria-labelledby` token list
     * and point at nothing), so the prefix is reduced to `[A-Za-z0-9_-]` and an empty
     * result falls back to `"arch"` — a deterministic sanitisation, never a rejection:
     * `accessible` is a rendering option and must not be able to fail a compile.
     */
    idPrefix?: string;
}
interface CompileOptions {
    /**
     * Width attribute (in px) for the produced `<svg>`. Height is derived from
     * the drawing's aspect ratio. Omit to emit a viewBox-only, fluid SVG.
     */
    width?: number;
    /** Bypass the internal memoization cache (mostly for benchmarks/tests). */
    noCache?: boolean;
    /**
     * When set, tag each drawn primitive that carries a source span with a
     * `data-span="start:end"` attribute (byte offsets into the source). This is an
     * **opt-in editor affordance** — it lets a tool map a clicked SVG element back
     * to the source that produced it. Default output is unaffected (byte-identical)
     * so shipped SVGs stay clean; see ADR 0007.
     */
    annotate?: boolean;
    /**
     * Opt-in diagnostic overlays drawn on top of the plan (on the `annotations`
     * layer, after all existing nodes). Currently only `"circulation"` — the
     * entrance→room walks, bottleneck markers and key routes from the circulation
     * model (ADR 0008). Unknown names are ignored. Default output is **byte-identical**
     * (no overlay), so shipped SVGs stay clean; folded into the compile cache key.
     */
    overlays?: readonly "circulation"[];
    /**
     * Draw the plan without its sheet furniture: no paper sheet (border and page), no title block,
     * no room or opening schedule, no legend and no notes. What is left is the drawing itself (walls,
     * rooms, openings, fixtures, labels, dimensions, opening tags, the scale bar and the north arrow)
     * on the page a plan without `paper` gets: the drawing and its margins. Sizes stay the plan's own,
     * so a plan on `paper` keeps its sheet's text and pen sizes: the same drawing, without the sheet
     * round it. For a picture of the plan shown beside something else (the 3D preview's plan image).
     * **Opt-in**: when absent or `false`, every byte is what it was before the option existed; folded
     * into the compile cache key, and a Scene drawn with it is never shared with `lint()`.
     * `describe()` and `lint()` take no such option.
     */
    drawingOnly?: boolean;
    /**
     * What to render when the plan has fatal errors. Default (unset): `svg` is
     * left `""` — the historical, byte-identical behavior. `"svg"` opts in to a
     * self-describing **error card** SVG (the card `renderErrorSvg` draws) listing every
     * diagnostic (severity, code, line:col, message, fix), so an agent loop or an
     * embed always has visual feedback instead of a blank. This only affects the
     * error path: `errors`/`warnings`/`diagnostics`/`ok` semantics are unchanged,
     * and a plan with **no** errors renders byte-identically regardless.
     */
    onError?: "svg";
    /**
     * Emit accessibility metadata into the `<svg>` (borrowing Mermaid's lesson): a
     * `<title>` (the plan name), a `<desc>` (the deterministic `describe()` caption),
     * `role="img"`, and `aria-labelledby` wiring them so assistive tech — and machine
     * consumers — get a self-describing drawing. **Opt-in and purely additive**:
     * default output is byte-identical (no `<title>`/`<desc>`/`role`), so shipped SVGs
     * stay clean; folded into the compile cache key. Only affects the SVG backend.
     *
     * Pass an **object** to control the `<title>`/`<desc>` element ids, which are
     * otherwise the fixed strings `arch-title`/`arch-desc`. Two accessible plans inlined
     * in one HTML document would then share both ids and every `aria-labelledby` would
     * resolve to the FIRST drawing's title — so an embedder that shows more than one plan
     * at a time passes a per-drawing {@link AccessibleOptions.idPrefix}. `true` is exactly
     * `{ idPrefix: "arch" }`, so nothing that already passes a boolean moves a byte.
     *
     * Together with {@link CompileOptions.annotate} it also stamps each element's primary
     * shape as a control (`role="button"`, `tabindex="-1"`, `aria-label`) and hides the
     * drawn labels from assistive tech — see `docs/language-reference.md`, "Keyboard and
     * screen-reader operability".
     */
    accessible?: boolean | AccessibleOptions;
    /**
     * Render an **illustrative axonometric** of the plan instead of the plan:
     * extruded walls with their door and window openings cut, floor plates, storeys
     * stacked. `"iso"` is a true isometric; `"axon"` is the 30°/60° plan oblique. See
     * `src/view/` and `docs/axonometric.md`.
     *
     * **Opt-in and total**: when set, `svg` and `scene` carry the view and nothing else —
     * there is no side-by-side. When absent, every byte of every surface is what it was
     * before this option existed, which `test/iso-byte-identity.test.ts` pins over all
     * thirty shipped examples. Folded into the compile cache key.
     *
     * It is a **picture, not a measurement**. `describe()` and `lint()` take no view
     * option and never learn it exists; nothing derived from the view is reported
     * anywhere. A multi-storey plan renders as ONE drawing of the whole building rather
     * than one page per storey, so `pages` is absent.
     *
     * @deprecated illustrative only; removed in 2.0 — ArchLang draws plans. See ADR 0021.
     */
    view?: ViewName;
    /**
     * Theme overrides applied on top of the plan's `theme { … }` directive and
     * the built-in defaults (these win). Any subset of keys may be supplied.
     * A `lineWeight` passed here (or by a theme in {@link themes} the plan selects) is held to
     * the same drawn-pen rule as the source's: past it, `compile()` reports `E_OUT_OF_RANGE`
     * at the plan header (the value has no source span), once per plan, and draws nothing.
     * `describe()` and `lint()` take no theme and are unaffected.
     */
    theme?: Partial<Theme>;
    /**
     * Third-party element definitions, merged into a **per-call** registry (no
     * global mutation → cache-safe). Each must be a valid `ElementDef`; pass them
     * through `registerElement` for validation. Plugin identity is folded into the
     * compile cache key, so reusing the same array hits cache and a different
     * plugin set never bleeds across compiles.
     */
    plugins?: ElementDef[];
    /**
     * Per-call polygon-geometry backend (angled-wall joinery). Overrides the
     * module-global `setGeometryBackend()` for this compile only.
     */
    backend?: GeometryBackend | null;
    /** Named hatch materials available to this compile, selectable via `material <name>`. */
    hatches?: HatchPlugin[];
    /** Named themes available to this compile, selectable via `theme <name> { … }`. */
    themes?: ThemePlugin[];
    /**
     * Environment seam: resolves `import` paths and supplies `now`. Defaults to a
     * no-op World (nothing readable, no clock), so an import-free plan compiles
     * byte-identically with or without one. Node builds a real-fs World; the
     * browser/tests pass a virtual map. See {@link import("./world.js").World}.
     */
    world?: World;
}
/**
 * One rendered **page** of a multi-storey plan (`level <n> { … }`) — a storey is a
 * drawing, so a two-level house compiles to two complete sheets.
 *
 * Pages come back sorted ascending by {@link level}, so `pages[0]` is the lowest storey —
 * and it is exactly what {@link CompileResult.svg}/`scene` carry, so a consumer that knows
 * nothing about levels still gets a valid drawing (page 1) instead of nothing.
 */
interface CompilePage {
    /** The authored storey number (integer; 0/negative legal). */
    level: number;
    /** The storey's name (`level 1 "Ground floor"`), when the source gave one. */
    name?: string;
    /** This storey's rendered SVG document. */
    svg: string;
    /** This storey's backend-neutral Scene — feed it to `toDxf`/`toPdf`/`renderPng`/
     *  `renderAscii` to export the page in another format. */
    scene: Scene;
}
interface CompileResult {
    /**
     * The rendered SVG document, or `""` when there were fatal errors. For a multi-storey
     * plan this is the FIRST page — the lowest `level` — i.e. `pages[0].svg`.
     */
    svg: string;
    /** Fatal problems. When non-empty, `svg` is `""`. Derived from {@link diagnostics}. */
    errors: CompileError[];
    /** Non-fatal advisories (e.g. a door not lying on any wall). Derived from {@link diagnostics}. */
    warnings: CompileWarning[];
    /**
     * All problems from every stage, with byte-offset spans and optional codes/hints.
     * `errors`/`warnings` are projections of this list; use it for rich, framed output.
     */
    diagnostics: Diagnostic[];
    /** The validated AST, present whenever parsing succeeded. */
    ast?: PlanNode;
    /**
     * The backend-neutral Scene IR (positioned drawing primitives), present
     * whenever rendering succeeded (i.e. no fatal errors). Feed it to alternate
     * backends: `toDxf(scene)`, `toPdf(scene)`. For a multi-storey plan this is the FIRST
     * page's scene (`pages[0].scene`).
     */
    scene?: Scene;
    /**
     * One entry per **storey**, ascending by level — present **only** when the plan declares
     * `level` blocks and rendering succeeded. A single-storey plan has no `pages` key at all,
     * so every existing result shape is unchanged (append-only).
     *
     * `svg`/`scene`/`ast` above describe `pages[0]` (the lowest storey, "page 1"); read
     * `pages` to write the whole set. `diagnostics` aggregates every storey's problems, each
     * tagged with {@link import("./diagnostics.js").Diagnostic.level}.
     */
    pages?: CompilePage[];
}

/**
 * The catalogued remediation for a diagnostic code: one row of the catalogue's fix column
 * (`CATALOG_FIXES`, generated from `ERROR_CATALOG`). The error card `compile()` draws
 * (`backends/error-svg.ts`) reads it here. It has a module of its own so the card reads the fix
 * without loading the whole JSON projection (card AF1). Since card 3.19 neither the card nor this
 * module is on the playground's compiler chunk: `compile()` draws the card through
 * `src/compile-uncached.ts`, which `src/compile-path.ts` does not reach
 * (`playground/e2e/startup-chunks.baseline.json`).
 *
 * `CATALOG_FIXES` holds every code `compile()` can raise; the intent violations' (`E_INTENT_*`,
 * raised only by `validateIntent`) are in a table of their own (card NR.10), which
 * `anyCatalogFix` (`src/any-catalog-fix.ts`) reads after this one for `diagnosticToJson` and the
 * public `renderErrorSvg`, so the compile path does not carry them.
 */

/**
 * The remedy shown for `d`, wherever it is shown (`fix` in the JSON, the CLI's `= fix:` line, both
 * error cards): its code's fix in `fixOf`, the table that place reads (this module's for the card
 * `compile()` draws, `anyCatalogFix` for the JSON and the public `renderErrorSvg`), except that a
 * diagnostic which names a {@link Diagnostic.cause} says to fix that root first, by its code (RM9.4). The
 * catalogue is unchanged.
 */
declare function diagnosticFix(d: Pick<Diagnostic, "code" | "cause">, fixOf: (code: string | undefined) => string | undefined): string | undefined;

/**
 * Agent-facing JSON projection of a {@link Diagnostic}.
 *
 * `diagnosticToJson` is the **canonical** shape emitted by the CLI's `--json`
 * output for every diagnostic: it resolves the byte `span` to 1-based
 * `line`/`col` (via {@link offsetToLineCol}) and attaches the catalogued `fix`
 * (the catalogue's fix column, generated from `ERROR_CATALOG` as two tables: every code `compile()`
 * can raise, and the intent violations' `E_INTENT_*`, which only `validateIntent` raises; this reads
 * both, so every catalogue code gets its fix) so a self-correcting agent needs no docs lookup. It
 * reads that column, never the catalogue itself, so a bundle that compiles (the `--error-svg` card
 * draws the first table's fixes) need not carry every message, cause and example (card RM0.7), nor
 * the intent table (card NR.10). Pure and isomorphic — it only maps data, no I/O.
 */

/** A {@link import("./diagnostics.js").FixSuggestion} projected to JSON — edit
 *  spans become `[start, end]` tuples (like the diagnostic's own `span`). */
interface FixSuggestionJson {
    title: string;
    applicability: Applicability;
    edits: {
        span: [number, number];
        newText: string;
    }[];
    fixId?: string;
    /** The module these edit spans are offsets into, when that is not the source being
     *  fixed. **A consumer must not apply a suggestion carrying one** — the offsets address
     *  another file's bytes (`applyFixes` refuses it for exactly that reason). Absent for
     *  every suggestion whose edits belong to the source you passed in. */
    file?: string;
}
/** A {@link Diagnostic} projected to the agent-friendly JSON shape (with `fix`). */
interface DiagnosticJson {
    /** Stable machine code, e.g. `"E_ROOM_SIZE"`; absent when the diagnostic has none. */
    code?: string;
    severity: Severity;
    message: string;
    /** 1-based line of `span.start`; present only when the diagnostic has a `span`. */
    line?: number;
    /** 1-based column of `span.start`; present only when the diagnostic has a `span`. */
    col?: number;
    /** `[start, end)` byte range; present only when the diagnostic has a `span`. */
    span?: [number, number];
    /**
     * The `.arch` module `span` (and every `fixes[].edits[].span`) is measured in, when that
     * is NOT the source being compiled — i.e. the defect lives in an `import`ed file. Absent
     * (the overwhelmingly common case) means "the source you passed in".
     *
     * When it IS present, `line`/`col` are deliberately omitted: they can only be derived
     * from the text the offsets index into, and that text is not the one being projected.
     * Emitting them anyway would print a location in the compiled source that has nothing to
     * do with the problem — which is exactly the confusion `file` exists to end. Read `span`
     * against `file` instead, and see {@link import("./diagnostics.js").Diagnostic.file}.
     */
    file?: string;
    /** Catalogued remediation for `code`; present only when the code has a `fix`. On a diagnostic
     *  that names a {@link cause}, it says to fix that root first instead (RM9.4). */
    fix?: string;
    /** Follow-up suggestions; present only when the diagnostic carries hints. */
    hints?: string[];
    /** Machine-applicable fix alternatives; present only when the diagnostic
     *  carries `fixes`. Each entry's edit spans are `[start, end)` byte ranges into
     *  the original source (mutually-exclusive alternatives — apply at most one). */
    fixes?: FixSuggestionJson[];
    /** The storey that raised it (a multi-storey plan's authored `level` number);
     *  present only when the diagnostic carries one. See {@link Diagnostic.level}. */
    level?: number;
    /** The `place … as <name>` instance whose expansion raised it, dotted when nested; present only
     *  when the diagnostic carries one. See {@link Diagnostic.instance}. */
    instance?: string;
    /** The component {@link instance} was made from; present only when the diagnostic carries one. */
    component?: string;
    /**
     * Secondary locations that explain it (rustc's secondary spans, LSP `relatedInformation`): the
     * statement an id was first declared at, the `place` that put an instance's body here, the wall
     * a door was expected on. Present only when the diagnostic carries related spans; each entry
     * follows the diagnostic's own rule for `line`/`col`/`span`/`file`.
     */
    related?: RelatedSpanJson[];
    /**
     * The root diagnostic this one follows from (RM9.4, {@link import("./diagnostics.js").Diagnostic.cause}):
     * its `code`, then its location by the rule `related` follows. The root is the diagnostic of that
     * `code`, `span` and `file` with this one's own `instance`. Present only on a diagnostic that
     * carries one, which is listed after its root; after `related`.
     */
    cause?: {
        code: string;
        line?: number;
        col?: number;
        span: [number, number];
        file?: string;
    };
    /**
     * What the parser would have read at the token it stopped at: the one at {@link expectedAt}, else
     * the one `span` starts at (card AF4, {@link import("./diagnostics.js").Diagnostic.expected}):
     * words as written, punctuation and operators as typed, and token classes in `<…>` (`<number>`,
     * `<name>`). Present only on an `E_PARSE` whose alternatives the parser knows; after `cause`.
     */
    expected?: string[];
    /** The byte offset of that token, when the diagnostic is spanned elsewhere (a missing clause);
     *  after `expected`. */
    expectedAt?: number;
    /** How many entries of a long list `expected` leaves out (it keeps the first 16); last of the three. */
    expectedMore?: number;
    /**
     * The lint ruleset number this warning was raised against (card RM1.6b): its key, value, units,
     * who set it, its document, clause, edition and verification grade, and the profile the run
     * used. Present only when the caller asks for it ({@link DiagnosticJsonOptions.rule}) and a
     * ruleset number drives the diagnostic; never part of `lint()`'s own return value.
     */
    rule?: DiagnosticRuleJson;
    /**
     * What a `W_ANNOTATION_OVERLAP` warning says is printed over what (card AL6): the text it is
     * about and each thing under it, by kind, so a reader can tell a room's own name or area figure
     * from a figure `dims auto` drew. Present only when the caller asks for it
     * ({@link DiagnosticJsonOptions.overprint}) and the diagnostic carries one; after `rule`; never
     * part of `lint()`'s own return value.
     */
    overprint?: DiagnosticOverprintJson;
}
/**
 * The kinds of text and ink an overprint names (card AL6). A subject is one of the texts:
 * `room-label` (a room's name and area figure, the one label they make), `furniture-label`, or a
 * `dims auto` figure (`dim-chain`, a chain's span; `dim-thickness`, the wall-thickness figure;
 * `dim-radius` and `dim-diameter`, the curve call-outs), or a chain span's `dim-line` (its
 * dimension line and the tick at each end, its `text` the figure the span carries; card SR7.74),
 * which runs through a `symbol`, a `section-mark` or an `outdoor-label`, or a curve call-out's
 * `dim-line` (its `R` or `φ` line and the tick at each end, its `text` the call-out's figure; card
 * SR7.74c), which runs through a `room-label`. What it is printed over may also be a
 * drawn `symbol` (a piece, a fixture, a stair or a lift), a `wall`'s poché, a `door-swing`, the
 * `floor-edge` of the subject's own room (the text runs off its floor), the sheet `chrome` (the
 * north arrow, the scale bar, the title block) or a `leader` line, and, under a `dims auto` figure, a
 * `section-mark` (its `id` the mark's name, which `describe()` lists as its id) or an `outdoor-label`
 * (an `outdoor` surface's name and area figure, its `id` the surface's, `parts` which of the two;
 * card SR7.71). Some kinds are named for checks
 * the rule does not make yet: today it reports a `furniture-label` (an uncatalogued piece's label,
 * its `id` the piece's; card AL4) only as what a text is printed over, never as a subject; a
 * `leader` (the line to a room's label led off its floor, its `room` that label's room; card AL3b)
 * only as what a room's label or a `dims auto` figure crosses; no `chrome`; and no `dims auto`
 * figure under another text.
 */
type OverprintKind = "room-label" | "furniture-label" | "dim-chain" | "dim-thickness" | "dim-radius" | "dim-diameter" | "dim-line" | "symbol" | "wall" | "door-swing" | "floor-edge" | "chrome" | "leader" | "section-mark" | "outdoor-label";
/** One of the two texts a room's label is drawn as: its `name`, its `area` figure. */
type LabelPart = "name" | "area";
/**
 * One text or thing an overprint names. `id` is the element's id as `describe()` lists it (a
 * symbol's, a door's, the piece's for a `furniture-label`; authored or assigned, and an assigned
 * one such as `desk_15` moves when a statement is inserted before it, so it identifies the element
 * in this run and is no handle to edit by: the hint quotes only authored ids); `room` is the id of the room a label belongs to, or,
 * for a `dims auto` figure, the room it stands in; `text` is the text as the sheet draws it (a
 * `room-label`'s is the room's name, or its area figure when it has no name). `parts` says which
 * texts of a room's label are involved, `name` before `area`, each measured on its own: on every
 * `over` entry of a `room-label` report, the texts of the subject's label that lie over that thing;
 * on a `room-label` entry of a figure's report, the texts of that label the figure is printed over.
 * Each key is present only when it applies.
 */
interface OverprintItemJson {
    kind: OverprintKind;
    id?: string;
    room?: string;
    text?: string;
    parts?: LabelPart[];
}
/**
 * A diagnostic's `overprint`: the text it is about (`subject`, which always has its `text`) and
 * what that text is printed over (`over`), in the order the rule found them: the drawn symbols,
 * then the pieces' labels (a piece whose label is under the text is listed as a `symbol` too),
 * then for a room's label a wall, the door swings and its floor's edge, and for a `dims auto`
 * figure the rooms whose labels it covers, one entry per room, then the leaders it crosses, the
 * section marks and the `outdoor` surfaces whose labels it covers (one entry per surface); for a
 * chain span's `dim-line`, the symbols, the section marks and the `outdoor` surfaces whose labels
 * it runs through, in that order; for a curve call-out's `dim-line`, the rooms whose labels it runs
 * through, one entry per room. A room's warning is about its
 * label (`room-label`), whichever of its texts overprints; each `over` entry's `parts` says which.
 */
interface DiagnosticOverprintJson {
    subject: OverprintItemJson & {
        text: string;
    };
    over: OverprintItemJson[];
}
/**
 * A {@link import("./diagnostics.js").RelatedSpan} projected to JSON, keyed as a diagnostic is:
 * `message`, then 1-based `line`/`col` of `span[0]` (only when the span is in the source being
 * projected), `span` as `[start, end)`, and `file` when the span is measured in an imported module
 * (then no `line`/`col`, as for the diagnostic itself).
 */
interface RelatedSpanJson {
    message: string;
    line?: number;
    col?: number;
    span: [number, number];
    file?: string;
}
/** A source a ruleset number is read from, as {@link DiagnosticRuleJson.also} lists it. */
interface RuleSourceJson {
    document: string;
    clause: string | null;
    edition: string | null;
    verification: "V" | "S-full" | "S-secondary" | "M";
    note?: string;
}
/**
 * A diagnostic's `rule`: one row of `lint --rules --json` (the same keys, in the same order), after
 * `profile`, the built-in profile the run used (`null`: the default ruleset). `from` says who set
 * the value (`"default"`, the profile's name, or `"cascade"`); `verification` is the source's
 * grade, `"convention"` for a number ArchLang chose itself, with `document`, `clause` and `edition`
 * then `null`. `diagnosticRule` (the provenance table, `src/lint/provenance.ts`) builds it; this
 * module only carries it, so the table stays off the compile path.
 */
interface DiagnosticRuleJson {
    profile: string | null;
    key: string;
    value: number | string | boolean | null;
    units: "mm" | "m2" | "ratio" | null;
    from: string;
    verification: RuleSourceJson["verification"] | "convention";
    document: string | null;
    clause: string | null;
    edition: string | null;
    note?: string;
    also?: readonly RuleSourceJson[];
}
/** What {@link diagnosticToJson} adds beyond the canonical shape, when the caller asks. */
interface DiagnosticJsonOptions {
    /**
     * Attach `rule`: pass `diagnosticRule`, which reads the reference `lint()` keeps beside each
     * diagnostic. Call it on the diagnostics `lint()` returned, where it ran: a copied, cloned or
     * posted diagnostic has no reference, and gets no `rule`.
     */
    rule?: (d: Diagnostic) => DiagnosticRuleJson | undefined;
    /**
     * Attach `overprint`: pass `diagnosticOverprint`, which reads the detail `lint()` keeps beside
     * each `W_ANNOTATION_OVERLAP` warning (card AL6). As for `rule`, call it on the diagnostics
     * `lint()` returned, where it ran.
     */
    overprint?: (d: Diagnostic) => DiagnosticOverprintJson | undefined;
}
/**
 * Project a {@link Diagnostic} into the agent-friendly JSON shape (with `fix`). The two-argument
 * call is the canonical shape; `opts` only appends keys (`rule`, then `overprint`, after every
 * other key).
 */
declare function diagnosticToJson(source: string, d: Diagnostic, opts?: DiagnosticJsonOptions): DiagnosticJson;

/**
 * Which text a `W_ANNOTATION_OVERLAP` warning reports, and what it is printed over (card AL6),
 * kept BESIDE the diagnostic in a `WeakMap`, never on it, as the ruleset reference is
 * (`rule-ref.ts`, RM1.6b): `lint()` returns the same objects, with the same keys, and
 * `JSON.stringify(lint(src))` is unchanged. The rule records it where it pushes the warning
 * ({@link citeOverprint}), since only there is it known whether the subject is the author's room
 * name or a figure `dims auto` drew.
 *
 * A copy of a diagnostic does not inherit the entry: `lint()` carries it across its own copies
 * ({@link carryOverprint}). Nor does a `structuredClone` or a `postMessage`, so the detail is read
 * where `lint()` ran, before the diagnostic leaves (`diagnosticToJson`'s `overprint` option). Pure:
 * an entry is written once per diagnostic a run creates and read only by that run's callers.
 */

/**
 * What a `W_ANNOTATION_OVERLAP` warning reports as overprinting what (card AL6), for
 * `diagnosticToJson(source, d, { overprint: diagnosticOverprint })`: the text it is about
 * (`subject`) and each thing that text is printed over (`over`), each by its kind, the element id
 * `describe()` lists it by and the room it belongs to. `undefined` for every other diagnostic, and
 * for a copy, clone or posted diagnostic: read it on the diagnostics `lint()` returned, where it ran.
 */
declare function diagnosticOverprint(d: Diagnostic): DiagnosticOverprintJson | undefined;

/**
 * Which way does a fixture face, and which of a rectangle's edges have a wall
 * behind them.
 *
 * Fixture glyphs are drawn with their **back** (the side that goes against the
 * wall) along the TOP edge of the footprint, and `rotate` quarter-turns the symbol
 * about its centre (`elements/fixtures-glyphs.ts`, `furniture.render`). So one
 * mapping — back edge ⇄ quarter-turn — decides everything about orientation, and
 * one geometric question — "is there a wall collinear with this edge?" — decides
 * what a fixture *should* face. Both live here once, so the four consumers agree
 * by construction:
 *
 *   * `elements/furniture.ts` — derives the rotation of a room-anchored fixture;
 *   * `lint/rules/furniture.ts` — `W_FIXTURE_BACK_TO_ROOM` (back facing the room);
 *   * `fix-producers.ts` — the `rotate <n>` text fix for that warning;
 *   * `repair.ts` — the `kind: "rotated"` correction.
 *
 * Pure, deterministic, zero-dep (rect + wall-segment arithmetic only). It sits
 * below `analyze.ts` — which re-exports it, and whose `isAgainstWall` is now the
 * boolean summary of {@link wallBackedEdges} — so an element module can import it
 * without a cycle through the registry.
 */

/** An edge of an axis-aligned rectangle. `top` is −y (north); +y is down (SVG). */
type RectEdge = "top" | "bottom" | "left" | "right";

/**
 * **Vertical circulation** as facts: the one place the shared semantics of `stair`,
 * `elevator` and `escalator` live, so the three element modules, the nav grid, `lint`
 * and `describe()` can never disagree about them.
 *
 * Two questions are answered here, both **closed-form and pure** (ADR 0005 — the
 * compiler states facts, it never invents architecture):
 *
 *  1. **Which way does the run read?** A stair/escalator's flight lies along its
 *     footprint's LONG axis, and it is entered from the end of that axis with the
 *     LARGER coordinate — the bottom end of a portrait footprint, the right end of a
 *     landscape one. So the arrow's tail sits at that end and the arrow points north
 *     (or west), which is how a plan symbol is normally drawn. A lift car is entered
 *     from its south edge. This is a **fixed drafting convention, not a derivation from
 *     the surrounding doors**: it is the same answer in the renderer and in the analysis
 *     layer, on every storey, whatever else the plan contains. See
 *     {@link entryEdges} for the v1 limitation and how to work around it.
 *  2. **What does the footprint do to circulation?** It obstructs like a piece of
 *     furniture — you cannot walk over a lift shaft — EXCEPT that the body-radius halo
 *     is suppressed outside its entry edge(s), so the landing you approach the flight
 *     across stays walkable and the nav grid can still reach the threshold.
 *
 * The third question — **which storeys does a run join?** — is pure identity: the same
 * id on two `level` blocks is the same shaft ({@link verticalConnections}). Nothing is
 * inferred from geometry, so two unrelated stairs never fuse and a mis-typed id shows up
 * as `W_STAIR_UNMATCHED` instead of silently doing nothing.
 *
 * `arrivalRuns` says a run's neighbouring stop is an arrival side when it is reachable with that
 * storey removed.
 */

/** The element kinds that model vertical circulation, in registration order (`KIND_FACETS.vertical`,
 *  which `test/element-facets.test.ts` holds this list to). */
declare const VERTICAL_KINDS: readonly ["stair", "elevator", "escalator"];
type VerticalKind = (typeof VERTICAL_KINDS)[number];
/** Any resolved vertical-circulation element. */
type RVertical = RStair | RElevator | REscalator;
/** Is this resolved element a vertical-circulation run? */
declare function isVertical(e: ResolvedElement): e is RVertical;
/** The vertical-circulation elements of a resolved storey, in source order. */
declare function verticalsOf(ir: ResolvedPlan): RVertical[];
/**
 * The axis a flight runs along: `"y"` for a portrait footprint (the flight climbs up
 * and down the page), `"x"` for a landscape one. A square footprint is treated as
 * portrait, so the answer is total and stable.
 */
declare function flightAxis(size: {
    w: number;
    h: number;
}): "x" | "y";
/**
 * The footprint edge(s) a run is entered across — the arrow's tail for a stair, BOTH
 * narrow ends for an escalator (you step on at one end and off at the other), the south
 * edge for a lift car. These are the sides on which the nav grid's body-radius halo is
 * suppressed, so the landing you cross to reach the run stays walkable.
 */
declare function entryEdges(v: RVertical): RectEdge[];
/** Which way a stair turns between two flights, as a person climbing it turns. */
type StairTurn = "left" | "right" | "half" | "none";
/**
 * One obstacle the nav grid must respect: the footprint, plus the edges outside which
 * the body-radius halo is **not** applied (so the approach in front of the entry stays
 * walkable). Cells inside the rectangle are always blocked.
 */
interface VerticalObstacle {
    rect: BBox;
    open: RectEdge[];
    /** The id of the run it is part of; absent on an obstacle that is no run. */
    run?: string;
}
/** One storey's contribution to the building's vertical graph. */
interface VerticalLevelInput {
    level: number;
    ir: ResolvedPlan;
}
/** Where a run lands on one storey. */
interface VerticalStop {
    level: number;
    /** The run's own direction on that storey (`up`/`down`); absent for a lift. */
    dir?: VerticalDir;
    /** The room the footprint sits in on that storey, or `null` when it sits in none. */
    room: string | null;
    /**
     * Where a person steps off here, from the stop below and from the stop above, each as a room or
     * `null`, a side with no stop being absent. Present only on a shaft with a block stair, and only
     * where that is not {@link room}: the two ends of a block can stand in two rooms, and {@link room}
     * is where it is boarded.
     */
    steps_off?: {
        below?: string | null;
        above?: string | null;
    };
}
/**
 * A shaft joining two or more storeys: one id, present on each of `levels`. `levels` is
 * ascending; `stops` carries the per-storey facts in the same order.
 */
interface VerticalConnection {
    id: string;
    kind: VerticalKind;
    /** The storeys the run appears on, ascending. Always ≥ 2 for a connection. */
    levels: number[];
    stops: VerticalStop[];
}
/**
 * The building's vertical connections: every id that appears as a `stair`/`elevator`/
 * `escalator` on **two or more** storeys. Identity only — nothing is inferred from
 * geometry, and a run appearing on exactly one storey is not a connection (it is what
 * `W_STAIR_UNMATCHED` reports).
 *
 * Deterministic: ids are emitted in the order they are first seen, scanning storeys in
 * ascending level order and elements in source order. A run whose id appears with two
 * different kinds on two storeys keeps the FIRST kind seen and still connects — the ids
 * are what declare identity.
 */
declare function verticalConnections(levels: readonly VerticalLevelInput[]): VerticalConnection[];
/**
 * Which storeys are reachable from the outside once vertical connections are counted,
 * and — for a storey with no exterior door of its own — the rooms a person arrives in.
 *
 * A storey is **grounded** when it has its own exterior entrance. Reachability then
 * spreads along vertical connections: a storey joined by a shaft to a reachable storey is
 * itself reachable, and the room holding that shaft's footprint becomes an arrival point.
 * This is exactly what makes an upper floor with a stair but no front door legitimate.
 * Iterated to a fixpoint over ascending levels, so the result is order-independent.
 */
interface VerticalReach {
    /** Level numbers reachable from the exterior (directly or via a shaft). */
    reachable: Set<number>;
    /** Per level: room ids you can arrive in by coming up/down a shaft. Source order. */
    arrivalRooms: Map<number, string[]>;
    /**
     * Per level: the ids of the shafts that carried someone to a stop on it, in the order they did.
     * The first is the one that reached the storey; a later one may be riding on it (a stop in no
     * room is active once its storey is reachable, so a shaft that stands in a sealed room below
     * joins in after another has reached the storey).
     */
    landed?: Map<number, ReadonlySet<string>>;
}
/**
 * What one storey's rooms can be walked to from, for {@link verticalReach}'s room-aware
 * fixpoint: the exterior (when the storey is grounded) and the rooms that live shafts land
 * in on it. Room ids, source order of first arrival.
 */
interface StoreySeeds {
    exterior: boolean;
    rooms: string[];
}
/**
 * The rooms of storey `level` a person can walk into from `seeds` — injected by the
 * caller (`storeyRoomReach` in `analyze.ts`, the probe access graph), because this module
 * cannot import `analyze.ts` (see {@link roomOfVertical}). Must be monotone in `seeds`
 * (more seeds never reach fewer rooms), which any graph search is; the fixpoint relies on it.
 */
type StoreyRoomReach = (level: number, seeds: StoreySeeds) => ReadonlySet<string>;
/**
 * Which storeys are reachable, and where you arrive on them — see {@link VerticalReach}.
 *
 * Without `roomReach` a shaft joins its storeys as soon as ANY of them is reachable,
 * wherever on that storey it stands (the original storey-level fixpoint, unchanged). With
 * it, the fixpoint runs over `(storey, room)`: a shaft is live only when one of its stops is
 * ACTIVE — its storey is reachable and the room it stands in is walkable from that storey's
 * seeds (the exterior if grounded, plus the rooms live shafts land in; a grounded storey
 * relays too, so a hillside ground floor can carry a shaft on upward). A stair in a
 * door-less store therefore joins nothing. A stop whose footprint lies in no room
 * (`room === null`) keeps the storey-level answer: active once its storey is reachable.
 * Where a block stair's ends part ({@link VerticalStop.steps_off}) each flight is ridden on its
 * own, from the room it leaves to the room it reaches, so a person who steps off in one room
 * must still walk to the other to climb on.
 *
 * `arrivalRooms` keeps its historical meaning in both modes: rooms on UNGROUNDED storeys
 * only, so a grounded storey's lint sources never change.
 */
declare function verticalReach(levels: readonly VerticalLevelInput[], grounded: (level: number) => boolean, roomReach?: StoreyRoomReach): VerticalReach;
/**
 * The tread lines of a winder landing (`landing … winders <n>`), between the flight `before` it in
 * climbing order and the flight `after`: `n - 1` lines fanning from the inner corner, the corner the
 * entry and exit sides share, at equal angles over the quarter turn, each to the far edge of the
 * landing. Equal angles give equal goings on any walking line that turns round that corner. `[]`
 * for a level landing. Geometry only: no tread is checked against any going here.
 *
 * Public from the package root (ADR 0031, amendment 2026-11-14; card RM1.2g): the 3D preview cuts
 * a winder landing's tapered treads on these lines, the ones the plan's glyph draws, per stair and
 * without drawing the storey. `(landing: RStairPiece, before: BBox, after: BBox) => [Point,
 * Point][]`, pure and bounded: `[]` unless `winders` is a whole number from 2 to
 * {@link MAX_WINDERS} (the resolver admits no other), so at most `MAX_WINDERS - 1` lines whatever a
 * caller passes; a change to the lines is a change to every winder stair's drawing.
 */
declare function winderTreads(landing: RStairPiece, before: BBox, after: BBox): Array<[Point, Point]>;

/**
 * Room geometry leaves of the analysis layer: a room's box and ring, its area, the
 * point-in-room and edge-touch tests, and the room-use predicates.
 *
 * Invariant: imports no value from `ir.ts`, `parser.ts` or `analyze.ts` (types only), so
 * the sheet and schedule modules can read these without a runtime import cycle
 * (`test/no-value-cycles.test.ts`). Pure and deterministic; charges the step meter: none.
 * `analyze.ts` re-exports everything here, so existing importers are untouched.
 */

/**
 * A room's extent for the analysis layer: its bounding box, plus the floor RING when
 * the room is polygonal. Carrying the ring on the box — rather than threading a
 * second map through a dozen signatures — is what keeps a rectangular plan's behaviour
 * (and its bytes) untouched: `poly` is simply absent, and every `x/y/w/h` reader is
 * unchanged. The shape-aware helpers below (`roomsAdjacent`, `pointOnRoomEdge`,
 * `pointInRoomBox`) check `poly` first and fall back to the historical rect arithmetic.
 */
type RoomBox = BBox & {
    poly?: Point[];
};

/**
 * Shared semantic-analysis layer for the agent-facing tools.
 *
 * {@link describe} (semantic summary) and {@link lint} (architectural rules) both
 * need the same two things: a resolved plan, and a little rectilinear geometry over
 * room rectangles (areas, edge-touch adjacency, "is this opening on that room's
 * wall?"). That logic lives here once — pure, deterministic, zero-dep — so neither
 * tool re-implements geometry and both stay byte-stable.
 */

/** Options shared by the analysis tools: a subset of {@link CompileOptions}. */
type AnalyzeOptions = Pick<CompileOptions, "plugins" | "world">;

/**
 * Run parse → link → resolve (the same pipeline as `compile`, semantics live in
 * {@link import("./ir.js").resolveAll}). Returns the resolved IR, or `null` when fatal
 * errors prevented resolution, alongside every diagnostic. Never throws on user-source
 * problems.
 *
 * Multi-storey (`level <n> { … }`): `ir` is the LOWEST storey — the same "page 1" that
 * `compile().svg` draws, so every existing single-plan consumer keeps working — while
 * `diagnostics` aggregates EVERY storey's problems (each tagged with `Diagnostic.level`),
 * so a fault on the top floor can never slip past a gate that only read `ir`. `levels`
 * carries the whole set for consumers that summarize or lint per storey; it is `[]` for a
 * single-storey plan (append-only field).
 *
 * Public from the package root (ADR 0031): fields of the result are only ever added, and the
 * semantics above are the promise; underscore-prefixed IR fields are not part of it.
 */
declare function resolvePlan(source: string, opts?: AnalyzeOptions): {
    ir: ResolvedPlan | null;
    diagnostics: Diagnostic[];
    levels: ResolvedLevel[];
    plan?: PlanNode;
};

/** One connector (door or cased opening) as a graph edge between two spaces. */
interface AccessEdge {
    /**
     * Id of the door/opening element. (`doorId` kept as the historical field name.) On an edge a
     * `status demolish` wall leaves open between two rooms ({@link openRunsOf}, B3a) it is the
     * WALL's id, with `kind: "opening"`; such a wall may give several edges the same id (one per
     * pair of rooms along it), and no door or opening element has it.
     */
    doorId: string;
    /** Whether this edge is a `door` (has a leaf) or a leaf-less `opening`. */
    kind: "door" | "opening";
    /** The two spaces it connects (room ids and/or `"exterior"`). */
    between: [string, string];
    nominalWidth: number;
    /** Clear opening width: a door loses the leaf/stop allowance from its active leaf (half a
     *  `double` door's width); an opening keeps it all. */
    estimatedClearWidth: number;
    /** Category of the host wall, if any (`"exterior"`, `"partition"`, …). */
    hostCategory?: string;
    /** Id of the host wall, if any (answers "which wall is this opening on?"). */
    hostWallId?: string;
    /** Connects the exterior to a room (an entrance edge). */
    exterior: boolean;
    /** The point touched 3+ rooms and the wall-face probe could not decide which two the
     *  connector joins — a probe landed on a room boundary, or in no floor behind an
     *  interior wall ({@link AmbiguityPolicy}). The edge is reported, its `between` the
     *  first two touching spaces, but it joins nothing: it is excluded from reachability,
     *  bottleneck and circulation. */
    ambiguous: boolean;
    /** Every room the opening's clear span covers on a face of its host wall, when a face
     *  covers more than one (a partition runs into the opening), in room order — even when
     *  those are the `between` pair. Measured one wall thickness from the host's centreline
     *  (half a thickness past each face) between probes just inside the jambs
     *  ({@link JAMB_PROBE_INSET_MM}). Absent when no face straddles. */
    straddles?: string[];
    /** The ground a connector to the outside opens onto when no one can walk on it (`water`,
     *  backlog 4.5): the edge then joins nothing, its outside end `""`. Absent otherwise. */
    onto?: OutdoorKind;
}
/** A room as a node, with its reachability facts from the building entrance(s). */
interface AccessRoomNode {
    id: string;
    /** Door hops from the nearest entrance (1 = opens directly outside); null if unreachable. */
    depthFromEntrance: number | null;
    /** Reachable from the exterior through modeled doors. */
    reachable: boolean;
    /** Narrowest clear width (mm) along the widest path from the exterior; null if unreachable. */
    bottleneckClearWidth: number | null;
    /** Door hops from the MAIN entrance (its room is 1) without going outside; `null` for a room
     *  reached only through another door from outside, or not at all. Present only in
     *  `describe().access` when {@link AccessGraph.mainEntrance} names a door (PS0.10). */
    depthFromMainEntrance?: number | null;
}
/** How {@link MainEntranceFact.door} was chosen, or why the choice was refused. */
type MainEntranceBasis = "sole" | "entry-room" | "street" | "tie" | "no-candidate" | "upper-storey";
/**
 * Which exterior door is the storey's front door (plan-soundness PS0.10), when the plan says so
 * unambiguously: `src/analyze/entrance.ts` holds the rule and its refusals.
 */
interface MainEntranceFact {
    /** The main entrance's id, or `null` when the choice is refused. */
    door: string | null;
    basis: MainEntranceBasis;
    /** The doors the deciding step singled out or compared, in entrance order: the door into the
     *  entrance space (`entry-room`), the hinged street-side door (`street`), the one door left
     *  (`sole`), or every candidate nothing singled out (`tie`). Empty with `no-candidate` and
     *  `upper-storey`. */
    candidates: string[];
}
/**
 * The modeled door access graph: rooms (and a synthetic exterior node) joined by
 * door edges, with reachability/depth and a widest-path clear-width bottleneck.
 * This is the geometric+topological *fact* layer circulation lint builds on — it is
 * a model of the *modeled doors*, not circulation truth (open-plan/cased openings
 * that are not `door`s are invisible until the language models them).
 */
interface AccessGraph {
    /** Door ids that connect the exterior to a room. */
    entrances: string[];
    hasEntrance: boolean;
    edges: AccessEdge[];
    rooms: AccessRoomNode[];
    /** The storey's main entrance: present only in `describe().access`, and only on a storey
     *  with more than one entrance (PS0.10; `src/analyze/entrance.ts`). */
    mainEntrance?: MainEntranceFact;
}

/**
 * The lint ruleset: tunable thresholds, named advisory profiles, and the options
 * type. Split from `lint.ts` so individual rule modules (`./rules/*.ts`) can import
 * the types without a cycle through the `lint()` entry point; `lint.ts` re-exports
 * everything here, so the public surface is unchanged.
 */

/** Tunable thresholds for the lint rules. All distances in mm, areas in m². */
interface LintRuleset {
    /** Rooms smaller than this (m²) warn as implausibly small. Default 4. A room whose every
     *  use has its own entry in {@link minRoomAreaByUseM2} is held to that instead. */
    minRoomAreaM2: number;
    /** Doors narrower than this (mm) warn as sub-passable. Default 700 (≥800 recommended). */
    minDoorWidthMm: number;
    /** Edge-touch tolerance for "is this opening on that room?" (mm). Default 200. */
    tolMm: number;
    /**
     * A wet room (bath/WC) whose perimeter has an unwalled run longer than this (mm)
     * warns as not enclosed. Default 300 — long enough to ignore a normal door/window
     * opening (those are not gaps anyway), short enough to catch a missing partition.
     */
    maxUnenclosedMm: number;
    /** Extra clearance (mm) added when testing door-swing collisions. Default 0. */
    swingClearanceMm: number;
    /**
     * How close (mm) a wall-requiring fixture's edge must be to a wall centerline to
     * count as "against the wall". Default 300 — comfortably more than a wall's
     * half-thickness (a fixture backs onto the wall *face*) plus a small setback.
     * The default is {@link FIXTURE_WALL_TOL_MM}, the same constant resolve uses to
     * derive a room-anchored fixture's rotation, so the two can never drift.
     */
    fixtureWallTolMm: number;
    /**
     * Clear landing depth (mm) required on each side of a door opening — the straight
     * approach path through the doorway. Furniture inside this zone trips
     * `W_DOORWAY_BLOCKED`. Default 300; accessibility guidance wants more.
     */
    doorwayLandingMm: number;
    /**
     * Minimum clear floor area (m²) a room's doorways must be able to reach by walking
     * (grid flood-fill). Below this a reachable-but-packed room trips
     * `W_ROOM_NO_CLEAR_PATH`. Default 1.0 — about enough to stand and turn.
     */
    minClearAreaM2: number;
    /**
     * Minimum unavoidable clear width (mm) on the walk from the entrance into a room
     * (and along key room→room routes). Below this the circulation model trips
     * `W_PATH_TOO_NARROW`. Default 700 — a standard door's clear opening, matching
     * `minDoorWidthMm`; the accessibility profile raises it toward wheelchair passage.
     */
    minPathClearWidthMm: number;
    /**
     * How many times its straight-line distance a room's walk from the entrance may be
     * before it trips `W_CIRCUITOUS_PATH`. Default 3.0 — deliberately generous: a normal
     * tucked-away wet room routed off a hall runs ~2.5–2.7×, so a tighter ratio would
     * false-positive on sound plans; this catches only genuinely roundabout access.
     */
    maxDetourRatio: number;
    /**
     * End clearance (mm) a `pocket` door needs beyond its own width, for the jamb, the
     * pull and the panel's stop. `W_POCKET_RUN` requires
     * `width + max(pocketRunClearanceMm, width × 5%)`. Default 50.
     *
     * **A deliberate divergence from the source this rule is borrowed from.**
     * planscript-rust's `pocket_door_wall_run` requires a flat `width × 1.05`. A pure
     * ratio is wrong on narrow doors — a 700 mm pocket would ask for 35 mm of end
     * clearance, which does not fit a real jamb and pull — and we are not publishing a
     * comparison against that project, so matching its constant buys nothing.
     * Architectural correctness outranks reference-comparability, the same call that
     * put GB/T's `A-ANNO-DIMS` ahead of the reference's coarser `A-DIMS`. The ratio
     * limb is kept so a wide opening still scales.
     */
    pocketRunClearanceMm: number;
    /**
     * The shortest nib of wall a door's jamb may leave at a **corner**, as a multiple of
     * that wall's own thickness. `W_DOOR_NEAR_CORNER` requires
     * `thickness × minCornerNibRatio`. Default 1.0 — a nib at least as long along the run
     * as the wall is deep across it.
     *
     * **Why the wall's own thickness, and why one limb.** The thickness is the only length
     * in the drawing intrinsic to the wall being measured, so the threshold needs no new
     * absolute constant and scales by itself: a 100 mm partition asks for 100 mm, a 400 mm
     * shell for 400. It is also the dimension the defect is about — a piece of wall drawn
     * deeper than it is long stops reading as wall and reads as a chamfer on the corner,
     * and its returned face has nowhere to carry a door frame and architrave.
     * {@link pocketRunClearanceMm} needs a second, absolute limb because it compares a
     * wall run against the DOOR's width, which can be narrow enough to make a pure ratio
     * meaningless; here both sides of the comparison belong to the same wall, so a second
     * constant would be invented rather than evidenced.
     */
    minCornerNibRatio: number;
    /**
     * The shortest nib of wall an opening's jamb may leave to the FACE of a wall that meets
     * its host run (a tee, a crossing, or — for windows and cased openings — a corner).
     * `W_OPENING_AT_JUNCTION` requires `max(minJunctionNibMm, host thickness ×
     * junctionNibThicknessRatio)`. Default 100.
     *
     * **Source.** 100 mm is the low end of the trade practice (100-150 mm) for the return a
     * frame and architrave or a lining need beside a jamb (BuildHub "architrave offset", a forum
     * thread [S]); an opening's span stays clear of wall junctions by at least a nib.
     */
    minJunctionNibMm: number;
    /**
     * The thickness limb of `W_OPENING_AT_JUNCTION`'s nib, as a multiple of the HOST wall's
     * thickness, measured to the meeting wall's FACE. Default 0.5.
     *
     * **Why half, at the face.** It is `W_DOOR_NEAR_CORNER`'s own threshold restated at the
     * datum this rule measures from. That rule asks for a nib of one wall thickness measured to
     * the corner's CENTRELINE point; the meeting wall's face stands half its thickness short of
     * that point, so for two walls of one thickness the same requirement read at the face is
     * half the thickness. The plan-soundness audit proposed the same `max(100, H.thickness/2)`
     * at the face (its showcase-and-examples audit, proposed check 1) and found no false positive on
     * its corpus.
     *
     * **Measured against the plan's first reading, a full thickness (ratio 1.0).** The PS2.1
     * card states `max(100 mm, host thickness)`. Read at the face, that raised 38 more
     * warnings than 0.5 does, in 11 of the shipped examples, and every one was a nib of
     * 100-250 mm, mostly beside a window on a 200-300 mm wall. Those returns sit inside or above
     * the 100-150 mm trade range, so they are not defects, and 0.5 is the default. A profile that
     * wants the stricter reading sets 1.0.
     */
    junctionNibThicknessRatio: number;
    /**
     * The thinnest pier of wall that may separate two openings on one run — a mullion.
     * `W_OPENING_OVERLAP` fires when two openings' along-run spans intersect, or leave less
     * than this between them. Default 100: the mullion width the plan-soundness audit used
     * (its ArchCanvas public-examples audit, proposed check 1),
     * the same 100 mm as {@link minJunctionNibMm}'s first limb, since either side of the pier
     * has a frame to carry.
     */
    minMullionMm: number;
    /**
     * The least length of a SECOND room a straddling connector's face must cover, net of the
     * body of any wall meeting the host there, before `W_CONNECTOR_AMBIGUOUS` reads it as
     * opening into that room. The threshold is `max(minStraddleCoverMm, host thickness ×
     * junctionNibThicknessRatio)`. Default 100.
     *
     * **Why the junction nib.** A sliver of the other room beside a meeting wall is the same
     * length of wall `W_OPENING_AT_JUNCTION` measures as the jamb's nib: below the nib a jamb
     * needs, it is a jamb set against the meeting wall, not a way into the room beyond it, and
     * that warning already reports it. One defect gets one warning, so below this length only
     * the junction warning speaks. At or above it the doorway really does open onto two rooms,
     * and both warnings stand: one about the wall in the opening, one about which rooms it
     * serves. The meeting wall's body is taken out because the rooms are drawn to its
     * centreline, so half its thickness counts as floor that nobody can stand on.
     */
    minStraddleCoverMm: number;
    /**
     * How near (mm) a kitchen fixture must stand to a bath or WC door before `W_WET_ROOM_DOOR`
     * reads the door as opening onto the KITCHEN of a room that is also the living room.
     * Measured from the doorway's face on that room's side (jamb, centre, jamb) to the nearest
     * sink, hob, oven, fridge, worktop, island or dishwasher footprint on that room's floor, in
     * whole mm; the door warns when the fixture is nearer than this. Default 1500.
     *
     * **Why 1500.** It is the clear width GB 50096-2011 5.3.5 gives a kitchen with one row of
     * fixtures (at least 1.50 m, cited as advice; taste criterion R23, read in the full text's
     * third-party copy [S-full]): the band a kitchen run needs in front of it. A door inside that band
     * opens into the kitchen itself; one beyond it opens into the living or dining end of the
     * room, which the taste layer grades and no rule warns.
     */
    wetDoorKitchenProximityMm: number;
    /**
     * The longest stretch of a run two rooms share that may have no wall, door, cased opening
     * or fixed counter on it before `W_BOUNDARY_NO_WALL` fires. Default 900: a doorway, the
     * width the plan-soundness card names (`docs/plans/plan-soundness/README.md`, PS2.4) and a
     * standard single leaf's nominal width. A gap no wider than a door is the missing door's
     * report (`W_ROOM_DISCONNECTED`, `W_ROOM_UNREACHABLE`), not a missing wall.
     */
    maxBoundaryGapMm: number;
    /**
     * The share of a walled face the rooms must cover before `W_FLOOR_UNASSIGNED` is quiet.
     * Default 0.95, the card's threshold (PS2.4): a plan whose rooms are drawn on the wall
     * centrelines covers its faces completely, so 5 % is room for rooms drawn to a wall's face
     * or a little short of it. A share is no width, though: a piece of floor a person could stand
     * in is reported whatever the share ({@link minStandableMm}).
     */
    minFaceCoverRatio: number;
    /**
     * The least floor (m²) a walled face must leave in no room for `W_FLOOR_UNASSIGNED` to
     * report it, whatever its share. Default 0.5: below it the walls enclose a riser, a duct or
     * the sliver a room drawn a little short of its wall leaves, not floor anyone forgot. A
     * standing-room piece ({@link minStandableMm}) must hold this much on its own.
     */
    minUnassignedM2: number;
    /**
     * The diameter (mm) of the circle a connected piece of unassigned floor must hold for
     * `W_FLOOR_UNASSIGNED` to report its face whatever share of the face the rooms cover: a
     * place a person could stand (with at least {@link minUnassignedM2} of floor in that one
     * piece). Default 600, a convention for a standing person's footprint, a circle rather than a
     * square so that a piece's width does not depend on how the plan is turned. A strip along a
     * wall narrower than this, a room drawn short of its wall, is never reported by it; a bay
     * beyond a room's straight edge, an alcove or a corner left empty is.
     */
    minStandableMm: number;
    /**
     * The least floor (m²) of a room outside every walled face and wall before
     * `W_ROOM_OUTSIDE_SHELL` reports it. Default 0.1: a 100 mm strip a metre long. A room drawn
     * on the wall centrelines, or to the outer face, has none outside at all.
     */
    minOutsideShellM2: number;
    /**
     * `W_ROOM_TOO_SMALL`'s floor (m²) for a room of a given use, read from {@link roomUses}
     * (its `uses`, else its label). `null` exempts the use: no floor at all. A use with no
     * entry, and a room with no classified use, keep {@link minRoomAreaM2}. A room with
     * several uses takes the highest floor among them, so `uses kitchen storage` is held to
     * the kitchen's 4 m² and `uses hall storage` to none.
     *
     * **Why per use.** One 4 m² floor for every room made the rule ask a WC and a cupboard to
     * be the size of a kitchen; repairing against it, an author inflated a café's staff WC to
     * 1.6 × 3.4 m and deleted a house's linen store (plan-soundness audit, first contact,
     * "repair pressure"). The defaults:
     *  - `wc` 1.1: GB 50096-2011 §5.4.2(5) [S-full] gives 1.10 m² usable area for a toilet alone.
     *  - `bath` 2.0: GB 50096-2011 §5.4.2(2)–(3) [S-full] gives 2.00 m² usable area for a
     *    bathing fixture paired with either a toilet or a washbasin. GB 55038-2025 §4.1.6 [V] gives
     *    2.50 m² when all three share a room, as does GB 50096-2011 §5.4.1 [S-full]. This rule
     *    uses the two-fixture floor for the bath use.
     *  - `storage`, `utility`, `hall`, `circulation`, `entry` exempt: the standard sets no area
     *    for a store, a laundry or a lobby, and a cupboard is a room. A passage is judged by its
     *    width (`W_PATH_TOO_NARROW`), never its area.
     * MOHURD Announcement 2025 No. 39 [V] repealed GB 50096-2011 §5.4.4 and left §§5.4.1–5.4.2
     * in place. Advisory, never compliance (ADR 0005).
     *
     * Merged PER USE ({@link resolveRuleset}): a profile or a caller that sets `{ wc: 1.5 }` changes
     * the WC's floor and keeps every other default, exemptions included.
     */
    minRoomAreaByUseM2: Readonly<Partial<Record<UseKind, number | null>>>;
    /**
     * How {@link minRoomAreaM2} and {@link minRoomAreaByUseM2} combine. `"by-use"` (the default):
     * a use's own floor replaces the generic one. `"at-least-generic"`: every room is held to at
     * least the generic floor, and a use's own floor applies only where it is higher (an exempt use
     * counts as no floor of its own). {@link resolveRuleset} picks `"at-least-generic"` whenever a
     * profile or the caller sets `minRoomAreaM2` explicitly, so a stricter generic floor (the
     * `accessibility-advisory` profile's 5 m²) is not undone by the per-use table, which has no
     * researched accessible values yet. Writing the default itself, `ruleset: { minRoomAreaM2: 4 }`,
     * also picks `"at-least-generic"`, so every room is held to 4 m² again, as before the per-use
     * table.
     */
    roomAreaFloorMode: "by-use" | "at-least-generic";
    /**
     * Judge every plan as a dwelling (plan-soundness PS2.18). `false` (the default): the rules
     * that describe a defect of a home (`W_HABITABLE_NO_WINDOW`'s kitchen arm, every arm of
     * `W_WET_ROOM_DOOR` but its kitchen one, `W_ENTRANCE_INTO_PRIVATE`) run only when the plan
     * reads as a dwelling (`dwellingReading`, `src/analyze/dwelling.ts`), and on a plan that reads
     * as non-residential they file a `non-dwelling` coverage skip instead. `true`: they run on
     * every plan, as `residential-basic` asserts by its name.
     */
    assumeDwelling: boolean;
    /**
     * How near (mm, on both axes) a table or desk must be for a chair to count as sitting at it,
     * and how far the chair's front ray may run before it enters one (`W_SEAT_FACING_AWAY`,
     * plan-soundness PS2.11, ADR 0029 §6); and how far behind a seat another piece's symbol draws
     * a separate seat still counts as pulled up to it (`W_SEAT_DRAWN_TWICE`, SR7.8). Default 600.
     * `null` turns both rules off.
     */
    seatTableReachMm: number | null;
    /**
     * `W_ROOM_TOO_SMALL`'s floor (m²) for a DOUBLE bedroom: a bedroom whose beds read as one
     * (`bedroomBeds`, `src/lint/rules/per-room.ts`: a `double_bed`, a `bed` wider than
     * {@link DOUBLE_BED_MIN_WIDTH_MM}, or two or more beds). It joins the per-use floors as one
     * more candidate, so the room still takes the highest. A bedroom with no bed is held to its
     * per-use floor ({@link minRoomAreaByUseM2}'s `bedroom`, the single figure, which every
     * bedroom must meet) and files a `no-bed` coverage skip: whether it is a double is not known.
     * Never read from the label (ADR 0005). Default `null`: off. Set by the residential-advisory
     * profiles (plan-soundness PS5.2).
     */
    minDoubleBedroomAreaM2: number | null;
    /**
     * `W_ROOM_TOO_NARROW`'s least CLEAR width (mm) of a room of a given use, read from
     * {@link roomUses}; a room with several uses takes the highest. The width is the room's short
     * side measured between the inner faces of the walls along it (`innerFaceOfRoomEdge`; the
     * drawn edge where no wall backs it), because a clause that sets a width (a bedroom's, a
     * passage's) means the clear one, and half of each wall is a large share of it. Rectangular
     * rooms only: a polygon or circle room files `non-rectangular-room` (a bounding box's short
     * side is not a concave floor's width). Merged PER USE ({@link resolveRuleset}). Default `{}`:
     * no room is asked a width.
     */
    minRoomShortSideByUseMm: Readonly<Partial<Record<UseKind, number>>>;
    /** `W_ROOM_TOO_NARROW`'s least clear width (mm) of a double bedroom (read as for
     *  {@link minDoubleBedroomAreaM2}); a bedroom with no bed files `no-bed`. Default `null`: off. */
    minDoubleBedroomShortSideMm: number | null;
    /**
     * The least clear width (mm) ONE double bedroom of a home must have, the others being held to
     * {@link minDoubleBedroomShortSideMm}. When no double bedroom on the storey reaches it, the
     * widest one (the first in source order on a tie) is held to it, so one room carries the
     * warning. Judged per storey, the storey read as one home: a single-storey plan of several
     * homes under-reports (one wide double anywhere quiets it). On a multi-storey plan the rule
     * cannot tell which bedrooms share a home and files `no-dwelling` instead (declared dwellings
     * are PS2.14). Default `null`: off.
     */
    minMainDoubleBedroomShortSideMm: number | null;
    /**
     * `W_ROOM_TOO_NARROW`'s least clear width (mm) of a PASSAGE (a room used as hall, circulation
     * or entry) by the use of the rooms it opens onto: a passage with a door or cased opening into
     * a room of use `u` is held to this table's `u` entry (the highest over its neighbours, and
     * over its own uses' {@link minRoomShortSideByUseMm}). Measured as that table measures: the
     * passage's clear short side. It is NOT the walk's bottleneck (`W_PATH_TOO_NARROW`), which runs
     * through doors, and a door is by design narrower than the passage that leads to it. Merged
     * PER USE. Default `{}`: off.
     */
    minPathClearWidthByUseMm: Readonly<Partial<Record<UseKind, number>>>;
    /**
     * `W_ROOM_TOO_NARROW`'s least clear width (mm) of an ENTRY passage: a passage (hall,
     * circulation or entry use) that a door from outside opens into, or one used as `entry`.
     * Default `null`: off.
     */
    minEntryPassageWidthMm: number | null;
    /**
     * What `W_ROOM_TOO_SMALL` measures a PER-USE floor ({@link minRoomAreaByUseM2}, and a double
     * bedroom's) against. `"drawn"` (the default): the room as drawn, to the wall centrelines
     * (`describe().rooms[].area_m2`). `"net"`: its net floor, inside the walls (ADR 0027,
     * `net_area_m2`), as GB 50096 (使用面积), NDSS and IRC R304 measure a room; where the net area
     * is omitted the drawn area stands in and the hint says `gross-area`. The generic floor
     * ({@link minRoomAreaM2}) is always read as drawn. The residential-advisory profiles set
     * `"net"` (plan-soundness PS5.2, red-team round 1).
     */
    roomAreaMeasure: "drawn" | "net";
    /**
     * The least distance (mm) from a WC's centreline to a side obstacle: the face of a wall, or a
     * fixture or piece of furniture standing beside the pan (`W_WC_SIDE_CLEARANCE`, plan-soundness
     * PS2.11a). Measured square to the centreline from the pan's drawn footprint to the drawn
     * shapes beside it, over the pan's depth, never from bounding boxes. `null` turns the rule off.
     *
     * **Default 400:** the low end of the 400–500 mm Approved Document M Vol 1 (2015) Diagram 2.5
     * gives for an accessible-and-adaptable dwelling's WC centreline to the adjacent wall (M4(2);
     * read in the gov.uk PDF, "all dimensions are minimum except where noted" [V]; it superseded
     * Lifetime Homes criterion 10's same 400–500), between the US code minimum of 15 in (381 mm, IRC P2705.1)
     * and the NKBA's recommended 18 in (457 mm) [S] (taste criterion R10). The `us`, `uk` and accessibility profiles set
     * their own figures; `cn` keeps this one, since GB 50096-2011 gives none.
     */
    wcSideClearanceMm: number | null;
    /**
     * The greatest distance (mm) from the centreline of a WC in an accessible room (a room whose
     * label says "accessible", "wheelchair" or "disabled") to the face of a side wall: a grab rail
     * and a lateral transfer need a wall that close (`W_ACCESSIBLE_WC_SIDE_WALL`, plan-soundness
     * PS2.74). Measured as {@link wcSideClearanceMm} measures, from the drawn footprint to the drawn
     * wall body, over the pan's depth. `null` turns the rule off.
     *
     * **Default 500, in every profile:** the high end of the 400–500 mm WC centreline to the
     * adjacent wall of Approved Document M Vol 1 (2015) M4(2) Diagram 2.5 and of the 450–500 mm of
     * its M4(3) Diagrams 3.11 and 3.16 (2016 corrections) [V] (the figures
     * {@link wcSideClearanceMm} already cites, the PS2.11a/b as-built research); the ADA
     * 2010 Standards 604.2's 16–18 in (406–457 mm) lies inside it [S].
     */
    wcAccessibleSideWallMaxMm: number | null;
    /**
     * The highest riser (mm) `W_STAIR_TOO_STEEP` lets a straight flight climb its storey with
     * (plan-soundness PS2.11e). With {@link stairMinGoingMm} and {@link stairMaxPitchRatio} it
     * fixes the shortest run that climbs a storey: the fewest risers no higher than this, each
     * going at least the least going and, where a pitch is set, at least the riser over that
     * ratio. Judged only where the plan authors a height (`describe().heights`).
     *
     * **Default 220 with a 220 going and no pitch cap: the most generous figures any cited code
     * gives,** Approved Document K (2013) Table 1.1's private stair (rise 150–220, going 220–300)
     * [V], without its 42° note. A flight that fails them fails every code read here (IRC, GB
     * 50096, the other AD K stair categories), whatever the building. The residential-advisory
     * profiles set their own.
     */
    stairMaxRiseMm: number;
    /** The least going (mm) of {@link stairMaxRiseMm}'s check. Default 220 (Approved Document K
     *  2013 Table 1.1, private stair) [V]. */
    stairMinGoingMm: number;
    /**
     * The steepest pitch {@link stairMaxRiseMm}'s check allows, as rise over going (the tangent of
     * the angle, so no trigonometry runs). `null` (the default): no pitch cap.
     * `uk-residential-advisory` sets 0.9004, tan 42°: Approved Document K (2013) Table 1.1 note 1,
     * the private stair's maximum pitch [V].
     */
    stairMaxPitchRatio: number | null;
    /**
     * The highest riser (mm) a stair's drawn treads may imply (`W_STAIR_RISER_TOO_HIGH`, product
     * roadmap RM1.2a, backlog ST.1): the storey height over the risers the drawing gives it, one per
     * tread each flight draws plus one at each flight's head (the treads the plan draws and the 3D
     * preview builds). Judged only where the plan authors a height. `null` turns the rule off.
     *
     * **Default 220, set by no profile:** Approved Document K (2013) Table 1.1, a private stair's
     * rise at most 220 mm [V]. Only a `V` or `S-full` figure may judge it, and the residential-advisory
     * profiles' own riser figures are second-hand (GB 50096-2011 5.7.4's 0.20 m and IRC R311.7.5.1's
     * 7¾ in, both [S]) or this same 220 (`uk-residential-advisory`).
     */
    stairDrawnMaxRiseMm: number | null;
    /**
     * The least gap (mm) between a cooking surface's side and a fridge or other tall unit beside it
     * (`W_HOB_FRIDGE_GAP`, plan-soundness PS2.11e): the worktop a cook lands a pan on. Measured from
     * the hob's side face, over its depth, to the tall unit's drawn footprint. `null` turns the rule
     * off.
     *
     * **Default 305:** the NKBA Kitchen Planning Guidelines with Access Standards, guideline 17
     * (cook surface landing area), ask "a minimum of 12" of landing area on one side of a cooking
     * surface and 15" on the other side" (read in the NKBA guidelines PDF and its consumer
     * checklist [V]). A tall unit inside the lesser figure, 12 in (305 mm), fails it whichever side
     * it stands on. The figure is the cited one: a lint threshold is a length in mm, and no grid
     * module enters it. It is `HOB_LANDING_MM` (`src/fixtures-catalog.ts`), the landing the `island`
     * symbol leaves between its hob and its end.
     *
     * `W_HOB_NO_LANDING` (product roadmap RM9.6, coverage class CV11) reads it too, as the least
     * worktop the hob's shorter side lands on; {@link hobLandingLongMm} is the other side's.
     */
    hobLandingMm: number | null;
    /**
     * The least worktop (mm) the LONGER side of a cooking surface lands on (`W_HOB_NO_LANDING`,
     * product roadmap RM9.6, coverage class CV11): the run of counters abutting the hob's side face
     * with no gap, measured from that face. The shorter side's figure is {@link hobLandingMm}.
     * `null` drops the longer side's half of the check (the shorter side's is dropped by
     * `hobLandingMm: null`; both null turn the rule off).
     *
     * **Default 381:** the same sentence of the NKBA Kitchen Planning Guidelines with Access
     * Standards, guideline 17, as {@link hobLandingMm}: "a minimum of 12" of landing area on one
     * side of a cooking surface and 15" on the other side" [V]; 15 in is 381 mm.
     */
    hobLandingLongMm: number | null;
    /**
     * The widest single hinged leaf (mm) before `W_LEAF_TOO_WIDE` warns (plan-soundness PS2.11e).
     * A `door` with no kind, or `hinged`, is one leaf its full `width` wide. `null` turns the rule
     * off.
     *
     * **Default 1219:** the International Building Code (the 2018 text; other editions not read) 1010.1.1, "The
     * maximum width of a swinging door leaf shall be 48 inches (1219 mm) nominal", because, its
     * commentary says, larger doors are difficult to handle and are of sizes not typically fire
     * tested (quoted by the door-hardware reference iDigHardware, 2018 [S]; the 2021 edition dropped
     * the sentence and keeps the operating-force limits).
     */
    maxHingedLeafMm: number | null;
    /**
     * The least CLEAR depth (mm) of a garage along its vehicle door's axis before
     * `W_GARAGE_TOO_NARROW`'s depth finding warns (plan-soundness PS2.70): the distance between
     * the inner faces of the walls on the door's edge and the edge opposite it (the drawn edge
     * where no wall backs one), for a rectangular room with a `door garage` on its perimeter. A
     * garage with several vehicle doors is measured along the deepest axis; one with none files
     * a `no-vehicle-door` coverage skip. Whatever the bay count: a double garage is as deep as a
     * single. `null` turns the depth finding off.
     *
     * **Default 5000:** the length of a parking bay or a car port, the car alone: Buckinghamshire
     * Council, *Parking guidance for new developments* (2022) §8 Table 9, a car parking space 5.0
     * × 2.8 m [V]; Monmouthshire County Council, *SPG Domestic Garages* (2013) ¶21, a car port's
     * roof at least 5.0 m long [V]. A garage shallower than a bay cannot hold a car at all
     * (plan-soundness PS2.70).
     */
    garageDepthMm: number | null;
    /**
     * The clear depth (mm) of floor inside an exterior exit, in front of the doorway and over its
     * full width, before `W_EXIT_APPROACH_BLOCKED` warns (plan-soundness PS2.69); measured from
     * the wall's inside face. Read on the PUSH side, where the door swings out (away from the
     * inside), and for every door when {@link exitApproachPullMm} is `null`. `null` turns the rule
     * off.
     *
     * **Default 914:** the International Residential Code R311.3, "a landing or floor on each side
     * of each exterior door", not less than the door's width and "not less than 36 inches (914 mm)
     * measured in the direction of travel" (2012 and 2021 text, read verbatim in two independent
     * state copies [S], Indiana DHS and Montana DLI's 2021 IRC means-of-egress training: the ICC
     * viewer was not readable; plan-soundness PS2.69, ratified under plan-soundness D27). Its exception, an exterior balcony under 60 sq ft
     * reached only through a door, matches the rule's skip of every `outdoor balcony` door. The
     * International Building Code's 1010.1.6 asks 1118 mm outside dwellings; not applied.
     */
    exitApproachMm: number | null;
    /**
     * {@link exitApproachMm} on the PULL side, where the exit's leaf swings in over that floor;
     * a door with no leaf to read (a sliding, folding or pocket kind) takes the larger of the two.
     * `null` (the default): the same as {@link exitApproachMm}.
     */
    exitApproachPullMm: number | null;
    /**
     * The least LENGTH (mm) of a bed, its longer drawn side, before `W_BED_UNDERSIZED` warns
     * (plan-soundness PS2.67), for a `bed`, `double_bed` or `bunk_bed`; never a `crib` or a
     * `cot`, which are short by design. `null` turns the length finding off.
     *
     * **Default 1900:** the length of every standard UK bed below a king (small single 75 × 190 cm,
     * single 90 × 190, small double 120 × 190, double 135 × 190): Which?, *UK mattress sizes: bed and
     * mattress size guide* (8 May 2026), table "Standard UK bed and mattress sizes" [M: a consumer
     * magazine, not a standard]. A mattress size, so the drawn frame of a real bed is at least that
     * (plan-soundness PS2.67).
     */
    bedMinLengthMm: number | null;
    /**
     * The least WIDTH (mm) of a bed, its shorter drawn side, before `W_BED_UNDERSIZED` warns
     * (PS2.67), for the same families as {@link LintRuleset.bedMinLengthMm}. `null` turns the width
     * finding off.
     *
     * **Default 750:** the UK small single, the narrowest standard UK bed (Which?, as above) [M].
     */
    bedMinWidthMm: number | null;
    /**
     * The furthest (mm), measured on the drawing from the square end cap, a wall may stop short of another wall it runs straight toward before
     * `W_WALL_END_SHORT` warns (issue #346). A free end further off than this is a stub or a
     * doorway's jamb, never judged. `null` turns the rule off. An open shell's gap this rule does not
     * report is `W_EXTERIOR_RING_OPEN`'s, so the figure moves a gap between them and never hides one. The scan is capped at 500 mm whatever the figure.
     *
     * **Default 100:** the thinnest partition the examples draw; a slit that narrow is a drawing slip, not a design. A wall is judged against straight walls only.
     */
    wallGapMm: number | null;
}
declare const DEFAULT_RULESET: LintRuleset;
/**
 * Named, **advisory** lint profiles — partial ruleset overrides over
 * {@link DEFAULT_RULESET}. Deliberately NOT named after a standard (`ada`, `iso`):
 * a profile is an advisory soundness check, never a compliance guarantee, and
 * ArchLang does not model everything a code requires (clear opening width, approach
 * clearances, hardware). Every override is a documented, traceable threshold.
 */
declare const LINT_PROFILES: Readonly<Record<string, Partial<LintRuleset>>>;
/** The names of the built-in {@link LINT_PROFILES}, for CLI validation. */
declare const LINT_PROFILE_NAMES: readonly string[];
interface LintOptions extends AnalyzeOptions {
    /** A named profile from {@link LINT_PROFILES} (applied before `ruleset`). */
    profile?: string;
    /** Override any subset of {@link DEFAULT_RULESET} (wins over `profile`). Every number of the
     *  resolved ruleset must be a finite number within ±{@link MODEL_RANGE_MM} (the modelling
     *  range), whatever its unit, or `null` where its type allows it; otherwise (`undefined`, a
     *  string, `NaN`, …) `lint()` runs no rule and returns one `E_RULESET_VALUE` per bad value
     *  ({@link validateRuleset}). */
    ruleset?: Partial<LintRuleset>;
}

/**
 * Where each lint ruleset number comes from, as data: a table parallel to {@link DEFAULT_RULESET}
 * and {@link LINT_PROFILES}, keyed by profile and ruleset key, with the document, clause, edition
 * and verification grade of every number. Neither ruleset object gains a field; `lint()` neither
 * reads this table nor returns any of it. Read by `lint --rules` (the CLI) and by its test, and by
 * nothing on the compile path, so the browser bundle never carries it.
 *
 * **Keys.** A scalar field is its own key (`minRoomAreaM2`); an entry of a per-use table is the
 * table's key and the use, dotted (`minRoomAreaByUseM2.wc`). `defaults` holds a row for every key
 * of {@link DEFAULT_RULESET}; `profiles[name]` holds a row for every key that profile SETS, and
 * no other. `test/lint-provenance.test.ts` derives both key lists from the ruleset objects and
 * holds this table to them, both ways.
 *
 * **Grades** ({@link VERIFICATION_GRADES}). `V`: the official text was read. `S-full`: the full
 * text was read in a third-party copy. `S-secondary`: a paraphrase, a summary, a handout, a forum
 * or an article quoting the clause. `M`: a magazine. `convention`: ArchLang's own choice, with no
 * literature behind the number. Each row's grade is the tag of its source comment in
 * `src/lint/ruleset.ts` (`[V]`, `[S-full]`, `[S]` for `S-secondary`, `[M]`; no tag: `convention`),
 * read against the research record that comment names, and the test holds the two equal: a text read
 * in a university's or a transcriber's copy is `S-full`, and an `[S]` stays `S-secondary` until the
 * full text is read. A `null` value is never a number, so its row is a `convention` whose note says
 * what `null` means for that key. Advisory, never compliance (ADR 0005).
 */

/**
 * A lint diagnostic's `rule` (card RM1.6b): the ruleset number `d` was raised against, as its row
 * of {@link effectiveRuleset}, after the built-in profile the run used, for the `rule` option of
 * `diagnosticToJson`; `undefined` when no ruleset number drives `d`. Read it where `lint()` ran:
 * the reference is kept beside the diagnostic (`rule-ref.ts`), so a copy of `d`, a
 * `structuredClone` or a `postMessage` has none. A number the caller's own `ruleset` option
 * set, not the default or the profile, is not one this table describes, and gets no `rule`.
 * Pure.
 */
declare function diagnosticRule(d: Diagnostic): DiagnosticRuleJson | undefined;

/**
 * A host's refusals, as catalogued diagnostics.
 *
 * `compile()` has no size cap and no rate of its own: it is bounded by counts (the step and
 * drawing budgets), never by bytes or time, and every input returns. A HOST can still have
 * ceilings the core does not — the hosted MCP Worker (`packages/mcp-worker`) runs under a
 * per-request CPU limit and pays for every request — and refuses an input above its byte cap, or
 * a caller over its request rate, before any compile work starts. These are the shapes those
 * refusals take, so a caller reads them like every other diagnostic: `E_INPUT_TOO_LARGE` and
 * `E_RATE_LIMITED`, whose catalog entries say what to do. `compile()`, `describe()` and `lint()`
 * never call them.
 *
 * Pure: they measure what they are given and allocate nothing proportional to it.
 */

/** The UTF-8 length of `s` in bytes, counted without encoding it. */
declare function utf8ByteLength(s: string): number;
/**
 * `E_INPUT_TOO_LARGE` when `input` is longer than `capBytes` of UTF-8, else `undefined`.
 * `input` is the text itself, or its size in bytes when the host stopped reading it at the cap
 * (`exact: false`: the message then says "more than"). Whole-input, so it carries no span.
 * `what` names the input in the message ("source", "plan_json", "request body").
 */
declare function inputTooLarge(input: string | number, capBytes: number, what?: string, exact?: boolean): Diagnostic | undefined;
/**
 * `E_RATE_LIMITED`: this caller sent more than `limit` requests of one kind (`scope`, e.g.
 * "/mcp") within `periodSeconds`. Whole-request, so it carries no span; the catalogued fix says
 * to wait or run locally.
 */
declare function rateLimited(scope: string, limit: number, periodSeconds: number): Diagnostic;

/**
 * Deterministic, pure application of {@link FixSuggestion}s to source text.
 *
 * A port of rustfix's piece-table replacer (`replace.rs` + the filter/apply loop
 * in `lib.rs`) to TypeScript. The heart is {@link Data}: the original source is
 * kept immutable and edits are recorded as a list of contiguous `parts`, so
 * every edit's `span` stays in ORIGINAL-source coordinates — the table accounts
 * for the shifts an earlier edit would introduce. Touching bytes an earlier edit
 * already replaced is an error (the caller rolls the offending suggestion back),
 * with one exception: replacing the exact same range with the exact same text is
 * an idempotent no-op success.
 *
 * {@link applyFixes} is the public loop: it filters suggestions by
 * {@link Applicability}, applies each suggestion atomically into a trial table,
 * and commits or skips as a unit. No I/O — offsets are code-unit offsets into the
 * source string (the same coordinates {@link import("./diagnostics.js").Span}
 * uses everywhere else in the core).
 */

/** Options for {@link applyFixes}. */
interface ApplyFixesOptions {
    /**
     * The widest {@link Applicability} tier to apply. Default `"machine-applicable"`
     * — only fully-confident fixes. Pass `"maybe-incorrect"` to also apply
     * likely-correct fixes. `"has-placeholders"` and `"unspecified"` are **never**
     * applied, whatever this is set to.
     */
    maxApplicability?: Applicability;
}
/** The outcome of {@link applyFixes}: the rewritten source plus what was and
 *  wasn't applied. */
interface ApplyReport {
    /** The source after applying every committed suggestion. */
    output: string;
    /** Suggestions that were applied, in the order applied. */
    applied: FixSuggestion[];
    /** Suggestions that were skipped, each with a human-readable reason. */
    skipped: {
        suggestion: FixSuggestion;
        reason: string;
    }[];
}
/**
 * Order the mutually-exclusive {@link FixSuggestion} ALTERNATIVES on **one**
 * diagnostic (see {@link import("./diagnostics.js").FixSuggestion}) into a single
 * canonical, deterministic sequence so every consumer — the `arch fix` fixpoint,
 * LSP quick-fixes — picks or presents them the same way. Returns a **new** sorted
 * array; the input is not mutated (pure).
 *
 * Suggestions are compared by a cost tuple, lexicographically:
 * 1. {@link APPLY_RANK} of `applicability` — the more confidently applicable fix
 *    first (`machine-applicable` < `maybe-incorrect` < placeholder/unspecified);
 * 2. total edit magnitude ({@link editMagnitude}) — the smallest change wins;
 * 3. earliest edit start offset ({@link firstEditStart});
 * 4. original array index — a stable tie-break.
 *
 * On a singleton array this is the identity. AF9's moves are the first producer
 * to emit several alternatives on one diagnostic (all `maybe-incorrect`, over one
 * span), so among them the shorter replacement text comes first.
 */
declare function rankFixes(fixes: FixSuggestion[]): FixSuggestion[];
/**
 * Apply `suggestions` to `source`, atomically per suggestion and deterministically.
 *
 * Suggestions are filtered by {@link Applicability} (see
 * {@link ApplyFixesOptions.maxApplicability}), then processed in a deterministic
 * order — by their earliest edit's start offset, ties broken by original array
 * order. Each surviving suggestion is applied into a trial copy of the piece
 * table; if any of its edits conflicts (overlaps an already-applied edit, or is
 * out of range) the **whole** suggestion is rolled back and recorded in
 * `skipped`. Pure: no I/O, and the same inputs always yield the same report.
 *
 * This orders suggestions across diagnostics by edit position only; it does **not**
 * treat the several `fixes` on one diagnostic as mutually-exclusive alternatives.
 * A caller that wants the pick-one semantics those alternatives promise should
 * reduce each diagnostic's `fixes` to its top-ranked one via {@link rankFixes}
 * before handing them here.
 */
declare function applyFixes(source: string, suggestions: FixSuggestion[], opts?: ApplyFixesOptions): ApplyReport;

/**
 * `arch fmt` — a deterministic, comment-preserving source formatter.
 *
 * `format(source)` parses to the AST (which now carries comment trivia and a
 * `bodyStart` offset, see T5.1), lowers each statement / expression to the Doc
 * IR ({@link import("./doc.js")}), weaves the captured comments back in by source
 * position, and prints at an 80-column target. It is pure text→text and never
 * throws: on a parse error it returns the source unchanged, so it can never
 * corrupt broken input ({@link formatChecked} says so). Every number literal is
 * printed losslessly, so the text compiles to the same values. Re-running it is a
 * fixpoint (`format(format(x)) === format(x)`).
 */

/** Format ArchLang source. Returns the source unchanged if it does not parse. */
declare function format(source: string): string;

/**
 * **Gross internal area** (GIA) — the floor enclosed by the exterior walls' inner faces
 * (`describe().totals.gross_internal_area_m2`, plan-soundness PS4.4).
 *
 * A room is drawn on wall CENTRELINES, so `totals.floor_area_m2` runs to the middle of the
 * exterior wall, half a wall thickness past the floor a client walks on. A brief's "about
 * 70 m²" means that finished floor, so the brief binds to this figure instead of the
 * centreline sum. The figure counts the partitions inside the shell (they stand on floor the
 * shell encloses) and excludes the shell itself; it reads no room at all, so it is the same
 * whatever the rooms are or whether they tile.
 *
 * ## The rule
 *
 * The storey's walls of category `exterior` (authored, or the ring `walls from rooms` derives)
 * are joined exactly as the drawing joins them, before any opening is cut (`joinWallSet`, the
 * one wall joinery), so a door in the shell leaves it closed. The joined outline's loops never
 * cross, so they nest: an outer loop is a face of wall material seen from outside, a hole is a
 * region the walls enclose. Each building is an outermost loop:
 *
 *   - with no hole, it encloses nothing (a garden wall, an open run) and adds nothing;
 *   - with exactly one hole, its GIA is that hole's area, less every loop standing inside the
 *     hole: a courtyard ring (its outer face bounds the floor; the courtyard is not floor) or
 *     a free-standing run of exterior wall (its body stands on no floor);
 *   - with two or more holes, an exterior wall divides the enclosure, and which side is the
 *     building is a reading the plan does not state: refused (`exterior-ring-subdivided`);
 *   - anything enclosed inside a courtyard ring (a pavilion in the court) is refused
 *     (`nested-exterior-rings`).
 *
 * A storey with no building at all is `no-closed-exterior-ring` (walls-first plans whose shell
 * is an unjoined run, room-only sketches, open sites). The figure is never guessed (ADR 0005).
 *
 * ## Exact, bounded
 *
 * Every area is a loop's closed-form signed area (`loopArea`: a shoelace plus each arc's
 * circular segment), never a tessellation and never a bounding box. The work is counted and
 * capped BEFORE it runs, with the same counts the walled-face rules charge
 * (`src/analyze/wall-faces.ts`): the segments and segment contacts before the joinery, then the
 * containment tests (loops × outline edges). Past a cap the figure is refused
 * (`too-much-work`), never approximated; a sum that comes out negative or not finite (a sign that a
 * configuration defeated the joinery) is `inconsistent`.
 *
 * **Where it runs.** `describe()` (its storey summary; `validateIntent` reads it there), and
 * `lint()` through {@link exteriorRuns}, the same tree read for what the figure does not add
 * (`src/analyze/open-shell.ts`). It is never computed inside `compile()`: the accessible-SVG caption (`compile(…, { accessible:
 * true })` → `captionForPlan` → the storey summary, `src/scene-build.ts`) passes
 * `withGrossArea = false`, because the caption reads only the plan name, the rooms, the
 * centreline total and the entrances. So `compile()`'s step and drawing budgets need no charge
 * for it (`test/brief-bound-caption.test.ts` counts zero calls there). Measured on the 300-ring
 * stress plan (300 free-standing closed exterior rings): this rule ~36 ms of a ~48 ms
 * `describe()`; `compile(…, { accessible: true })` ~39 ms against ~35 ms without the caption.
 *
 * `inconsistent` is a guard, not a reachable outcome from source: the joinery's loops never
 * cross, so every loop standing in a hole is smaller than it and the sum is non-negative, and
 * every coordinate is finite within `MODEL_RANGE_MM`. It stays so that no future joinery
 * change can print a negative or non-finite figure.
 *
 * Pure, synchronous, deterministic: the joinery's own order, then loops by size.
 */

/** Why a storey has no gross internal area (see the module header). */
type GrossAreaReason = "no-closed-exterior-ring" | "exterior-ring-subdivided" | "nested-exterior-rings" | "too-much-work" | "inconsistent";

/**
 * Circulation as FACTS: not just "can you reach this room?" (that is the door
 * access graph in analyze.ts and the per-room reachable-floor flood-fill in
 * occupancy.ts) but **how far, how wide and how direct** the walk is — from the
 * building's entrance to each room, and along a few key functional routes.
 *
 * The model is a whole-plan **navigation grid** with the same discipline as
 * occupancy.ts (one cell size for the whole plan — derived closed-form from its area by
 * {@link navCellSizeMm}, so RESOLUTION rather than cell count is what is held steady —
 * integer cell coordinates, source-ordered seeds, row-major iteration — never a float as
 * a key). Three things make it a *walking* model rather than a bare reachability one:
 *
 *   - WALLS BLOCK, DOORS CARVE. Walls are rasterised as blocked cells — every cell whose
 *     centre the band covers, and every cell the centreline passes through, so a wall
 *     thinner than a cell still blocks (room membership alone would let adjacent rooms leak
 *     into each other along their whole shared edge); each connector then carves a
 *     threshold slit between the two rooms' nearest free cells. Rooms connect only
 *     where a real door/opening is.
 *   - CLEARANCE EROSION. A cell is walkable only if its centre is farther than a body
 *     radius (default 300 mm) from every furniture footprint — obstacles are inflated
 *     by the space a person occupies, so a path is one a body actually fits through.
 *     An **underlay** (a rug) is not one of those footprints: you walk on it, so
 *     `solidFurniture` drops it before anything is inflated.
 *   - CLEARANCE IS DISTANCE TO FURNITURE, NOT WALLS. Inside a room you walk freely, so
 *     a cell's clear width comes from a distance transform seeded on the furniture-
 *     eroded cells; a doorway cell instead reads its connector's modeled clear width.
 *     Only doors and furniture pinches ever narrow the way — never a room wall. The
 *     transform measures how far a BODY'S CENTRE may move, because the cells it is
 *     seeded from are already inflated by the body radius, so the width a body actually
 *     passes through is that freedom **plus the body's own diameter** — see
 *     {@link centreFreedomToClearWidth}. Leaving the diameter off subtracted the body
 *     twice and reported a 900 mm corridor as 300 mm.
 *
 * Distances come from a deterministic 4-connected uniform-cost BFS (shortest walk).
 * The bottleneck is a widest-path (max-min clearance) — the *unavoidable* squeeze on
 * the best route into a room, the cell-grid analogue of the access graph's widest-path
 * clear width, not the min along one shortest path (which degenerates wherever the path
 * hugs a wall). These are honest **coarse** numbers, rounded deterministically; facts
 * for an agent to read, never a layout the compiler generates (ADR 0005/0006/0008).
 * Pure, synchronous, zero-dependency.
 *
 * This module keeps the facts: the {@link CirculationModel} types, {@link computeCirculation}
 * and {@link roomBottlenecks}. The grid and the walking primitives live in `nav-grid.ts`,
 * re-exported from here. The overlay geometry lives in `circulation-overlay.ts`, which this
 * module re-exports as types only, so nothing that imports the facts loads the overlay. Nothing
 * here charges the step meter.
 */

/** Circulation facts for one room, measured from its NEAREST building entrance. */
interface RoomCirculation {
    roomId: string;
    /** Walking distance (mm) from the room's nearest entrance to the room's centre-nearest
     *  free cell, over the clearance-eroded nav grid — one multi-source walk seeded at
     *  every entrance at once. Grid-quantized to `cellSizeMm`; coarse. */
    walkDistanceMm: number;
    /** Narrowest unavoidable clear width (mm) on the widest route from ANY entrance into
     *  the room — a modeled door width, or a furniture pinch. Coarse and grid-quantized. */
    bottleneckClearWidthMm: number;
    /** walkDistance ÷ straight-line (the room's own entrance threshold → room target).
     *  ≥ ~1; 2 dp. */
    detourRatio: number;
    /** The entrance this room's walk is measured from: the nearest one, ties to the
     *  lowest entrance index. **Present only when the plan has more than one entrance**,
     *  so a single-entrance plan keeps the bytes it had (append-only). */
    entranceId?: string;
}
/** A key functional route between two rooms (e.g. kitchen → living). */
interface CirculationRoute {
    fromRoomId: string;
    toRoomId: string;
    walkDistanceMm: number;
    bottleneckClearWidthMm: number;
    detourRatio: number;
}
/** The whole-plan circulation model. Null from {@link computeCirculation} when the
 *  plan has no modeled exterior entrance and no shaft arrives on it (nothing to measure
 *  a walk from). */
interface CirculationModel {
    /** The first entrance in source order. With one entrance it is the door every walk
     *  is measured from; with several, each room carries its own
     *  ({@link RoomCirculation.entranceId}) — its nearest. On a storey with no front door
     *  that a shaft reaches, the entrances are the arriving runs, and this is a run's id. */
    entranceId: string;
    /** Nav-grid cell size (mm) — the quantum every distance is rounded to. */
    cellSizeMm: number;
    /** Body radius (mm) obstacles were inflated by. */
    bodyRadiusMm: number;
    /** One entry per room reachable from any entrance on the walkable grid (source order). */
    rooms: RoomCirculation[];
    /** Key functional routes (kitchen → nearest living/dining, bedroom → nearest bath). */
    routes: CirculationRoute[];
    /**
     * Rooms the modeled doors DO reach from an entrance but the WALKABLE grid does not —
     * furniture and its clearances leave no way in a body fits through, so the room has no
     * `rooms[]` entry. Source order; **present only when non-empty**, so a plan with
     * nothing sealed keeps the summary bytes it had.
     *
     * Without it the absence would be the whole report: a sealed room would simply fall
     * out of `rooms[]` and `W_PATH_TOO_NARROW`, whose domain is that array, would go
     * silent — a plan would get *cleaner* as an obstacle grew. A room
     * with no door path at all is NOT listed here; that is `W_ROOM_UNREACHABLE`'s fact.
     */
    blocked?: BlockedRoom[];
    /**
     * Rooms with no `rooms[]` entry that {@link CirculationModel.blocked} does NOT claim —
     * each with the reason the model could not measure a walk to it. Source order;
     * **present only when non-empty**, so a plan whose every room measures keeps the
     * summary bytes it had.
     *
     * This exists because the ABSENCE was the whole report. A consumer got circulation
     * facts for five of seven rooms and nothing telling it two were missing, and could
     * not tell "this room is fine, we just could not measure it" from "nothing can walk in
     * here". `blocked` cannot carry them:
     * that key means *sealed by furniture*, a real plan defect with a piece to move, and
     * widening it to mean "we did not measure this" would manufacture exactly the false
     * positive its furniture-free control exists to prevent.
     *
     * Together with `rooms[]` and `blocked[]` this is TOTAL: every room in the plan's
     * `rooms[]` appears in exactly one of the three whenever `circulation` is non-null.
     * (A plan with no modeled entrance has no `circulation` at all — nothing to attach a
     * reason to, and `W_NO_ENTRANCE` is the fact.)
     */
    unmeasured?: UnmeasuredRoom[];
}
/**
 * Why one room has no measured walk. A closed set — DIFFERENT facts, not shades of
 * "unknown", and each names the thing a reader would have to change:
 *
 *  - `no_door_route` — the modeled doors do not connect it to the exterior at all, so
 *    there is no walk to measure. `W_ROOM_UNREACHABLE`'s subject; `access.rooms[]`
 *    carries `reachable: false` for the same room.
 *  - `below_grid_resolution` — the room is smaller than one nav-grid cell, so it holds
 *    no cell centre and the grid cannot see it. A resolution limit, not a plan defect;
 *    `W_ROOM_TOO_SMALL`'s subject.
 *  - `other_entrance` — RETIRED, never emitted. It named a room walkable only from an
 *    entrance other than the first, back when every walk was measured from
 *    `entrances[0]`. Every walk is now measured from the room's NEAREST entrance (one
 *    multi-source search), so a room any entrance reaches is measured. Kept in the type
 *    so a consumer's exhaustive `switch` still compiles (append-only).
 *  - `no_threshold` — no doorway of this room ever became a carved opening in the
 *    walkable grid: every threshold across its connectors was refused because something
 *    stands in the run on one side or the other. `garden-house`'s study is the specimen
 *    — its one door opens onto the flank of a stair, whose clearance covers the hall
 *    side of the opening. Not `blocked`, because the obstruction is not furniture and
 *    the message would name the wrong element to move.
 *  - `unreachable` — thresholds exist and no entrance reaches it, and the same plan
 *    with its furniture removed does not reach it either, so furniture is not the cause
 *    and `blocked` would be a fiction.
 */
type UnmeasuredReason = "no_door_route" | "below_grid_resolution" | "other_entrance" | "no_threshold" | "unreachable";
/** One room the circulation model could not measure, and why. */
interface UnmeasuredRoom {
    roomId: string;
    reason: UnmeasuredReason;
}
/** A room no route reaches, and the width of the best way in that does exist. */
interface BlockedRoom {
    roomId: string;
    /**
     * The widest way in, in mm — the largest body that DOES reach the room, measured by
     * {@link CirculationModel.bodyRadiusMm}'s own ruler rather than asserted.
     *
     * A sealed room has no widest-path reading, because the widest path never arrives; the
     * temptation is then to print 0, and 0 is a fabrication whenever a real gap exists. So
     * the number is MEASURED: re-run the same grid with a smaller body and see which one gets there. The rungs are half a cell apart, so the
     * answer is a whole cell of width, and it is monotone in an obstacle's depth for the
     * same reason the reachable reading is — a deeper obstacle can only admit a smaller
     * body.
     *
     * **0 means what it says**: not even a point-sized body finds a gap at this grid's
     * resolution. That is the only case the diagnostic calls a seal.
     */
    widestWayInMm: number;
}

/**
 * The plan's SYMMETRY GROUP and its REPETITION, as facts — `describe(src, { facts:
 * ["symmetry"] })`. Opt-in: nothing here runs unless a caller asks for it.
 *
 * ## The group
 *
 * A plan's symmetry group is its stabiliser in the plane's rectilinear isometry group
 * D4 ⋉ Z² — the group `place` already acts by (`src/algebra/d4.ts`, `src/frame.ts`). A
 * finite non-empty set has no non-trivial translational symmetry, so its stabiliser fixes
 * a point and is conjugate to a subgroup of D4. Every D4 element maps an axis-aligned box
 * to an axis-aligned box, so a symmetry maps the set's box onto itself and fixes the box's
 * centre `c`. The only candidates are therefore the seven non-identity `g_c(p) = c + L(p − c)`,
 * and each is TESTED, never assumed.
 *
 * **The "never a bounding box" law.** The box is used for one thing: to ENUMERATE the
 * candidate centre, which is a necessary condition only. Every reported symmetry is then
 * VERIFIED ON THE SHAPE, by exact equality of the whole labelled record set with its image,
 * and no position anywhere is derived from the box. A shape the box would mislead (an L, a
 * courtyard) is simply one whose candidates fail the test. That is also why `centre` is
 * reported ONLY for a layer with a non-trivial group: there it is the fixed point every
 * verified element shares — a fact of the shape. On a `C1` layer it would be nothing but
 * the box's midpoint, so it is omitted.
 *
 * ## Exactness
 *
 * Everything is compared in DOUBLED, CENTRED coordinates: with `P = 2p` and
 * `2C = min P + max P`, `u = 2P − 2C = 4(p − c)`, where the candidate `g_c` becomes the
 * linear map `u ↦ L·u` — a signed permutation, so integer inputs stay integers and the
 * comparison is EXACT, even when the centre sits on a half (or quarter) millimetre. That
 * holds whenever every coordinate is a multiple of half a millimetre, which is every
 * grid-snapped plan. Otherwise (an
 * oblique host's jamb, an arc centre) the layer is compared at {@link fmt4} precision —
 * the "same bytes" quantum `src/elements/glyph-chirality.ts` uses — applied to the
 * MAGNITUDE so the quantiser commutes with the sign flips `L` makes; there is no tolerance
 * constant of this module's own, and the layer says which case it was (`exact`).
 *
 * ## Layers, each reported on its own
 *
 *  - `shell` — the walls in MAXIMAL-LINE NORMAL FORM (the maximal lines of Stiny's shape
 *    algebra; Krishnamurti 1980): collinear segments of one thickness that overlap or touch
 *    are merged along their carrier line, so how an author split a wall into statements does
 *    not matter. Arcs stay arcs (centre, endpoints, turning sense). Label: the wall
 *    thickness — and ONLY the thickness: a wall's category, material and hatch are not read,
 *    as the equivariance oracle's drawing tier excludes hatch fills (a hatch is laid on page
 *    axes and does not turn with the building).
 *  - `rooms` — each room's floor (a rectangle's or polygon's ring with collinear vertices
 *    removed, a circle's centre and radius), labelled by its `uses` — the room's function,
 *    never its label text. A room with no `uses` clause gets `roomUses`' fallback, the one
 *    `describe().rooms[].uses` reports: its uses classified from its label, or from its id
 *    when it has no label — so two untagged rooms named "Bed 1" and "Kitchen" differ.
 *  - `full` — everything the plan DRAWS as building: the rooms, every opening (a door's
 *    handed choices as the drawing reads them — hinge side and swing, slide side, a sliding
 *    door's track, a panel's face, how far a non-hinged panel is drawn open; see
 *    {@link doorRec}; a window's and a cased opening's jambs and width), the furniture
 *    (footprint, category, the back vector when the catalogue gives the symbol a back, and
 *    the handedness of a HANDED symbol — asked of the drawing itself, `glyph-chirality.ts`'s
 *    predicate, and flipped by a reflection), the vertical runs (footprint, kind, the
 *    direction the frame-carried tail edge gives, a stair's break-line hand), the columns,
 *    floor voids and roof outlines (footprints), the ground surfaces (ring and kind, and a
 *    balcony's railed edges) and the fences (each run's segments, by style). Dimensions are
 *    in no layer: a dimension is annotation about the building, not part of it.
 *
 * A furniture piece is compared on those attributes, not on its drawn marks, so a symbol
 * with more symmetry than its attributes say can only make the answer SMALLER, never
 * larger.
 *
 * ## Repetition
 *
 * Translational runs (the translation part of a frieze group, the way Szalinski reads a
 * CAD program's loops): three or more CONGRUENT rooms — same floor, same `uses`, same
 * furniture laid out the same way, up to a translation — whose positions, sorted by
 * `(y, x)`, have a constant first difference. And alternating MIRROR runs (a terrace: A,
 * mirror-A, A, mirror-A), where each room is the exact reflection of the one before it
 * about an axis-parallel line and the lines are evenly spaced. Runs are cut GREEDILY:
 * scanning in `(y, x)` order, each run is extended as far as its first difference holds and
 * the next run starts after it, so runs are maximal-first and never overlap — five rooms at
 * offsets 0, 1, 2, 4, 6 report `[0, 1, 2]` and not `[2, 4, 6]`.
 *
 * Pure, synchronous, deterministic. Integer arithmetic throughout (BigInt where a cross
 * product could pass 2^53); no trig, no clock, no randomness.
 */

/** The subgroup of D4 a layer's stabiliser is, up to conjugacy. */
type SymmetryGroup = "C1" | "C2" | "C4" | "D1" | "D2" | "D4";
/**
 * A mirror line through the layer's centre, named by the reflection it is:
 *
 *  - `"x"` — the `mirror x` reflection, which negates x: the line is VERTICAL, `x = c.x`;
 *  - `"y"` — `mirror y`, which negates y: the line is HORIZONTAL, `y = c.y`;
 *  - `"diag"` — the line `y − c.y = x − c.x`, top-left to bottom-right on the page (+y down);
 *  - `"antidiag"` — the line `y − c.y = −(x − c.x)`, bottom-left to top-right.
 */
type MirrorAxis = "x" | "y" | "diag" | "antidiag";
/** One group element in `place`'s own normal-form spelling: reflect in x, then turn. */
interface SymmetryElement {
    rotate: 0 | 90 | 180 | 270;
    mirror?: "x";
}
/** One layer's symmetry: the stabiliser of its labelled record set. */
interface LayerSymmetry {
    group: SymmetryGroup;
    /** The one mirror line of a `D1`. */
    axis?: MirrorAxis;
    /** The two mirror lines of a `D2`: `["x","y"]` or `["diag","antidiag"]`. */
    axes?: [MirrorAxis, MirrorAxis];
    /** The fixed point every element turns or reflects about, in plan mm. Absent on a `C1`
     *  layer, where no element fixes a point and it would be only the extent's midpoint. */
    centre?: {
        x: number;
        y: number;
    };
    /** Every element of the group, the identity first, in D4's `R^k·Fx^f` index order. */
    elements: SymmetryElement[];
    /** True when every coordinate was a multiple of half a millimetre and the comparison
     *  was exact; false when it was made at `fmt4` precision. */
    exact: boolean;
}
/** A run of ≥3 congruent rooms at a constant offset. */
interface TranslationRepeat {
    kind: "translate";
    count: number;
    /** The offset from each room to the next, in mm. */
    step: {
        x: number;
        y: number;
    };
    /** The rooms, in run order (ascending `(y, x)`). */
    ids: string[];
}
/** A run of ≥3 rooms, each the mirror image of the one before about an evenly spaced
 *  axis-parallel line (A, mirror-A, A, …). */
interface MirrorRepeat {
    kind: "mirror";
    count: number;
    /** The reflection between neighbours: `"x"` = mirror lines vertical, `"y"` = horizontal. */
    axis: "x" | "y";
    /** The frieze translation: room `i+2` is room `i` moved by this, in mm. */
    step: {
        x: number;
        y: number;
    };
    /** The mirror lines between neighbours (their x for axis `"x"`, their y for `"y"`), mm. */
    lines: number[];
    ids: string[];
}
type Repeat = TranslationRepeat | MirrorRepeat;
/** `describe().symmetry`. A layer is `null` when it holds nothing. */
interface SymmetryFacts {
    layers: {
        shell: LayerSymmetry | null;
        rooms: LayerSymmetry | null;
        full: LayerSymmetry | null;
    };
    repeats: Repeat[];
}

/**
 * SPACE SYNTAX on the access graph — `describe(src, { facts: ["syntax"] })`. Opt-in.
 *
 * Hillier & Hanson, *The Social Logic of Space* (1984), ch. 4: a building's plan is read
 * as its permeability graph — one node per space plus the outside ("the carrier"), one
 * edge per pair of spaces a person can pass between — and a few ratios of that graph's
 * DEPTHS say how integrated or segregated each space is.
 *
 * The graph is the one `describe().access` already resolves (`buildDoorAccessGraph`):
 * nodes are the rooms plus `exterior`, edges are the connectors it counts as joining two
 * spaces (an ambiguous 3+-room connector joins none). It is taken as a SIMPLE graph — two
 * doors between the same pair of spaces are one permeability, not a ring.
 *
 * The SYSTEM is the connected component that holds `exterior`, and `k` is its node count
 * (the carrier included). A room outside it — one no modeled connector reaches from
 * outside — has every metric `null`, never `NaN`. For a room in it:
 *
 *  - `depth` — steps from `exterior`, over every connector (the carrier is the outside, so a
 *    balcony door counts here); `access.rooms[].depthFromEntrance` counts from where a person
 *    arrives instead, and the two agree on a plan with no balcony door and no stair-reached
 *    storey;
 *  - `meanDepth` MD = (Σ over the other k − 1 system nodes of the step distance) / (k − 1);
 *  - `ra` (relative asymmetry) RA = 2(MD − 1) / (k − 2), in [0, 1]; `null` when k ≤ 2;
 *  - `rra` (real relative asymmetry) RRA = RA / D_k, where D_k is the RA of the root of a
 *    k-node DIAMOND — the reference graph Hillier & Hanson normalise by (1984, ch. 4),
 *    and the definition depthmapX uses:
 *
 *      D_k = 2·(k·(log₂((k + 2) / 3) − 1) + 1) / ((k − 1)(k − 2))
 *
 *    `null` when RA is;
 *  - `integration` = 1 / RRA — Hillier & Hanson's integration value, comparable across
 *    systems of different sizes. `null` when RRA is `null`, and when RA is 0 (a space
 *    adjacent to every other one, whose reciprocal is unbounded; `ra: 0` beside it says
 *    which);
 *  - `control` = Σ over its neighbours j of 1 / deg(j).
 *
 * Graph-level: `k`, and `cycleRank` = E − V + C, the first Betti number of the whole
 * simple graph (every room and `exterior`; C counts its components) — Hillier's
 * "ringiness": 0 is a tree, each unit more is one independent ring.
 *
 * Step distances are all-pairs MIN_PLUS on the one path engine (`src/algebra/paths.ts`),
 * unit weights — exact integers. Ratios print through `fmt4`. Pure and deterministic.
 * D_k is the one non-rational step: `Math.log2` of a small rational. V8 computes it with its
 * own fdlibm port, the same bits on every platform, and the result is rounded to 4 decimals
 * before it is reported; an engine whose `log2` differed in the last bit could move a
 * printed digit only on an exact 4-decimal tie.
 */

/** One room's space-syntax metrics; every value `null` when the room is outside the system. */
interface SyntaxRoom {
    id: string;
    depth: number | null;
    meanDepth: number | null;
    ra: number | null;
    rra: number | null;
    integration: number | null;
    control: number | null;
}
/** `describe().syntax`. */
interface SyntaxFacts {
    /** Nodes in the system: `exterior` and every room it reaches. */
    k: number;
    /** E − V + C of the whole simple access graph. */
    cycleRank: number;
    rooms: SyntaxRoom[];
}

/**
 * Contact facts (plan-soundness card PS4.5): which room edges an element written at fixed
 * coordinates lies ON, so `arch impact` can say it stayed while that edge moved.
 *
 * A contact is geometric, read off the resolved shapes and never a bounding box:
 *
 * - an authored wall's straight segment whose centreline is collinear with a rectangular room's
 *   edge line and overlaps it by a positive length (a segment that only meets the edge at a
 *   corner, or a curved segment, is no contact);
 * - a furniture piece whose back edge (the footprint side its quarter-turn puts the back on,
 *   `backEdgeOfDeg`, `src/algebra/d4.ts`) is collinear with and overlaps a room edge.
 *
 * Collinear means equal on the 0.001 mm lattice (ADR 0022) in half-lattice units, sign-symmetric
 * (`keepHalfOf`, the scale the keep residuals use), so 0.001 mm off is no contact. Each value is
 * put on the lattice on its own before the comparison (not the difference rounded once, as a keep
 * residual is, ADR 0033 R6 as amended): a contact is "the same lattice line", not a measured gap.
 * A room edge is one of the four of a rectangular room, named in the resolved plan's frame (`top`
 * is the smaller `y`: the datum as it reads at the plan root, the frame `diffPlans` reads, not as a
 * turned component spells it); a polygon, circle, unplaced or zero-size room has no named edge (it
 * exposes no datum lines either, `src/room-datums.ts`) and so no contact. A derived wall is never
 * measured: it follows its rooms by construction.
 *
 * **Bounds.** Post-resolve and outside the evaluator (no meter there, `src/expr.ts`), so the work
 * is bounded by counts. The room edges are indexed by line (a map keyed by the axis and the line's
 * position) and, on each line, by LENGTH CLASS (`⌊log₂ length⌋` in half-lattice units, at most ~37
 * classes over `MODEL_RANGE_MM`), each class sorted by start once: O(R log R) for R rooms. A probe
 * `[lo, hi]` searches each class whose line it is on: an edge of class `c` (length < 2^(c+1)) can
 * overlap only if it starts after `lo − 2^(c+1)`, so a binary search finds that window and the walk
 * stops at the first start ≥ `hi`. Inside the window the edges that do not overlap start in
 * `[lo − 2^(c+1), lo − 2^c]`, a span shorter than any of them, so for rooms that do not overlap each
 * other each class walks O(1) misses: a probe costs O(log R · classes + its contacts) = O(log² R +
 * its contacts). A long edge on the line (a corridor) costs its own class one search, never a walk
 * over the short ones. Every edge walked is counted, and past {@link MAX_CONTACT_PROBES} in one
 * storey no further contact is recorded (a pile of coincident rooms and walls only):
 * {@link ContactIndex.truncated} then says so, and `describe` prints `contacts_truncated: true`.
 *
 * An element lists at most {@link MAX_CONTACTS_LISTED} contacts, chosen by sorted room id (code-unit
 * order): the rooms are taken whole, in id order, while their contacts fit, so the listed ROOM SET
 * does not depend on the frame the plan is placed in (an edge name does; a room's edges come or go
 * together). A cut is also reported by {@link ContactIndex.truncated}.
 *
 * Pure, synchronous, deterministic (code-unit order, never `localeCompare`).
 */

/** One of a rectangular room's four edges. */
type RoomEdge = "top" | "bottom" | "left" | "right";
/** One contact: the room (its id as `describe()` prints it) and the edge the element lies on. */
interface ContactFact {
    room: string;
    edge: RoomEdge;
}

/**
 * `describe --facts depends` for keeps (ADR 0033; plan-soundness PS4.3b, design §5, R5, R16):
 * `depends.keeps[]`, one row per accepted keep, read from the declarations alone.
 *
 * - **`targets`**: the ids, datums and axis labels as written.
 * - **`constrains`**: the bound names (`let`s, parameters, `for` variables, user functions) the
 *   keep can be moved by. The targets' positions, following each target's `on`, `hostWallId` (a
 *   derived wall's own row included), `axes` and `params` edges of the storey's depends rows
 *   transitively; the `place … at`/arguments of every instance a target sits in; the axis
 *   expressions of an axis it names; the names the keep's own value (`<mm>`, a `stacked` level)
 *   reads; the conditions (`if`, `for`, `while`) around the keep, around each statement the
 *   closure reaches and around each `place` on its instance path, since a `--set` of one of those
 *   can add, remove or re-place a target; and then every name those read through a `let`
 *   chain (`let W = W0 + 50` adds `W0`). Sorted. **`locked: true`** when that set is empty.
 *   Read per element, not per edge (a room sized by `W` constrains every keep on it), and only
 *   through the edges the depends rows record: a position found by search (`flush`) is not one.
 * - **`equations`** (`align`, `equal`: targets − 1; `offset`, `on axis`, `fixed`: 1; `stacked`:
 *   4 × (levels − 1)) and **`bounds`** (`min clear`: 1).
 * - **`implied`**, **`redundant`**, **`conflicts`**: every equality is a difference constraint
 *   `v(x) − v(y) = c` between datum nodes in half-lattice units (the keeps' own scale), entered
 *   into one weighted union-find over the plan. The source's **implications** go in first,
 *   each a relation that holds for every value of every name and survives grid snapping (R5):
 *   a relational room's placement edge (`right-of a gap g` gives `b.left − a.right = g`) and its
 *   leading cross-axis edge (default or `align top|left`); a trailing one (`align bottom|right`),
 *   and the placement edge of `left-of`/`above`, only when the room's own size on that axis is
 *   a literal too (the room's corner is snapped before its size is added); and a straight wall
 *   segment whose two points both write the same edge datum plus the same literal on the line's
 *   coordinate (`(a.right, 0) (a.right, 5000)`). Every literal in it must be a multiple of the
 *   plan's `grid` (an integer when there is none) and on the 0.001 mm lattice, the datum an edge,
 *   never a centre, and the room or wall written with `id=` (an assigned id names nothing a
 *   keep can name, and two of them would share a node). Only statements that always expand are
 *   read: the storey's body and its `zone`s, never a loop, a branch or a component. Then the
 *   keeps, in the order `describe().keeps` lists them; an equality whose value reads a name, or
 *   is off the lattice, is not entered (its `c` is not fixed). An equality whose ends are already
 *   joined with the same `c` is **implied** (`by`: the statements on the spanning-forest path
 *   between them); a keep whose every equality is implied is **redundant**, or
 *   **`redundant_by_weaker`** when a keep on a path is of a weaker grade than it (a hard keep is
 *   never called redundant by an advisory one); one joined with a `c` that differs by more than one
 *   lattice unit **conflicts**, with the path it cannot hold together with and the gap. A
 *   difference of exactly one lattice unit (0.001 mm) is claimed neither way: the evaluator rounds
 *   a residual once, on the difference (R6 as amended), and a literal at a lattice tie can land
 *   either side of it. A `min clear` is redundant by an earlier one on the same room that demands
 *   at least as much, or a later one that demands more (by-weaker by the same grade rule). A
 *   `stacked` keep's nodes are its own (each storey's resolved footprint edge, which is not
 *   snapped the way a datum is), so it is implied only by another `stacked` keep.
 *
 * Per storey (R16): each `levels[]` entry's `depends.keeps` lists that storey's rows; the
 * top-level `depends.keeps` lists every row, `stacked` ones included (they span storeys, so they
 * sit on no one storey's list).
 *
 * Post-resolve and outside the evaluator: nothing is charged to the step meter (no expression
 * is evaluated; there is no meter outside a resolution). Bounded by counts: at most `MAX_KEEPS`
 * × `MAX_KEEP_TARGETS` equalities plus one or two implications per room and one per wall
 * segment, each target's node found by a map lookup; the union-find is near-linear; at most
 * {@link MAX_KEEP_PATHS} implied paths and as many conflict paths are walked (each a
 * breadth-first walk of one component's spanning forest), after which an implied entry has no
 * `by` and the row says `implied_truncated` (a redundant row then says `truncated` instead of
 * `by`), and a conflict is not listed and the row says `conflicts_truncated`; the closure for
 * `constrains` visits each element row once per keep, bounded by `MAX_ELEMENTS`, and each
 * binding once.
 */

/** A redundancy: the statements that make it so, or `truncated` past the path cap. */
interface KeepRedundancy {
    by?: string[];
    truncated?: true;
}
/** One `depends.keeps[]` row. */
interface KeepFact {
    /** The keep as `arch fmt` prints it, without `keep` and the grade. */
    keep: string;
    level?: number;
    targets: string[];
    constrains: string[];
    equations?: number;
    bounds?: number;
    locked?: true;
    /** Equalities of this keep already implied by what came before it; `by_weaker` when the path
     *  runs through a keep of a weaker grade. */
    implied?: {
        equation: string[];
        by?: string[];
        by_weaker?: true;
    }[];
    implied_truncated?: true;
    redundant?: KeepRedundancy;
    /** Every equality implied, at least one through a keep of a weaker grade than this one. */
    redundant_by_weaker?: KeepRedundancy;
    /** Equalities that cannot hold together with what came before: `gap_mm` is this keep's value
     *  less the value the path implies. */
    conflicts?: {
        equation: string[];
        with: string[];
        axis: string;
        gap_mm: number;
    }[];
    conflicts_truncated?: true;
}

/**
 * `describe --facts depends` (plan-soundness card PS4.1): per element, what it is derived
 * from. Opt-in; a summary that does not ask for it is unchanged by a byte.
 *
 * - `on`: the ids the element's resolution read. A relational room's reference room; the
 *   rooms of `between A and B`; the room of `on <room>.<edge>`, `against <room>.<edge>` and
 *   `segment containing <room>.<edge>`; a `facing` target; the room of `in <room> anchor|
 *   centered`, and of `in <room>` on an `against wall` piece with no `side` (the side is
 *   inferred from it); `swing into <room>`; a pairwise wall's rooms; `dim radius|diameter`'s
 *   element; every room whose datum (`r.top|bottom|left|right|cx|cy`, or a compass alias) one
 *   of its expressions or `from <room>.<edge>` reads; and an AUTHORED host or backing wall
 *   (an opening's host, an `against wall` piece's wall, the ring a `roof … overhang` follows).
 * - `axes`: the positioning-axis labels it is placed at (`at axis <label>`, ADR 0028 §5, or `axis.3`),
 *   sorted. Always present, empty when it reads none, like `on` and `params`.
 * - `hostWallId`: the wall it is hosted on or backed onto, authored or derived.
 * - `params`: the bound names its expressions read (a `let`, a module `let`, a component or
 *   function parameter, a `for` variable), and the user functions it calls. Direct reads
 *   only: a `let` that reads another `let` is not followed (shadowing and reassignment make a
 *   static chain ambiguous, and `arch impact` twin-compiles anyway).
 *
 * **A derived wall** (ADR 0028 §3, as amended by PS4.1) has no author-facing id, and
 * `describe()` prints its internal name only in `derived_walls[]`, in `heights.walls[]` and as
 * the `hostWallId` of an element hosted on or backed onto one. So `on` never holds one: the
 * element names it as `hostWallId`, and the rooms that produced it are listed ONCE, in its own
 * row of `depends.derived_walls[]` (keyed by `name` exactly as `heights.walls[]` keys them),
 * never copied into every piece backed onto it.
 *
 * Read from the linked AST (the names as written, in the frame of the statement, then
 * namespaced by the element's instance path exactly as `frame.ts`'s `nsId` does) and from
 * the resolved IR (hosts, derived walls). Post-resolve and outside the evaluator: each
 * statement is walked once (memoised), so the work and the output are linear in the AST, the
 * elements (each lists at most the distinct names and ids its own statement holds, plus one
 * host) and the derived walls times their rooms (a ring's row lists its room set once; the
 * set is computed once per statement). The element count is held by `MAX_ELEMENTS`. No step
 * is charged, because no evaluation happens (there is no meter outside a resolution, see
 * `src/expr.ts`).
 *
 * - `contacts` (PS4.5, `./contacts.ts`): on an authored wall and a furniture piece, the
 *   rectangular rooms' edges it lies ON (a straight segment's centreline, a piece's back edge,
 *   collinear on the lattice and overlapping), less the rooms already in its `on` (those it
 *   follows). Present only when non-empty, so a plan with no contact is unchanged by a byte.
 *   It is what lets `arch impact` report an element written at fixed coordinates as `held`
 *   when a room edge it lay on moves and it does not. A derived wall has none: it follows.
 *
 * `--view` cannot reach it: `describe()` never sees a view, and nothing here reads one.
 * Heights are not dependencies: no element's position reads a height, and a height clause's
 * own names (`height h`, `head hd`, `sill s`) are read only by that element, so they appear
 * in its `params` like any other expression it reads, and nowhere in `on`.
 */

/** One element's dependencies. */
interface DependsEntry {
    id: string;
    kind: string;
    /** Ids it derives from, sorted, no repeats. Never a derived wall's internal name. */
    on: string[];
    /** Bound names its expressions read, sorted, no repeats. */
    params: string[];
    /** Positioning-axis labels it is placed at (`at axis <label>`, `axis.3`), sorted; empty when none. */
    axes: string[];
    /** The wall it is hosted on (a door, window or cased opening, as `access.edges[].hostWallId`)
     *  or backed onto (an `against wall` piece, a roof following a ring), authored or derived:
     *  the one place a derived wall's internal name appears in an element's row. */
    hostWallId?: string;
    /** The room edges an authored wall or a furniture piece lies on (`./contacts.ts`), less the
     *  rooms in `on`, sorted by room then edge; absent when it lies on none. */
    contacts?: ContactFact[];
}
/** One derived wall's dependencies (`name` as in `derived_walls[]` and `heights.walls[]`). */
interface DerivedWallDepends {
    name: string;
    /** The rooms it is derived from, and an authored wall that took a span over from it. */
    on: string[];
    /** The names its thickness expression reads. */
    params: string[];
}
/** `describe().depends`: present only when requested (`facts: ["depends"]`). */
interface DependsFacts {
    /** Every element of the storey (but the `walls from rooms` statement itself), by id. */
    elements: DependsEntry[];
    /** Every wall `walls from rooms` derived on the storey, by name. */
    derived_walls: DerivedWallDepends[];
    /** Present (true) only when a contact was left out of some row: the storey's contact search
     *  ran past its probe budget, or an element touched more than 64 room edges (`./contacts.ts`). */
    contacts_truncated?: true;
    /** The plan's keeps as static facts (`./keep-facts.ts`), present only when it declares one:
     *  every keep on the top-level object, a storey's own on each `levels[]` entry. */
    keeps?: KeepFact[];
}

/**
 * The orientation layer: the `site` block's derived direction NAMES, and the one
 * page→compass conversion every consumer of a facing reads.
 *
 * **What this is not.** There is no sun model here, no sky model, no latitude, no date,
 * no solar-hour count, no shadow, no daylight factor and no irradiance. Not one number
 * in this module is a physical quantity. Everything it derives is a NAME for one of the
 * four compass letters the plan already reports, produced by a total function of two
 * closed vocabularies ({@link import("./ast.js").COMPASS_DIRECTIONS} and
 * {@link import("./ast.js").HEMISPHERES}) — four table lookups and one negation. It is
 * exactly as much of a sun model as a north arrow is a compass: a labelling convention,
 * not a measurement.
 *
 * **The honesty clause, which every surface that emits these names repeats.**
 * `equator_side` / `sunrise_side` / `sunset_side` are a DRAFTING HEURISTIC, not a
 * measured daylight outcome. "Habitable rooms want the equator-facing aspect" is a rule
 * of thumb draughtsmen use; a south window in Reykjavík and one in Singapore are not the
 * same daylight, and this layer will never say they are. The names are spelled `_side`
 * rather than `_sun` precisely so a reader — or a model translating a brief — has to make
 * that step explicitly, in the open, where it can be disagreed with.
 *
 * Pure, synchronous, deterministic, zero-dependency; no trigonometry beyond the single
 * `Math.floor` in {@link northQuarterTurns} (which lives in `src/algebra/d4.ts` with the
 * rest of the four-direction arithmetic, is re-exported by `describe.ts`, and is passed in
 * here as `turns`).
 *
 * `windowFacingPage` probes the window's own wall.
 */

/** A TRUE compass facing, the spelling every machine surface uses. */
type CompassLetter = "N" | "S" | "E" | "W";
/** The four letters in CLOCKWISE order from the top — the index space `toCompass` turns in.
 *  A copy of D4's `LETTERS_CW` (`src/algebra/d4.ts`), so a consumer holding this array
 *  cannot reach the group's own table. */
declare const FACINGS: readonly CompassLetter[];
/** Source spells a WORD, every machine surface keeps the LETTER. The one mapping, applied
 *  at the IR→facts boundary so nothing downstream ever sees a word. */
declare function compassLetter(word: CompassWord): CompassLetter;
/** The opposite letter — the half-turn's action on a direction, no arithmetic on strings. */
declare function oppositeLetter(l: CompassLetter): CompassLetter;
/** The equator-facing side: `"S"` in the northern hemisphere, `"N"` in the southern. The
 *  only place `hemisphere` is read, and the only thing it decides. */
declare function equatorSide(hemisphere: Hemisphere): CompassLetter;
/**
 * The names a `site` block licenses, all compass letters. Present on
 * `describe().site` only when the plan declares `site`.
 *
 * `sunrise_side` is `"E"` and `sunset_side` is `"W"` in BOTH hemispheres — the sun rises
 * in the east everywhere, which is why neither reads `hemisphere`. See the module note
 * on what these names do and do not claim.
 */
interface SiteFacts {
    /** The compass direction the street frontage faces (as declared, as a letter). */
    street: CompassLetter;
    /** The opposite of {@link street} — the garden/rear aspect. */
    back: CompassLetter;
    /** The equator-facing side (`S` northern hemisphere, `N` southern). A drafting
     *  heuristic for "the good aspect", never a measured daylight outcome. */
    equator_side: CompassLetter;
    /** `"E"`, in both hemispheres. */
    sunrise_side: CompassLetter;
    /** `"W"`, in both hemispheres. */
    sunset_side: CompassLetter;
    /** The declared (or defaulted) hemisphere, echoed so a reader can check the derivation. */
    hemisphere: Hemisphere;
    /**
     * The LOT's area in m², 2 dp — the EXACT shoelace of the declared `boundary` ring,
     * never its bounding box. Present only when the plan declares a boundary, so a `site`
     * with only `street`/`hemisphere` describes byte-identically to before.
     */
    lot_area_m2?: number;
    /** The lot's extent, as top-left + size. A convenience for framing a viewport; every
     *  measurement above comes from the ring itself. */
    lot_bbox?: {
        x: number;
        y: number;
        w: number;
        h: number;
    };
}
/** The five names, derived in closed form from `street` + `hemisphere`. Total: every
 *  legal input produces every field, so no consumer has to handle a missing name. */
declare function deriveSite(site: Pick<SiteNode, "street" | "hemisphere">): SiteFacts;
/**
 * `describe().lot`: the lot facts of a `site` that writes a `boundary` and no `street` (RM-D144).
 * `describe().site` is a {@link SiteFacts}, whose names a site with no `street` cannot give, so it
 * is absent there and the two lot keys it would carry stand on their own, with the same meaning.
 */
interface SiteLotFacts {
    /** As {@link SiteFacts.lot_area_m2}. */
    lot_area_m2: number;
    /** As {@link SiteFacts.lot_bbox}. */
    lot_bbox: {
        x: number;
        y: number;
        w: number;
        h: number;
    };
}
/** The derived names an intent may assert INSTEAD of a bare letter, in schema order.
 *  Every one of them resolves through {@link SiteFacts}, so this list is exactly the
 *  {@link SiteFacts} keys that hold a letter. */
declare const SYMBOLIC_FACINGS: readonly ["street", "back", "equator_side", "sunrise_side", "sunset_side"];
type SymbolicFacing = (typeof SYMBOLIC_FACINGS)[number];
/** Resolve a symbolic facing to the letter this plan's site gives it. */
declare function resolveSymbolicFacing(name: SymbolicFacing, facts: SiteFacts): CompassLetter;
/**
 * Turn a PAGE-relative facing into a true COMPASS facing, given the plan's north as
 * clockwise quarter-turns from the page top (`northQuarterTurns`, `src/algebra/d4.ts`).
 *
 * Compass north sits `turns` quarter-turns clockwise of the page's top, so a page
 * direction that is `i` quarter-turns clockwise of the top is `i - turns` quarter-turns
 * clockwise of NORTH. Hence `north right` (turns = 1) makes a page-EAST window face
 * compass `"N"`, and a page-NORTH one face `"W"`.
 */
declare function toCompass(pageFacing: CompassLetter, turns: 0 | 1 | 2 | 3): CompassLetter;
/**
 * The **page-relative** direction a window's wall faces (its outward normal) — `"N"`
 * means "toward the top of the drawing", not (yet) compass north; the caller turns it by
 * the plan's `north` via {@link toCompass}. Pure and deterministic; +y is DOWN.
 *
 * - **With a host room** (the common case): facing is which of the room's four edges the
 *   window point `at` lies closest to — top → `"N"`, bottom → `"S"`, left → `"W"`, right →
 *   `"E"`. Ties (a corner window equidistant from two edges) resolve to the horizontal
 *   edge first (`N`/`S`), then to `N`/`W` — a fixed, documented order so output is stable.
 * - **Without a rectangular host room** — either none was found, or the host is a POLYGON
 *   or CIRCLE room, whose bounding box would answer for an edge the window is not on —
 *   the outward side is found by **probing the window's own wall**: sample one wall
 *   thickness off each face of the host segment and take the side no room occupies. That
 *   is exact at any wall angle (the probe walks the segment's own tangent, so an `arc`
 *   wall is probed along its true normal, not its chord's) and it is the only rule that
 *   is correct for a COURTYARD, where the plan's centre lies outside the building.
 * - **Tie-break, when the probe cannot decide** — rooms on BOTH sides (an interior window,
 *   whose compass facing is not a meaningful fact anyway) or on NEITHER (a free-standing
 *   wall): fall back to the historical rule — the host segment's orientation for the axis,
 *   and the half of the plan the window sits in relative to `planCenter`. `facing` is a
 *   required field, so it cannot be dropped. This is the ONLY thing `planCenter` is for.
 */
declare function windowFacingPage(at: Point, room: RoomBox | null, host: RWindow["host"], planCenter: Point, rooms: ReadonlyMap<string, RoomBox>): CompassLetter;
/**
 * The centre of the union of a plan's room rectangles — the only thing the room-less
 * window fallback in {@link windowFacingPage} needs, computed the same way for
 * `describe()` and for lint so the two can never disagree about which way a window looks.
 */
declare function planCenterOfRooms(roomRects: Map<string, RoomBox>): Point;

/**
 * `describe --facts clearances` (plan-soundness PS2.72): what each clearance rule measured, per
 * storey, so a reviewer can check a warning, or its absence, from the CLI instead of re-measuring
 * the resolved geometry in a script.
 *
 * Every figure is read through the measure the rule itself calls, on a context built as `lint()`
 * builds it ({@link lintStoreys}, {@link buildLintContext}, the default ruleset): a WC's sides
 * ({@link measureWcSides}, `W_WC_SIDE_CLEARANCE`), a tall unit's, a low unit's and a hob's cover of
 * a window ({@link windowCover}, {@link lowUnitCover}, {@link pieceHobCover},
 * `W_FURNITURE_OVER_WINDOW`, `W_HOB_UNDER_WINDOW`),
 * a hob's nearest tall unit ({@link hobSideGap}, `W_HOB_FRIDGE_GAP`), a doorway's approach
 * ({@link blockedApproach}, {@link openingBlock}, `W_DOORWAY_BLOCKED`) and clear width (the access
 * graph's edge, `W_PATH_TOO_NARROW`), and a stair's landings and run ({@link storeyStairs},
 * {@link minimumRun}, `W_STAIR_NO_LANDING`, `W_STAIR_TOO_STEEP`). Nothing is re-derived: a figure
 * here and the one a message quotes come from one function. Lengths are whole millimetres, rounded
 * as the messages round them ({@link mm}). Reads only; `lint()` never sees it.
 */

/** What a measure met: a piece (its id), a wall (its id) or a door's swing (the door's id). */
type ClearanceObstacle = {
    kind: "furniture";
    id: string;
} | {
    kind: "wall";
    id: string;
} | {
    kind: "swing";
    id: string;
};
/** One side of a WC: its centreline to what stands beside it, measured up to the figure. */
interface WcSideFact {
    /** Centreline to the obstacle (the figure when nothing stands within it). */
    centreline_mm: number;
    /** What stands there, or `null` when the side is clear to the figure. */
    by: ClearanceObstacle | null;
}
/** A WC as `W_WC_SIDE_CLEARANCE` measured it. */
interface WcFact {
    id: string;
    room?: string;
    need_mm: number;
    /** Both sides, or `null` when the pan is not measured: wide enough to clear the figure by
     *  itself (`"wide"`) or with a curved wall near a side (`"curved-wall"`). */
    sides: [WcSideFact, WcSideFact] | null;
    unmeasured?: "wide" | "curved-wall";
}
/** A window a piece's footprint stands in front of: the band the window's span makes within
 *  `fixtureWallTolMm` of its host's centreline, and the part of it the footprint covers. */
interface WindowCoverFact {
    window: string;
    window_width_mm: number;
    /** The length of the window's span the footprint covers. */
    covered_mm: number;
    /** How deep across the host the covered part reaches into the band. */
    across_mm: number;
}
/** A tall unit as `W_FURNITURE_OVER_WINDOW` measured it: one row per window it covers. */
interface TallUnitFact {
    id: string;
    category: string;
    room?: string;
    windows: WindowCoverFact[];
}
/** A low unit against a floor-length window, as `W_FURNITURE_OVER_WINDOW` measured it. */
type LowUnitFact = TallUnitFact;
/** A window a cooking surface covers, and whether it stands against that window's host. */
interface HobWindowFact extends WindowCoverFact {
    /** The side nearest the host of the piece the hob is in (an island's footprint, not its plate),
     *  past the host's face (0 when on or into it). */
    off_face_mm: number;
    /** Covered and against the host: `W_HOB_UNDER_WINDOW` reads it as under the window. */
    under: boolean;
}
/** A cooking surface as `W_HOB_UNDER_WINDOW` and `W_HOB_FRIDGE_GAP` measured it: a `stove`'s footprint, or
 *  the hob plate a long `island` draws, where it draws it (`category` is then `island`). */
interface HobFact {
    id: string;
    category: string;
    room?: string;
    windows: HobWindowFact[];
    /** The nearest tall unit inside either side's landing strip (`hobLandingMm` deep), or `null`. */
    tall_unit_gap: {
        id: string;
        gap_mm: number;
        need_mm: number;
    } | null;
}
/** A doorway's approach as `W_DOORWAY_BLOCKED` measured it, on each side of the wall. */
interface ApproachFact {
    need_mm: number;
    /** The first piece standing in the landing and the clear depth it leaves from the wall's
     *  face, or `null` when no piece stands in it. A cased opening wider than a doorway is read by
     *  its clear stretch instead ({@link DoorwayFact.stretch}). */
    blocked_by: {
        id: string;
        clear_mm: number;
    } | null;
}
/** A door or cased opening: its widths and its approach. */
interface DoorwayFact {
    id: string;
    kind: "door" | "opening";
    door_kind?: string;
    width_mm: number;
    /** The clear width the access graph carries (a door's active leaf less the leaf-and-stop
     *  allowance; an opening's full width): what `W_PATH_TOO_NARROW` weighs. Absent when the
     *  connector joins no two spaces. */
    clear_width_mm?: number;
    /** `null` when the approach is not measured: a vehicle door (`"garage"`), or no straight
     *  orthogonal host (`"host"`). */
    approach: ApproachFact | null;
    unmeasured?: "garage" | "host";
    /** A cased opening wider than a doorway ({@link DOORWAY_WIDTH_MM}): the longest stretch of its
     *  span the pieces in its approach leave clear, against the doorway width it needs. */
    stretch?: {
        clear_mm: number;
        need_mm: number;
        pieces: string[];
    };
}
/**
 * One end of a flight this storey owes a landing, or a landing between a block stair's flights
 * (`turn`), as `W_STAIR_NO_LANDING` measured it. Ends come first, then one `turn` per landing in
 * climbing order, for its shorter leg, on the stop the climb is read on: not on a stop coming down
 * to which the same block rises from below.
 */
interface LandingFact {
    end: "foot" | "head" | "turn";
    need_mm: number;
    /** How deep the floor stands clear past the step, up to the figure (`null`: not measured,
     *  a curved wall near it). */
    clear_mm: number | null;
    /** What cuts it short: a wall, a void, no floor, another piece of the same block stair, or the
     *  landing's own far edge; `null` when clear to the figure. */
    by: {
        kind: "wall";
        id: string;
    } | {
        kind: "void";
        id: string;
    } | {
        kind: "no-floor";
    } | {
        kind: "own-piece";
    } | {
        kind: "landing-end";
    } | null;
}
/** A stair: its run against the storey it climbs, and its landings. */
interface StairFact {
    id: string;
    dir: "up" | "down";
    width_mm: number;
    /** The run along its flight; on a block stair, the sum of its flights. */
    run_mm: number;
    /** The shortest run the storey height needs (`W_STAIR_TOO_STEEP`), one going less per landing
     *  of a block stair, on a `dir up` flight of a plan that authors its heights; absent otherwise. */
    min_run_mm?: number;
    landings: LandingFact[];
}
/** One storey's clearance measures. `stairs` is `null` past the stair rules' work budget. */
interface ClearanceFacts {
    wcs: WcFact[];
    tall_units: TallUnitFact[];
    /** The pieces standing against a floor-length window. Present only when there is one, so a plan
     *  with no such window reads as it always did. */
    low_units?: LowUnitFact[];
    hobs: HobFact[];
    doorways: DoorwayFact[];
    stairs: StairFact[] | null;
}

/**
 * `describe --facts quantities` and `arch takeoff`: the geometric quantities of one storey, as an
 * estimator reads them. Geometry only, never a claim: every figure is a length, an area or a count
 * measured from the shapes, and its convention is in its field name (`_centreline_`, `_face_`,
 * `_net_`, `_before_openings_`). The definitions are `docs/analysis.md` § Quantities; in short:
 *
 * - `length_centreline_mm`: the sum of a wall's segment lengths along its centreline (an arc by
 *   its arc length; a closed run includes its closing segment).
 * - `length_face_mm`: the length of the OUTLINE of the storey's wall solid: the union of every
 *   wall's band (`wallBand()`, the solid the drawing draws before openings are cut: faces at ±
 *   half the thickness, square caps at a free end, mitred joints, true arcs). Both sides of a wall
 *   count, an exposed end cap counts, and a stretch of face inside another wall's solid (a
 *   partition's end in an exterior wall, the overlap of two caps at a corner) does not. Openings
 *   do not shorten a face. Each piece of the outline is credited to the wall whose band edge it
 *   lies on; where two walls' edges coincide, to the wall first in `ir.walls` (source) order.
 * - `perimeter_centreline_mm`: the room's own shape's perimeter (a rectangle, a polygon's ring, a
 *   circle's circumference). `perimeter_net_mm`: the perimeter of the room's NET floor, the room
 *   less every wall band (ADR 0027's region), so a wall on the edge moves it to the wall's face.
 * - `face_area_before_openings_m2`: per wall, its face length times its own height; reported only
 *   when the plan authors a height (`ResolvedPlan._heightsAuthored`).
 * - `floor_area_with_waste_m2`: the storey's net floor area times `1 + waste/100`, only when the
 *   caller passes a waste percentage. Never a default.
 *
 * Exact or omitted, as net area is (ADR 0027 §2): the outline is measured by the boundary walk of
 * `net-area.ts` ({@link regionBoundary}), every crossing in closed form, no sampling and no bounding
 * box in a figure. Past {@link MAX_FACE_CURVES} band edges, or {@link MAX_NET_PROBE_WORK} counted
 * probe work, a storey's face lengths are omitted with a reason; a room's net perimeter past the
 * per-room caps is omitted (its key absent). Both are charged to the storey's net-area total
 * (`MAX_NET_PLAN_WORK`, `net-area-memo.ts`) after every room's area, the faces last; past it a
 * perimeter is omitted and the faces read `faces_omitted: "plan-budget"` (RM1.3d). Pure,
 * synchronous, deterministic; reads only.
 */

/** One wall category on a storey. */
interface WallQuantity {
    category: string;
    /** How many wall statements (or derived runs) of this category stand on the storey. */
    count: number;
    /** Sum of centreline lengths, whole mm. */
    length_centreline_mm: number;
    /** Length of the wall solid's exposed outline credited to this category, whole mm. Absent when
     *  the storey's faces are omitted ({@link QuantityFacts.faces_omitted}). */
    length_face_mm?: number;
    /** Σ face length × the wall's own height, m², openings not deducted. Present only when the plan
     *  authors a height, and the faces are measured. */
    face_area_before_openings_m2?: number;
}
/** One room's perimeters. */
interface RoomQuantity {
    id: string;
    /** The room's own shape's perimeter, whole mm. */
    perimeter_centreline_mm: number;
    /** The perimeter of its net floor (the room less every wall band), whole mm; absent when omitted. */
    perimeter_net_mm?: number;
    /** The room's net area, as `rooms[].net_area_m2` reports it; absent when omitted. */
    area_net_m2?: number;
}
/** Doors of one kind and one width. */
interface DoorQuantity {
    kind: string;
    width_mm: number;
    count: number;
}
/** Windows of one width. */
interface WindowQuantity {
    width_mm: number;
    count: number;
}
/** One storey's quantities (`describe().quantities`, and each `levels[].quantities`). */
interface QuantityFacts {
    /** Per wall category, sorted by category name. */
    walls: WallQuantity[];
    /** Why no `length_face_mm` is reported on this storey; absent when the faces are measured. */
    faces_omitted?: "too-many-edges" | "too-much-work" | "plan-budget";
    /** Per room, in source order. */
    rooms: RoomQuantity[];
    /** `totals.net_floor_area_m2`; absent when that is. */
    floor_area_net_m2?: number;
    /** The waste percentage the caller passed; absent when none was. */
    waste_pct?: number;
    /** `floor_area_net_m2 × (1 + waste_pct / 100)`, rounded to 2 dp; only with a waste percentage. */
    floor_area_with_waste_m2?: number;
    /** Per door kind and width, sorted by kind, then width. */
    doors: DoorQuantity[];
    /** Per window width, ascending. */
    windows: WindowQuantity[];
}

/**
 * `describe --facts stairs` (borrow plan BW13, issue #1106): the treads and risers each stair on a
 * storey draws, and the riser they climb the storey on, so a downstream reader (a section tool, a
 * stair check) reads them instead of recounting the drawing.
 *
 * Nothing is re-derived. Each count is the function the drawing's count is: a flight's treads are
 * {@link drawnTreads} ({@link import("../elements/vertical-glyphs.js").treadCount} of its run, the
 * glyph's own count and the one the 3D preview builds on), a winder landing's risers are
 * {@link landingRisers} (the lines {@link import("../vertical.js").winderTreads} draws across it, the
 * ones the 3D preview cuts its tapered steps on), and the stair's risers are {@link drawnRisers}, the
 * count `W_STAIR_RISER_TOO_HIGH` judges. The riser is that rule's figure too: the storey height over
 * those risers, on a `dir up` stair of a storey whose plan authors heights, the only stairs the rule
 * reads. A winder's going on the walking line is the arc {@link walkingLineArc} that
 * `W_STAIR_TOO_STEEP` credits a winder landing with, over its winders.
 *
 * `W_STAIR_TOO_STEEP` judges a run against the shortest run that climbs the storey, never the
 * treads drawn, so its verdict and these counts can disagree: a 2900 mm flight up a 2700 mm storey
 * passes it and draws 10 treads, 11 risers of about 245 mm.
 *
 * Reads only; `lint()` never sees it, and it charges nothing to the step meter: a few integer sums
 * per stair, and at most `MAX_WINDERS - 1` lines per landing.
 */

/** One flight of a stair, in climbing order. */
interface StairStepFlight {
    /** The tread divisions the plan draws on it: one per 280 mm of its run, rounded, at least two. */
    treads: number;
    /** Its risers: one per tread, and one at its head, onto the landing or the floor above. */
    risers: number;
}
/** One landing between a block stair's flights, in climbing order. */
interface StairStepLanding {
    /** The tapered steps it is divided into (`landing … winders <n>`); absent on a level landing. */
    winders?: number;
    /** The risers drawn across it: n − 1 on a landing of n winders, 0 on a level landing. The riser
     *  up onto it is the head riser of the flight before it. */
    risers: number;
    /** A winder's going on the walking line, the quarter arc of radius `width / 2` round the inner
     *  corner, over its winders (mm, at 0.001 mm). Present only where winder lines are drawn. */
    walking_line_going_mm?: number;
}
/** One stair on a storey: the treads and risers its drawing climbs on. */
interface StairStepFact {
    id: string;
    dir: VerticalDir;
    /** Every flight's treads, summed. */
    treads: number;
    /** Every riser the stair draws: each flight's, and those drawn across its winder landings. */
    risers: number;
    /** The storey height over {@link risers} (mm, at 0.001 mm): the riser `W_STAIR_RISER_TOO_HIGH`
     *  judges, equal on every flight. Only on a `dir up` stair of a plan that authors its heights:
     *  a `dir down` stop is the flight from the storey below, reported on the storey it climbs from. */
    riser_mm?: number;
    /** Each flight in climbing order; one on a straight stair. */
    flights: StairStepFlight[];
    /** Each landing between flights in climbing order; none on a straight stair. */
    landings: StairStepLanding[];
}

interface RoomSummary {
    id: string;
    label?: string;
    /** Declared or inferred function(s) of the room (e.g. `["living","kitchen"]`). */
    uses: string[];
    /** Canonical RPLAN-style room category derived from {@link uses}. */
    room_type: string;
    /**
     * Floor area in square metres, rounded to 2 decimals — measured on the room's own shape,
     * which is drawn on wall CENTRELINES, so it runs to the middle of every wall round it.
     */
    area_m2: number;
    /**
     * NET internal area in square metres, rounded to 2 decimals: the room's shape less every
     * part of it a wall's solid covers (each wall's band as drawn, before openings: its
     * faces, caps, mitres and arcs). A wall on the edge takes half of itself out of the room;
     * a wall standing on the floor takes what it stands on. Always `<= area_m2`; equal to it
     * when no wall touches the room. Computed exactly in closed form, or OMITTED (absent)
     * when it cannot be — and then {@link totals}`.net_floor_area_m2` is absent too. The rule:
     * `docs/adr/0027-net-internal-area.md`. Appended beside {@link area_m2}, which is unchanged.
     */
    net_area_m2?: number;
    bbox: BBox;
    /**
     * The room's FLOOR as a closed ring: a rectangle's four corners clockwise from
     * top-left, or — for a `room polygon` — its authored vertices in source order.
     * This, not `bbox`, is the room's actual shape; `bbox` is the vertex extent.
     */
    floor_polygon: {
        x: number;
        y: number;
    }[];
    /**
     * A CIRCULAR room's exact centre + radius, present only for `room … circle`.
     * Such a room reports this INSTEAD of a 48-vertex ring: the tessellation is an
     * implementation detail of the grid layer, so `floor_polygon` is `[]` here and
     * `area_m2` is the exact πR². Append-only, like the rest of the summary.
     */
    floor_circle?: {
        cx: number;
        cy: number;
        r: number;
    };
    /**
     * A `room polygon` ring's CURVED edges (`arc` in the ring), present only when it has one:
     * each from one vertex of `floor_polygon` to the next (the last back to the first), about
     * `center` at radius `r`, `sweep` its signed angle in radians (`+` clockwise on the sheet).
     * `floor_polygon` stays the authored vertices, so no fact here is a chord, and `area_m2`
     * is exact (each arc's circular segment, in closed form). Append-only.
     */
    floor_arcs?: FloorArcSummary[];
    /** Ids of rooms whose edges touch this one (within the adjacency tolerance). */
    adjacent: string[];
    /** The `place`d instance this room was drawn inside; absent at plan level. */
    instance?: string;
    /** The component {@link RoomSummary.instance} was made from. */
    component?: string;
}
/** One curved edge of a room's floor ring ({@link RoomSummary.floor_arcs}). */
interface FloorArcSummary {
    from: {
        x: number;
        y: number;
    };
    to: {
        x: number;
        y: number;
    };
    center: {
        x: number;
        y: number;
    };
    r: number;
    /** Signed swept angle in radians: `+` clockwise on the sheet, `−` counter-clockwise. */
    sweep: number;
}
interface DoorSummary {
    id: string;
    /** The `place`d instance this door was drawn inside; absent at plan level. */
    instance?: string;
    /**
     * The one or two spaces this door connects: room ids, and/or the literal
     * `"exterior"` when the door sits on an outer wall with open space on one side.
     * Read off the host wall: the space one wall thickness either side of its centreline.
     */
    between: string[];
    /** Every room the door's clear span covers on one face of its host wall, when that is
     *  more than one — a partition runs into the doorway. Absent otherwise
     *  (`AccessEdge.straddles`). */
    straddles?: string[];
    width: number;
    /**
     * How a relational opening was placed, as written (ADR 0028 §5): `between a and b at 800
     * from end`, `on r.top`. Never the internal name of a derived host. Present only on a
     * relational opening, so every other payload is byte-identical.
     */
    relation?: string;
    /**
     * The door's kind — emitted **only when it is not the default `hinged`**,
     * so every payload written before kinds existed is byte-identical.
     *
     * It is here because a kind is a SEMANTIC fact, not a drawing one: it decides
     * whether a swing arc exists at all (so which clearance rules can fire), and an
     * agent that has just authored a pocket door has no other way to verify it did.
     * `slide` and `open` are deliberately NOT here — the first is a drafting handedness
     * and the second is purely how far the panel is drawn.
     */
    kind?: DoorKind;
    /**
     * Top of the doorway above this storey's floor, in mm (the vertical datum).
     *
     * Present **only when the plan authored a height clause somewhere** — see
     * {@link SceneSummary.heights}. A door's sill is the floor by definition, so there is no
     * `sill` here to pair with it.
     */
    head?: number;
    /**
     * Where a `between` door landed: the centre of its span on its host wall's centreline, in plan
     * mm, the point `door at (x,y)` would name. Read off the resolved position, so it answers what
     * `from start` counted from (the shared run, not the room). Present only on a door placed
     * `between`, whose position cannot be read off one room's edge, so every other row is byte-identical.
     */
    centreline_at?: Point;
}
interface WindowSummary {
    id: string;
    /** The room this window serves, or `null` if it sits on no room edge. */
    room: string | null;
    width: number;
    /**
     * How a relational opening was placed, as written (ADR 0028 §5): `between a and b at 800
     * from end`, `on r.top`. Never the internal name of a derived host. Present only on a
     * relational opening, so every other payload is byte-identical.
     */
    relation?: string;
    /** The window on the other wall of a corner, on a window placed `at corner`. Each row keeps its
     *  own wall, `width` and `facing`: a window faces one way. */
    corner_with?: string;
    /**
     * The window's kind, emitted **only when one was written**, so a kind-free window's row is
     * byte-identical. A semantic fact, like a door's: it says whether the window opens and how. The
     * hinge side is not here, as a door's is not: it is a drafting handedness.
     */
    kind?: WindowKind;
    /**
     * **True compass** direction the window's wall faces (the outward normal of its host
     * wall segment), read against the plan's declared `north`.
     *
     * It is computed in two steps. First the PAGE-relative direction: ArchLang geometry is
     * rectilinear and +y is DOWN, so a window on a room's TOP edge points at the top of the
     * page, its bottom edge at the bottom, and so on — when the window has a rectangular
     * host {@link WindowSummary.room} that is whichever of the room's four edges it sits
     * closest to, and otherwise it is the outward face of the host wall segment, found by
     * probing one wall thickness off each of its two faces and taking the side with no room
     * on it (see `windowFacingPage`, `src/site.ts`). Second, that direction is turned
     * by the plan's `north` setting (see {@link northQuarterTurns}): under the default
     * `north up` the page's top IS compass north and the two coincide, but under
     * `north right` compass north points at the page's RIGHT edge, so a right-edge window
     * faces `"N"` and a top-edge one faces `"W"`.
     *
     * Always one of the four; pure and deterministic. This is the direction an intent
     * `windows.facing` assertion is checked against. When the two differ, the page-relative
     * answer is still available as {@link WindowSummary.facingPage}.
     */
    facing: "N" | "S" | "E" | "W";
    /**
     * The PAGE-relative direction the window's wall faces — `"N"` = toward the top of the
     * drawing — before the plan's `north` is applied.
     *
     * Present **only** when the declared `north` actually turns the compass answer (i.e.
     * {@link northQuarterTurns} is non-zero), so a plan on the default `north up` — where
     * this would always equal {@link WindowSummary.facing} — has a byte-identical summary
     * to before. Append-only.
     */
    facingPage?: "N" | "S" | "E" | "W";
    /** Bottom of the glazing above this storey's floor, in mm. Present only when
     *  the plan authored a height clause somewhere — see {@link SceneSummary.heights}. */
    sill?: number;
    /** Top of the glazing above this storey's floor, in mm. Same gating. */
    head?: number;
}
interface OpeningSummary {
    id: string;
    /** The one or two spaces this cased opening connects (room ids and/or `"exterior"`). */
    between: string[];
    /** As {@link DoorSummary.straddles}: rooms one face of the opening spans, when more than one. */
    straddles?: string[];
    width: number;
    /**
     * How a relational opening was placed, as written (ADR 0028 §5): `between a and b at 800
     * from end`, `on r.top`. Never the internal name of a derived host. Present only on a
     * relational opening, so every other payload is byte-identical.
     */
    relation?: string;
    /** Top of the cased opening above this storey's floor, in mm — by default the
     *  host wall's own height. Present only when the plan authored a height somewhere. */
    head?: number;
    /** As {@link DoorSummary.centreline_at}: only on a cased opening placed `between`. */
    centreline_at?: Point;
}
/**
 * The **vertical datum** of one storey — `describe().heights`.
 *
 * ## Why it is here at all, and why it is gated
 *
 * ArchLang draws a horizontal cut, so heights change nothing in the drawing: a plan with a
 * `height` on every wall renders byte-for-byte identically to the same plan without them.
 * They are FACTS, for the consumers a drawing cannot serve — a 2.5D occupancy slice at a
 * sensor height, a section, an extruded preview — and for an agent that has just authored
 * a 2200 mm parapet and has no other way to confirm it landed.
 *
 * The block is present **only when the source authored at least one `height`, `sill` or
 * `head` clause**, anywhere in the plan: a wall, a storey, an opening, an imported module —
 * or a `slab`, a `clear`, a `datum level` or a site's `ground`, which open this block and
 * nothing else. That is the `doors[].kind` rule (present only when it is not the default) applied to a
 * whole block, and it is what makes the byte-identity law total — every plan written
 * before this layer existed describes exactly as it did.
 *
 * ## Why the walls are here rather than on a `walls[]` array
 *
 * `describe()` has never reported walls as objects; a room is a space and a wall is the
 * fabric between spaces, and the summary is about spaces. Rather than mint a whole new
 * top-level array to carry one number each, the heights that have nowhere else to live sit
 * here. The opening heights do have somewhere else to live — `doors[]`, `windows[]`,
 * `openings[]` — and are reported there, beside the width they belong with.
 */
interface WallStatusFacts {
    /** How many walls of the storey have each status (every status listed, zeros included). */
    counts: Record<WallStatus, number>;
    /** Every wall of the storey as drawn, in source order: its id (a derived wall's internal
     *  name), category and status. */
    walls: Array<{
        id: string;
        category: string;
        status: WallStatus;
    }>;
}
interface HeightFacts {
    /** This storey's floor-to-floor height in mm: the `level`'s own `height`, else the
     *  plan's, else 3000. What a wall inherits when it declares none. */
    storey_height: number;
    /**
     * This storey's floor above the datum storey's floor, in mm. The datum is the storey the
     * plan's `datum level <n>` names (BW11), else the LOWEST storey — so without a `datum` this is
     * `0` for a single-storey plan and for the lowest storey of any plan, and the storey `datum`
     * names reports `0`, those below it a negative elevation.
     *
     * The sum of the heights of the storeys between, so a 3600 ground floor puts the first
     * floor at 3600 whatever the storeys above it declare. It is NOT `level ×
     * storey_height`, and a consumer that computes it that way will be wrong on exactly the
     * plans that bothered to declare per-storey heights.
     */
    elevation: number;
    /** The site's one constant outdoor ground level, `site { … ground <mm> }` (BW11), in mm relative
     *  to the datum storey's floor (up is positive), the same on every storey. Present only when
     *  written; the storey's floor stands `elevation - ground` above the ground. */
    ground?: number;
    /** The storey's own `level … slab <mm>`: the floor construction under its floor, finish
     *  included. The slab and clear-height keys appear only when the plan writes a `slab` or a
     *  `clear` somewhere (MF-D1, RM-D17). */
    slab?: number;
    /** Floor to ceiling, in whole mm: the author's `clear`, else this storey's `height` less the `slab`
     *  of the storey above. Never guessed: absent with {@link clear_height_omitted} instead. */
    clear_height?: number;
    /** Where {@link clear_height} came from. */
    clear_height_source?: "authored" | "derived";
    /** Why a storey of a multi-storey plan has no {@link clear_height}: `top-storey` (no `clear`
     *  written), `no-slab-above`, `default-storey-height` (no `height` written), `slab-above-too-thick`. */
    clear_height_omitted?: ClearHeightOmitted;
    /** Every wall on this storey, in source order, with the height it resolved to. */
    walls: {
        id: string;
        height: number;
    }[];
}
interface FurnitureSummary {
    id: string;
    category: string;
    label?: string;
    /** Declared owning room id (`in <roomId>`), if any. */
    room?: string;
    /**
     * The quarter-turn the drawn symbol carries (0/90/180/270), when it is not 0 — either
     * authored (`rotate`), derived from the backing wall, or carried through a `place`d
     * instance's own turn. Absent for an upright symbol.
     */
    rotate?: number;
    /** The `place`d instance this piece was drawn inside; absent at plan level. */
    instance?: string;
    /** The component {@link FurnitureSummary.instance} was made from. */
    component?: string;
    /** `against <room>.<edge>[ offset <mm>]` as written (ADR 0029 §2); present only on that form. */
    relation?: string;
    /** The `facing <id>` target (ADR 0029 §3); the derived turn is {@link FurnitureSummary.rotate}.
     *  Present only when declared. */
    facing?: string;
    /** The declared `clear front|sides` depths and the depth measured free (ADR 0029 §4), the
     *  smaller side for `sides`. Present only when declared. */
    clear?: {
        front?: ClearFact;
        sides?: ClearFact;
    };
}
/** One declared clear zone: the depth the author asked for and the depth measured free (capped
 *  at the declared depth). */
interface ClearFact {
    declared: number;
    measured: number;
}
/**
 * One run of vertical circulation ON THIS STOREY. Present in the summary only
 * when the storey draws at least one `stair`/`elevator`/`escalator`, so every existing
 * summary is unchanged. The cross-storey view is {@link SceneSummary.vertical}.
 */
interface VerticalSummary {
    id: string;
    kind: VerticalKind;
    /** `up`/`down` as declared on THIS storey; absent for an `elevator`. */
    dir?: VerticalDir;
    /** The room whose rectangle contains the footprint's centre, or `null`; on a block stair, the
     *  centre of the flight boarded on this storey, because that of its {@link bbox} can stand off the
     *  stair. */
    room: string | null;
    /** The footprint; on a block stair the bounding box of its pieces, which holds floor that is no
     *  stair (read {@link flights} and {@link landings}). */
    bbox: BBox;
    /** Flight width across the run (mm) — `stair` only. */
    flight_width?: number;
    /** A block stair's flights, in climbing order on every storey; absent on any other run. */
    flights?: StairFlightSummary[];
    /** A block stair's landings, in climbing order; absent on any other run. */
    landings?: StairLandingSummary[];
    /** How the last flight climbs from the first, as the person climbing turns: the net of
     *  {@link StairLandingSummary.turn}, so two right turns read `half`. A block stair only. */
    turn?: StairTurn;
}
/** One flight of a block stair. */
interface StairFlightSummary {
    bbox: BBox;
    /** Its length along its run (mm). */
    run_mm: number;
    /** The edge a person on THIS storey meets it by: its foot on a `dir up` stop, its head on a
     *  `dir down` one. */
    entry: RectEdge;
}
/** One landing between a block stair's flights. */
interface StairLandingSummary {
    bbox: BBox;
    /** How the person climbing turns on it. */
    turn: StairTurn;
    /** The tapered steps this landing is divided into (`landing … winders <n>`); absent on a
     *  level landing. */
    winders?: number;
}
/**
 * One hole in this storey's floor plate (`void`). Present in the summary only when
 * the storey declares at least one, so every existing summary is unchanged.
 *
 * The room's own `area_m2` is NOT reduced by the void — see `src/elements/void.ts` for
 * why — so a consumer that needs the net floor of a double-height space subtracts
 * `size.w × size.h` here (`area_m2` on a `polygon` void) from the room named by
 * {@link VoidSummary.room}.
 */
interface VoidSummary {
    id: string;
    /** Top-left of the opening, in mm; on a `polygon` void, of its ring's bounding box. */
    at: Point;
    /** The extent; on a `polygon` void the ring's bounding box, an index and never the hole's
     *  area (that is {@link VoidSummary.area_m2}). */
    size: {
        w: number;
        h: number;
    };
    /** The `polygon` spelling only: the ring, as resolved. */
    polygon?: Point[];
    /** The `polygon` spelling only: the hole's area in m², 2 dp, by the exact shoelace. */
    area_m2?: number;
    /** Present only when written: the rectangle's railed sides, or the ring's railed edge
     *  numbers (edge n runs from point n to n+1). `[]` is `rail none`. */
    rail?: RailSide[] | number[];
    /**
     * The room whose FLOOR contains the opening's centre — the poly-aware containment test,
     * never the room's bounding box, so a void inside a courtyard plan's notch is reported
     * as belonging to no room rather than to the U-shaped room whose box surrounds it. On a
     * `polygon` void, the room holding most of its area (by the cells of its ring).
     */
    room: string | null;
}
/**
 * One ground surface (`outdoor`). Present in the summary only when the storey
 * declares at least one, so every existing summary is unchanged.
 *
 * **Its area is NOT part of `totals.floor_area_m2`, and must never become so.** A terrace
 * is not floor area; a lawn certainly is not. The whole-plan floor figure is the number
 * every downstream consumer — the schedule, the intent channel, a brief's assertions —
 * trusts, and quietly adding the garden to it would be wrong in the one place a summary
 * cannot afford to be. The separate {@link SceneSummary.totals}`.outdoor_area_m2` is where
 * the ground is totalled, and a consumer that wants "plot coverage" adds the two itself,
 * having decided that is what it means.
 */
interface OutdoorSummary {
    id: string;
    /** Which ground surface (`lawn`, `paving`, `balcony`, …). */
    kind: OutdoorKind;
    label?: string;
    /**
     * Area in m², 2 dp — the EXACT shoelace for the `polygon` spelling and w x h for the
     * rectangle, never the bounding box in either case.
     */
    area_m2: number;
    /** The extent, as top-left + size. On a polygon surface this is the ring's bounding
     *  box: a convenience for indexing, never the datum any measurement comes from. */
    bbox: {
        x: number;
        y: number;
        w: number;
        h: number;
    };
    /** Which edges carry a railing — `balcony` only, and absent on every other kind. An
     *  empty array is a real answer (`rail none`), distinct from the key being absent. */
    rail?: RailSide[];
}
/** One fence run. Present only when the storey declares at least one. */
interface FenceSummary {
    id: string;
    style: FenceStyle;
    /** Total run length in mm, summed along the segments (plus the closing one). */
    length_mm: number;
    closed: boolean;
}
/**
 * One `section` mark (RM6.1): the cut line as written and the way it looks. Plan-wide, as the mark
 * is: present on the top-level summary only, whichever storey `describeLevel` narrows to.
 */
interface SectionSummary {
    /** The mark's own name (`A`, `1`): unique among the plan's sections, not an element id. */
    id: string;
    from: {
        x: number;
        y: number;
    };
    to: {
        x: number;
        y: number;
    };
    /** The compass word after `look`. */
    look: CompassWord;
    /** The page direction it looks in, a unit axis vector (+x right, +y down): `look` turned by
     *  the plan's `north`, so a reader need not turn it. */
    toward: {
        x: number;
        y: number;
    };
}
/**
 * The building's **vertical connections**: every `stair`/`elevator`/`escalator`
 * id drawn on two or more storeys. Identity is the whole rule — same id, same shaft —
 * so nothing is inferred from geometry (ADR 0005). Present only on a multi-storey plan
 * that actually has one; a run on a single storey is not a connection and is what
 * `W_STAIR_UNMATCHED` reports.
 *
 * `reachable_levels` is the reason this block matters to an agent: a storey with no
 * exterior door of its own is still reachable if a shaft joins it to one that has —
 * which is exactly the reachability `lint` now evaluates per storey.
 */
interface VerticalReport {
    connections: VerticalConnection[];
    /** Level numbers reachable from the outside once shafts are counted, ascending. */
    reachable_levels: number[];
}
/**
 * One `place`d component instance as a fact: its addressable name — which is also
 * the id namespace of everything inside it — the component it was made from, where its
 * local `(0,0)` landed, and the exact rigid transform applied.
 */
interface InstanceSummary {
    name: string;
    component: string;
    at: {
        x: number;
        y: number;
    };
    rotate: 0 | 90 | 180 | 270;
    mirror?: "x" | "y";
}
/** How a single placed element's position was authored vs derived. */
interface FreedomElement {
    id: string;
    kind: "room" | "door" | "window" | "opening" | "furniture";
    /** `absolute` = a literal `at (x,y)`; anything else was computed by the
     *  resolver from a higher-level clause (relational/strip/attach/anchor/wall). */
    placement: RoomPlacement | OpeningPlacement | FurniturePlacement;
    /**
     * The `place`d instance this element lives in. When present, `placement`
     * describes how the element was authored **inside its component** — its position ON
     * THE PAGE additionally derives from the instance frame, which is the authored-absolute
     * thing (see {@link SceneSummary.instances}). So: an instance is a degree of freedom,
     * and everything inside it is derived from that one. Absent at plan level, so existing
     * reports are unchanged.
     */
    instance?: string;
}
/**
 * Degrees-of-freedom report: for each placed element, whether its
 * position was authored **absolutely** or **derived** by the resolver — the
 * "how constrained is this plan" fact an agent reads before editing. Facts only
 * (ADR 0005): no advice, no scoring, no thresholds. Counts per family plus one
 * `elements` row each, in `describe()`'s own emission order (rooms, doors,
 * windows, openings, furniture). Openings pools doors + windows + cased openings.
 */
interface FreedomReport {
    rooms: {
        total: number;
        absolute: number;
        relational: number;
        strip: number;
    };
    /** `relational` (`between A and B`, `on <room>.<edge>`, ADR 0028 §6) is present only when
     *  the storey has such an opening, so every other report is byte-identical. */
    openings: {
        total: number;
        attached: number;
        absolute: number;
        relational?: number;
    };
    /** `relational` (`against <room>.<edge>`, ADR 0029 §2) is present only when the storey has
     *  such a piece, so every other report is byte-identical. */
    furniture: {
        total: number;
        anchored: number;
        againstWall: number;
        absolute: number;
        relational?: number;
    };
    elements: FreedomElement[];
    /** The walls: how many were derived by `walls from rooms` (ADR 0028 §6), how many were
     *  typed as points, and (`relational`, present only when there is one) how many authored
     *  walls were written `between`/`around` rooms (§4). Present only on a storey that derived a
     *  wall or holds a pairwise one. */
    walls?: {
        total: number;
        derived: number;
        absolute: number;
        relational?: number;
    };
}
/** One positioning axis as a fact: where the datum is and what it is called. */
interface AxisSummary {
    /** mm along the axis's own direction (x for a vertical axis, y for a horizontal one). */
    pos: number;
    /** The GB/T label drawn in its bubble — derived from position, never authored. */
    label: string;
}
/**
 * The plan's declared **positioning axes** (定位轴线), in label order: `x` numbered
 * `1 2 3 …` left-to-right, `y` lettered `A B C …` bottom-to-top (so `y[0]` is `A`, the
 * BOTTOM-most axis — +y points down). Absent from the summary entirely when the plan
 * declares no axes, so existing summaries are unchanged.
 */
interface AxesSummary {
    x: AxisSummary[];
    y: AxisSummary[];
}
/**
 * The sheet facts for a plan that declares `paper`: which sheet, which way
 * round, the operative scale denominator, and whether the building fits on it at that
 * scale. `fits: false` is the `W_SCALE_OVERFLOW` condition — the drawing is still
 * produced, on a page grown past the sheet.
 */
interface SheetSummary {
    paper: PaperSize;
    orientation: PaperOrientation;
    /** The `<denom>` of `1:<denom>` — authored, or chosen by auto-fit. */
    scale_denominator: number;
    /** True when the denominator was chosen by auto-fit (the plan declared no `scale`). */
    scale_auto: boolean;
    /** Does the BUILDING's outer-face extent fit the sheet's drawing area at this scale? */
    fits: boolean;
    /**
     * `false` when **everything the plan draws** does not fit the sheet's drawing area at
     * this scale — **present only then**. Absent means the whole drawing fits;
     * read it as `sheet.drawing_fits === false`, never as a tri-state.
     *
     * It is the residual {@link fits} cannot report. `fits` measures the BUILDING's
     * outer-face extent, and a plan draws more than its building — `outdoor` ground, a
     * `fence`, a `site … boundary`, a `roof` eaves line — so a 4 × 3 m cottage with a 40 m
     * yard reported `fits: true` with nothing anywhere saying its sheet could not hold the
     * drawing. Same ruler, wider extent: `fits === false` implies this is `false` too, and
     * the case worth acting on is `fits` true with this present, which raises
     * `W_DRAWING_OVERFLOW`.
     *
     * **It is not a claim that the page grew.** Like `fits` it is measured against the area
     * the sheet RESERVES for the drawing, and a marginal overflow eats the reserved margin
     * rather than growing the page — of the three shipped examples that report it, only one
     * is actually issued on a larger page. The page rectangle is `scene.sheet.page`, which
     * needs a laid-out Scene; `describe()` never builds one.
     *
     * **Emitted conditionally on purpose.** An always-present key would move every
     * `describe()` payload for every plan that declares `paper`, which the standing
     * byte-identity law forbids — a plan that does not use a feature must describe exactly as
     * before. This follows `circulation.unmeasured[]`, which omits itself when
     * empty for the same reason.
     */
    drawing_fits?: false;
}
/**
 * One declared **zone** — a wing, a department, a phase — and the rooms it groups.
 *
 * Membership is by DECLARATION, never geometry (ADR 0005): a room is listed here because
 * it was written inside that `zone` block, not because the compiler decided it looks like
 * it belongs there. A zone has no geometric semantics at all — deleting every `zone`
 * wrapper from a plan leaves the drawing byte-identical.
 *
 * **Nesting rolls up.** `rooms` lists the zone's own rooms *plus* every room in a zone
 * nested inside it, so `west` reports the whole west wing even when its rooms are written
 * in `west.galleries` and `west.stores`. That makes the list a rollup, not a partition:
 * **summing `floor_area_m2` over `zones` double-counts** whenever zones nest, and it is
 * not the plan total. `totals.floor_area_m2` remains the one whole-plan figure. (The
 * drawn ROOM SCHEDULE groups by the *innermost* zone instead, so its subtotals do
 * partition the rooms and do add up to its TOTAL.)
 */
interface ZoneSummary {
    /** The zone's own id — the last segment of {@link path}. */
    id: string;
    /** The printed name from `zone west "West wing"`, when the source gave one. */
    label?: string;
    /** Dotted path from the outermost enclosing zone (`"west.galleries"`). Its identity —
     *  the value `describe --zone` selects on, and what `id` alone cannot disambiguate. */
    path: string;
    /** The storey this zone was declared on, for a multi-storey plan. Absent otherwise. */
    level?: number;
    /** Member room ids in source order — the zone's own rooms and every nested zone's. */
    rooms: string[];
    room_count: number;
    /** Sum of the member rooms' (rounded) areas, in m². See the rollup caveat above. */
    floor_area_m2: number;
}
/**
 * One **storey** of a multi-storey plan as facts: the level number and name plus the exact
 * same fact shape a single-storey plan reports at the top level (rooms, areas, adjacency,
 * access, circulation, totals, freedom, …). So an agent reads `levels[i]` with the code it
 * already has for a whole plan — a storey IS a plan.
 */
interface LevelSummary extends Omit<SceneSummary, "ok" | "diagnostics" | "levels" | "vertical"> {
    /** The authored storey number (integer; 0/negative legal). */
    level: number;
    /** The storey's name (`level 1 "Ground floor"`), when the source gave one. */
    name?: string;
}
/** The semantic summary of a plan. `ok` is false when fatal errors prevented
 *  resolution; inspect `diagnostics` in that case (the lists will be empty). */
interface SceneSummary {
    ok: boolean;
    plan: string;
    /**
     * One deterministic natural-language sentence describing the plan, composed
     * purely from the fields below (plan name, room labels/areas, totals, entrance).
     * Feeds the accessible-SVG `<desc>` (`compile(src, { accessible: true })`) and is
     * useful as ready-made alt text. Empty string when the plan failed to resolve.
     */
    caption: string;
    /**
     * Explicit accessible metadata from the plan-level `accTitle "…"` / `accDescr "…"`
     * keywords, when present. In accessible-SVG output these override the plan name in
     * `<title>` and the derived {@link caption} in `<desc>` respectively; here they are
     * surfaced as facts alongside the always-derived {@link caption}. Absent when the
     * plan declares neither, so existing summaries are unchanged.
     */
    accTitle?: string;
    accDescr?: string;
    units: "mm";
    /**
     * The EFFECTIVE drawing scale, e.g. `"1:200"`. Annotation-only on its own; when
     * {@link sheet} is present it is operative (every annotation size derives from it),
     * and it is the scale auto-fit chose if the plan declared none.
     */
    scale?: string;
    /**
     * The sheet the drawing is issued on — present only when the plan declares `paper`.
     * Absent (the default) means reference-dimension sizing: no paper, and `scale` is a
     * title-block annotation. See [the sheet layer](../src/sheet.ts).
     */
    sheet?: SheetSummary;
    /**
     * Overall drawing extent in mm, measured on wall **centerlines** (the union of raw
     * wall points and room rectangles). This is the coordinate space the source is
     * written in — a room's `at`/`size`, a door's `at`, a wall point — so it is the
     * number to reason with when placing elements. Normative and unchanged.
     */
    bbox: {
        w: number;
        h: number;
    };
    /**
     * Overall extent in mm measured on the **outer wall faces** — the building as a
     * builder or a GB/T overall dimension sees it: `bbox` plus half a wall thickness at
     * each end (a 7000×6000 centerline plan inside a 200 shell is 7200×6200 outside).
     * This is what `dims auto`'s outermost chain prints. Use `bbox` for authoring
     * coordinates and `bbox_outer` when quoting the building's size.
     */
    bbox_outer: {
        w: number;
        h: number;
    };
    /**
     * The plan's positioning axes (定位轴线) — the datum grid every GB/T dimension is read
     * from, with the labels the drawing prints. Present only when the plan declares an
     * `axes` block; read it to know which coordinates are structural datums (and, with
     * `dims auto rooms|all`, what the middle dimension chain measures).
     */
    axes?: AxesSummary;
    /**
     * The direction NAMES the plan's `site` block licenses — `street`/`back` plus the three
     * `_side` names — every one of them a true compass letter, so they read against the same
     * `north` as `windows[].facing`. Present only when the plan declares `site`, so an
     * existing summary is unchanged.
     *
     * **`equator_side` / `sunrise_side` / `sunset_side` are a drafting heuristic, not a
     * measured daylight outcome.** They name an aspect, in closed form, from `street` and
     * `hemisphere` alone; no sun model, latitude or date is involved anywhere. See
     * [the site layer](../src/site.ts).
     *
     * Present only when the `site` block writes a `street`: a block without one (RM-D144) names
     * no direction here, even with a `hemisphere` (the orientation rules still read that inside
     * the compiler), and its lot, if it writes a `boundary`, is {@link lot}.
     */
    site?: SiteFacts;
    /**
     * The lot facts of a `site` that writes a `boundary` and no `street` (RM-D144), which has no
     * {@link site} to carry them. A site with a `street` reports them on `site`, as it always did.
     */
    lot?: SiteLotFacts;
    /**
     * The `place`d component instances this drawing is made of, in source order:
     * where each one's local origin landed and the rigid transform it carries. Present only
     * when the plan places at least one, so existing summaries are unchanged.
     *
     * This is the block that says WHICH degrees of freedom the plan really has: everything
     * with a matching `instance` field is positioned by its component's own coordinates
     * plus this frame, so moving a wing is one edit here, not N edits inside.
     */
    instances?: InstanceSummary[];
    rooms: RoomSummary[];
    doors: DoorSummary[];
    windows: WindowSummary[];
    /** Leaf-less cased openings and the spaces they connect. */
    openings: OpeningSummary[];
    furniture: FurnitureSummary[];
    /**
     * The vertical-circulation runs drawn on this storey — `stair`, `elevator`,
     * `escalator`. Absent when the storey draws none, so existing summaries are unchanged.
     */
    verticals?: VerticalSummary[];
    /**
     * The holes in this storey's floor plate — `void`. Absent when the storey
     * declares none, so existing summaries are unchanged. A void obstructs circulation and
     * does NOT reduce the containing room's reported area.
     */
    voids?: VoidSummary[];
    /**
     * The ground surfaces outside the building (`outdoor`). Absent when the storey
     * declares none, so existing summaries are unchanged.
     *
     * Ground is reported here and NOWHERE else: it is not in {@link rooms}, not in
     * {@link input_graph}, not in {@link access}, not in {@link circulation}, and its area
     * is not in `totals.floor_area_m2`.
     */
    outdoor?: OutdoorSummary[];
    /** The fence runs. Absent when the storey declares none. A fence is not a
     *  wall: it hosts nothing and joins no graph. */
    fences?: FenceSummary[];
    /**
     * The walls `walls from rooms` derived (ADR 0028 §6): one row per derived wall, with its
     * internal name (`exterior`, `exterior#2`, `A|B`, `A|B#2`; never an id an author can type) and
     * every span an authored wall took over. Absent unless the storey derived a wall.
     */
    derived_walls?: DerivedWallRow[];
    /**
     * The plan's `section` marks (RM6.1), in source order. Absent unless the plan writes one. A
     * whole-plan key: on a multi-storey plan it stands on the top-level summary, never on a
     * `levels[]` entry, and `describeLevel` keeps it.
     */
    sections?: SectionSummary[];
    /**
     * The storey's vertical datum — storey height, elevation, and every wall's
     * height. **Absent unless the plan authored a height, sill or head somewhere**, which
     * is what keeps every summary written before this layer byte-identical. See
     * {@link HeightFacts}; the opening heights ride on `doors[]`/`windows[]`/`openings[]`
     * under the same gate.
     */
    heights?: HeightFacts;
    /**
     * The walls' remodel status (preview-and-remodel B3a): how many walls of the storey are
     * `existing`, `demolish` and `new`, and each wall's status in source order (a wall that writes
     * none is `existing`). **Absent unless a wall on the storey writes `status`**, so every summary
     * of a plan without the clause is byte-identical. Every wall is listed, the demolished ones
     * included, though no other fact of the summary reads a demolished wall: it encloses nothing,
     * hosts nothing and counts in no area, and where it stood between two rooms they are joined
     * (`access.edges` carries the run, named by the wall's id).
     */
    wall_status?: WallStatusFacts;
    /**
     * The modeled access graph: entrances, room reachability/depth from the exterior,
     * and connector edges (doors and cased openings) with estimated clear widths.
     */
    access: AccessGraph;
    /**
     * Circulation facts on a clearance-eroded navigation grid: how far, how wide and
     * how direct the walk is from the entrance to each room, plus key functional
     * routes. Null when the plan has no modeled exterior entrance and no stair, lift or
     * escalator arrives on it from a reachable storey (such a storey is walked from the head
     * of the arriving flight, `entranceId` = the run's id). Coarse & advisory —
     * facts, never a generated layout (ADR 0008).
     */
    circulation: CirculationModel | null;
    totals: {
        rooms: number;
        doors: number;
        windows: number;
        floor_area_m2: number;
        /**
         * GROSS INTERNAL AREA in m², 2 dp: the floor enclosed by the inner faces of the storey's
         * `exterior` walls (authored, or the ring `walls from rooms` derives), joined as the drawing
         * joins them, before any opening is cut. Exact from the shape: each loop's closed-form
         * area, never a bbox. It counts the partitions and any floor no room covers inside the
         * shell, and excludes the shell; a courtyard ring's court is excluded, a court bounded only
         * by partitions is not. Several separate buildings on one storey sum. This, not the
         * centreline `floor_area_m2`, is the "about N m²" a brief means.
         * `src/analyze/gross-area.ts` holds the rule.
         *
         * ABSENT when the storey has no closed exterior ring or the figure cannot be trusted, and
         * then {@link gross_internal_area_omitted} says why: every resolving summary carries exactly
         * one of the two. Like every total here it is THIS storey's: the top level reports the
         * lowest storey, and each `levels[i].totals` its own.
         */
        gross_internal_area_m2?: number;
        /**
         * Why {@link gross_internal_area_m2} is absent, present only then:
         * `no-closed-exterior-ring` (no exterior wall encloses a region: a shell that does not
         * close, a room-only sketch, an open site), `exterior-ring-subdivided` (an exterior wall
         * divides the enclosure, so which side is the building is not stated),
         * `nested-exterior-rings` (something enclosed inside a courtyard ring), `too-much-work` (a
         * counted cap) or `inconsistent`. Never a guess (ADR 0005).
         */
        gross_internal_area_omitted?: GrossAreaReason;
        /**
         * What {@link gross_internal_area_m2} leaves out, present only when it does: the ids of the
         * rooms with floor outside every exterior ring, in source order, on a storey where a ring closes
         * and an open shell stands beside it or off it (`W_EXTERIOR_RING_OPEN`'s reading,
         * `src/analyze/open-shell.ts`), so the figure is a closed porch's or one building's, not the
         * storey's. A room a ring covers in part is listed, and the figure holds the covered part: the
         * list names what is short, not how much. A room whose label says it is open to the sky is not
         * listed. Absent on every other
         * storey, a closed building's and one with no figure alike, and absent past that reading's
         * counted cap. A second key, so the figure and {@link gross_internal_area_omitted} stay exactly one of two.
         */
        gross_internal_area_leaves_out?: string[];
        /**
         * The BUILDING's gross internal area in m², 2 dp: the sum of every storey's
         * {@link gross_internal_area_m2} (each already rounded, the way `floor_area_m2` is summed),
         * equal to it on a single-storey plan. Top-level `totals` only: never inside `levels[i]`,
         * and a summary narrowed to one storey (`describe --level`) does not carry it. ABSENT when
         * any storey's figure is, and then {@link gross_internal_area_all_levels_omitted} names the
         * first such storey and its reason: every resolving whole-plan summary carries exactly one
         * of the two. This is the figure a brief's whole-house "about N m²" binds to.
         */
        gross_internal_area_all_levels_m2?: number;
        /**
         * Why {@link gross_internal_area_all_levels_m2} is absent: the first storey (lowest first)
         * whose figure is omitted, by its `level` number (absent on a plan with no `level`
         * blocks), and that storey's {@link gross_internal_area_omitted} reason.
         */
        gross_internal_area_all_levels_omitted?: {
            level?: number;
            reason: GrossAreaReason;
        };
        /**
         * What {@link gross_internal_area_all_levels_m2} leaves out, present only when it does: each
         * storey with a {@link gross_internal_area_leaves_out}, lowest first, by its `level` number
         * (absent on a plan with no `level` blocks). Top-level `totals` only, as that figure is.
         */
        gross_internal_area_all_levels_leaves_out?: Array<{
            level?: number;
            rooms: string[];
        }>;
        /**
         * The BUILDING's floor area in m², 2 dp: every storey's {@link floor_area_m2} summed, lowest
         * first, and rounded (RM9.2), the "m² total" the caption states. It follows the building's
         * gross internal area keys, so the storey's figures keep their places. Present only on a whole-plan
         * summary of two or more storeys, top-level `totals` only: absent from `levels[i]`, from a
         * summary narrowed with `describe --level`, and on a single-storey plan (whose building is
         * its `floor_area_m2`).
         */
        floor_area_all_levels_m2?: number;
        /**
         * Sum of the rooms' {@link RoomSummary.net_area_m2}, rounded to 2 decimals — summed from
         * the same rounded per-room figures, the way `floor_area_m2` is, so the total and the
         * list never disagree by a rounding step. ABSENT when any room's net area is omitted:
         * never a sum over a subset of the rooms.
         */
        net_floor_area_m2?: number;
        /**
         * Total `outdoor` area in m², 2 dp — present ONLY when the storey declares a
         * ground surface, so every existing `totals` object is byte-identical.
         *
         * Deliberately a sibling of `floor_area_m2` rather than a component of it. See
         * {@link OutdoorSummary}: floor area is floor area, and a consumer that wants a plot
         * figure adds the two having decided that is what it means.
         */
        outdoor_area_m2?: number;
    };
    /**
     * Interior-door adjacency dict: every room id → the ids of rooms it shares
     * a door / cased opening with (exterior entrances excluded). Keys in room source
     * order; each neighbour list sorted by room source order. Empty when the plan
     * failed to resolve. The RPLAN-style `input_graph` an intent check compares against.
     */
    input_graph: Record<string, string[]>;
    /**
     * Degrees-of-freedom placement report: which elements were positioned
     * absolutely vs derived by the resolver. Facts only — see {@link FreedomReport}.
     */
    freedom: FreedomReport;
    /**
     * The ROOM SCHEDULE exactly as the sheet draws it — `{ no, id, name, area_m2,
     * net_area_m2 }` per room in source order, so an agent can read the numbered table it just
     * rendered without OCR'ing the SVG. Present **only when the plan sets `schedule rooms`**;
     * absent otherwise, so existing summaries are unchanged. `area_m2` and `net_area_m2` match
     * {@link RoomSummary.area_m2} and {@link RoomSummary.net_area_m2}, and the drawn TOTALs
     * match {@link totals}`.floor_area_m2` and `.net_floor_area_m2`.
     * The `legend` setting has no counterpart here on purpose: it is pure rendering, and
     * every fact it shows (wall materials, furniture categories) is already in `furniture`
     * and the source.
     */
    schedule?: ScheduleRow[];
    /**
     * The plan's declared **zones** — wings, departments, phases — in
     * first-declaration order, with the rooms each groups. Present **only** when the plan
     * declares a `zone` block, so every existing summary is unchanged. See
     * {@link ZoneSummary} for the nesting-rollup caveat.
     */
    zones?: ZoneSummary[];
    /**
     * The plan's **storeys**, ascending by level — present **only** when the plan declares
     * `level` blocks (so every existing summary is unchanged).
     *
     * Every field ABOVE describes the LOWEST storey (page 1), because a storey is what a
     * floor plan is: rooms, adjacency and circulation only mean something within one floor.
     * Read `levels` to see the whole building — `levels[0]` repeats the top-level facts.
     * Diagnostics stay whole-plan (aggregated across storeys, each tagged with its `level`).
     */
    levels?: LevelSummary[];
    /**
     * The BUILDING's vertical connections — which shafts join which storeys, and
     * which storeys that makes reachable from outside. A whole-building fact, so it exists
     * only at the top level (never inside `levels[i]`) and only when the plan is
     * multi-storey AND a run appears on two or more of its storeys. See
     * {@link VerticalReport}.
     */
    vertical?: VerticalReport;
    /**
     * The storey's symmetry group per layer (shell, rooms, full) and its repeated rooms.
     * Present **only when requested** (`facts: ["symmetry"]`). See {@link SymmetryFacts}.
     */
    symmetry?: SymmetryFacts;
    /**
     * Space-syntax metrics on the access graph (depth, mean depth, RA, integration,
     * control, cycle rank). Present **only when requested** (`facts: ["syntax"]`).
     */
    syntax?: SyntaxFacts;
    /**
     * What each element is derived from: the ids it reads (`on`) and the bound names its
     * expressions read (`params`), sorted by element id; the derived walls in their own list.
     * Present **only when requested** (`facts: ["depends"]`). See {@link DependsFacts}.
     */
    depends?: DependsFacts;
    /**
     * What each clearance rule measured on this storey, under the default ruleset: a WC's sides,
     * a tall unit's and a hob's cover of a window, a hob's nearest tall unit, a doorway's clear
     * width and approach, a stair's run and landings (plan-soundness PS2.72). Read through the
     * rules' own measures, so a warning, or its absence, can be checked here. Present **only when
     * requested** (`facts: ["clearances"]`). See {@link ClearanceFacts}.
     */
    clearances?: ClearanceFacts;
    /**
     * This storey's geometric quantities: wall lengths per category (centreline and face), room
     * perimeters (centreline and net), the net floor area (and, with
     * {@link DescribeOptions.wastePct}, that area with waste), door and window counts by kind and
     * width, and wall face areas when the plan authors heights. Geometry only; the convention is in
     * each field name. Present **only when requested** (`facts: ["quantities"]`). See
     * {@link QuantityFacts}.
     */
    quantities?: QuantityFacts;
    /**
     * This storey's stairs, each with the treads and risers its drawing climbs on: per flight, per
     * landing (a winder's going on the walking line), and the riser on the storey height where the
     * plan authors heights. The counts the drawing, the 3D preview and `W_STAIR_RISER_TOO_HIGH` read.
     * Present **only when requested** (`facts: ["stairs"]`). See {@link StairStepFact}.
     */
    stairs?: StairStepFact[];
    /** All problems from parse/link/resolve, with byte spans and codes. */
    diagnostics: Diagnostic[];
    /**
     * The plan's `keep` invariants (ADR 0033), each measured against the resolved plan: one row
     * per keep in source order, every storey's by level and then the plan's (`stacked`), with its
     * signed residual in mm. Present **only when the plan declares a keep**, and last.
     */
    keeps?: KeepSummary[];
}

/**
 * `describe(source)` — a pure, semantic summary of a floor plan.
 *
 * Where {@link import("./index.js").compile} produces *pixels* (an SVG/Scene), this
 * produces *facts*: a small JSON object listing rooms (with computed areas, bounding
 * boxes, and which rooms each is adjacent to), doors (which two spaces they connect),
 * windows (which room they serve), and plan totals. It is the channel a **text-only AI
 * agent** uses to verify what it drew — "did I produce a 2-bedroom plan with a bath
 * reachable by a door?" — without ever rasterizing or "seeing" the image.
 *
 * Pure, synchronous, isomorphic, deterministic. The resolve pipeline and the
 * rectilinear geometry it leans on live in {@link import("./analyze.js")}; this module
 * just shapes the result. All numbers are rounded deterministically so the summary is
 * byte-stable across runs.
 *
 * This module keeps the options, `describe`/`describeLevel`/`summarize` and the helpers they
 * share; the summary's types live in `describe/types.ts`, room adjacency in
 * `describe/adjacency.ts`, the vertical facts in `describe/verticals.ts` and the diff fabric in
 * `describe/fabric.ts`; the per-kind lists (rooms, doors/windows/openings, furniture) are built in
 * `describe/rooms.ts`, `openings.ts`, `furniture.ts`. Every name that moved is re-exported from here.
 * Nothing here charges the step meter; the resolve it calls does.
 */

/** Options for {@link describe}; the shared analysis options plus an adjacency tolerance. */
interface DescribeOptions extends AnalyzeOptions {
    /**
     * How close (in mm) two room edges may be and still count as adjacent, and how
     * close an opening must be to a room edge to count as serving it. Defaults to
     * 200 mm — wide enough to treat rooms separated by a typical partition wall as
     * adjacent, narrow enough to avoid joining clearly separate rooms.
     */
    adjacencyTolMm?: number;
    /**
     * Opt-in derived facts, each computed only when named here: `"symmetry"` adds
     * {@link SceneSummary.symmetry}, `"syntax"` adds {@link SceneSummary.syntax}, `"depends"`
     * adds {@link SceneSummary.depends}, `"clearances"` adds {@link SceneSummary.clearances},
     * `"quantities"` adds {@link SceneSummary.quantities}, `"stairs"` adds {@link SceneSummary.stairs}.
     * Absent or empty (the default), the summary is
     * byte-identical to one written before any of them existed.
     */
    facts?: readonly DescribeFact[];
    /**
     * A waste percentage for {@link QuantityFacts.floor_area_with_waste_m2}, read only by the
     * `"quantities"` fact: a parameter the caller passes, never a default. Absent, the figure is
     * absent. A number from 0 to {@link MAX_WASTE_PCT}; anything else throws a `RangeError` (a
     * caller's argument, never plan source).
     */
    wastePct?: number;
}
/** The largest waste percentage {@link DescribeOptions.wastePct} accepts. */
declare const MAX_WASTE_PCT = 100;
/** Every opt-in fact {@link DescribeOptions.facts} can name — `arch describe --facts` reads this list. */
declare const DESCRIBE_FACTS: readonly ["symmetry", "syntax", "depends", "clearances", "quantities", "stairs"];
/** One opt-in fact of {@link DESCRIBE_FACTS}. */
type DescribeFact = (typeof DESCRIBE_FACTS)[number];
/**
 * The rigid map an instance applies, as ONE canonical value: the D4 element its
 * `(rotate, mirror)` spelling denotes (`src/algebra/d4.ts`). Two spellings of one map —
 * `mirror y` and `rotate 180 mirror x` — describe differently (the summary echoes what was
 * written) and have equal transforms, so compare instances with this, never by spelling.
 */
declare function instanceTransform(i: Pick<InstanceSummary, "rotate" | "mirror">): D4;

/**
 * Produce a {@link SceneSummary} for ArchLang `source`. Never throws on a
 * user-source problem: on fatal errors it returns `{ ok: false, …empty…,
 * diagnostics }`; otherwise `{ ok: true, … }` with the full summary.
 *
 * @example
 * const s = describe(`plan "X" { room at (0,0) size 4000x3000 label "R" }`);
 * s.totals.floor_area_m2; // 12
 */
declare function describe(source: string, opts?: DescribeOptions): SceneSummary;
/**
 * Top-level {@link SceneSummary} keys that are OPTIONAL and vary from storey to storey.
 *
 * {@link describeLevel} spreads that storey's facts over the whole-plan ones, so a key
 * this storey does not have must be DELETED rather than left standing from the previous
 * spread — otherwise the narrowed read reports another floor's facts under its own name.
 * Exported so a test can hold each one to that rule.
 *
 * `heights` is deliberately NOT here: its gate is whole-PLAN (`_heightsAuthored`), so
 * when the block exists at all it exists on every storey.
 */
declare const PER_STOREY_OPTIONAL_KEYS: readonly ["verticals", "voids", "derived_walls", "wall_status"];
/**
 * Narrow a whole-plan summary to ONE storey: that level's facts become the top-level
 * ones (they are the same shape — see {@link LevelSummary}) and `levels` narrows to it
 * alone. A plan that declares no such level is returned unchanged.
 *
 * This is a DISPLAY filter, and the law it carries is that a display filter never
 * changes a verdict: `ok` and `diagnostics` still come from the whole plan, so reading
 * one floor can never make a broken building look sound. Callers that report an exit
 * code or a status must take it from the UNFILTERED summary.
 *
 * Pure and deterministic like everything else here — it reshapes an existing summary
 * and never re-resolves the plan. Behind `arch describe --level N` and the playground's
 * storey switcher, which is why it lives in the core rather than in one of them: a
 * second copy is a second place to forget a per-storey key.
 */
declare function describeLevel(summary: SceneSummary, level: number): SceneSummary;

/**
 * `reroll(source)` — detect a run of ≥3 CONSECUTIVE statements in arithmetic
 * progression and offer a proven-equivalent `for` loop (Szalinski, PLDI 2020,
 * `uwplse/szalinski` `src/solve.rs`, minus the e-graph — fit an AP over sorted
 * instances). ADR 0005: never rewrite silently — this is an explicit, opt-in
 * refactor a caller applies (or not).
 *
 * Detection walks every statement list in the plan (the plan body, a component
 * body, a `for`/`if`/`while` body, a `level`, a `zone`) for a maximal run where:
 *  - every statement has the same `kind` and the same STRUCTURE, compared on the
 *    AST with spans/line numbers ignored;
 *  - every differing slot is a numeric literal (`Expr` `{ t: "num" }`), and the
 *    literals form an EXACT (binary, not printed-form) arithmetic progression in
 *    statement order: `vals[0] + j*d === vals[j]` for every `j` — so the public
 *    `scene`/SVG built from the substituted `loopVar*d` expression is
 *    byte-identical to the one built from the original literals, not merely
 *    equal once rounded for display;
 *  - every other token is identical, including strings/labels (v1: a string slot
 *    must be identical, not just its printed form — no numeric interpolation
 *    inside a string may vary across the run);
 *  - no statement carries an explicit `id=` (auto-ids only — an id can't be
 *    generated inside a loop);
 *  - no `#` comment falls inside the run, or trails its last statement (the
 *    formatter preserves comments; a refactor must never be lossier than it).
 *
 * Each surviving candidate is gated by a PROOF OBLIGATION (apply the edit, compile
 * the twin, and require: no new error, byte-identical SVG per page, deep-equal
 * `describe()` MODULO its own `diagnostics` — compared separately as a
 * `{code,severity,message}` multiset, exactly like lint/compile diagnostics, so a
 * warning ON the run does not fail the proof over a byte span that legitimately
 * shifted — and a token-count gate (the loop must be genuinely shorter, by the
 * lexer's own count) before it is offered. Pure and synchronous — no I/O, no
 * mutation of the parsed `PlanNode`.
 *
 * The proof obligation calls `compileUncached` (`compile-uncached.ts`, over `pipeline.ts`) — the SAME
 * pipeline `compile()` wraps with its memoization cache — rather than
 * re-deriving parse→link→resolve→render here, so the two can never drift
 * apart (one compile pipeline). `reroll` never calls itself while proving a
 * twin (no recursion).
 *
 * PERFORMANCE (the LSP calls this on every code-action request): detection
 * (structural matching + printing a replacement) is cheap; PROVING a candidate
 * — compiling, describing and linting the twin — is not. `detectCandidates`
 * therefore never proves; {@link reroll} proves every candidate it found,
 * while `rerollInRange` (used by `refactorActions`) filters candidates to those
 * touching a byte range FIRST and proves only the survivors. The ORIGINAL
 * source's own compile/describe/lint (`getBaseline`) is memoized in a single
 * slot keyed by source text (+ `world`/`plugins` identity), so repeat requests
 * on an unchanged document (an editor re-asking on every selection change)
 * recompute nothing. A FAILED baseline (a parse error or any error diagnostic)
 * is never memoized — the failure may live in an imported module the same
 * `world` will read fixed on the next call — and `clearCache()` empties the
 * slot (`resetRerollCache`), as it does the compile cache.
 *
 * It backs `arch reroll`, `reroll()` and the LSP's `refactorActions`; its twin-compile proof calls
 * `pipeline.ts`.
 */

/** One offered `for` loop, replacing a run of `count` consecutive statements. */
interface RerollSuggestion {
    /** Byte span of the run being replaced (first statement's start to the last's end). */
    span: Span;
    /** The `for … { … }` source text to splice in, printed at the run's own nesting depth. */
    replacement: string;
    /** How many statements the loop replaces. */
    count: number;
    /** The chosen loop variable (the first of `i, j, k, n, idx` free in scope and unused in the run). */
    loopVar: string;
    /** Lexer token count of the original run (excluding `eof`). */
    tokensBefore: number;
    /** Lexer token count of {@link replacement} (excluding `eof`). */
    tokensAfter: number;
}
/** Options `reroll` shares with `compile()` — append-only. */
interface RerollOptions {
    /**
     * Environment seam for `import` resolution (and `now`), exactly as
     * `compile(src, { world })` takes it — so a plan whose statements come from
     * an `import`ed module can still be proven. Default: a no-op World (nothing
     * readable), matching `compile()`'s own default.
     */
    world?: CompileOptions["world"];
    /** Third-party element definitions, as `compile(src, { plugins })` takes them. */
    plugins?: CompileOptions["plugins"];
}
/**
 * Detect runs of ≥3 consecutive statements in arithmetic progression across
 * every statement list in `source` (the plan body, a component body, a
 * `for`/`if`/`while` body, a `level`, a `zone`) and offer a proven-equivalent
 * `for` loop for each. Pure and synchronous; returns `[]` on a plan that fails
 * to parse or carries any error diagnostic (compile or resolve) — nothing is
 * ever offered against a broken plan. `opts.world`/`opts.plugins` are threaded
 * through detection AND the proof obligation, exactly as `compile()` takes
 * them, so a plan whose statements come from an `import`ed module can still be
 * proven equivalent through the same modules.
 */
declare function reroll(source: string, opts?: RerollOptions): RerollSuggestion[];

/**
 * The long form of a takeoff: every figure of `describe --facts quantities`, one row each, and the
 * CSV `arch takeoff --format csv` and the Playground's Takeoff tab both write from it. Pure, so the
 * two cannot disagree.
 */

/** The whole plan as `arch takeoff --format csv` writes it, from a summary read with `quantities`. */
declare function takeoffCsv(s: Pick<SceneSummary, "quantities" | "levels">): string;

/**
 * Room-type mapping (uses ⇄ RPLAN-style `room_type`) — ONE source of truth for Plan JSON and
 * `describe()`'s `room_type` (moved verbatim from `src/plan-json.ts`, which re-exports every name
 * it exported).
 *
 * Invariant: every `UseKind` maps to exactly one `RoomType`, and a room with several uses takes
 * the first by `USE_PRIORITY`. Pure tables and lookups; it charges nothing to the step meter.
 */

/** Canonical RPLAN-style room category. `Room` is the catch-all fallback. */
type RoomType = "LivingRoom" | "MasterRoom" | "Kitchen" | "Bathroom" | "DiningRoom" | "ChildRoom" | "StudyRoom" | "SecondRoom" | "GuestRoom" | "Balcony" | "Entrance" | "Storage" | "Room";
/** Every {@link RoomType} in canonical order (the enum the JSON schema advertises). */
declare const ROOM_TYPES: readonly RoomType[];
/**
 * The canonical `room_type` for each ArchLang `uses` tag. Several uses collapse to
 * one room_type (wet rooms → `Bathroom`; hall/circulation/entry → `Entrance`;
 * storage/utility → `Storage`), so the mapping is deliberately many-to-one in this
 * direction. See {@link ROOM_TYPE_TO_USE} for the (lossy) inverse.
 */
declare const USE_TO_ROOM_TYPE: Readonly<Record<UseKind, RoomType>>;
/**
 * The primary `uses` tag for each `room_type` — the inverse of {@link USE_TO_ROOM_TYPE}.
 * The RPLAN bedroom variants (`MasterRoom`/`ChildRoom`/`SecondRoom`/`GuestRoom`) all
 * map back to `bedroom`; `Balcony` has no direct ArchLang use so it maps to `utility`;
 * `Room` (the fallback) maps to `null` (no `uses` tag emitted).
 */
declare const ROOM_TYPE_TO_USE: Readonly<Record<RoomType, UseKind | null>>;
/** The single canonical `room_type` for a set of `uses` tags (`Room` when empty). */
declare function roomTypeForUses(uses: Iterable<UseKind>): RoomType;
/** The `uses` tag(s) a `room_type` implies (empty for `Room` / unknown). */
declare function usesForRoomType(roomType: string): UseKind[];

/**
 * The Plan JSON wire shape (`version: 1`): every row interface and {@link PlanJson} itself. All
 * coordinates are millimetres; areas m² (moved verbatim from `src/plan-json.ts`, which re-exports
 * every name it exported).
 *
 * Invariant: type-only, so importing it adds no edge to the runtime import graph. It holds no
 * code, so it charges nothing to the step meter.
 */

interface PointJson {
    x: number;
    y: number;
}
/** `arc (x,y) radius R [cw|ccw] [major]`, on the point the edge arrives at: {@link WallPointJson}. */
interface WallArcJson {
    radius: number;
    /** As the reader sees it on the sheet. Absent means `ccw`, as in `.arch`; output always writes it. */
    dir?: ArcDirWord;
    /** The long way round. Written only when true. */
    major?: boolean;
}
/**
 * A wall vertex. `arc` says the edge ARRIVING here is curved, so a wall's first point cannot carry
 * one. `x`/`y` stay the edge's end, so a reader that ignores `arc` sees the chord. Absent on every
 * straight edge, so a straight wall's payload is unchanged.
 */
interface WallPointJson extends PointJson {
    arc?: WallArcJson;
}
/** `paper <size> <orientation>`: the sheet, beside the effective `scale`. */
interface PaperJson {
    size: PaperSize;
    /** Absent on input means `landscape`, as in `.arch`; output always writes it. */
    orientation?: PaperOrientation;
    /**
     * The plan wrote no `scale`, so the sheet fitted one. The document's `scale` is then that fit, and
     * on input it is not written back, so the way back fits again and stays auto-fitted.
     */
    scale_auto?: boolean;
}
/**
 * The marker on a FLATTENED row of a payload that carries `components`/`instances` (PS3.9):
 * the `place`d instance the row was born inside. Such a row is the instance's element in plan
 * coordinates under its dotted id, for a reader that only wants geometry; on input it is
 * skipped, because the `place` the instance prints re-creates it, so an edit to it is ignored
 * (its `id` must carry the instance's namespace, so a root row cannot be marked and lost by
 * mistake; a dimension has no id). Absent on every other row,
 * and on every row of a payload without `instances`.
 */
interface InstanceMark {
    instance?: string;
}
interface RoomJson extends InstanceMark {
    id?: string;
    label?: string;
    room_type: RoomType;
    uses?: UseKind[];
    x: number;
    y: number;
    width: number;
    height: number;
    /**
     * An explicit, implicitly-closed simple polygon of ≥3 vertices — the room's
     * floor when it is not a rectangle. Present on OUTPUT for a `room polygon`, and
     * honoured on INPUT, where it replaces `x`/`y`/`width`/`height` (which stay on output
     * as the polygon's bounding box, so a rect-only reader still sees a truthful extent).
     */
    polygon?: PointJson[];
    /**
     * A ring's curved edges (card ARC2), one entry per edge of {@link RoomJson.polygon}: entry `k` is
     * the edge from vertex `k` to vertex `k + 1` (the last, the closing edge back to the first),
     * `null` where it is straight. Present only on a ring with an arc; a ring with one needs only two
     * vertices. A reader that ignores it sees the chords. Honoured on input.
     */
    arcs?: Array<WallArcJson | null>;
    /** `floor <pattern>` as written (RM3.1): the hatch the room's floor is drawn with. Emitted only
     *  when the source writes one, so every other payload is unchanged; honoured on input. */
    floor?: FloorMaterial;
    /** Output-only: floor area in m² (2 dp) — exact (shoelace) for a polygon. Ignored on input. */
    area?: number;
    /** Output-only: the room's floor ring — the rectangle's four corners, or the polygon. */
    floor_polygon?: PointJson[];
}
/** The `walls from rooms` statement, as written (ADR 0028 §3). */
interface WallsFromRoomsJson {
    exterior: number;
    partition: number;
    except?: string[];
    /** `open [id=] between A and B [width]` clauses: the openings they derive are not
     *  listed in `openings`. */
    open?: Array<{
        between: [string, string];
        id?: string;
        width?: number;
    }>;
    /** `between A and B thickness t` clauses. */
    between?: Array<{
        between: [string, string];
        thickness: number;
    }>;
    /** `status <s>` (B3a): the status of every wall the statement derives. Only when written. */
    status?: WallStatus;
}
interface WallJson extends InstanceMark {
    id?: string;
    /** Free-form category (e.g. `exterior`, `partition`); also a door/window host ref. */
    category?: string;
    points: WallPointJson[];
    thickness?: number;
    /**
     * How tall the wall stands, in mm (v1.35, the vertical datum layer) — a VERTICAL
     * height, not a plan extent.
     *
     * It is spelled `height` because that is the `.arch` clause it round-trips to, and a
     * model writing this payload has to produce that word. Do not read it as the sibling of
     * {@link RoomJson.height} / {@link FurnitureJson.height}, which are y-axis extents in
     * plan: a wall is a polyline and has no such extent.
     *
     * Emitted only when the plan authored a height somewhere, so every payload written
     * before this layer is byte-identical; honoured on input.
     */
    height?: number;
    /**
     * `status existing|demolish|new` (preview-and-remodel B3a): what becomes of the wall in a
     * remodel. Emitted only when the source writes it, and honoured on input; absent is `existing`.
     * A `demolish` wall is listed here (it is drawn) but encloses nothing, hosts nothing and counts
     * in no area, so it is in no `edges`/`input_graph` fact as a wall.
     */
    status?: WallStatus;
    /** Whether the polyline closes into a loop. */
    closed?: boolean;
    /** Hatch material (omitted when the default poché). */
    material?: string;
    material_scale?: number;
    material_angle?: number;
}
/** Where along a named wall an opening attaches (percentage / mm / `center`). */
interface OpeningOnJson {
    wall: string;
    at: string;
}
/** {@link OpeningJson.relation}: exactly one of `between` and `edge`. */
interface OpeningRelationJson {
    between?: [string, string];
    edge?: string;
    at?: string;
}
interface OpeningJson extends InstanceMark {
    kind: "door" | "window" | "opening";
    id?: string;
    x?: number;
    y?: number;
    /** Wall-attached placement (alternative to `x`/`y`). */
    on?: OpeningOnJson;
    /**
     * A relational placement as written (ADR 0028 §5): `between` two rooms or `edge`, a room
     * edge (`r.top`), with the `at` position text when one is written. Emitted, beside the
     * resolved `x`/`y`, only for a relational opening of the plan itself (one inside a `place`d
     * instance is exported by its coordinates, as every instance element is, and so is one
     * positioned `at axis <label>`, since Plan JSON carries no axes); on input it is
     * the placement `planJsonToArch` writes back, and `x`/`y` are then not needed.
     */
    relation?: OpeningRelationJson;
    width: number;
    /** Host wall by id or category. */
    wall?: string;
    hinge?: DoorHinge;
    swing?: DoorSwingDir;
    /**
     * `swing inward|outward` as written (building-relative), beside the wall-relative `swing` it
     * resolved to. Emitted only for a door of the plan itself that wrote the word (one inside a
     * `place`d instance is exported by its resolved `swing`, as `relation` is by coordinates); on
     * input it is the clause `planJsonToArch` writes back, and `swing` is then not read.
     */
    swing_building?: DoorSwingBuilding;
    /**
     * The door's kind — `door_kind`, not `kind`, because `kind` already discriminates
     * door/window/opening here. Emitted only when it is not the default `hinged`, so
     * every payload a pre-v1.25 plan produces is byte-identical.
     */
    door_kind?: DoorKind;
    /** A window's kind (`window_kind`, for the reason `door_kind` is not `kind`). Emitted only when
     *  one was written, as a window's `hinge` is. */
    window_kind?: WindowKind;
    /** Which way a sliding-family panel travels to open. */
    slide?: DoorSlideDir;
    /** How far the panel is drawn open, 0–1. A drawing fact; nothing measured reads it. */
    open?: number;
    /** `true` on a door inside a reflecting `place` frame — the FRAME's reflection (the IR's
     *  `_mirror`, which a sliding door's track choice reads), not the leaf's handedness.
     *  Absent otherwise; `planJsonToArch` refuses it (`E_JSON_MIRROR`), since source has no
     *  per-door `mirror`. */
    mirror?: boolean;
    /**
     * Bottom of the glazing above this storey's floor, in mm — `window` only. `0` is
     * legal and means a floor-length window. Emitted only when the plan authored a height
     * somewhere; honoured on input.
     */
    sill?: number;
    /** Top of the opening above this storey's floor, in mm. Same gating; must sit
     *  above {@link OpeningJson.sill} and no higher than the host wall. */
    head?: number;
}
/**
 * One fixture.
 *
 * `x`/`y`/`width`/`height` are always the RESOLVED plan-space footprint, so a reader
 * that only wants to know where the piece ended up can stop there. The placement
 * clause beside them — `centered`/`anchor` (with `room`), or `against_wall` — is the
 * one the author WROTE, and it is what `planJsonToArch` re-emits, because a derived
 * coordinate re-authored as `at (x,y)` is re-snapped by `grid` and lands somewhere
 * else (see {@link import("./ir.js").FurnitureAuthored}). A payload carrying both is
 * not contradictory: the clause is the statement, the coordinates are its result.
 *
 * The one place the two frames differ is `against wall`, whose `.arch` `size` is
 * wall-relative (along × depth) while `width`/`height` here stay plan-axis. `rotate`
 * carries the derived quarter-turn, so the emitter un-turns them; a hand-written
 * payload that gives `against_wall` without `rotate` is read exactly as before.
 */
interface FurnitureJson extends InstanceMark {
    category: string;
    id?: string;
    room?: string;
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    rotate?: number;
    /** `true` on every fixture inside a reflecting `place` frame — the FRAME's reflection,
     *  which the quarter-turn `rotate` cannot carry, not the glyph's handedness, so a
     *  symmetric symbol carries it too. Absent otherwise; `planJsonToArch` refuses it
     *  as the `mirror` clause. */
    mirror?: boolean;
    /** Room-relative placement: centre the fixture inside `room`. */
    centered?: boolean;
    /** Room-relative placement: anchor the fixture to a corner/edge of `room`. */
    anchor?: FurnitureAnchor;
    inset?: number;
    /** Measure the anchored edge(s) from the backing wall's inner FACE rather than the
     *  room rectangle's centerline edge (`anchor <a> flush`). Emitted only when the
     *  author wrote it, so every payload a flush-free plan produces is unchanged. */
    flush?: boolean;
    /** Wall-anchored placement: back the fixture onto a wall by id/category. */
    against_wall?: string;
    segment?: number;
    /** A segment selector as written (`north`, `containing r.left`, PS3.5); `segment` is then
     *  the index it resolved to. Re-emitted in place of the number, so the source round-trips. */
    segment_select?: string;
    offset?: number;
    side?: "left" | "right";
    /** Edge-anchored placement (`against <room>.<edge>`, ADR 0029 §2): the dotted room edge.
     *  `offset` above is its offset; `width`/`height` stay plan-axis, as for `against_wall`. */
    against_edge?: string;
    /** `facing <id>` (ADR 0029 §3): re-emitted instead of the resolved `rotate`. Exported for a
     *  piece of the root plan only; a placed instance's piece exports its `rotate`. */
    facing?: string;
    /** `clear front <mm>` / `clear sides <mm>` (ADR 0029 §4), as declared. */
    clear_front?: number;
    clear_sides?: number;
    label?: string;
}
interface DimJson extends InstanceMark {
    from: PointJson;
    to: PointJson;
    offset?: number;
    text?: string;
    /** `true` on a dimension inside a reflecting `place` frame — the FRAME's reflection (the
     *  IR's `_mirror`, which sets the side a zero-offset call-out's number reads on).
     *  Absent otherwise; `planJsonToArch` refuses it (`E_JSON_MIRROR`). */
    mirror?: boolean;
}
interface ColumnJson extends InstanceMark {
    id?: string;
    x: number;
    y: number;
    width: number;
    height: number;
}
/**
 * `outdoor [id=] <kind> (at (x,y) size WxH | polygon …) [label "…"] [rail …]` (RM3.1, PS0.21): a
 * ground surface outside the building. Not a room: it is in no `rooms` row, no area total and no
 * `edges`/`input_graph` fact. `x`/`y`/`width`/`height` are the resolved extent (a polygon's
 * bounding box), as on a room.
 */
interface OutdoorJson extends InstanceMark {
    id?: string;
    /** The ground surface word (`lawn`, `paving`, `balcony`, …), as `describe().outdoor[].kind`. */
    kind: OutdoorKind;
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    /** The ring of the `polygon` spelling; replaces `x`/`y`/`width`/`height` on input. */
    polygon?: PointJson[];
    label?: string;
    /**
     * A balcony's `rail` clause as written, resolved to the sides it rails (`[]` is `rail none`); on
     * input the clause's own words (`all`, `none`) are accepted too. Emitted only when the source
     * writes the clause: a derived rail is left out and derived again on the way back.
     */
    rail?: RailEdge[];
}
/** `fence [id=] [picket|panel|post] { (x,y) … [close] }` (RM3.1, PS0.21): a boundary line on the
 *  ground. Not a wall: it hosts no opening and is in no `walls` row. */
interface FenceJson extends InstanceMark {
    id?: string;
    /** Absent on input means `picket`, as in `.arch`; output always writes it. */
    style?: FenceStyle;
    points: PointJson[];
    closed?: boolean;
}
/** One optional string per `TITLE_FIELDS` word. */
type TitleJson = {
    [K in TitleField]?: string;
};
/** One connector edge (output-only), from the modeled door/opening access graph. */
interface EdgeJson {
    from: string;
    to: string;
    via: "door" | "opening";
    /** `front` when it connects the exterior (an entrance); else `interior`. */
    type: "interior" | "front";
}
/** A component's body as one instance resolved it: the root's row arrays, in LOCAL names
 *  and coordinates (PS3.9). */
interface PlanBodyJson {
    rooms: RoomJson[];
    walls: WallJson[];
    walls_from_rooms?: WallsFromRoomsJson;
    openings: OpeningJson[];
    furniture: FurnitureJson[];
    dims?: DimJson[];
    columns?: ColumnJson[];
    outdoor?: OutdoorJson[];
    fences?: FenceJson[];
}
/** `component <name>() { … }`, carried as its resolved body (no parameters: the arguments are
 *  already applied, and every instance of it resolved to this one body). */
interface ComponentJson {
    name: string;
    body: PlanBodyJson;
}
/** `place <component>() as <name> at (x,y) [rotate r] [mirror m]`; the fields of
 *  `describe().instances`. */
interface InstanceJson {
    name: string;
    component: string;
    at: PointJson;
    rotate?: 90 | 180 | 270;
    mirror?: "x" | "y";
}
interface PlanJson {
    version: 1;
    plan: string;
    units: "mm";
    grid?: number;
    /** The effective scale: as written, or the one the sheet fitted ({@link PaperJson.scale_auto}). */
    scale?: string;
    /** The sheet. Emitted only when the plan declares `paper`, so every other payload is unchanged. */
    paper?: PaperJson;
    north?: "up" | "down" | "left" | "right" | {
        deg: number;
    };
    /**
     * `site { street … [hemisphere …] }` — the building's relation to its street. Emitted
     * only when the plan declares one, so every existing payload is byte-identical, and
     * accepted on input because Plan JSON is a ROUND-TRIP surface: without it
     * `compile --from-json` would silently drop the site and every derived fact with it.
     */
    site?: {
        street: CompassWord;
        hemisphere?: Hemisphere;
    };
    /**
     * `dims auto [overall|rooms|walls|all]` — which automatic dimension chains the render
     * draws. A plan-level SETTING, like `grid`/`scale`/`north`/`site`, and emitted only when
     * the plan declares one, so every pre-existing payload is byte-identical. It is here
     * because it is load-bearing on OUTPUT: the chains it synthesizes grow the drawing
     * extent, so dropping the word silently reflows the whole sheet (a plan that declares
     * `dims auto all` and one that declares nothing render different bytes with no
     * diagnostic). `dims[]` beside it is the unrelated list of EXPLICIT `dim` statements;
     * the two compose exactly as they do in `.arch`.
     */
    dims_auto?: AutoDimsMode;
    /**
     * The plan's default floor-to-floor storey height, in mm — the `height <mm>`
     * plan setting. Emitted only when the plan authored a height somewhere, so every
     * existing payload is byte-identical, and accepted on input because Plan JSON is a
     * ROUND-TRIP surface: without it `compile --from-json` would silently drop the datum and
     * hand every wall the 3000 default back.
     *
     * Plan JSON is a SINGLE-STOREY projection (the lowest level of a multi-storey plan), so
     * there is no per-level height here and no elevation.
     */
    storey_height?: number;
    /** Output-only enrichments (ignored on input). */
    room_count?: number;
    total_area?: number;
    room_types?: RoomType[];
    rooms: RoomJson[];
    walls: WallJson[];
    /**
     * The `walls from rooms` statement (ADR 0028 §3), as written: present only on a plan that
     * has one. The walls it derives are NOT in `walls` (they have no author-facing id); a
     * consumer that needs them reads `describe().derived_walls` or re-derives them.
     */
    walls_from_rooms?: WallsFromRoomsJson;
    openings: OpeningJson[];
    furniture: FurnitureJson[];
    dims?: DimJson[];
    columns?: ColumnJson[];
    /** The ground surfaces (`outdoor`), in source order. Emitted only when the plan has one, so
     *  every other payload is unchanged (RM3.1). */
    outdoor?: OutdoorJson[];
    /** The fence runs, in source order. Emitted only when the plan has one (RM3.1). */
    fences?: FenceJson[];
    /**
     * The components the plan's `place`d instances were made from, each as its resolved body
     * (PS3.9). Emitted, with {@link PlanJson.instances} and the rows' `instance` markers, only on
     * a storey where a placed instance derives its walls (`walls from rooms`), so every other
     * payload is unchanged; on input each prints as a `component` and each instance as a `place`.
     */
    components?: ComponentJson[];
    /** The `place`d instances, in source order; present exactly when `components` is. */
    instances?: InstanceJson[];
    title?: TitleJson;
    /** Output-only: connector edges from the access graph. */
    edges?: EdgeJson[];
    /** Output-only: interior-door adjacency dict, keyed by room id. */
    input_graph?: Record<string, string[]>;
}

/**
 * Which hand-written kind sets each built-in element kind belongs to, one row per kind.
 *
 * Code outside the registry that treats some kinds differently from others used to keep its
 * own list of kind literals (`new Set(["door", "window", …])`), so a new element was silently
 * left out of every one of them. Here every kind answers every question explicitly: the
 * `satisfies Record<ElementKind, KindFacets>` makes `tsc` fail on a kind with no row, and
 * `test/element-facets.test.ts` fails on a `BUILTIN_DEFS` kind the table does not list. The
 * sets the compiler reads are built from this table ({@link kindsWith}), in this table's key
 * order, which is `BUILTIN_DEFS` order. The checklist of every place a new kind registers is
 * `.claude/commands/new-element.md`.
 *
 * A leaf module: it imports only types, so any module may read it without an import cycle.
 */

/** One kind's answers. Each `true` is membership of the set the field names. */
interface KindFacets {
    /** `src/cli/review.ts` `CROPPED`: a flagged mark of this kind gets a close-up tile. */
    cropped: boolean;
    /** `src/furnish.ts` `SHELL_KINDS`: inserted furniture goes after the last of these. */
    shell: boolean;
    /** `src/keep.ts` `STACKED_KINDS`: `keep stacked` can name an element of this kind. */
    stacked: boolean;
    /** `src/plan-json.ts` `UNPROJECTED_KINDS`: Plan JSON has no row for it (a dropped clause). */
    unprojected: boolean;
    /** `src/plan-json.ts` `OPENING_KINDS`: a Plan JSON `openings[]` row's `kind`. */
    opening: boolean;
    /** `src/vertical.ts` `VERTICAL_KINDS`: vertical circulation (checked by the test, not built). */
    vertical: boolean;
    /** `src/theme.ts` `STYLE_KEYS`: `style <kind> { … }` accepts it (checked by the test, not built). */
    styled: boolean;
    /** `src/scene-build.ts` `elementLabelOf`: the field naming an unlabelled element, if any. */
    label: "category" | "surface" | null;
}
/** Every built-in kind's facets, in `BUILTIN_DEFS` order. Every field is written on every row. */
declare const KIND_FACETS: {
    readonly wall: {
        readonly cropped: false;
        readonly shell: true;
        readonly stacked: false;
        readonly unprojected: false;
        readonly opening: false;
        readonly vertical: false;
        readonly styled: true;
        readonly label: null;
    };
    readonly room: {
        readonly cropped: false;
        readonly shell: true;
        readonly stacked: true;
        readonly unprojected: false;
        readonly opening: false;
        readonly vertical: false;
        readonly styled: true;
        readonly label: null;
    };
    readonly door: {
        readonly cropped: true;
        readonly shell: true;
        readonly stacked: false;
        readonly unprojected: false;
        readonly opening: true;
        readonly vertical: false;
        readonly styled: true;
        readonly label: null;
    };
    readonly window: {
        readonly cropped: true;
        readonly shell: true;
        readonly stacked: false;
        readonly unprojected: false;
        readonly opening: true;
        readonly vertical: false;
        readonly styled: true;
        readonly label: null;
    };
    readonly opening: {
        readonly cropped: true;
        readonly shell: true;
        readonly stacked: false;
        readonly unprojected: false;
        readonly opening: true;
        readonly vertical: false;
        readonly styled: false;
        readonly label: null;
    };
    readonly furniture: {
        readonly cropped: true;
        readonly shell: false;
        readonly stacked: false;
        readonly unprojected: false;
        readonly opening: false;
        readonly vertical: false;
        readonly styled: true;
        readonly label: "category";
    };
    readonly dim: {
        readonly cropped: false;
        readonly shell: false;
        readonly stacked: false;
        readonly unprojected: false;
        readonly opening: false;
        readonly vertical: false;
        readonly styled: true;
        readonly label: null;
    };
    readonly column: {
        readonly cropped: false;
        readonly shell: false;
        readonly stacked: false;
        readonly unprojected: false;
        readonly opening: false;
        readonly vertical: false;
        readonly styled: true;
        readonly label: null;
    };
    readonly stair: {
        readonly cropped: false;
        readonly shell: false;
        readonly stacked: true;
        readonly unprojected: true;
        readonly opening: false;
        readonly vertical: true;
        readonly styled: true;
        readonly label: null;
    };
    readonly elevator: {
        readonly cropped: false;
        readonly shell: false;
        readonly stacked: true;
        readonly unprojected: true;
        readonly opening: false;
        readonly vertical: true;
        readonly styled: true;
        readonly label: null;
    };
    readonly escalator: {
        readonly cropped: false;
        readonly shell: false;
        readonly stacked: true;
        readonly unprojected: true;
        readonly opening: false;
        readonly vertical: true;
        readonly styled: true;
        readonly label: null;
    };
    readonly roof: {
        readonly cropped: false;
        readonly shell: false;
        readonly stacked: false;
        readonly unprojected: true;
        readonly opening: false;
        readonly vertical: false;
        readonly styled: true;
        readonly label: null;
    };
    readonly void: {
        readonly cropped: false;
        readonly shell: false;
        readonly stacked: true;
        readonly unprojected: true;
        readonly opening: false;
        readonly vertical: false;
        readonly styled: true;
        readonly label: null;
    };
    readonly outdoor: {
        readonly cropped: false;
        readonly shell: false;
        readonly stacked: false;
        readonly unprojected: false;
        readonly opening: false;
        readonly vertical: false;
        readonly styled: true;
        readonly label: "surface";
    };
    readonly fence: {
        readonly cropped: false;
        readonly shell: false;
        readonly stacked: false;
        readonly unprojected: false;
        readonly opening: false;
        readonly vertical: false;
        readonly styled: true;
        readonly label: null;
    };
    readonly walls: {
        readonly cropped: false;
        readonly shell: false;
        readonly stacked: false;
        readonly unprojected: false;
        readonly opening: false;
        readonly vertical: false;
        readonly styled: false;
        readonly label: null;
    };
    readonly section: {
        readonly cropped: false;
        readonly shell: false;
        readonly stacked: false;
        readonly unprojected: true;
        readonly opening: false;
        readonly vertical: false;
        readonly styled: true;
        readonly label: null;
    };
};
/** A yes/no facet of {@link KindFacets}. */
type KindFlag = {
    [F in keyof KindFacets]: KindFacets[F] extends boolean ? F : never;
}[keyof KindFacets];
/** The kinds whose `flag` is `true`, as a literal union. */
type KindsWith<F extends KindFlag> = {
    [K in ElementKind]: (typeof KIND_FACETS)[K][F] extends true ? K : never;
}[ElementKind];

/**
 * `planToJson` — parse + resolve a plan, then project it OUT to the wire shape with the
 * output-only enrichments (areas, `edges`, `input_graph`, `dropped`) (moved verbatim from
 * `src/plan-json.ts`, which re-exports every name it exported).
 *
 * Invariant: `planToJson` resolves the source once and projects that one result. It charges
 * nothing to the step meter itself; the resolve it calls (`resolvePlan`) does.
 */

/**
 * The interior-door adjacency dict (`input_graph`): every room id → the ids of
 * rooms it shares a door / cased opening with (exterior entrances excluded). Keys
 * are in room source order; each neighbour list is sorted by room source order, so
 * the result is deterministic. Shared by {@link planToJson}, {@link checkGraph}, and
 * `describe()`. A caller already holding the plan's access graph passes it as `access`.
 */
declare function buildInputGraph(rooms: RRoom[], doors: RDoor[], openings: ROpening[], tol?: number, access?: AccessGraph): Record<string, string[]>;
/**
 * Project a resolved plan to {@link PlanJson}. Exposed so `describe()`-style callers
 * that already hold IR can reuse it; {@link planToJson} is the source-string entry.
 */
declare function resolvedToJson(ir: ResolvedPlan, tol?: number, carried?: CarriedInstances): PlanJson;
/** The element kinds Plan JSON has no row for (`KIND_FACETS.unprojected`), in registration order.
 *  Every other kind is projected. */
declare const UNPROJECTED_KINDS: readonly KindsWith<"unprojected">[];
/**
 * A clause of a plan that its Plan JSON does not carry, spelled as the language spells it. `circle`
 * is the one that changes shape: the document keeps the 48-gon.
 *
 * `floor`, `outdoor` and `fence` are carried since RM3.1 and never reported now; they stay members
 * because this public union is append-only (the release-compat gate's `public-types`,
 * `GOVERNANCE.md` § Compatibility), so a reader's `switch` over an older report still compiles.
 */
type PlanJsonDroppedClause = "keep" | "poche hatch" | "circle" | "label at" | "floor" | "outdoor" | "fence" | "column order" | "outdoor order" | "fence order" | "auto id" | (typeof UNPROJECTED_KINDS)[number] | "place" | "zone" | "level" | "axes" | "site boundary" | "site ground" | "site hemisphere" | "datum" | "schedule rooms" | "schedule openings" | "legend" | "hidden" | "notes" | "sheet text" | "clear height" | "decimal mark" | "theme" | "style" | "accTitle" | "accDescr";
/** One line of what a Plan JSON export left out (see {@link planToJson}). */
interface PlanJsonDropped {
    clause: PlanJsonDroppedClause;
    /** How many: axes, notes, the elements of a kind. */
    count: number;
    /** Who carries it, each once: the elements of a kind, the zones. */
    ids?: string[];
    /** The clause as the source means it (`level 1 "Ground floor"`, `schedule rooms net`). */
    text?: string;
    /** The storey it sits on, on a multi-storey plan; absent on a plan-wide clause, and on every
     *  row of a single-storey plan. */
    level?: number;
}
/** One storey of a multi-storey plan, projected on its own (see {@link planToJson}). */
interface PlanJsonPage {
    level: number;
    name?: string;
    json: PlanJson;
}
/**
 * Parse + resolve `source` and project it to {@link PlanJson} with output-only
 * enrichments. On a fatal user-source error, `json` is absent and `diagnostics`
 * carries the problems.
 *
 * Plan JSON is single-storey, so `json` is the LOWEST storey of a multi-storey plan (the
 * page `compile().svg` draws). `pages` carries every storey, each projected alone in
 * ascending level order, exactly as `compile().pages` carries one drawing per storey; it is
 * absent for a single-storey plan, so that result is unchanged.
 *
 * Plan JSON carries no `keep` (ADR 0033; plan-soundness PS4.10 would carry them), so a plan that
 * declares keeps says how many it left out: `droppedKeeps`, the accepted keeps as measured (a
 * keep a `for` loop repeats counts once per pass), present only when there is one (PS4.11), and
 * `compile -f json` prints it as a note on stderr. The loss is visible, never silent.
 *
 * `dropped` is the same report for every clause the format has no field for (issue #366): one
 * {@link PlanJsonDropped} per clause, the keeps among them, over the whole plan; a row held by one
 * storey says which, so a caller exporting one storey keeps that storey's rows and the plan-wide
 * ones. Absent when nothing was dropped. What the document restates in another form is not
 * dropped: a loop is exported as what it made, a relational position by its result. A `place`d
 * element is exported by its plan coordinates under its dotted id, and the `place` itself is
 * reported (`place`), unless the storey carries it as `components`/`instances`.
 */
declare function planToJson(source: string, opts?: AnalyzeOptions): {
    json?: PlanJson;
    pages?: PlanJsonPage[];
    diagnostics: Diagnostic[];
    droppedKeeps?: number;
    dropped?: PlanJsonDropped[];
};
/** {@link PlanJson.components} and {@link PlanJson.instances}, as one storey carries them. */
interface CarriedInstances {
    components: ComponentJson[];
    instances: InstanceJson[];
}

/**
 * Canonical `.arch` emission from validated Plan JSON, and the two entry points built on it,
 * `planJsonToArch` and `planFromJson` (validate, emit, run the real parser) (moved verbatim from
 * `src/plan-json.ts`, which re-exports every name it exported).
 *
 * Invariant: numbers print at full precision with no exponent (`plainDigits`), so a resolved
 * number round-trips. It charges nothing to the step meter; it only parses.
 */

/**
 * Validate `json` and emit the canonical `.arch` source it represents (no throw).
 * On a shape/kind error, `source` is absent and `diagnostics` names the JSON path.
 * Exposed so tools can offer a JSON → `.arch` conversion.
 */
declare function planJsonToArch(json: unknown): {
    source?: string;
    diagnostics: Diagnostic[];
};
/**
 * Build a {@link PlanNode} from a JSON plan (the RPLAN/DStruct2Design shape). Never
 * throws: shape problems are returned as catalogued `E_JSON_SCHEMA` / `E_JSON_KIND`
 * diagnostics whose message names the offending JSON path. Internally it emits
 * canonical `.arch` text and runs the real parser (reusing every parse-time check),
 * and also returns that `source` for callers that want to compile it.
 *
 * Not supported (documented): scripting (`let`/`for`/`if`/`component`) and `import`, but for a
 * placed component that derives its walls (`components`/`instances`); and a
 * `mirror: true` door, dimension or dotted-id piece, which only a `place` frame can state (`E_JSON_MIRROR`).
 */
declare function planFromJson(json: unknown): {
    ast?: PlanNode;
    source?: string;
    diagnostics: Diagnostic[];
};

/**
 * `astToJson` — a faithful, span-bearing projection of a parsed AST for `arch ast --json`, with no
 * expansion (moved verbatim from `src/plan-json.ts`, which re-exports every name it exported).
 *
 * Invariant: it does not round-trip through `planFromJson`. It charges nothing to the step meter.
 */

/**
 * Project a parsed {@link PlanNode} to a plain, JSON-serializable tree, preserving
 * source spans and leaving scripting nodes (`let`/`for`/`if`/`while`/instances/
 * `set`/`strip`/components/imports) as their node kind — nothing is expanded. This
 * is for `arch ast --json` (inspection); it does **not** round-trip through
 * {@link planFromJson}, which only accepts fully-elaborated geometry.
 */
declare function astToJson(ast: PlanNode): object;

/**
 * `checkGraph` (T3b) — compare an intended adjacency dict to a compiled plan's interior-door
 * connectivity (moved verbatim from `src/plan-json.ts`, which re-exports every name it exported).
 *
 * Invariant: it builds the interior-door graph the way `describe()` builds `input_graph`
 * (`buildDoorAccessGraph`, then `buildInputGraph`). It charges nothing to the step meter itself;
 * the resolve it calls does.
 */

/** The result of comparing an intended adjacency graph against a compiled plan. */
interface GraphCheck {
    /** True when every intended room resolves and the intended and actual interior
     *  adjacency graphs match exactly (no missing and no extra connections). */
    ok: boolean;
    /** Intended room names that did not resolve to any room in the plan. */
    missing_rooms: string[];
    /** Intended connections absent from the plan (as resolved room-id pairs). */
    missing_connections: [string, string][];
    /** Connections present in the plan but not requested (as resolved room-id pairs). */
    extra_connections: [string, string][];
}
/**
 * Compare an intended room-adjacency dict (`{ room: [neighbours…] }`) against the
 * interior-door connectivity of the compiled `source`.
 *
 * Room-name matching (first match wins, rooms scanned in source order): exact **id**,
 * else case-insensitive **label**, else case-insensitive **room_type**. Comparisons
 * are undirected; output pairs use the plan's resolved room ids and are ordered by
 * room source order, so results are deterministic. On a fatal compile error every
 * intended room is reported missing.
 *
 * **Multi-storey** (`level <n> { … }`): the graph is the WHOLE BUILDING's, not
 * page 1's — storeys are scanned in ascending level order and their rooms pooled in that
 * order (a room id that repeats on two storeys resolves to the LOWER storey's room, which
 * is also the rank used for output ordering). Nodes stay rooms: a `stair`/`elevator`/
 * `escalator` drawn with the same id on two storeys contributes ONE extra undirected edge
 * per adjacent pair of its storeys, **between the rooms whose rectangles contain its
 * footprint centre on each of them**. A run whose footprint centre falls in no room on one
 * of the two storeys contributes no edge there, and a run that appears on only one storey
 * contributes nothing at all (that is `W_STAIR_UNMATCHED`).
 */
declare function checkGraph(source: string, intent: Record<string, string[]>, opts?: AnalyzeOptions): GraphCheck;

/**
 * The Plan JSON Schema (2020-12), {@link PLAN_JSON_SCHEMA} — ONE source of truth;
 * `scripts/gen-plan-schema.ts` only writes it to `schemas/plan.schema.json` (moved verbatim from
 * `src/plan-json.ts`, which re-exports every name it exported).
 *
 * Invariant: a constant. Its token enums spread the source tables (`ROOM_TYPES`, `USE_KINDS`,
 * `OPENING_KIND_ENUM`, the grammar token lists) rather than restating them. It charges nothing to
 * the step meter.
 */
/**
 * The JSON Schema (2020-12) for {@link PlanJson}, description-rich for LLM consumption.
 * This object is the single source of truth: `scripts/gen-plan-schema.ts` writes it to
 * `schemas/plan.schema.json` and a drift test regenerates it in-memory to compare.
 */
declare const PLAN_JSON_SCHEMA: {
    readonly $schema: "https://json-schema.org/draft/2020-12/schema";
    readonly $id: "https://archlang.uk/plan.schema.json";
    readonly title: "ArchLang Plan";
    readonly description: "A floor plan as structured JSON (RPLAN / DStruct2Design convention). Coordinates are millimetres; the origin is top-left with +x right and +y DOWN. Fields marked output-only are produced by planToJson and ignored on input. Scripting (let/for/if/component) and import are not representable — author those in .arch source; the one exception is a placed component that derives its walls, carried by `components`/`instances`. Vertical circulation (stair/escalator/elevator) is not projected: Plan JSON has no member for it.";
    readonly type: "object";
    readonly required: readonly ["plan", "rooms", "walls", "openings", "furniture"];
    readonly additionalProperties: false;
    readonly properties: {
        readonly version: {
            readonly const: 1;
            readonly description: "Schema version. Always 1.";
        };
        readonly plan: {
            readonly type: "string";
            readonly description: "Plan name (shown in the title block).";
        };
        readonly units: {
            readonly const: "mm";
            readonly description: "Distance unit. Only millimetres are supported.";
        };
        readonly grid: {
            readonly type: "number";
            readonly description: "Snap module in millimetres; 0 or omitted disables snapping.";
        };
        readonly scale: {
            readonly type: "string";
            readonly pattern: "^\\d+:\\d+$";
            readonly description: "Drawing scale, e.g. \"1:50\". Annotation only without `paper`; with it, the operative scale of the sheet.";
        };
        readonly paper: {
            readonly type: "object";
            readonly additionalProperties: false;
            readonly required: readonly ["size"];
            readonly description: "`paper <size> <orientation>`: the sheet the drawing is issued on. Omit it for no sheet.";
            readonly properties: {
                readonly size: {
                    readonly enum: readonly ["A4", "A3", "A2", "A1", "A0"];
                    readonly description: "ISO paper size.";
                };
                readonly orientation: {
                    readonly enum: readonly ["landscape", "portrait"];
                    readonly description: "Defaults to `landscape`.";
                };
                readonly scale_auto: {
                    readonly type: "boolean";
                    readonly description: "The plan wrote no `scale`, so the sheet fitted one. `scale` then reports that fit and is ignored on input, which fits again.";
                };
            };
        };
        readonly north: {
            readonly description: "North orientation: a cardinal keyword or an explicit bearing in degrees.";
            readonly oneOf: readonly [{
                readonly enum: readonly ["up", "down", "left", "right"];
            }, {
                readonly type: "object";
                readonly required: readonly ["deg"];
                readonly additionalProperties: false;
                readonly properties: {
                    readonly deg: {
                        readonly type: "number";
                    };
                };
            }];
        };
        readonly site: {
            readonly type: "object";
            readonly additionalProperties: false;
            readonly required: readonly ["street"];
            readonly description: "Where the building sits relative to its street. `street` is the TRUE compass direction the frontage faces; `hemisphere` (default `north`) decides only which way the equator lies. It draws nothing and moves nothing — it names directions, so a brief can say `equator_side` instead of `S`. NOTE: the derived names ArchLang reports from it (`back`, `equator_side`, `sunrise_side`, `sunset_side`) are a drafting convention, NOT a daylight measurement: there is no sun model, latitude or date anywhere in ArchLang.";
            readonly properties: {
                readonly street: {
                    readonly enum: readonly ["north", "south", "east", "west"];
                    readonly description: "Compass direction the street frontage faces.";
                };
                readonly hemisphere: {
                    readonly enum: readonly ["north", "south"];
                    readonly description: "Hemisphere the building sits in. Defaults to north.";
                };
            };
        };
        readonly dims_auto: {
            readonly enum: readonly ["overall", "rooms", "walls", "all"];
            readonly description: "`dims auto <mode>` — draw automatic dimension chains: `overall` (the two exterior chains), `rooms`, `walls`, or `all`. Omit it and no chains are drawn. This is a SETTING, not the `dims` array beside it: `dims` lists explicit `dim` statements, and the two compose. It affects output — the chains grow the drawing extent — so a document that drops it renders a differently-sized sheet.";
        };
        readonly storey_height: {
            readonly type: "number";
            readonly exclusiveMinimum: 0;
            readonly maximum: 100000;
            readonly description: "`height <mm>` — the plan's default floor-to-floor storey height in millimetres (default 3000). A vertical fact: it draws nothing at all, because a floor plan is a horizontal cut, and exists so heights are readable facts. A wall's own `height` overrides it. Plan JSON is a single-storey projection, so per-level heights and elevations are not representable here — author those with `level <n> height <mm>` in .arch source.";
        };
        readonly room_count: {
            readonly type: "integer";
            readonly description: "Output-only: number of rooms.";
        };
        readonly total_area: {
            readonly type: "number";
            readonly description: "Output-only: total floor area in square metres.";
        };
        readonly room_types: {
            readonly type: "array";
            readonly description: "Output-only: the distinct room_type values present, in first-appearance order.";
            readonly items: {
                readonly enum: readonly RoomType[];
            };
        };
        readonly rooms: {
            readonly type: "array";
            readonly description: "Rooms — a rectangle (x/y/width/height) or an explicit `polygon` ring.";
            readonly items: {
                readonly type: "object";
                readonly additionalProperties: false;
                readonly anyOf: readonly [{
                    readonly required: readonly ["x", "y", "width", "height"];
                }, {
                    readonly required: readonly ["polygon"];
                }];
                readonly properties: {
                    readonly instance: {
                        readonly type: "string";
                        readonly description: "Output-only, and present only when the payload carries `instances`: the placed instance this row was born inside. The row is that instance's element in plan coordinates under its dotted id (`west.kit`), kept for a reader that only wants geometry. On input a marked row is regenerated from its component and an edit to it is IGNORED: edit `components[].body` (or `instances[]`) instead. A marked row's `id` must start with `<instance>.` (a dimension has none), so a root row cannot be marked and lost by mistake (E_JSON_SCHEMA). Never present on a row inside `components[].body`.";
                    };
                    readonly id: {
                        readonly type: "string";
                        readonly description: "Unique room id (referenced by furniture/openings).";
                    };
                    readonly label: {
                        readonly type: "string";
                        readonly description: "Human-readable room label drawn in the room.";
                    };
                    readonly room_type: {
                        readonly enum: readonly RoomType[];
                        readonly description: "Canonical RPLAN-style room category (mapped bidirectionally from `uses`).";
                    };
                    readonly uses: {
                        readonly type: "array";
                        readonly description: "Explicit ArchLang function tags; authoritative over room_type when present.";
                        readonly items: {
                            readonly enum: readonly UseKind[];
                        };
                    };
                    readonly floor: {
                        readonly enum: readonly ["tile", "paving", "deck", "concrete", "timber", "carpeting", "stone"];
                        readonly description: "`floor <pattern>`: the hatch the room's floor is drawn with. A drawing fact: no area, use or rule reads it. Omitted when not written.";
                    };
                    readonly x: {
                        readonly type: "number";
                        readonly description: "Top-left corner X in millimetres.";
                    };
                    readonly y: {
                        readonly type: "number";
                        readonly description: "Top-left corner Y in millimetres.";
                    };
                    readonly width: {
                        readonly type: "number";
                        readonly description: "Room width in millimetres.";
                    };
                    readonly height: {
                        readonly type: "number";
                        readonly description: "Room height in millimetres.";
                    };
                    readonly polygon: {
                        readonly type: "array";
                        readonly minItems: 2;
                        readonly description: "An implicitly-closed simple polygon of >=3 vertices (>=2 with an `arcs` entry) — the room's floor when it is not a rectangle. Replaces x/y/width/height on input; on output those remain as its bounding box.";
                        readonly items: {
                            readonly type: "object";
                            readonly additionalProperties: false;
                            readonly required: readonly ["x", "y"];
                            readonly properties: {
                                readonly x: {
                                    readonly type: "number";
                                    readonly description: "X coordinate in millimetres (origin top-left, +x right).";
                                };
                                readonly y: {
                                    readonly type: "number";
                                    readonly description: "Y coordinate in millimetres (+y DOWN, screen convention).";
                                };
                            };
                        };
                    };
                    readonly arcs: {
                        readonly type: "array";
                        readonly description: "The ring's curved edges, one entry per `polygon` vertex: entry k is the edge from vertex k to vertex k+1 (the last, the closing edge back to the first), `arc (x,y) radius R [cw|ccw] [major]` as a wall point's `arc`, or null where the edge is straight. Present only on a ring with an arc; ignoring it leaves the chords.";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly description: "A curved edge: `arc (x,y) radius R [cw|ccw] [major]`, from its vertex to the next.";
                                readonly type: "object";
                                readonly additionalProperties: false;
                                readonly required: readonly ["radius"];
                                readonly properties: {
                                    readonly radius: {
                                        readonly type: "number";
                                        readonly exclusiveMinimum: 0;
                                        readonly description: "Radius in millimetres.";
                                    };
                                    readonly dir: {
                                        readonly enum: readonly ["cw", "ccw"];
                                        readonly description: "Which way round, as the reader sees it on the sheet. Defaults to `ccw`.";
                                    };
                                    readonly major: {
                                        readonly type: "boolean";
                                        readonly description: "Take the long way round. Omitted when false.";
                                    };
                                };
                            }, {
                                readonly type: "null";
                            }];
                        };
                    };
                    readonly area: {
                        readonly type: "number";
                        readonly description: "Output-only: floor area in square metres (2 dp).";
                    };
                    readonly floor_polygon: {
                        readonly type: "array";
                        readonly description: "Output-only: the room's floor ring — a rectangle's four corners (clockwise from top-left), or the polygon's own vertices.";
                        readonly items: {
                            readonly type: "object";
                            readonly additionalProperties: false;
                            readonly required: readonly ["x", "y"];
                            readonly properties: {
                                readonly x: {
                                    readonly type: "number";
                                    readonly description: "X coordinate in millimetres (origin top-left, +x right).";
                                };
                                readonly y: {
                                    readonly type: "number";
                                    readonly description: "Y coordinate in millimetres (+y DOWN, screen convention).";
                                };
                            };
                        };
                    };
                };
            };
        };
        readonly walls_from_rooms: {
            readonly type: "object";
            readonly additionalProperties: false;
            readonly required: readonly ["exterior", "partition"];
            readonly description: "`walls from rooms` (ADR 0028 §3): derive every wall from the rooms — an exterior ring on their outline and a partition on each shared edge. The derived walls are not listed in `walls`.";
            readonly properties: {
                readonly exterior: {
                    readonly type: "number";
                    readonly exclusiveMinimum: 0;
                    readonly description: "Exterior ring thickness in millimetres.";
                };
                readonly partition: {
                    readonly type: "number";
                    readonly exclusiveMinimum: 0;
                    readonly description: "Partition thickness in millimetres.";
                };
                readonly except: {
                    readonly type: "array";
                    readonly items: {
                        readonly type: "string";
                    };
                    readonly description: "Room ids left out of the derivation.";
                };
                readonly status: {
                    readonly type: "string";
                    readonly enum: readonly ["existing", "demolish", "new"];
                    readonly description: "`status existing|demolish|new`: the status of every wall the statement derives (as on a wall). Omitted when not written.";
                };
                readonly open: {
                    readonly type: "array";
                    readonly description: "`open [id=] between A and B [width]`: the pair's partition is voided by a derived leaf-less opening across its clear span (not listed in `openings`).";
                    readonly items: {
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly required: readonly ["between"];
                        readonly properties: {
                            readonly between: {
                                readonly type: "array";
                                readonly items: {
                                    readonly type: "string";
                                };
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly description: "The two room ids.";
                            };
                            readonly id: {
                                readonly type: "string";
                                readonly description: "The derived opening's id, when the clause gives one.";
                            };
                            readonly width: {
                                readonly type: "number";
                                readonly exclusiveMinimum: 0;
                                readonly description: "Opening width in millimetres, centred on the clear span.";
                            };
                        };
                    };
                };
                readonly between: {
                    readonly type: "array";
                    readonly description: "`between A and B thickness t`: that one partition's thickness.";
                    readonly items: {
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly required: readonly ["between", "thickness"];
                        readonly properties: {
                            readonly between: {
                                readonly type: "array";
                                readonly items: {
                                    readonly type: "string";
                                };
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly description: "The two room ids.";
                            };
                            readonly thickness: {
                                readonly type: "number";
                                readonly exclusiveMinimum: 0;
                                readonly description: "Partition thickness in millimetres.";
                            };
                        };
                    };
                };
            };
        };
        readonly walls: {
            readonly type: "array";
            readonly description: "Wall polylines (poché-filled; host doors/windows/openings).";
            readonly items: {
                readonly type: "object";
                readonly additionalProperties: false;
                readonly required: readonly ["points"];
                readonly properties: {
                    readonly instance: {
                        readonly type: "string";
                        readonly description: "Output-only, and present only when the payload carries `instances`: the placed instance this row was born inside. The row is that instance's element in plan coordinates under its dotted id (`west.kit`), kept for a reader that only wants geometry. On input a marked row is regenerated from its component and an edit to it is IGNORED: edit `components[].body` (or `instances[]`) instead. A marked row's `id` must start with `<instance>.` (a dimension has none), so a root row cannot be marked and lost by mistake (E_JSON_SCHEMA). Never present on a row inside `components[].body`.";
                    };
                    readonly id: {
                        readonly type: "string";
                        readonly description: "Unique wall id.";
                    };
                    readonly category: {
                        readonly type: "string";
                        readonly description: "Free-form category, e.g. \"exterior\" or \"partition\"; also a host reference.";
                    };
                    readonly points: {
                        readonly type: "array";
                        readonly minItems: 2;
                        readonly description: "Polyline vertices in order.";
                        readonly items: {
                            readonly type: "object";
                            readonly additionalProperties: false;
                            readonly required: readonly ["x", "y"];
                            readonly properties: {
                                readonly arc: {
                                    readonly type: "object";
                                    readonly additionalProperties: false;
                                    readonly required: readonly ["radius"];
                                    readonly description: "`arc (x,y) radius R [cw|ccw] [major]`: the edge ARRIVING at this point is a circular arc, and x/y are its end, so ignoring this key leaves the chord. Not on a wall's first point.";
                                    readonly properties: {
                                        readonly radius: {
                                            readonly type: "number";
                                            readonly exclusiveMinimum: 0;
                                            readonly description: "Radius in millimetres.";
                                        };
                                        readonly dir: {
                                            readonly enum: readonly ["cw", "ccw"];
                                            readonly description: "Which way round, as the reader sees it on the sheet. Defaults to `ccw`.";
                                        };
                                        readonly major: {
                                            readonly type: "boolean";
                                            readonly description: "Take the long way round. Omitted when false.";
                                        };
                                    };
                                };
                                readonly x: {
                                    readonly type: "number";
                                    readonly description: "X coordinate in millimetres (origin top-left, +x right).";
                                };
                                readonly y: {
                                    readonly type: "number";
                                    readonly description: "Y coordinate in millimetres (+y DOWN, screen convention).";
                                };
                            };
                        };
                    };
                    readonly thickness: {
                        readonly type: "number";
                        readonly description: "Wall thickness in millimetres.";
                    };
                    readonly height: {
                        readonly type: "number";
                        readonly exclusiveMinimum: 0;
                        readonly maximum: 100000;
                        readonly description: "How tall the wall STANDS, in millimetres — a vertical height, NOT a plan extent like a room's `height`. Defaults to the plan's `storey_height` (3000). It draws nothing: a floor plan is a horizontal cut. An opening's `head` may not exceed it.";
                    };
                    readonly status: {
                        readonly type: "string";
                        readonly enum: readonly ["existing", "demolish", "new"];
                        readonly description: "What becomes of the wall in a remodel: `existing` (the default when omitted), `demolish` or `new`. A `demolish` wall is drawn but encloses nothing, hosts nothing (a door, window or opening in it is E_OPENING_ON_DEMOLISHED_WALL) and counts in no area; where it stood between two rooms, they are joined. Omitted when not written.";
                    };
                    readonly closed: {
                        readonly type: "boolean";
                        readonly description: "Whether the polyline closes back to its first vertex.";
                    };
                    readonly material: {
                        readonly type: "string";
                        readonly description: "Hatch material (brick, concrete, …); omitted for the default poché.";
                    };
                    readonly material_scale: {
                        readonly type: "number";
                        readonly description: "Hatch tile-size multiplier (after material).";
                    };
                    readonly material_angle: {
                        readonly type: "number";
                        readonly description: "Extra hatch rotation in degrees (after material).";
                    };
                };
            };
        };
        readonly openings: {
            readonly type: "array";
            readonly description: "Doors, windows and leaf-less cased openings — all must lie on a wall.";
            readonly items: {
                readonly type: "object";
                readonly additionalProperties: false;
                readonly required: readonly ["kind", "width"];
                readonly properties: {
                    readonly instance: {
                        readonly type: "string";
                        readonly description: "Output-only, and present only when the payload carries `instances`: the placed instance this row was born inside. The row is that instance's element in plan coordinates under its dotted id (`west.kit`), kept for a reader that only wants geometry. On input a marked row is regenerated from its component and an edit to it is IGNORED: edit `components[].body` (or `instances[]`) instead. A marked row's `id` must start with `<instance>.` (a dimension has none), so a root row cannot be marked and lost by mistake (E_JSON_SCHEMA). Never present on a row inside `components[].body`.";
                    };
                    readonly kind: {
                        readonly enum: readonly KindsWith<"opening">[];
                        readonly description: "Opening kind.";
                    };
                    readonly id: {
                        readonly type: "string";
                        readonly description: "Unique opening id.";
                    };
                    readonly x: {
                        readonly type: "number";
                        readonly description: "Center X in millimetres (on the wall centerline).";
                    };
                    readonly y: {
                        readonly type: "number";
                        readonly description: "Center Y in millimetres (on the wall centerline).";
                    };
                    readonly on: {
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly required: readonly ["wall", "at"];
                        readonly description: "Wall-attached placement (alternative to x/y): walk `wall` to position `at`.";
                        readonly properties: {
                            readonly wall: {
                                readonly type: "string";
                                readonly description: "Host wall id or category to walk.";
                            };
                            readonly at: {
                                readonly type: "string";
                                readonly description: "Position along the wall: a percentage (\"40%\"), millimetres (\"1200\"), or \"center\".";
                            };
                        };
                    };
                    readonly relation: {
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly description: "Relational placement as written (ADR 0028 §5), alternative to x/y on input: `between` two rooms (the wall on their shared edge) or `edge` (`<room>.top|bottom|left|right`, the exterior wall on it), at `at` (`center`, `<mm> from start|end|<room>.<edge>`, `axis <label>`; a window on an edge may leave it out).";
                        readonly properties: {
                            readonly between: {
                                readonly type: "array";
                                readonly items: {
                                    readonly type: "string";
                                };
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly description: "The two room ids whose shared edge run hosts the opening.";
                            };
                            readonly edge: {
                                readonly type: "string";
                                readonly description: "A room edge, `<room>.top|bottom|left|right`.";
                            };
                            readonly at: {
                                readonly type: "string";
                                readonly description: "The position along the run or the edge, as written.";
                            };
                        };
                    };
                    readonly width: {
                        readonly type: "number";
                        readonly description: "Opening width in millimetres.";
                    };
                    readonly wall: {
                        readonly type: "string";
                        readonly description: "Host wall by id or category (else nearest).";
                    };
                    readonly hinge: {
                        readonly enum: readonly ["left", "right"];
                        readonly description: "Hinge side relative to the wall direction: a door's, or a `casement` or `tilt_turn` window's when one was written.";
                    };
                    readonly swing: {
                        readonly enum: readonly ["in", "out"];
                        readonly description: "Hinged: which side of the wall the leaf sweeps to. Barn/bifold: which face the panel hangs on or folds toward. Not accepted on a sliding or pocket door.";
                    };
                    readonly swing_building: {
                        readonly enum: readonly ["inward", "outward"];
                        readonly description: `\`swing ${string}\` as written: relative to the building (towards or away from the one face of the host wall that has floor), beside the wall-relative \`swing\` it resolved to. On input it wins over \`swing\`.`;
                    };
                    readonly door_kind: {
                        readonly enum: readonly ["hinged", "sliding", "barn", "bifold", "pocket", "garage", "double", "glazed_sliding"];
                        readonly description: "Door kind (default `hinged`, in which case this is omitted). A non-hinged kind has no swing arc; `hinge` is not accepted on one.";
                    };
                    readonly window_kind: {
                        readonly enum: readonly ["fixed", "casement", "tilt", "tilt_turn", "sliding"];
                        readonly description: "Window only. The kind word as written; omitted on a window with none.";
                    };
                    readonly slide: {
                        readonly enum: readonly ["left", "right"];
                        readonly description: "Which way a sliding-family panel travels to open, along the wall's direction (as `hinge` is). Sliding family only.";
                    };
                    readonly mirror: {
                        readonly type: "boolean";
                        readonly description: "Door only. True on a door inside a reflecting `place` frame: it records the frame's reflection (a sliding door takes the other track), not the leaf's handedness. Absent otherwise. Output-only: `planFromJson` refuses `true` with E_JSON_MIRROR.";
                    };
                    readonly open: {
                        readonly type: "number";
                        readonly minimum: 0;
                        readonly maximum: 1;
                        readonly description: "How far the panel is DRAWN open, 0–1 (default 0.5). A drawing fact only — no measured output reads it. Sliding family only.";
                    };
                    readonly sill: {
                        readonly type: "number";
                        readonly minimum: 0;
                        readonly maximum: 100000;
                        readonly description: "Bottom of the glazing above this storey's floor, in millimetres (default 900 — GB 50352-2019's minimum for a residential external window). WINDOW ONLY: a door and a cased opening start at the floor. 0 is legal and means a floor-length window. Draws nothing.";
                    };
                    readonly head: {
                        readonly type: "number";
                        readonly exclusiveMinimum: 0;
                        readonly maximum: 100000;
                        readonly description: "Top of the opening above this storey's floor, in millimetres — 2100 for a door or a window, the host wall's own height for a cased opening. Must be above `sill` and no higher than the host wall. Draws nothing.";
                    };
                };
            };
        };
        readonly furniture: {
            readonly type: "array";
            readonly description: "Furniture and plumbing/kitchen fixtures.";
            readonly items: {
                readonly type: "object";
                readonly additionalProperties: false;
                readonly required: readonly ["category"];
                readonly properties: {
                    readonly instance: {
                        readonly type: "string";
                        readonly description: "Output-only, and present only when the payload carries `instances`: the placed instance this row was born inside. The row is that instance's element in plan coordinates under its dotted id (`west.kit`), kept for a reader that only wants geometry. On input a marked row is regenerated from its component and an edit to it is IGNORED: edit `components[].body` (or `instances[]`) instead. A marked row's `id` must start with `<instance>.` (a dimension has none), so a root row cannot be marked and lost by mistake (E_JSON_SCHEMA). Never present on a row inside `components[].body`.";
                    };
                    readonly category: {
                        readonly type: "string";
                        readonly description: "Furniture category, e.g. bed, sofa, wc, basin, stove.";
                    };
                    readonly id: {
                        readonly type: "string";
                        readonly description: "Unique furniture id.";
                    };
                    readonly room: {
                        readonly type: "string";
                        readonly description: "Owning room id (`in <room>`).";
                    };
                    readonly x: {
                        readonly type: "number";
                        readonly description: "Top-left corner X in millimetres (resolved footprint).";
                    };
                    readonly y: {
                        readonly type: "number";
                        readonly description: "Top-left corner Y in millimetres (resolved footprint).";
                    };
                    readonly width: {
                        readonly type: "number";
                        readonly description: "Plan-axis width in millimetres.";
                    };
                    readonly height: {
                        readonly type: "number";
                        readonly description: "Plan-axis height in millimetres.";
                    };
                    readonly rotate: {
                        readonly enum: readonly [0, 90, 180, 270];
                        readonly description: "Quarter-turn rotation of the drawn symbol.";
                    };
                    readonly mirror: {
                        readonly type: "boolean";
                        readonly description: "True on a fixture that writes `mirror` and on every fixture inside a reflecting `place` frame, the two composed: it records the reflection, not the glyph's handedness, so a symmetric symbol carries it too (a handed one is drawn as its mirror image). Absent otherwise. `planFromJson` prints it as the `mirror` clause, and refuses it with E_JSON_MIRROR on a dotted id, a flattened instance's piece.";
                    };
                    readonly centered: {
                        readonly type: "boolean";
                        readonly description: "Room-relative placement: centre inside `room`.";
                    };
                    readonly anchor: {
                        readonly enum: readonly FurnitureAnchor[];
                        readonly description: "Room-relative placement: anchor to a corner/edge of `room`.";
                    };
                    readonly inset: {
                        readonly type: "number";
                        readonly description: "Inset (mm) from the anchored edge.";
                    };
                    readonly flush: {
                        readonly type: "boolean";
                        readonly description: "Measure the anchored edge from the backing wall's inner face (needs `anchor`).";
                    };
                    readonly against_wall: {
                        readonly type: "string";
                        readonly description: "Wall-anchored placement: back onto this wall id/category.";
                    };
                    readonly segment: {
                        readonly type: "number";
                        readonly description: "Which segment of a multi-segment wall (for against_wall).";
                    };
                    readonly segment_select: {
                        readonly type: "string";
                        readonly pattern: string;
                        readonly description: "A segment selector as written (for against_wall): `north|south|east|west` or `containing <room>.<edge>`; re-emitted in place of `segment`.";
                    };
                    readonly offset: {
                        readonly type: "number";
                        readonly description: "Distance (mm) along the segment (for against_wall) or the room edge (for against_edge).";
                    };
                    readonly side: {
                        readonly enum: readonly ["left", "right"];
                        readonly description: "Which wall face to back onto (for against_wall).";
                    };
                    readonly against_edge: {
                        readonly type: "string";
                        readonly description: "Edge-anchored placement: back onto this room edge (`<room>.top|bottom|left|right`).";
                    };
                    readonly facing: {
                        readonly type: "string";
                        readonly description: "Id of the piece, rectangular room or opening this piece faces; its turn is derived.";
                    };
                    readonly clear_front: {
                        readonly type: "number";
                        readonly exclusiveMinimum: 0;
                        readonly description: "Declared clear depth (mm) in front.";
                    };
                    readonly clear_sides: {
                        readonly type: "number";
                        readonly exclusiveMinimum: 0;
                        readonly description: "Declared clear depth (mm) at each side.";
                    };
                    readonly label: {
                        readonly type: "string";
                        readonly description: "Label for the generic rectangle fallback.";
                    };
                };
            };
        };
        readonly dims: {
            readonly type: "array";
            readonly description: "Dimension lines.";
            readonly items: {
                readonly type: "object";
                readonly additionalProperties: false;
                readonly required: readonly ["from", "to"];
                readonly properties: {
                    readonly instance: {
                        readonly type: "string";
                        readonly description: "Output-only, and present only when the payload carries `instances`: the placed instance this row was born inside. The row is that instance's element in plan coordinates under its dotted id (`west.kit`), kept for a reader that only wants geometry. On input a marked row is regenerated from its component and an edit to it is IGNORED: edit `components[].body` (or `instances[]`) instead. A marked row's `id` must start with `<instance>.` (a dimension has none), so a root row cannot be marked and lost by mistake (E_JSON_SCHEMA). Never present on a row inside `components[].body`.";
                    };
                    readonly from: {
                        readonly description: "Start point.";
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly required: readonly ["x", "y"];
                        readonly properties: {
                            readonly x: {
                                readonly type: "number";
                                readonly description: "X coordinate in millimetres (origin top-left, +x right).";
                            };
                            readonly y: {
                                readonly type: "number";
                                readonly description: "Y coordinate in millimetres (+y DOWN, screen convention).";
                            };
                        };
                    };
                    readonly to: {
                        readonly description: "End point.";
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly required: readonly ["x", "y"];
                        readonly properties: {
                            readonly x: {
                                readonly type: "number";
                                readonly description: "X coordinate in millimetres (origin top-left, +x right).";
                            };
                            readonly y: {
                                readonly type: "number";
                                readonly description: "Y coordinate in millimetres (+y DOWN, screen convention).";
                            };
                        };
                    };
                    readonly offset: {
                        readonly type: "number";
                        readonly description: "Perpendicular offset of the dimension line in millimetres.";
                    };
                    readonly text: {
                        readonly type: "string";
                        readonly description: "Override text; defaults to the measured length.";
                    };
                    readonly mirror: {
                        readonly type: "boolean";
                        readonly description: "True on a dimension inside a reflecting `place` frame: it records the frame's reflection (the side a zero-offset call-out's number reads on). Absent otherwise. Output-only: `planFromJson` refuses `true` with E_JSON_MIRROR.";
                    };
                };
            };
        };
        readonly columns: {
            readonly type: "array";
            readonly description: "Structural columns.";
            readonly items: {
                readonly type: "object";
                readonly additionalProperties: false;
                readonly required: readonly ["x", "y", "width", "height"];
                readonly properties: {
                    readonly instance: {
                        readonly type: "string";
                        readonly description: "Output-only, and present only when the payload carries `instances`: the placed instance this row was born inside. The row is that instance's element in plan coordinates under its dotted id (`west.kit`), kept for a reader that only wants geometry. On input a marked row is regenerated from its component and an edit to it is IGNORED: edit `components[].body` (or `instances[]`) instead. A marked row's `id` must start with `<instance>.` (a dimension has none), so a root row cannot be marked and lost by mistake (E_JSON_SCHEMA). Never present on a row inside `components[].body`.";
                    };
                    readonly id: {
                        readonly type: "string";
                        readonly description: "Unique column id.";
                    };
                    readonly x: {
                        readonly type: "number";
                        readonly description: "Top-left corner X in millimetres.";
                    };
                    readonly y: {
                        readonly type: "number";
                        readonly description: "Top-left corner Y in millimetres.";
                    };
                    readonly width: {
                        readonly type: "number";
                        readonly description: "Width in millimetres.";
                    };
                    readonly height: {
                        readonly type: "number";
                        readonly description: "Height in millimetres.";
                    };
                };
            };
        };
        readonly outdoor: {
            readonly type: "array";
            readonly description: "Ground surfaces outside the building (`outdoor`): lawn, paving, deck, water, a balcony. NOT rooms: they are in no `rooms` row, no area total and no `edges`/`input_graph` fact, and they obstruct nothing. A rectangle (x/y/width/height) or an explicit `polygon` ring. Omitted when the plan has none.";
            readonly items: {
                readonly type: "object";
                readonly additionalProperties: false;
                readonly required: readonly ["kind"];
                readonly anyOf: readonly [{
                    readonly required: readonly ["x", "y", "width", "height"];
                }, {
                    readonly required: readonly ["polygon"];
                }];
                readonly properties: {
                    readonly instance: {
                        readonly type: "string";
                        readonly description: "Output-only, and present only when the payload carries `instances`: the placed instance this row was born inside. The row is that instance's element in plan coordinates under its dotted id (`west.kit`), kept for a reader that only wants geometry. On input a marked row is regenerated from its component and an edit to it is IGNORED: edit `components[].body` (or `instances[]`) instead. A marked row's `id` must start with `<instance>.` (a dimension has none), so a root row cannot be marked and lost by mistake (E_JSON_SCHEMA). Never present on a row inside `components[].body`.";
                    };
                    readonly id: {
                        readonly type: "string";
                        readonly description: "Unique surface id.";
                    };
                    readonly kind: {
                        readonly enum: readonly ["lawn", "planting", "paving", "deck", "gravel", "water", "driveway", "patio", "balcony", "sand", "soil"];
                        readonly description: "Which ground surface: decides the hatch, the tint and the CAD layer.";
                    };
                    readonly x: {
                        readonly type: "number";
                        readonly description: "Top-left corner X in millimetres (a polygon's bounding box on output).";
                    };
                    readonly y: {
                        readonly type: "number";
                        readonly description: "Top-left corner Y in millimetres (a polygon's bounding box on output).";
                    };
                    readonly width: {
                        readonly type: "number";
                        readonly description: "Width in millimetres.";
                    };
                    readonly height: {
                        readonly type: "number";
                        readonly description: "Height in millimetres (a plan extent, not a vertical height).";
                    };
                    readonly polygon: {
                        readonly type: "array";
                        readonly minItems: 3;
                        readonly description: "An implicitly-closed simple ring of >=3 vertices instead of the rectangle; replaces x/y/width/height on input. Not on a `balcony`, which is rectangle-only.";
                        readonly items: {
                            readonly type: "object";
                            readonly additionalProperties: false;
                            readonly required: readonly ["x", "y"];
                            readonly properties: {
                                readonly x: {
                                    readonly type: "number";
                                    readonly description: "X coordinate in millimetres (origin top-left, +x right).";
                                };
                                readonly y: {
                                    readonly type: "number";
                                    readonly description: "Y coordinate in millimetres (+y DOWN, screen convention).";
                                };
                            };
                        };
                    };
                    readonly label: {
                        readonly type: "string";
                        readonly description: "Printed name, drawn with the area beneath it.";
                    };
                    readonly rail: {
                        readonly type: "array";
                        readonly description: "`rail <edges>` as written, on a `balcony` only: on output the sides it rails (an empty array is `rail none`); on input `all` and `none` are accepted too. Omitted when the rail is derived (every edge with no wall behind it), which the way back derives again.";
                        readonly items: {
                            readonly enum: readonly ["top", "bottom", "left", "right", "all", "none"];
                        };
                    };
                };
            };
        };
        readonly fences: {
            readonly type: "array";
            readonly description: "Fence runs on the ground (`fence`): straight polylines. NOT walls: a fence hosts no opening and is in no `walls` row. Omitted when the plan has none.";
            readonly items: {
                readonly type: "object";
                readonly additionalProperties: false;
                readonly required: readonly ["points"];
                readonly properties: {
                    readonly instance: {
                        readonly type: "string";
                        readonly description: "Output-only, and present only when the payload carries `instances`: the placed instance this row was born inside. The row is that instance's element in plan coordinates under its dotted id (`west.kit`), kept for a reader that only wants geometry. On input a marked row is regenerated from its component and an edit to it is IGNORED: edit `components[].body` (or `instances[]`) instead. A marked row's `id` must start with `<instance>.` (a dimension has none), so a root row cannot be marked and lost by mistake (E_JSON_SCHEMA). Never present on a row inside `components[].body`.";
                    };
                    readonly id: {
                        readonly type: "string";
                        readonly description: "Unique fence id.";
                    };
                    readonly style: {
                        readonly enum: readonly ["picket", "panel", "post"];
                        readonly description: "How it draws. Defaults to `picket`.";
                    };
                    readonly points: {
                        readonly type: "array";
                        readonly minItems: 2;
                        readonly description: "Polyline vertices in order, straight runs only.";
                        readonly items: {
                            readonly type: "object";
                            readonly additionalProperties: false;
                            readonly required: readonly ["x", "y"];
                            readonly properties: {
                                readonly x: {
                                    readonly type: "number";
                                    readonly description: "X coordinate in millimetres (origin top-left, +x right).";
                                };
                                readonly y: {
                                    readonly type: "number";
                                    readonly description: "Y coordinate in millimetres (+y DOWN, screen convention).";
                                };
                            };
                        };
                    };
                    readonly closed: {
                        readonly type: "boolean";
                        readonly description: "Whether the run closes back to its first vertex.";
                    };
                };
            };
        };
        readonly components: {
            readonly type: "array";
            readonly description: "The components the plan's placed instances were made from. Present (with `instances`, and with `instance` on every flattened instance row) ONLY on a storey where a placed component derives its walls with `walls from rooms`; every other payload has neither key, and a placed plan without that statement is exported flattened. Each body is what one instance resolved to in the component's own frame and names (`liv`, not `west.liv`), with the same row shapes as the root: the `walls from rooms` statement as written, never the walls it derives. A component that took parameters is carried parameterless, its arguments already applied. planFromJson prints each as `component <name>() { … }`. Not representable (planToJson refuses, E_JSON_DERIVED_IN_INSTANCE): a nested `place`, two instances of one component with different bodies, an imported component.";
            readonly items: {
                readonly type: "object";
                readonly additionalProperties: false;
                readonly required: readonly ["name", "body"];
                readonly properties: {
                    readonly name: {
                        readonly type: "string";
                        readonly description: "The component name, as `place` names it.";
                    };
                    readonly body: {
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly required: readonly ["rooms", "walls", "openings", "furniture"];
                        readonly description: "The component's statements in its LOCAL frame and names; the root row shapes.";
                        readonly properties: {
                            readonly rooms: {
                                readonly $ref: "#/properties/rooms";
                            };
                            readonly walls: {
                                readonly $ref: "#/properties/walls";
                            };
                            readonly walls_from_rooms: {
                                readonly $ref: "#/properties/walls_from_rooms";
                            };
                            readonly openings: {
                                readonly $ref: "#/properties/openings";
                            };
                            readonly furniture: {
                                readonly $ref: "#/properties/furniture";
                            };
                            readonly dims: {
                                readonly $ref: "#/properties/dims";
                            };
                            readonly columns: {
                                readonly $ref: "#/properties/columns";
                            };
                            readonly outdoor: {
                                readonly $ref: "#/properties/outdoor";
                            };
                            readonly fences: {
                                readonly $ref: "#/properties/fences";
                            };
                        };
                    };
                };
            };
        };
        readonly instances: {
            readonly type: "array";
            readonly description: "The placed instances, in source order, as `describe().instances` lists them; present exactly when `components` is. planFromJson prints each as `place <component>() as <name> at (x,y) [rotate r] [mirror m]`, after the root statements: the round trip is byte-identical for a plan whose `place`s follow its root statements (one that places first comes back in that grouped order).";
            readonly items: {
                readonly type: "object";
                readonly additionalProperties: false;
                readonly required: readonly ["name", "component", "at"];
                readonly properties: {
                    readonly name: {
                        readonly type: "string";
                        readonly description: "The `as <name>` instance name; one level, so never dotted.";
                    };
                    readonly component: {
                        readonly type: "string";
                        readonly description: "A `components[].name`.";
                    };
                    readonly at: {
                        readonly description: "Where the component's local (0,0) lands, in plan coordinates.";
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly required: readonly ["x", "y"];
                        readonly properties: {
                            readonly x: {
                                readonly type: "number";
                                readonly description: "X coordinate in millimetres (origin top-left, +x right).";
                            };
                            readonly y: {
                                readonly type: "number";
                                readonly description: "Y coordinate in millimetres (+y DOWN, screen convention).";
                            };
                        };
                    };
                    readonly rotate: {
                        readonly enum: readonly [0, 90, 180, 270];
                        readonly description: "Quarter-turn of the instance (omitted when 0).";
                    };
                    readonly mirror: {
                        readonly enum: readonly ["x", "y"];
                        readonly description: "Axis reflection of the instance, applied before the rotation.";
                    };
                };
            };
        };
        readonly title: {
            readonly type: "object";
            readonly additionalProperties: false;
            readonly description: "Title-block metadata.";
            readonly properties: {
                readonly project: {
                    readonly type: "string";
                    readonly description: "Project name.";
                };
                readonly drawn_by: {
                    readonly type: "string";
                    readonly description: "Author / drafter.";
                };
                readonly date: {
                    readonly type: "string";
                    readonly description: "Date string.";
                };
                readonly number: {
                    readonly type: "string";
                    readonly description: "Drawing number, e.g. A-101.";
                };
                readonly revision: {
                    readonly type: "string";
                    readonly description: "Drawing revision, e.g. B.";
                };
            };
        };
        readonly edges: {
            readonly type: "array";
            readonly description: "Output-only: connector edges from the modeled door/opening access graph.";
            readonly items: {
                readonly type: "object";
                readonly additionalProperties: false;
                readonly required: readonly ["from", "to", "via", "type"];
                readonly properties: {
                    readonly from: {
                        readonly type: "string";
                        readonly description: "One endpoint (room id or `exterior`).";
                    };
                    readonly to: {
                        readonly type: "string";
                        readonly description: "Other endpoint (room id or `exterior`).";
                    };
                    readonly via: {
                        readonly enum: readonly ["door", "opening"];
                        readonly description: "Whether the connector is a door or a cased opening.";
                    };
                    readonly type: {
                        readonly enum: readonly ["interior", "front"];
                        readonly description: "`front` connects the exterior (an entrance); else `interior`.";
                    };
                };
            };
        };
        readonly input_graph: {
            readonly type: "object";
            readonly description: "Output-only: interior-door adjacency dict, keyed by room id → neighbouring room ids.";
            readonly additionalProperties: {
                readonly type: "array";
                readonly items: {
                    readonly type: "string";
                };
            };
        };
    };
};

/**
 * OpenPlan3D's two file formats read into one model, in OpenPlan3D's own units (centimetres, plan
 * x right, y down), with every default OpenPlan3D applies filled in and every value the importer
 * does not carry over written into a {@link Ledger}.
 *
 * Source of truth: github.com/laanlabs/openPlan3D (MIT) at commit
 * 98f9cb467e4045c6abc5d9880ada1f03dff50c68 — the web project validator `readProject`
 * (`src/lib/utils/projectValidation.ts`), the interchange validator `validateRoomPlan`
 * (`roomplanValidation.ts`) and its importer `importRoomPlan` / `importRoomPlanFloors`
 * (`roomplanImport.ts`). The checks and the defaults are theirs, in their order; a file either
 * validator refuses is refused here with the same path and reason, as an `E_IMPORT_FORMAT`
 * diagnostic, never a throw. Not ported: the checks of fields this importer drops whole
 * (`details`, `customModels`, `projectPackage`, `interchange`), and date parsing.
 *
 * Pure: no I/O, no clock, no randomness, no trigonometry; every read is charged to the step
 * meter (`src/expr.ts`) before the work it pays for.
 */
/*!
 * Portions of this file are adapted from OpenPlan3D (https://github.com/laanlabs/openPlan3D),
 * commit 98f9cb467e4045c6abc5d9880ada1f03dff50c68, which carries this licence:
 *
 * MIT License
 *
 * Copyright (c) 2026 theLodgeStudio
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

type OpenPlan3dFormat = "web" | "handoff";
/** One input entity that is not in the output, and why. */
interface DroppedEntity {
    kind: string;
    id: string;
    path: string;
    reason: string;
}
/** One input field whose value is not in the output (counted over every record that has it). */
interface DroppedField {
    field: string;
    count: number;
    reason: string;
}
interface KindCount {
    in: number;
    mapped: number;
    dropped: number;
}

/**
 * `openPlan3dToArch`: an OpenPlan3D plan (github.com/laanlabs/openPlan3D, MIT) as ArchLang source,
 * so `fmt`, `lint`, `validate` and `compile` apply to it, plus a report of everything that was not
 * carried over. The CLI's `arch import --from openplan3d` is this function and a file read.
 *
 * Two inputs, told apart as OpenPlan3D tells them (`isRoomPlanJson`): the web project JSON
 * (centimetres) and the prepared RoomPlan interchange JSON (metres). Both are read into one model
 * (`openplan3d-model.ts`), rooms are found as OpenPlan3D finds them (`openplan3d-rooms.ts`), and the
 * model is written out here.
 *
 * Units: every length becomes millimetres, ×10 from centimetres and ×1000 from metres (an
 * interchange file goes through OpenPlan3D's own metres-to-centimetres step first), then rounded to
 * the nearest 0.001 mm with halves away from zero. Nothing else is rounded or snapped.
 *
 * Pure, synchronous and deterministic: no I/O, clock, randomness or trigonometry; numbers print
 * through `src/num-format.ts`. Range: every input coordinate and length (wall ends, curve points,
 * thicknesses, opening widths and heights, a stair's, column's or piece's centre with its extent,
 * section centres, floor elevations) is held to `MODEL_RANGE_MM` before anything is built, and
 * every number written into the source is checked again as it is printed; either gives
 * `E_OUT_OF_RANGE` and no source. Compile's own number-domain check stays the backstop for what
 * it derives from them. The work is charged to the evaluation step meter and stops with
 * `E_IMPORT_LIMIT` past it, as does a file of more than `MAX_IMPORT_LEVELS` storeys. A file
 * OpenPlan3D's own validators refuse gives `E_IMPORT_FORMAT` diagnostics with their path and
 * reason. Nothing is dropped without a report entry: every dropped entity and every dropped field
 * is in the report, and each gives a `W_IMPORT_DROPPED` warning, except fields whose loss changes
 * nothing on a plan (project and capture metadata, editor settings, format markers, a room's
 * stored area: {@link QUIET_REASONS}), which are listed in the report without a warning. It never
 * throws on its input.
 *
 * What is not carried over goes to `dropped` or a `W_IMPORT_DROPPED`, never silently.
 */

interface OpenPlan3dImportOptions {
    /** Read the input as this format instead of detecting it. */
    format?: OpenPlan3dFormat;
    /**
     * The plan's title for an interchange file, which carries none of its own (OpenPlan3D names
     * such an import after its file). A web project's own `name` always wins.
     */
    name?: string;
}
/** One element id that had to change to be an ArchLang id. */
interface OpenPlan3dIdChange {
    kind: string;
    from: string;
    to: string;
    /** The storey it is on, for a plan with more than one. */
    level?: number;
}
interface OpenPlan3dImportReport {
    format: OpenPlan3dFormat;
    /** The unit the file is written in. */
    units: "cm" | "m";
    /** The storeys written, lowest first. */
    levels: {
        level: number;
        name: string;
        height_mm?: number;
    }[];
    /** Per input kind: how many were read, written out, and dropped (`in = mapped + dropped`). */
    counts: Record<string, KindCount>;
    /** Rooms found as closed wall loops, and how many of them carry a name. */
    rooms: {
        detected: number;
        named: number;
    };
    /** Every input entity not written out, and why. */
    dropped: DroppedEntity[];
    /** Every input field whose value is not in the output, counted, and why. */
    fields: DroppedField[];
    /** What OpenPlan3D would do on import that this conversion does not. */
    notes: string[];
    /** Ids rewritten to be ArchLang identifiers. */
    ids: OpenPlan3dIdChange[];
}
interface OpenPlan3dImportResult {
    /** True when `source` was produced (warnings allowed). */
    ok: boolean;
    /** The `.arch` source; absent when any error diagnostic was raised. */
    source?: string;
    /** `E_IMPORT_FORMAT`, `E_OUT_OF_RANGE`, `E_IMPORT_LIMIT`, `W_IMPORT_DROPPED`. No spans: the input is JSON. */
    diagnostics: Diagnostic[];
    /** Absent when the file could not be read at all. */
    report?: OpenPlan3dImportReport;
}
/** Convert a parsed OpenPlan3D document (web project or prepared RoomPlan interchange). */
declare function openPlan3dToArch(json: unknown, options?: OpenPlan3dImportOptions): OpenPlan3dImportResult;

/**
 * The intent channel — author-time checking of a brief's INTENT against a plan.
 *
 * This lifts the eval's judge-v2 scoring core into the core package so the same
 * intent contract a brief is measured against is checkable while authoring. A brief's
 * {@link Intent} (what the source text asked for, as data) compiles to a flat list of
 * {@link Predicate}s, each checked against a plan's {@link SceneSummary} — the same
 * `describe()` facts a text-only agent verifies against. {@link validateIntent} runs the
 * whole pipeline (`describe` → compile → check) and returns typed, catalogued
 * {@link IntentViolation}s with Nickel-style blame messages.
 *
 * Gating mirrors judge v2: room count / existence / area / total-area / windows gate
 * (a real deliverable miss), and so do the brief-bound measures (a room's width, depth or
 * exact size, the gross internal area: PS4.4); adjacency and reachability score as subscores but never
 * gate — one-shot topology is what the LOOP tools (`archlang fix`/`suggest`/`validate
 * --graph`) address, not one-shot generation. Whether a diagnostic feedback loop beats
 * equal-budget resampling is an open question; nothing here decides it.
 *
 * Pure, synchronous, deterministic; zero-dependency (no `node:` imports). Problems are
 * returned as violations/diagnostics, never thrown.
 */

/**
 * What a `windows.facing` may name: a plain TRUE-COMPASS letter, or one of the derived
 * direction names a plan's `site` block licenses ({@link SymbolicFacing}), which resolves
 * to a letter through `describe().site` at check time.
 *
 * A symbolic name is the SAME assertion written differently — "a window facing the
 * equator side" is "a window facing S" once the site is known — so it rides the existing
 * `room-windows` predicate rather than a new kind, and does not change its gating tier.
 * Asserting one against a plan with no `site` is `E_INTENT_NO_SITE`: unanswerable, never
 * a silent pass or a silent miss.
 *
 * **The `_side` names are a drafting heuristic, not a measured daylight outcome** — see
 * `src/site.ts`. `equator_side` asserts an aspect, not sunlight.
 */
type IntentFacing = CompassLetter | SymbolicFacing;
/**
 * A floor-plan brief's semantic expectations, as data. Every field is BRIEF-grounded
 * (derived from the prompt's words, not any golden's labels/geometry): concepts come
 * from the {@link import("./intent-concepts.js")} vocabulary, and quantitative bands
 * (`areaM2`/`totalAreaM2`) carry a `source` quote from the brief so a failure can cite
 * what licensed the number. `adjacency`/`reachable` are advisory (scored, never gating).
 *
 * Band conventions (normative — see `INTENT_JSON_SCHEMA`): "about/around/~N m²" or a
 * bare "N m²" → min/max at ±10% of N; "at least N m²" → `min` only (open top);
 * qualitative size words → no area assertion. Count discipline: assert `rooms` only when
 * the brief ENUMERATES the rooms.
 */
interface Intent {
    /** Optional schema URI for editor tooling; ignored by the check. */
    $schema?: string;
    /** Optional identifier for the intent file; ignored by the check. */
    $id?: string;
    /** Exact expected room count, over every storey. Assert only when the brief enumerates the
     *  rooms. */
    rooms?: number;
    /** Rooms the brief names, as concepts, with optional count/area/window bands. Rooms on any
     *  storey count. */
    roomsInclude?: {
        concept: string;
        count?: {
            min?: number;
            max?: number;
        };
        areaM2?: {
            min?: number;
            max?: number;
            source: string;
        };
        /** Window presence/count the brief requires for this room (gating). `facing`, when
         *  present, restricts the count to windows whose host wall faces that TRUE COMPASS
         *  direction — `describe().windows[].facing`, which reads the page direction against
         *  the plan's `north` setting — so assert it only when the brief states an
         *  orientation. It may be a letter or one of the plan's site-derived names
         *  ({@link IntentFacing}); a symbolic name against a plan with no `site` is
         *  `E_INTENT_NO_SITE`. */
        windows?: {
            min?: number;
            max?: number;
            facing?: IntentFacing;
        };
    }[];
    /** Total floor-area band, summed over every storey — only where the brief states a number.
     *  At least one bound; an open top ("at least N m²") sets `min` alone. */
    totalAreaM2?: {
        min?: number;
        max?: number;
        source: string;
    };
    /** Interior-door adjacency the brief licenses, on any one storey: `{ conceptA: [conceptB, …] }`.
     *  Advisory. */
    adjacency?: {
        requiredEdges: Record<string, string[]>;
        source: string;
    };
    /** Every room reachable from a modeled entrance — asserted only on brief license. Advisory. */
    reachable?: boolean;
    /**
     * Gross internal area band (m²): the floor inside the exterior walls' inner faces,
     * `describe().totals.gross_internal_area_m2` — the figure a brief's "about N m²" means. On a
     * plan with `level` blocks, the building's: `totals.gross_internal_area_all_levels_m2`.
     * Same band conventions and `source` rule as {@link totalAreaM2}. Gating.
     */
    grossInternalAreaM2?: {
        min?: number;
        max?: number;
        source: string;
    };
    /**
     * Room sizes the brief STATES, bound to one room each (PS4.4). `room` is the room's id or
     * its exact label. Widths and depths are on wall centrelines (the room's own `size`):
     * `widthMm` is its extent along the page's x axis, `depthMm` along y; `sizeMm` is an exact
     * size, `w × h` in either orientation, within `tolerance` mm (default 0). A polygon or
     * circular room has no single width and is refused, never approximated. Gating.
     */
    roomDimensions?: RoomDimensionIntent[];
}
/** One {@link Intent.roomDimensions} entry: at least one of the three measures. */
interface RoomDimensionIntent {
    /** The room's id, or its label exactly as written. */
    room: string;
    widthMm?: {
        min?: number;
        max?: number;
        source: string;
    };
    depthMm?: {
        min?: number;
        max?: number;
        source: string;
    };
    sizeMm?: {
        w: number;
        h: number;
        tolerance?: number;
        source: string;
    };
}
/** Why a brief-bound measure has no value on a plan: the room selector found no room or more
 *  than one, the room is not a rectangle, the plan did not resolve, or the plan has no gross
 *  internal area (`describe().totals.gross_internal_area_omitted`). */
type IntentUnmeasuredReason = "room-not-found" | "room-ambiguous" | "room-not-rectangular" | "plan-unresolved" | GrossAreaReason;
/** What a brief-bound measure read off the plan ({@link AssertionResult.measure}). */
interface IntentMeasureReading {
    /** What was measured, as a person names it: `"Bedroom 1" width`, `gross internal area`. */
    what: string;
    unit: "mm" | "m2";
    /** The value read: one for a band, `[w, h]` for an exact size. Absent when unmeasured. */
    measured?: number[];
    /**
     * Signed residual per value: `0` inside the band, `measured − min` below it (negative),
     * `measured − max` above it; for an exact size, `measured − target` on each axis (in the
     * orientation that fits best). Absent when unmeasured.
     */
    residual?: number[];
    /** Why there is no value. Present only then. */
    reason?: IntentUnmeasuredReason;
    /** The storey the measure reads (a bound room's, or the first storey with no gross internal
     *  area), present only on a multi-storey plan. */
    level?: number;
    /** An exact size matched with its sides swapped (the room stands turned); present only then. */
    turned?: true;
}
/** A row of {@link IntentCheckResult.measures}: the reading, its intent path and its verdict. */
interface IntentMeasure extends IntentMeasureReading {
    path: string;
    pass: boolean;
}
/** A single checkable intent claim. `source` carries the brief phrase that licensed
 *  a quantitative band, so a failure message can cite it. `gate` marks whether the
 *  predicate contributes to the conjunctive pass/fail (vs. subscore-only). */
type Predicate = {
    kind: "room-count";
    exact: number;
    expectedCirc: number;
    gate: true;
} | {
    kind: "room-exists";
    concept: string;
    min: number;
    max?: number;
    gate: true;
} | {
    kind: "room-area";
    concept: string;
    min: number;
    minM2?: number;
    maxM2?: number;
    source: string;
    gate: true;
} | {
    kind: "total-area";
    minM2: number;
    maxM2: number;
    source: string;
    gate: true;
} | {
    kind: "adjacent";
    a: string;
    b: string;
    source: string;
    gate: false;
} | {
    kind: "reachable";
    gate: false;
} | {
    kind: "room-windows";
    concept: string;
    min: number;
    max?: number;
    facing?: IntentFacing;
    gate: true;
} | {
    kind: "gross-area";
    minM2: number;
    maxM2: number;
    source: string;
    gate: true;
} | {
    kind: "room-dimension";
    room: string;
    axis: "width" | "depth";
    minMm?: number;
    maxMm?: number;
    source: string;
    gate: true;
} | {
    kind: "room-size";
    room: string;
    w: number;
    h: number;
    toleranceMm: number;
    source: string;
    gate: true;
};
interface AssertionResult {
    predicate: Predicate;
    pass: boolean;
    /** Human-readable outcome; on a failing gate predicate this becomes the failure line. */
    detail: string;
    /** Graded contribution for the rooms subscore (room-count only: 1 exact, 0.5 ±1, else 0). */
    score?: number;
    /** What a brief-bound measure (`gross-area`, `room-dimension`, `room-size`) read; absent
     *  on every other kind, so their results are what they always were. */
    measure?: IntentMeasureReading;
    /** A symbolic `windows.facing` the plan's `site` cannot name because the block writes no
     *  `street` (RM-D144). Present only then, so every other result is what it always was. */
    siteWithoutStreet?: true;
}
/** The four scored dimensions. `rooms`/`labels` are always present (every brief pins a
 *  room count and named rooms); `area`/`adjacency` are `null` when the brief asserts
 *  neither, so an unasserted dimension is not counted as a perfect (or failing) score. */
interface Subscores {
    rooms: number;
    labels: number;
    area: number | null;
    adjacency: number | null;
}
/** The thirteen catalogued blame codes {@link validateIntent} emits. */
type IntentCode = "E_INTENT_INFEASIBLE" | "E_INTENT_ROOM_MISSING" | "E_INTENT_ROOM_COUNT" | "E_INTENT_ROOM_AREA" | "E_INTENT_TOTAL_AREA" | "E_INTENT_NOT_ADJACENT" | "E_INTENT_NO_DOOR" | "E_INTENT_UNREACHABLE" | "E_INTENT_NO_WINDOW" | "E_INTENT_NO_SITE" | "E_INTENT_GROSS_AREA" | "E_INTENT_ROOM_DIMENSION" | "E_INTENT_UNMEASURED";
/** A failed intent assertion, blamed to a code, message, and originating predicate.
 *  `gate` is false for advisory (adjacency/reachability) violations — they are reported
 *  and scored but never fail {@link IntentCheckResult.ok}. */
interface IntentViolation {
    code: IntentCode;
    message: string;
    gate: boolean;
    predicate: Predicate;
    /** `E_INTENT_INFEASIBLE` only: the intent paths whose numbers cannot all hold, sorted. Its
     *  `predicate` is the one the conflict is judged against (the total-area ceiling's, for a
     *  capacity conflict). Absent on every other code. */
    conflicts?: string[];
}
/** The result of checking a brief's {@link Intent} against a plan. `ok` is true when the
 *  plan compiles and every GATING assertion passes (advisory misses do not clear it). */
interface IntentCheckResult {
    ok: boolean;
    /** Passing assertions (gating and advisory). */
    satisfied: number;
    /** All assertions checked. */
    total: number;
    violations: IntentViolation[];
    subscores: Subscores;
    assertions: AssertionResult[];
    /** The plan's compile diagnostics (empty when it compiles). */
    diagnostics: Diagnostic[];
    /** One row per brief-bound measure (gross internal area, a room's width, depth or exact
     *  size), in assertion order: the value read and its residual, or why there is none.
     *  Present only when the intent asserts one, so every other result is unchanged. */
    measures?: IntentMeasure[];
}
/** Lower a brief's {@link Intent} into the flat predicate list. */
declare function compileIntent(intent: Intent): Predicate[];
/**
 * Check every predicate against a plan summary. `room-exists`/`room-area`/`room-windows`
 * are resolved over a one-room-one-concept assignment (rubric §2) computed up front by
 * {@link assignRooms}: a matching that lets every concept reach its `min` wherever the
 * plan's rooms allow it, then each spare room to the first concept that matches it.
 * `adjacent` deliberately matches over ALL rooms (rubric §4 — required-edge subset
 * semantics); `total-area`/`room-count` are plan-wide. On a plan with `level` blocks all of
 * these read every storey ({@link storeysOf}), so a summary's `levels[]` outranks its
 * top-level `rooms`, `windows`, `totals` and `input_graph`.
 */
declare function checkPredicates(preds: Predicate[], summary: SceneSummary, plan?: {
    siteWithoutStreet?: boolean;
}): AssertionResult[];
/** Project the four scored dimensions from a checked predicate list. `rooms`/`labels`
 *  default to a full 1 when the brief pins neither (nothing to penalize). `room-windows`
 *  joins the `labels` fraction — it is an existence/count-family claim, and (like every
 *  new-kind predicate) it is unused by the current corpus, so the projection is unchanged
 *  for the six lifted kinds. */
declare function projectSubscores(results: AssertionResult[]): Subscores;
/**
 * Check a brief's {@link Intent} against ArchLang `source`. Compiles the intent to
 * predicates, evaluates them over `describe(source)`'s facts, and returns the passes,
 * subscores, and catalogued violations. A non-compiling plan yields an empty summary, so
 * every gating assertion fails naturally and `diagnostics` carries the compile errors.
 *
 * `ok` is true when the plan compiled AND no GATING assertion failed (advisory
 * adjacency/reachability misses are listed and scored but never clear `ok`).
 *
 * Before any plan is judged, the contract itself is checked ({@link proveInfeasible} over
 * {@link intentRequirements}): when its numbers provably cannot all hold, one
 * `E_INTENT_INFEASIBLE` violation, whose message states the arithmetic, leads `violations`. The
 * band misses it causes are still listed after it, and `satisfied`, `total`, `subscores` and
 * `ok` are what the assertions alone give (a contract no plan can meet already fails `ok`).
 */
declare function validateIntent(source: string, intent: Intent, opts?: DescribeOptions): IntentCheckResult;
/** A deterministic, actionable correction prompt per violation (advisory data, ADR
 *  0005 — never auto-applied). One string per violation, in violation order. Each names
 *  the measured fact so the author sees current-vs-target without re-running the tool. */
declare function feedbackForResult(result: IntentCheckResult): string[];
/**
 * Validate an untrusted value as an {@link Intent} (zero-dep, no throw). Returns the typed
 * intent (or null on any error) plus pathed error strings (e.g.
 * `/roomsInclude/0/concept: expected a string`). Unknown keys are errors
 * (additionalProperties-false discipline); `areaM2`/`totalAreaM2` require a `source` and
 * at least one bound; counts are integers ≥ 0 with min ≤ max.
 */
declare function intentFromJson(value: unknown): {
    intent: Intent | null;
    errors: string[];
};
/**
 * The JSON Schema (2020-12) for an {@link Intent}, description-rich for LLM consumption.
 * The single source of truth: `scripts/gen-intent-schema.ts` writes it to
 * `schemas/intent.schema.json` and a drift test regenerates it in-memory to compare.
 *
 * The field descriptions carry Gate G1's two NORMATIVE requirements (stated as rules):
 * the area BAND CONVENTIONS and the room-count DISCIPLINE. `additionalProperties: false`
 * throughout, mirroring `intentFromJson`.
 */
declare const INTENT_JSON_SCHEMA: {
    readonly $schema: "https://json-schema.org/draft/2020-12/schema";
    readonly $id: "https://archlang.uk/intent.schema.json";
    readonly title: "ArchLang Intent";
    readonly description: "A floor-plan brief's checkable INTENT as structured data — what the source TEXT asked for, independent of any one drawing. Every field is BRIEF-grounded (derived from the prompt's words, not a golden's geometry). Area bands follow one convention everywhere: a brief's \"about/around/~N m²\" or a bare \"N m²\" sets both bounds to ±10% of N; \"at least N m²\" sets `min` only (open top); qualitative size words (compact, generous, large, spacious) license NO area assertion — omit the band rather than invent bounds. Assertions are checked against `describe()` facts; room count / existence / area / windows / gross internal area / room dimensions GATE (a real deliverable miss), while `adjacency`/`reachable` are ADVISORY (scored, never gating).";
    readonly type: "object";
    readonly additionalProperties: false;
    readonly properties: {
        readonly $schema: {
            readonly type: "string";
            readonly description: "Optional. The URI of the schema this file follows (e.g. this schema's `$id`), for editor tooling; ignored by the check.";
        };
        readonly $id: {
            readonly type: "string";
            readonly description: "Optional. An identifier for this intent file; ignored by the check.";
        };
        readonly rooms: {
            readonly type: "integer";
            readonly minimum: 0;
            readonly description: "Exact expected room count, over every storey of a plan with `level` blocks. RULE: assert a count ONLY when the brief ENUMERATES the rooms; do not derive a count from under-determined wording (\"a few rooms\", \"some bedrooms\"). A single surplus room is tolerated only when it is pure circulation (a hall/corridor) — policy B.";
        };
        readonly roomsInclude: {
            readonly type: "array";
            readonly description: "Rooms the brief names, as CONCEPTS (bathroom, master-bedroom, tea-point, …) rather than literal labels, each optionally carrying a count band, area band, and window requirement. Rooms on any storey count.";
            readonly items: {
                readonly type: "object";
                readonly additionalProperties: false;
                readonly required: readonly ["concept"];
                readonly properties: {
                    readonly concept: {
                        readonly type: "string";
                        readonly description: "A brief-level room concept the plan must contain (e.g. \"bathroom\", \"living-room\"). Matched against produced rooms by label → room_type → uses.";
                    };
                    readonly count: {
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly description: "How many rooms of this concept the brief calls for (default: at least 1).";
                        readonly properties: {
                            readonly min: {
                                readonly type: "integer";
                                readonly minimum: 0;
                                readonly description: "Minimum rooms of this concept (default 1).";
                            };
                            readonly max: {
                                readonly type: "integer";
                                readonly minimum: 0;
                                readonly description: "Maximum rooms of this concept.";
                            };
                        };
                    };
                    readonly areaM2: {
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly required: readonly ["source"];
                        readonly anyOf: readonly [{
                            readonly required: readonly ["min"];
                        }, {
                            readonly required: readonly ["max"];
                        }];
                        readonly description: "Per-room floor-area band in square metres. RULE — assert ONLY where the brief gives a number for this room: \"about/around/~N m²\" or a bare \"N m²\" → min/max at ±10% of N; \"at least N m²\" → `min` only; qualitative words (compact/generous/large) → assert NOTHING (omit areaM2).";
                        readonly properties: {
                            readonly min: {
                                readonly type: "number";
                                readonly description: "Lower bound (m²).";
                            };
                            readonly max: {
                                readonly type: "number";
                                readonly description: "Upper bound (m²); omit for an open \"at least\" band.";
                            };
                            readonly source: {
                                readonly type: "string";
                                readonly description: "The brief phrase that licensed the band, quoted, so a failure can cite it.";
                            };
                        };
                    };
                    readonly windows: {
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly description: "Window presence/count the brief requires for this room (GATING). Assert only where the brief asks for a window (\"give the bedroom a window\").";
                        readonly properties: {
                            readonly min: {
                                readonly type: "integer";
                                readonly minimum: 0;
                                readonly description: "Minimum windows (defaults to 1 when `windows` is present).";
                            };
                            readonly max: {
                                readonly type: "integer";
                                readonly minimum: 0;
                                readonly description: "Maximum windows in the room.";
                            };
                            readonly facing: {
                                readonly type: "string";
                                readonly enum: readonly string[];
                                readonly description: "TRUE COMPASS direction the window's wall faces, read against the plan's `north` setting. Under the default `north up` the page's top is north, so a top-edge window faces N, bottom S, left W, right E; under e.g. `north right` a right-edge window faces N instead. Restricts the count to windows facing this way. Assert ONLY when the brief states an orientation. The five NAMES (`street`, `back`, `equator_side`, `sunrise_side`, `sunset_side`) are the same assertion written against the plan's `site` block, which resolves each to a letter — asserting one against a plan with no `site` is E_INTENT_NO_SITE, not a silent miss. NOTE: `equator_side`/`sunrise_side`/`sunset_side` are a DRAFTING HEURISTIC for an aspect, NOT a measured daylight outcome — ArchLang has no sun model, latitude or date, so `equator_side` asserts \"a window on the equator-facing facade\" and nothing more. Prefer them only where the brief itself speaks in those terms.";
                            };
                        };
                    };
                };
            };
        };
        readonly totalAreaM2: {
            readonly type: "object";
            readonly additionalProperties: false;
            readonly required: readonly ["source"];
            readonly anyOf: readonly [{
                readonly required: readonly ["min"];
            }, {
                readonly required: readonly ["max"];
            }];
            readonly description: "Total floor-area band in square metres, summed over every storey of a plan with `level` blocks. Same band conventions as `areaM2`: \"about/~N\" or bare N → ±10%; \"at least N\" → `min` only; qualitative words → omit. At least one of min/max is required. A `max` below what the `roomsInclude` area floors add up to (each times its `count.min`) is reported first as E_INTENT_INFEASIBLE, with the sum: the brief cannot be met, so relax a number rather than redraw.";
            readonly properties: {
                readonly min: {
                    readonly type: "number";
                    readonly description: "Lower bound (m²).";
                };
                readonly max: {
                    readonly type: "number";
                    readonly description: "Upper bound (m²); omit for an open \"at least\" band.";
                };
                readonly source: {
                    readonly type: "string";
                    readonly description: "The brief phrase that licensed the band, quoted.";
                };
            };
        };
        readonly adjacency: {
            readonly type: "object";
            readonly additionalProperties: false;
            readonly required: readonly ["requiredEdges", "source"];
            readonly description: "Interior-door adjacency the brief licenses. ADVISORY tier: each edge scores as a subscore but NEVER gates (a one-shot topology miss is what the loop tools — `archlang fix`/`suggest`/`validate --graph` — address, not a hard fail). Assert only where the brief's words license it.";
            readonly properties: {
                readonly requiredEdges: {
                    readonly type: "object";
                    readonly description: "{ conceptA: [conceptB, …] } — each named pair of concepts must share an interior door or cased opening in the plan, on any one storey.";
                    readonly additionalProperties: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                };
                readonly source: {
                    readonly type: "string";
                    readonly description: "The brief phrase that licensed the adjacency, quoted.";
                };
            };
        };
        readonly reachable: {
            readonly type: "boolean";
            readonly description: "Assert that every room is reachable from a modeled entrance. ADVISORY tier: scored, never gating. Assert only where the brief's words license it (e.g. \"no room reached through another\").";
        };
        readonly grossInternalAreaM2: {
            readonly type: "object";
            readonly additionalProperties: false;
            readonly required: readonly ["source"];
            readonly anyOf: readonly [{
                readonly required: readonly ["min"];
            }, {
                readonly required: readonly ["max"];
            }];
            readonly description: "Gross internal area band in square metres: the floor inside the exterior walls' INNER FACES (`describe().totals.gross_internal_area_m2`), which is what a client's \"about 70 m²\" means — `totalAreaM2` runs to wall centrelines and reads several per cent larger. On a plan with `level` blocks it binds the BUILDING: the sum over every storey (`totals.gross_internal_area_all_levels_m2`). Same band conventions as `areaM2`. GATING. A plan with no closed exterior wall ring has no such figure and fails as E_INTENT_UNMEASURED, never a silent pass.";
            readonly properties: {
                readonly min: {
                    readonly type: "number";
                    readonly description: "Lower bound (m²).";
                };
                readonly max: {
                    readonly type: "number";
                    readonly description: "Upper bound (m²); omit for an open \"at least\" band.";
                };
                readonly source: {
                    readonly type: "string";
                    readonly description: "The brief phrase that licensed the band, quoted.";
                };
            };
        };
        readonly roomDimensions: {
            readonly type: "array";
            readonly description: "Room sizes the brief STATES, each bound to one room (GATING): \"the living room at least 4 m wide\", \"a 3.2 × 3.6 m bedroom\". Measured on wall centrelines from the room's own rectangle; every number the brief does not state is free to flex. A polygon or circular room has no single width and fails as E_INTENT_UNMEASURED, as does a selector that names no room or more than one. Assert only numbers the brief gives.";
            readonly items: {
                readonly type: "object";
                readonly additionalProperties: false;
                readonly required: readonly ["room"];
                readonly anyOf: readonly [{
                    readonly required: readonly ["widthMm"];
                }, {
                    readonly required: readonly ["depthMm"];
                }, {
                    readonly required: readonly ["sizeMm"];
                }];
                readonly properties: {
                    readonly room: {
                        readonly type: "string";
                        readonly minLength: 1;
                        readonly description: "The room's id, or its label exactly as written, on any storey. A selector that matches more than one room (a shared label, an id repeated on two storeys, an id of one room that is another's label) is refused: bind by an id no other room shares.";
                    };
                    readonly widthMm: {
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly required: readonly ["source"];
                        readonly anyOf: readonly [{
                            readonly required: readonly ["min"];
                        }, {
                            readonly required: readonly ["max"];
                        }];
                        readonly description: "Band on the room's extent along the page's x axis (its `size` W), in mm.";
                        readonly properties: {
                            readonly min: {
                                readonly type: "number";
                                readonly description: "Lower bound (mm).";
                            };
                            readonly max: {
                                readonly type: "number";
                                readonly description: "Upper bound (mm).";
                            };
                            readonly source: {
                                readonly type: "string";
                                readonly description: "The brief phrase that licensed the band, quoted.";
                            };
                        };
                    };
                    readonly depthMm: {
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly required: readonly ["source"];
                        readonly anyOf: readonly [{
                            readonly required: readonly ["min"];
                        }, {
                            readonly required: readonly ["max"];
                        }];
                        readonly description: "Band on the room's extent along the page's y axis (its `size` H), in mm.";
                        readonly properties: {
                            readonly min: {
                                readonly type: "number";
                                readonly description: "Lower bound (mm).";
                            };
                            readonly max: {
                                readonly type: "number";
                                readonly description: "Upper bound (mm).";
                            };
                            readonly source: {
                                readonly type: "string";
                                readonly description: "The brief phrase that licensed the band, quoted.";
                            };
                        };
                    };
                    readonly sizeMm: {
                        readonly type: "object";
                        readonly additionalProperties: false;
                        readonly required: readonly ["w", "h", "source"];
                        readonly description: "An exact size: the room's rectangle is `w × h` mm in EITHER orientation (a brief's \"3.2 × 3.6 m\" names a rectangle, not which way it faces), each side within `tolerance` mm. Use `widthMm`/`depthMm` to bind an orientation.";
                        readonly properties: {
                            readonly w: {
                                readonly type: "number";
                                readonly exclusiveMinimum: 0;
                                readonly description: "One side (mm).";
                            };
                            readonly h: {
                                readonly type: "number";
                                readonly exclusiveMinimum: 0;
                                readonly description: "The other side (mm).";
                            };
                            readonly tolerance: {
                                readonly type: "number";
                                readonly minimum: 0;
                                readonly description: "Allowed difference per side (mm); default 0.";
                            };
                            readonly source: {
                                readonly type: "string";
                                readonly description: "The brief phrase that licensed the size, quoted.";
                            };
                        };
                    };
                };
            };
        };
    };
};

/**
 * The intent channel's concept vocabulary — production name resolution for the
 * NL→ArchLang intent contract.
 *
 * A "concept" is a brief-level room idea ("bathroom", "master bedroom", "tea point").
 * A produced room (a {@link RoomSummary}) matches a concept by, in order:
 *   1. its normalized `label` matching one of the concept's `labels` (token-bounded), then
 *   2. its `room_type` being in the concept's `roomTypes`, then
 *   3. its `uses[]` intersecting the concept's `uses`.
 * Label match wins so a specifically-labelled room is not miscounted by a broad type.
 * This kills the label-wording failure class at the production layer, not only in the eval.
 *
 * ORACLE ISOLATION (load-bearing, and unchanged by moving this into core): this table is
 * the SCORER's definition of "what the brief asked for". It is deliberately NOT enumerated
 * in any agent-facing prose (SKILL.md / spec.llm.md / docs), and the eval's author prompt
 * is `spec.llm.md` only — this vocabulary never enters a model prompt. If it did, the eval
 * would be measuring itself. Oracle isolation is enforced behaviourally (prompt-building
 * code never imports this) and source-checked; see `eval/synonyms.ts`'s header and
 * `test/g1.test.ts`. The eval re-points at this module (a later step) so eval and
 * production judge from ONE table.
 *
 * This byte-mirrors `eval/synonyms.ts` (the CONCEPTS table and matchers are identical) with
 * one difference: the room-matching entry point ({@link roomsMatchingConcept}) does not
 * throw on an unknown concept — it falls back to a literal id/label/uses/room_type match
 * (production leniency). The eval corpus only ever names table keys, and a test pins that a
 * typo still fails loudly there.
 */

/** Bump when the concept table or matching semantics change (pinned by a test). */
declare const SYNONYMS_VERSION = 1;
/** One brief-level room concept. All three matcher inputs are optional but `labels`
 *  is always present (a concept is named, first, by the words a brief would use). */
interface Concept {
    /** Natural-language names a brief might use; matched against a room label. */
    labels: string[];
    /** Canonical `room_type` values that satisfy the concept (fallback after labels). */
    roomTypes?: string[];
    /** ArchLang `uses` tags that satisfy the concept (last-resort fallback). */
    uses?: string[];
}
/**
 * The concept table. Alphabetized by key. `roomTypes` uses the canonical
 * {@link import("./plan-json.js").RoomType} spelling (LivingRoom, MasterRoom, …).
 *
 * Additions beyond the roadmap starter set (documented):
 *   - `private-office`: labels-only (no `roomTypes`/`uses`) so it matches only rooms
 *     labelled like "Office 1"/"Office 2" and NOT sibling `StudyRoom`s such as a
 *     Reception or Meeting Room (which the golden also types `StudyRoom`). Needed by
 *     the `reception-suite` brief's "two private offices".
 */
declare const CONCEPTS: Readonly<Record<string, Concept>>;
/** Whether `concept` is a known key in the {@link CONCEPTS} table. */
declare function isKnownConcept(concept: string): boolean;
/**
 * The rooms that satisfy a named concept.
 *
 * A table key resolves exactly as {@link roomMatchesConcept} (label → room_type → uses,
 * token-bounded) — the same judgment the eval makes. An UNKNOWN concept (production
 * leniency; the eval corpus never hits this — its concepts are all table keys) falls back
 * to a literal match: `normalized(id)` equals the normalized concept, OR the concept
 * token-matches the label, OR the concept is one of the room's `uses`, OR it equals the
 * room's `room_type` case-insensitively.
 */
declare function roomsMatchingConcept(concept: string, rooms: readonly RoomSummary[]): RoomSummary[];
/** Whether a room is circulation: `room_type === "Entrance"`, OR `uses` includes
 *  `"hall"`, OR its normalized label matches the hall/corridor concept labels. This is
 *  the classifier behind the policy-B "one surplus circulation room" room-count band. */
declare function isCirculationRoom(room: RoomSummary): boolean;

/**
 * `diffPlans(sourceA, sourceB)` — a pure, structural semantic diff of two plans.
 *
 * Where {@link import("./describe.js").describe} turns one source into *facts*, this
 * turns two sources into the *delta* between them: which rooms were added, removed,
 * resized, moved or relabeled; which doors/windows/openings appeared, vanished, changed
 * width or were re-hosted; which walls (authored or derived) came, went, moved, resized or
 * changed thickness; which furniture came and went; and the before/after plan totals. It
 * runs on top of `describe()` plus the walls and opening hosts of the same resolve
 * (`describeWithAutoIds`'s `fabric`), so it inherits the same purity, determinism and
 * never-throw contract. Every loop is one pass per element list with map lookups.
 *
 * Pure, synchronous, deterministic. It never throws on bad input: a side that fails
 * to resolve yields `{ ok: false, …empty… }`.
 *
 * Task 4 layers circulation deltas and human-readable summary sentences on top of the
 * {@link PlanDiff} returned here; those fields (`circulation`, `summary`) are present
 * but stay empty in this task. **The exported type shapes are frozen API** — ArchCanvas
 * consumes `PlanDiff` verbatim.
 */

interface RoomChange {
    id: string;
    label?: string;
    /** `moved`: the same shape at another position (appended; it used to read "resized"). */
    change: "added" | "removed" | "resized" | "relabeled" | "moved";
    areaBeforeM2?: number;
    areaAfterM2?: number;
    /** Signed mm delta of each bbox edge in plan coordinates (after − before); "resized" only. */
    edges?: {
        top: number;
        bottom: number;
        left: number;
        right: number;
    };
    /** "moved" only: the translation (mm, after − before, +y down) that carries the room's shape
     *  onto its new one, read off the shape's own vertices (or a circle's centre). */
    offset?: {
        dx: number;
        dy: number;
    };
}
interface OpeningChange {
    id: string;
    kind: "door" | "window" | "opening";
    /** `rehosted` (appended): same width, but its host or the spaces it joins changed. */
    change: "added" | "removed" | "resized" | "rehosted";
    widthBeforeMm?: number;
    widthAfterMm?: number;
    /** The spaces it joins (a window: the room it serves), on the side the change reports. */
    between?: string[];
    /** Present on a "rehosted" entry, and on a "resized" one whose host changed too: the wall
     *  it stood in before and after, named as a person would (`wall "p"`, `the partition between
     *  "a" and "b"`, `the exterior wall derived from the rooms`; `no wall`), and its relational
     *  placement as written (`between a and b`, `on r.top`) when it has one. */
    hostBefore?: string;
    hostAfter?: string;
    relationBefore?: string;
    relationAfter?: string;
    /** Present when the spaces it joins changed: {@link between} before the edit. */
    betweenBefore?: string[];
}
/**
 * One wall's change (appended section). Authored walls carry their `id`; a wall `walls from
 * rooms` derived has none an author can type, so it is named by its relation (`name`).
 */
interface WallChange {
    /** How a person names it: `wall "<id>"`, `the partition between "a" and "b"`, … */
    name: string;
    /** The authored id; absent on a derived wall. */
    id?: string;
    /** True on a wall `walls from rooms` derived. */
    derived?: true;
    category: string;
    /** `rethickened`: same line, new thickness. A moved or resized wall whose thickness also
     *  changed carries both thickness fields under its geometric change. */
    change: "added" | "removed" | "moved" | "resized" | "rethickened";
    /** "moved" only: the translation (mm, +y down) carrying its centreline onto the new one. */
    offset?: {
        dx: number;
        dy: number;
    };
    /** Centreline length (mm; a closed wall's perimeter, an arc measured on the arc). */
    lengthBeforeMm?: number;
    lengthAfterMm?: number;
    thicknessBeforeMm?: number;
    thicknessAfterMm?: number;
    /** A wall placed by relation that moved or resized because these rooms (after-side ids)
     *  moved or resized: it followed them. */
    follows?: string[];
}
interface FurnitureChange {
    id: string;
    category: string;
    change: "added" | "removed";
}
interface CirculationChange {
    roomId: string;
    walkDistanceBeforeMm: number;
    walkDistanceAfterMm: number;
    bottleneckBeforeMm: number;
    bottleneckAfterMm: number;
}
interface PlanDiff {
    ok: boolean;
    diagnostics: Diagnostic[];
    rooms: RoomChange[];
    openings: OpeningChange[];
    furniture: FurnitureChange[];
    totals: {
        floorAreaBeforeM2: number;
        floorAreaAfterM2: number;
        roomsBefore: number;
        roomsAfter: number;
    };
    circulation: CirculationChange[];
    summary: string[];
    /** Walls added, removed, moved, resized or re-thickened (appended; authored and derived). */
    walls: WallChange[];
}
/**
 * Diff two ArchLang sources into a {@link PlanDiff}. Never throws: if either side
 * fails to resolve, returns `{ ok: false, …empty arrays… }` with the collected
 * error diagnostics.
 *
 * @example
 * const d = diffPlans(oldSrc, newSrc);
 * if (d.ok) for (const r of d.rooms) console.log(r.id, r.change);
 */
declare function diffPlans(sourceA: string, sourceB: string, opts?: DescribeOptions): PlanDiff;

/**
 * A tiny, zero-dependency line-based unified diff (LCS backtrack + hunk grouping).
 *
 * Pure core: no I/O, no Node APIs, deterministic — `compile()`'s purity rules apply.
 * It produces standard unified-diff text (`--- a`/`+++ b` headers, `@@ -l,c +l,c @@`
 * hunks, ` `/`-`/`+` lines) between two `.arch` sources — enough for a reader (human or
 * agent) to see exactly what a rewrite changed. Used by the dataset generator's
 * fix→repair trajectories and by `arch fix`'s diff preview / `--dry-run`.
 */
/**
 * Unified diff between `aText` and `bText`, with `context` lines of surrounding context
 * (default 3). Returns `""` when the two are identical. Trailing-newline handling: the
 * text is split on `\n` and a trailing empty element (from a final newline) is dropped so
 * line counts read naturally.
 */
declare function unifiedDiff(aText: string, bText: string, aName?: string, bName?: string, context?: number): string;

/**
 * The lock check (preview-and-remodel card B1, decision D6): `impact(before, after, { lock })`
 * and `arch impact --against old.arch --lock <id,…>`. A lock names elements that must not
 * change between two versions of a plan; it is checked, never written in the source (no
 * syntax: `keep locked` is parked, card B2).
 *
 * **Named before locked.** A lock names an element by the `id=` its author wrote. An assigned
 * id (`room_3`, `window_2`) is positional: it shifts when a statement is inserted ahead of it
 * (PS0.23), so a lock on it could follow another element. Such a lock, and one naming no
 * element `impact` compares, is refused with `E_LOCK_UNNAMED`, and the hint says to write `id=`.
 *
 * **What a violation is.** The lock reads `impact`'s own `changed[]` (pairing by resolved id,
 * on top of `diffPlans`), so it sees exactly the change classes that report sees on the lowest
 * storey: `moved` (also an opening slid along an unchanged wall), `resized` (a wall's length,
 * a room's edges, an opening's width), `rehosted` (another wall, relation or joined spaces),
 * `rethickened`, `vanished`/`appeared`, a door's `swing` (its hinge side or swing direction),
 * and `changed` (any other resolved field: a door's kind, a window's sill, a 10 mm nudge below
 * `diffPlans`' tolerance). A relabel is not a violation: a label is not geometry. Each violation
 * is `E_LOCKED_ELEMENT_CHANGED` with the element's span on each side it exists on.
 *
 * Pure, synchronous, deterministic; one map lookup per locked id.
 */

/** Where an element's statement stands on one side: its byte span, in `file` when imported. */
interface LockSpan {
    span: [number, number];
    /** The imported module the span is measured in; absent for the plan's own file. */
    file?: string;
}
/** One locked element that changed. */
interface LockViolation {
    code: "E_LOCKED_ELEMENT_CHANGED";
    /** The locked id. */
    id: string;
    kind: string;
    change: "moved" | "resized" | "rehosted" | "rethickened" | "swing" | "changed" | "vanished" | "appeared";
    /** How it changed, as `impact` phrases it (`moved 100 mm right`, `swing in → out`). */
    detail: string;
    message: string;
    /** Its statement on the before side; absent when it appeared. */
    before?: LockSpan;
    /** Its statement on the after side; absent when it vanished. */
    after?: LockSpan;
}
/** One lock that cannot be checked. */
interface LockRefusal {
    code: "E_LOCK_UNNAMED";
    id: string;
    message: string;
    hint: string;
    /** The element the name resolves to on each side, when it resolves to one. */
    before?: LockSpan;
    after?: LockSpan;
}
/** `ImpactReport.lock`: present only when a lock was asked for. */
interface ImpactLock {
    /** Checked, with no violation and no refusal. */
    ok: boolean;
    /** Both sides resolved, so the lock was compared at all. */
    checked: boolean;
    /** The locked ids, deduplicated, in the order given. */
    locked: string[];
    violations: LockViolation[];
    refused: LockRefusal[];
}
/** One element of one side as the lock reads it. */
interface LockElement {
    kind: string;
    /** The author wrote its `id=` (an assigned positional id is false). */
    written: boolean;
    span?: LockSpan;
    /** A door's `hinge`/`swing`, as `<hinge> <swing>`. */
    swing?: string;
}
/** One side: the lowest storey's elements and authored walls by id, and the ids that stand
 *  only on a storey above it (which `impact` does not compare yet). */
interface LockSide {
    elements: ReadonlyMap<string, LockElement>;
    upper: ReadonlySet<string>;
}
/** The part of an `ImpactChange` the lock reads. */
interface ChangeLike {
    id?: string;
    kind: string;
    derived?: true;
    change: string;
    detail: string;
}
/** `a,b , c,a` → `["a", "b", "c"]`: split on commas, trimmed, empties dropped, first wins. */
declare function parseLockList(text: string): string[];
/**
 * Check `ids` between two sides. A side is null when it did not resolve: nothing is compared
 * then (`checked: false`), so the lock is not `ok`.
 */
declare function checkLocks(ids: readonly string[], before: LockSide | null, after: LockSide | null, changed: readonly ChangeLike[]): ImpactLock;

/**
 * `impact(before, after)` (plan-soundness card PS4.2): change one number, see what follows,
 * what stays put, and what breaks. The executable answer to "what changes, what must not".
 *
 * Both sources go through the one pipeline (`compileUncached`, the shape `reroll` proves its
 * twins with, plus `resolvePlan`, `describe()` and `lint()`, all over the same parse), and the
 * report is built on two facts that already exist: `diffPlans` says what moved, resized
 * or was re-hosted, and `describe(…, { facts: ["depends"] })` (PS4.1) says what each element
 * was derived from. Four sections:
 *
 * - **changed**: every element that changed between the sides (rooms, openings and walls as
 *   `diffPlans` classifies them; other kinds, and a door that slid along an unchanged wall,
 *   from their resolved position), each with `why`: the dependency chain from it back to a
 *   root that itself changed. The chain follows `on`, `hostWallId` (`host`), `axes` and
 *   `params`: a bound name (a `let` anywhere, a `for` variable, a component parameter) whose
 *   binding changed or reads a changed one, plus the names the element's `place … at (x, y)`
 *   and arguments read. One more edge, `joins`, is followed for a re-hosted opening only: the
 *   rooms whose change moved the spaces it joins (its `between` is read off the rooms around
 *   it, not named by it). Among a node's changed edges the chain takes the first, in that edge
 *   order and then code-unit id order, that reaches a root (a memoised depth-first search),
 *   else the first changed one: "first" is an order, not a claim about which cause mattered
 *   most. `root` says how the chain ends: `let` (a binding's expression changed, e.g. the
 *   `--set` target), `edited` (that element's own statement changed), `axis` (a positioning
 *   axis moved) or `unexplained` (no recorded dependency reaches a change: geometry found by
 *   search, such as `flush` measuring from a wall, or a `place` edited to a literal).
 * - **held**: an element that did NOT change although something it depends on (by the same
 *   four edges) changed geometry or value. A wall changes only as `diffPlans` sees it (points,
 *   arcs, closure, thickness): an opening widened in it is not a change of the wall. The "should it have followed?" signal. A
 *   relabel never makes a dependant held. One more edge counts here and only here, `contact`
 *   (PS4.5): an authored wall or a furniture piece that lay ON a rectangular room's edge on
 *   the before side (its `depends` row's `contacts`, `src/analyze/contacts.ts`) is held when
 *   that edge's line moved and the element did not, with the room, the edge and the gap
 *   (`contact` on the step); an edge that only grew or shrank along its own line did not move.
 *   "Did not" is read twice: `diffPlans` saw no change (its tolerance hides a move of 10 mm or
 *   less), AND the element's after-side line (a wall's straight segment, a piece's back edge)
 *   is still exactly on the before-side contact line on the lattice; an element that moved
 *   with the edge by a few mm is skipped. A wall `diffPlans` calls `moved` or `resized` (its
 *   own points changed) is in `changed`, so it is never held, contact or not. When the before
 *   side's contact search was cut (`depends.contacts_truncated`), the report says so
 *   (`contacts_truncated: true`, and a line under Held): `held` may then be incomplete.
 * - **diagnostics**: `broke` (on the after side only) and `healed` (on the before side only),
 *   matched as a multiset keyed by code, element and storey, and `unchanged_count`. The
 *   element is the one whose statement contains the diagnostic's span (its byte offsets move
 *   when `--set` changes the length of a value, so spans themselves never key). A side that
 *   does not resolve has no elements, so its diagnostics carry no element.
 *
 * **Naming.** An element is named by its id as `describe()` prints it. A wall `walls from
 * rooms` derived has no id an author can type, so it is named by its room phrase exactly as
 * `diffPlans` names it (`the partition between "a" and "b"`), an `open between` opening by
 * its clause (`opening between a and b`) and the statement itself as `walls from rooms`;
 * internal names (`a|b`, `exterior`, `a|b:open`) never leave this module.
 *
 * - **keeps** (ADR 0033; PS4.3 design §6, R15), present only when either side declares a
 *   `keep`: each keep matched across the sides by (storey, its text as `arch fmt` prints it,
 *   occurrence index), span-blind, so a `for` loop's repeats are told apart by order and a
 *   `--set` never re-keys one. `broke`: broken after, and held before or its residual moved;
 *   `healed`: held after, broken before; `held`: held on both sides while a target it names
 *   changed or its residual moved (a `min clear` margin); a keep on one side only is `added` or
 *   `removed` with the one residual it has; everything else counts in `unchanged_count`. A
 *   target's change is read on the keep's own storey (every storey, unlike `changed[]` and
 *   `held[]` below, which compare the lowest storey's elements until PS4.6): its resolved
 *   element, label aside, differs between the sides; a `stacked` keep reads every level it lists.
 *
 * **`W_KEEP_VIOLATED` is reported once, under `keeps`.** `compile()` raises it for a broken
 * hard keep, so it arrives in {@link sideDiagnostics}' `compile` channel; when both sides
 * resolve, the code is dropped there before matching, so `diagnostics.broke`/`healed`/
 * `unchanged_count` never count it and the keep row (with its residual) is the one report. When
 * a side does not resolve nothing is compared: the code stays a diagnostic and no `keeps`
 * section is built.
 *
 * **Limits** (recorded, not hidden): elements pair by id, so under `--against` a statement
 * inserted ahead of auto-id'd elements shifts their ids (PS0.23, as in `diffPlans`); only the
 * lowest storey's elements are compared (as `describe()`'s top-level facts and `diffPlans`
 * do), while diagnostics cover every storey; a bound name is one entry however many places
 * bind it (a component parameter and a `let` of the same name are not told apart, PS4.7); and
 * an element whose position comes
 * from geometry it does not record as a dependency, and that does not lie on a rectangular
 * room's edge (a wall a room has outgrown without touching, a polygon room's side, a piece of
 * furniture whose back is off the edge), cannot be "held" by this definition: the breakage it
 * causes appears under `broke` instead.
 *
 * **Bounds.** Post-compile and outside the evaluator, so nothing is charged to the step meter
 * (`src/expr.ts`; there is no meter outside a resolution). Every loop is bounded by a count:
 * with E elements and walls per side (at most `MAX_ELEMENTS` = 5,000 elements per
 * resolution, plus the walls they derive), L bound names with R names read in all, D
 * diagnostics and K the largest dependency row: pairing and classifying is O(E) map lookups;
 * the binding closure is at most L passes, each over every name and its reads, O(L·(L+R));
 * the chain search visits each node once (memoised) over its edges, O(E·K), and each reported
 * chain is at most {@link MAX_WHY_DEPTH} steps, O(E·MAX_WHY_DEPTH) to print them all; held
 * is one pass over every row, O(E·K), its contacts one map lookup and one edge each (at most
 * `MAX_CONTACTS_LISTED` per row); keying diagnostics scans the elements once per
 * diagnostic, O(D·E). Worst case is that last term, ~5,000 × the diagnostic count.
 *
 * Pure, synchronous, deterministic (code-unit order, never `localeCompare`), never throws on
 * user source.
 */

/** The longest `why` chain reported; a longer one ends with `truncated: true`. A count. */
declare const MAX_WHY_DEPTH = 32;
/** Options `impact` shares with `compile()`, as `reroll` takes them. */
interface ImpactOptions {
    /** The environment both sides resolve `import`s through, unless {@link beforeWorld} is given. */
    world?: CompileOptions["world"];
    /** The before side's environment, when it differs (`--against` a file in another directory). */
    beforeWorld?: CompileOptions["world"];
    plugins?: CompileOptions["plugins"];
    /** Ids that must not change (card B1): the report gains {@link ImpactReport.lock}. */
    lock?: readonly string[];
}
/** One link of a `why` chain or a held element's `because`. */
interface ImpactStep {
    /** The edge followed: a depends `on` id, the host wall, an axis, a `let` read, (for a
     *  re-hosted opening only) a room whose change moved the spaces it joins, or (in `held`
     *  only) a room edge the element lay on (PS4.5). */
    via: "on" | "host" | "axis" | "param" | "joins" | "contact";
    /** The dependency, named as the report names everything (never an internal name); a
     *  contact's is the room edge as a datum is written (`a.right`). */
    name: string;
    /** How it changed, briefly (`resized`, `moved 500 mm right`, `4000 → 4500`). */
    change: string;
    /** `via: "contact"` only: where the element stayed and where the edge went. */
    contact?: ImpactContact;
}
/** A held element's contact with a room edge that moved (PS4.5). Positions are mm on the
 *  0.001 mm lattice, in the resolved plan's frame (`+y` down the page). */
interface ImpactContact {
    /** The room's id. */
    room: string;
    edge: RoomEdge;
    /** The coordinate the edge's line fixes: `x` for `left`/`right`, `y` for `top`/`bottom`. */
    axis: "x" | "y";
    /** The line the element lay on, and still lies on (the edge's before-side position). */
    stayed_mm: number;
    /** The edge's after-side position. */
    moved_to_mm: number;
    /** How far apart they now stand, `|moved_to_mm − stayed_mm|`. */
    gap_mm: number;
}
/** One changed element. */
interface ImpactChange {
    /** How the report names it: its id, or a derived wall's room phrase. */
    name: string;
    /** Its id, when an author can type it (absent on a derived wall or opening). */
    id?: string;
    kind: string;
    derived?: true;
    change: "added" | "removed" | "moved" | "resized" | "rehosted" | "relabeled" | "rethickened" | "changed";
    /** The change as a phrase (`moved 500 mm right`, `resized (20 m² → 22.5 m²; right edge +500 mm)`). */
    detail: string;
    /** The chain from this element to the root that changed; empty when it is its own root. */
    why: ImpactStep[];
    /** How the chain ends (see the module header). */
    root: "let" | "edited" | "axis" | "unexplained";
    /** Present when the chain hit {@link MAX_WHY_DEPTH}. */
    truncated?: true;
}
/** One element that stayed put although a dependency changed. */
interface ImpactHeld {
    name: string;
    id?: string;
    kind: string;
    derived?: true;
    /** Every direct dependency that changed. */
    because: ImpactStep[];
}
/** A top-level `let` whose expression changed, directly or through a `let` it reads. */
interface ImpactLet {
    name: string;
    /** The expression as written on each side (absent on the side that lacks the `let`). */
    before?: string;
    after?: string;
    /** For a `let` whose own text is unchanged: the changed `let`s it reads. */
    reads?: string[];
}
/** One diagnostic on one side only. */
interface ImpactDiagnostic {
    code: string;
    severity: Severity;
    /** The element whose statement raised it, named as the report names elements; absent for a
     *  plan-level diagnostic. */
    element?: string;
    message: string;
    level?: number;
    /** Which pass raised it: `compile` (parse, resolve, render; a broken hard keep's `W_KEEP_VIOLATED` is raised here and reported under `keeps` instead) or `lint`. */
    channel: "compile" | "lint";
}
/** One keep in the `keeps` section (PS4.3 design §6). */
interface KeepImpact {
    /** The keep as `arch fmt` prints it, without `keep` and the grade. */
    keep: string;
    /** Its grade, or `{ before, after }` when an edit changed it. */
    grade: KeepResult["grade"] | {
        before: KeepResult["grade"];
        after: KeepResult["grade"];
    };
    /** Its storey, on a multi-storey plan (absent for a `stacked` keep, which spans storeys). */
    level?: number;
    /** Which keep of this text on its storey it is, from 1 in source order (a `for` loop's repeats
     *  are told apart by it; the match key with the storey and the text). */
    occurrence: number;
    /** The reported residual in mm on each side it exists on (`before` absent when added,
     *  `after` absent when removed). */
    residual_mm: {
        before?: number;
        after?: number;
    };
    /** Where the reported residual stands (the after side's; the before side's when removed). */
    at?: KeepAt;
    /** The targets it names whose element changed on its storey (a `stacked` keep: on any level
     *  it lists), by id or `axis <label>`, in the order the keep names them. */
    changed: string[];
    /** Its byte span on the after side (the before side's when removed). */
    span?: [number, number];
}
/** `ImpactReport.keeps`. */
interface ImpactKeeps {
    broke: KeepImpact[];
    held: KeepImpact[];
    healed: KeepImpact[];
    added: KeepImpact[];
    removed: KeepImpact[];
    unchanged_count: number;
}
interface ImpactReport {
    /** Both sides resolved. When false, `changed`/`held` are empty and `broke` holds the errors. */
    ok: boolean;
    lets: ImpactLet[];
    changed: ImpactChange[];
    held: ImpactHeld[];
    /** Present (true) only when the before side's contact search was cut
     *  (`depends.contacts_truncated`): `held` may miss a contact then. */
    contacts_truncated?: true;
    diagnostics: {
        broke: ImpactDiagnostic[];
        healed: ImpactDiagnostic[];
        unchanged_count: number;
    };
    /** The keeps, matched across the sides; present only when both sides resolve and either
     *  declares a keep (see the module header). */
    keeps?: ImpactKeeps;
    /** The lock check, present only when {@link ImpactOptions.lock} was given (`src/lock.ts`). */
    lock?: ImpactLock;
    /** The report as human lines (sections Lets / Changed / Held / Broke / Healed, then the
     *  keeps' when present). */
    summary: string[];
}
/**
 * Compare `before` with `after` (two whole sources; `applyLetOverride` makes the second from
 * the first for `--set`). See the module header for the sections, naming and bounds.
 */
declare function impact(before: string, after: string, opts?: ImpactOptions): ImpactReport;
/** The result of {@link applyLetOverride}. */
type LetOverride = {
    ok: true;
    source: string;
    name: string;
    before: string;
    after: string;
} | {
    ok: false;
    diagnostics: Diagnostic[];
};
/**
 * `--set NAME=value`: the source with the expression of the root plan's top-level
 * `let NAME = <expr>` replaced by `value`, a numeric literal written as the language writes
 * one (`4500`, `4.5m`, `-200`, `45cm`). Refuses with `E_SET_OVERRIDE` when NAME is not exactly
 * one top-level `let` (absent, only inside a block or component, a value-function, declared
 * twice, or reassigned), or when `value` is not a numeric literal. Nothing else in the text
 * moves. A source that does not parse returns its parse errors. Pure; linear in the source.
 */
declare function applyLetOverride(source: string, name: string, value: string): LetOverride;

/**
 * The lint coverage report (plan-soundness PS2.13): which rule families ran on a plan, which
 * were skipped and why, and which rooms no use-reading rule could judge.
 *
 * A rule that declines to judge something says so through ONE typed seam,
 * {@link import("./context.js").LintContext.skip}: a {@link LintSkipReason} and, when the
 * skip is about one room, that room. The family is never passed by the rule: it is the
 * {@link import("./context.js").LintRule.family} the rule declares, attached by the fold in
 * `src/lint.ts`, so a rule cannot file a skip under another family's name. Nothing here reads
 * a diagnostic's text, and nothing here changes what `lint()` returns: the report comes from
 * {@link import("../lint.js").lintWithCoverage}, beside the diagnostics, never inside them.
 *
 * **Adding a family or a reason** (the hook for later cards): add the id to {@link LintFamily}
 * and its words to {@link FAMILY_NOUN}, or the reason to {@link LintSkipReason} and its words to
 * {@link SKIP_WHY}; both tables are `Record`s over the union, so the compiler refuses a member
 * with no words. Then call `ctx.skip(reason, room?)` at the exact line where the rule declines.
 * Two reasons are reserved for families not built yet and have no caller: `no-brief`
 * (intent-given sizes, PS4.4) and `no-operable-window-data` (escape-window checks, PS2.16).
 * `no-dwelling` (declared dwellings, PS2.14) has one caller so far: the one-main-double-bedroom
 * arm of `W_ROOM_TOO_NARROW` on a multi-storey plan (PS5.2).
 *
 * `describe()` never reads any of this.
 */

/** The rule families, in the order their first rule appears in `LINT_RULES`. */
type LintFamily = "rooms" | "furniture" | "reachability" | "doors" | "circulation" | "classification" | "annotation" | "vertical" | "orientation" | "outdoor" | "privacy" | "openings" | "daylight" | "contents" | "enclosure" | "stairs";
/**
 * Why a rule declined to judge. A room-level reason is filed with the room; a plan-level one
 * without.
 */
type LintSkipReason = 
/** The room has no `uses` and its label classifies to no use (`roomUses` is empty). */
"no-uses"
/** The plan declares no `site`, so no window has a compass facing. */
 | "no-site"
/** The plan's `site` writes neither a `street` nor a `hemisphere` (only a `boundary` or a
 *  `ground`, RM-D144), so it names no equator side. */
 | "no-orientation"
/** A vertical run on a plan with one storey: there is no other storey to match it on. */
 | "single-storey"
/** A window on a curved wall edge of the room is attributed to no room (PS0.12). */
 | "arc-window-unattributed"
/** The rule measures a rectangle and declines a polygon room rather than its bounding box. */
 | "non-rectangular-room"
/** The storey has no way in (no exterior door, no shaft arrival), so no walk is measured. */
 | "no-entrance"
/** Reserved: an intent brief is needed (PS4.4). No caller yet. */
 | "no-brief"
/** Rooms must be grouped into declared dwellings (PS2.14) for the rule to judge: filed by the
 *  one-main-double-bedroom arm of `W_ROOM_TOO_NARROW` on a multi-storey plan (PS5.2). */
 | "no-dwelling"
/** Reserved: windows carry no operable-sash data (PS2.16). No caller yet. */
 | "no-operable-window-data"
/** Every door to the outside opens onto a balcony or terrace, which the privacy rules do not
 *  count as a way in (the access graph and the walk do). */
 | "balcony-only-entrance"
/** A stair drawn as flights and landings, which the rule reads in part: the head of the flight
 *  from below is not read where the stops of its shaft do not match (either stop, a straight flight
 *  beside a block included), or a caller's ruleset leaves `W_STAIR_TOO_STEEP` more riser counts to
 *  try than it tries (`MAX_RISER_TRIES`, `src/lint/rules/stairs.ts`). */
 | "block-stair"
/** The door's host wall is angled or curved, which the rule does not measure. */
 | "unsupported-host-geometry"
/** A room that is a kitchen and also the living room holds no kitchen fixture, so
 *  the rule cannot tell which end of it is the kitchen. */
 | "no-kitchen-fixtures"
/** The storey's walls enclose more regions, or more nested or crowded ones, than the face
 *  rules' counted budget measures (`src/analyze/wall-faces.ts`, charged before the work). */
 | "enclosure-budget"
/** The storey has more than one way in and names no main entrance (PS0.10: a tie, no
 *  candidate, or an upper storey), so a route is judged from every exterior door. */
 | "no-main-entrance"
/** The lint run spent its count of quoted fixture sets to re-lint (`MAX_HINT_VERIFICATIONS`,
 *  `src/lint/defining.ts`), so a later room's hint quotes none (PS2.17). */
 | "hint-budget"
/** The plan reads as a building people do not live in (`dwellingReading`,
 *  `src/analyze/dwelling.ts`: a café or clinic label; or, with no bedroom or living room, an
 *  office use or a shop, lobby or reception label), so a rule that describes a defect of a
 *  home declines (PS2.18). Not `no-dwelling`, which waits
 *  for declared dwellings (PS2.14). `residential-basic` judges every plan as a dwelling. */
 | "non-dwelling"
/** The storey's drawing is past the drawing budget (`MAX_DRAW_UNITS`, `src/draw-budget.ts`),
 *  or its annotation texts and symbols would take more than the counted collision budget
 *  (`MAX_ANNOTATION_WORK`, `src/lint/rules/annotations.ts`), so no collision is measured. */
 | "annotation-budget"
/** A bedroom holds no `bed` or `double_bed`, so whether it is a single or a double bedroom is
 *  not known and a profile's double-bedroom threshold is not applied (PS5.2; never read from
 *  the label, ADR 0005). Filed only under a profile that sets one. */
 | "no-bed"
/** A window stands on a curved wall, whose span `W_FURNITURE_OVER_WINDOW` does not measure
 *  (PS2.11b): no tall unit is judged against it. */
 | "curved-window-host"
/** A curved wall stands near a WC's side, which `W_WC_SIDE_CLEARANCE` does not measure
 *  (PS2.11a): that WC is not judged. */
 | "curved-wc-wall"
/** The plan authors no height anywhere (`describe().heights` is absent), so a flight's run is
 *  not judged against a storey height the author never stated (`W_STAIR_TOO_STEEP`, PS2.11e). */
 | "no-storey-height"
/** A curved wall stands near a stair's landing, which `W_STAIR_NO_LANDING` and
 *  `W_SWING_OVER_STAIR` do not measure (PS2.11e), nor `W_FURNITURE_ON_STAIR` (issue #364): that
 *  landing is not judged. */
 | "curved-landing-wall"
/** The stair rules' counted work on the storey (`MAX_STAIR_WORK`, `src/lint/rules/stairs.ts`,
 *  charged before the work) would pass its cap: no stair on the storey is judged. */
 | "stair-budget"
/** A garage has no `door garage` on its perimeter, so `W_GARAGE_TOO_NARROW` has no vehicle
 *  door to measure its depth from (PS2.70); its width is still judged. */
 | "no-vehicle-door"
/** A WC in an accessible room is more than twice `wcAccessibleSideWallMaxMm` wide, so no side
 *  wall can stand within the figure of its centreline and `W_ACCESSIBLE_WC_SIDE_WALL` does not
 *  judge it (PS2.74): a footprint that size is not a pan the rule reads. */
 | "wide-wc-pan"
/** `W_OUTDOOR_OVERLAPS_ROOM` compares ground surfaces with rooms after the resolution, with no
 *  meter, so it adds each surface's cost up first (`polygonsOverlapCost`,
 *  `src/geometry/polygon.ts`): past the step budget, the surfaces that no longer fit, in source
 *  order, are not judged. */
 | "outdoor-budget"
/** A net-area ruleset judged the room on its drawn area: its own net-area measurement was refused
 *  (`MAX_NET_CURVES`, `MAX_NET_PROBE_WORK` or the consistency guard, `src/analyze/net-area.ts`). */
 | "net-area-cap"
/** A net-area ruleset judged the room on its drawn area: the storey's net-area total was spent on
 *  the rooms before it (`MAX_NET_PLAN_WORK`, `src/analyze/net-area-memo.ts`, U.22). */
 | "net-area-budget"
/** The empty floor of a walled face did not chain into closed regions
 *  (`src/analyze/unassigned-pieces.ts`), so `W_FLOOR_UNASSIGNED` judged that face by the share
 *  the rooms cover alone, not by whether a person could stand in a piece of it (ARC3). */
 | "enclosure-pieces"
/** Reading the `dims auto` chains' dimension lines and ticks against the symbols, section marks
 *  and `outdoor` labels would pass their own count (`readChainLines`, `src/lint/rules/annotations.ts`,
 *  card SR7.74g): no chain line on the storey is reported, and every other `W_ANNOTATION_OVERLAP`
 *  report stands. */
 | "chain-line-budget";
/**
 * Which of the face rules' counted caps refused a storey, for an `enclosure-budget` skip
 * (`src/analyze/wall-faces.ts`). One reason id, with the cap as a typed detail, so the words
 * name the cap that tripped and no new id appears in any text.
 */
type EnclosureBudgetCap = "regions" | "nested-regions" | "room-region-pairs" | "point-tests";
/** One reason a family skipped, with the rooms it skipped for it. */
interface LintCoverageSkip {
    reason: LintSkipReason;
    /** {@link SKIP_WHY} for the reason, or {@link ENCLOSURE_CAP_WHY} for the cap that tripped. */
    why: string;
    /** For an `enclosure-budget` skip, the cap that tripped (the machine field). */
    cap?: EnclosureBudgetCap;
    /** The rooms, named as a person would (label, else id); absent for a plan-level skip. */
    rooms?: string[];
    /** The same rooms' ids, in the same order: the machine field. */
    roomIds?: string[];
    /** The storey of a room-level skip, on a multi-storey plan. */
    level?: number;
    /** The storeys a plan-level skip was filed on, present only when some storey did not. */
    levels?: number[];
}
/** One family's coverage on this plan. */
interface LintCoverageFamily {
    family: LintFamily;
    /**
     * `ran`: nothing skipped. `skipped`: every rule of the family filed a plan-level skip on
     * every storey, so the family judged nothing. `partial`: anything between (some rooms
     * skipped, or some of its rules).
     */
    status: "ran" | "partial" | "skipped";
    /** Absent when `status` is `ran`. */
    skipped?: LintCoverageSkip[];
}
/** A room whose use no vocabulary entry and no `uses` gives. */
interface LintUnclassifiedRoom {
    /** As a person would name it: its label, else its id. */
    name: string;
    id: string;
    level?: number;
}
/** What `lintCoverage()` returns: purely additive to the lint diagnostics. */
interface LintCoverage {
    families: LintCoverageFamily[];
    unclassifiedRooms: LintUnclassifiedRoom[];
}

/**
 * The shape of `taste()`'s report (ADR 0032; design §2.2). Key order is part of the contract:
 * the report is built in the order these interfaces list their fields, and pinned by
 * `test/taste-digests.test.ts`.
 */

/** The six subscores, in report order. `facade` has no criterion yet and is always `null`. */
declare const TASTE_SUBSCORES: readonly ["circulation", "zoning", "light", "geometry", "furnishing", "facade"];
type TasteSubscore = (typeof TASTE_SUBSCORES)[number];
/**
 * Why a criterion (or one storey of it) was not judged. The lint words are reused
 * (`LintSkipReason`); the rest are taste's own: `too-few-items` (nothing to measure, or fewer
 * items than the criterion needs), `too-small` (a room whose floor area rounds to 0 m², filed
 * with the room), `upper-storey` (an upper storey's depths are unreliable until PS0.3),
 * `taste-budget` (the call's counted budget would be exceeded), `curved-room` (a circular room
 * R18 cannot read as a rectangle), `door-off-ring` (R16: a door whose centre is on no edge of
 * the side room's floor ring). From lint: `non-dwelling` (R6, R11, R12 and R38, PS2.18's reading),
 * `non-rectangular-room` (R16), and for R38 `no-main-entrance` (no front door can be named, or a
 * tie whose doors read differently) and `no-uses` (the room the main entrance opens into has no
 * classified use); for R39 `no-dwelling` (bedrooms on more than one storey, which cannot be told
 * apart into homes until dwellings are declared, PS2.14). R39's own: `kept-equal` (the plan keeps
 * the largest bedrooms the same size with `keep equal width` and `keep equal depth` that hold) and
 * `home-unclear` (a bedroom's home has no living, dining or kitchen room, or two kitchens) and
 * `mixed-bedroom` (a room that is a bedroom and a day room at once is as large as the largest bedroom).
 */
type TasteSkipReason = "no-entrance" | "too-few-items" | "too-small" | "upper-storey" | "taste-budget" | "non-dwelling" | "non-rectangular-room" | "curved-room" | "door-off-ring" | "no-main-entrance" | "no-uses" | "no-dwelling" | "kept-equal" | "home-unclear" | "mixed-bedroom";
/** How a criterion's source was checked: read in the source [V], second-hand [S], remembered [M]. */
type TasteVerified = "V" | "S" | "M";
/** One piece of evidence: the ids it is about (data, never in a message) and the measured fact. */
interface TasteEvidence {
    ids: string[];
    fact: string;
    /** The storey, on a multi-storey plan. */
    level?: number;
}
/** One criterion's result. A criterion that cannot judge says so and is excluded, never passed. */
interface TasteCriterion {
    id: string;
    name: string;
    subscore: TasteSubscore;
    kind: "taste";
    weight: number;
    assessable: boolean;
    /** Why it is not assessable; present only when `assessable` is false. */
    reason?: TasteSkipReason;
    /** The measured value as a rational of integers, or `null` when not assessable. */
    measured: {
        num: number;
        den: number;
    } | null;
    /** The criterion's score in [0, 1] (a permyriad printed exactly), or `null`. */
    score: number | null;
    source: string;
    verified: TasteVerified;
    /** The `A_*` advice code when the score is below 1, else `null` (`src/taste/advice.ts`). */
    advice: string | null;
    /** One sentence that names rooms by label and never quotes an id. */
    message: string;
    /** At most {@link MAX_EVIDENCE} entries, in source order. */
    evidence: TasteEvidence[];
    /** How many evidence entries were left out past {@link MAX_EVIDENCE}. */
    evidence_more?: number;
}
/** One skipped criterion (or one skipped storey of it). */
interface TasteSkip {
    criterion: string;
    reason: TasteSkipReason;
    /** The room's id, for a skip about one room (data, like `coverage.unclassified[].id`). */
    room?: string;
    level?: number;
}
/** A profile-only lint warning (PS5.2). Always empty under `generic`. */
interface TasteAdvisory {
    code: string;
    warnings: number;
}
interface TasteReport {
    profile: string;
    /** False only when the plan does not resolve (it has compile errors): then nothing is scored. */
    ok: boolean;
    /** The total in [0, 1], capped at 0.5 while validity fails; `null` when nothing is assessable. */
    score: number | null;
    /** The total before the cap. */
    uncapped: number | null;
    /** True when validity fails and a score exists (the cap applies, whether or not it bit). */
    capped: boolean;
    validity: {
        /** No validity-layer warning from default-ruleset `lint()`. */
        pass: boolean;
        /** Validity-layer warnings: these cap. */
        warnings: number;
        codes: string[];
        /** Drafting-layer warnings (the annotation family): listed, never capping. */
        drafting: {
            warnings: number;
            codes: string[];
        };
    };
    advisory: TasteAdvisory[];
    coverage: {
        rooms: number;
        classified: number;
        unclassified: LintUnclassifiedRoom[];
        weight: {
            assessable: number;
            total: number;
        };
        skipped: TasteSkip[];
    };
    subscores: Record<TasteSubscore, number | null>;
    criteria: TasteCriterion[];
}

/**
 * `nextDiagnostic(input)` — the ONE thing to fix first (plan-soundness PS5.3), chosen by a fixed
 * precedence over everything `arch validate` knows about a plan:
 *
 * 1. `error` — a `compile()` error. Nothing downstream means anything until the plan resolves.
 * 2. `warning` — a compile-channel warning. The geometric ones (`W_DOOR_OFF_WALL`,
 *    `W_WINDOW_OFF_WALL`, `W_OPENING_OFF_WALL`, `W_ROOM_OVERLAP`, `W_SWING_ROOM_NOT_ADJACENT`,
 *    `W_DIM_NO_WALL`) say the source did not resolve to what it says, and lint then judges the
 *    wrongly resolved geometry: a door moved off its wall reads to lint as a room with no door.
 *    So the cause comes before its symptoms. The cosmetic ones (fonts, hatch scale, unknown keys,
 *    deprecations) ride along in the same tier: they are trivial, and one rule stays explainable.
 *    (Lead ruling on PR #246; the card's wording puts validity right after errors.)
 * 3. `validity` — a default-ruleset `lint()` warning whose rule is in the validity layer
 *    (`LINT_CODE_LAYERS`, ADR 0032). A code no rule declares counts as validity, as it does for
 *    the taste cap. One exception to emission order inside the tier: a door-swing shortfall
 *    ({@link SWING_SHORTFALL_CODES}) that comes first yields to the first stair-safety code
 *    ({@link STAIR_SAFETY_CODES}) or finding of an earlier authoring stage (`src/stages.ts`)
 *    standing beside it (PS7.7): a WC door 85 mm short is not the first fix on a stair with no
 *    landing. A `fixtures`-stage finding that comes first yields likewise, to the first
 *    stair-safety code or swing shortfall (PS7.10), which may then yield in turn.
 * 4. `drafting` — a default `lint()` warning from a drafting-layer rule (the annotation family).
 *    Its own sub-tier after validity: a drafting code is never chosen ahead of a validity code.
 * 5. `intent` — a failing gating assertion of the brief, then a `--graph` mismatch (it gates
 *    too), then a broken `soft` keep (ADR 0033: the author's contract, which never gates), then an
 *    advisory assertion. A broken `hard` keep is a compile-channel warning (tier 2); an
 *    `advisory` keep is never chosen.
 * 6. `profile` — a warning only the named lint profile raises. Default `lint()` warnings all
 *    rank above (tiers 3–4), so this tier is reached only when default `lint()` is empty and
 *    every profile warning is then profile-only.
 * 7. `taste` — the lowest-scoring assessable taste criterion that scored below 1.
 * 8. `info` — an informational compile-channel warning ({@link INFO_CODES}): it reports what the
 *    drawing already is, so it is never the first fix while anything above is left. Ruled on PR
 *    #704 (RM1.4): `W_GRID_SNAPPED` ranks below every validity finding. None of tiers 3–7 fits a
 *    compile-channel warning, so the tier is added at the end, after `taste`.
 *
 * Within a tier the first in emission order wins (but for tier 3's one exception), which is
 * already deterministic. A tier whose input was not supplied is empty. `null` when nothing in any
 * tier is left to fix.
 *
 * When a profile run is supplied, a validity or drafting item is reported as the profile run
 * words it (the same code at the same place): that is the text the caller's diagnostics show.
 *
 * Pure, sync, deterministic: it reads the results it is handed and computes nothing about the
 * plan itself, so it can never move `describe()`, `lint()` or the drawing.
 */

/** The tiers, in precedence order. */
declare const NEXT_TIERS: readonly ["error", "warning", "validity", "drafting", "intent", "profile", "taste", "info"];
type NextTier = (typeof NEXT_TIERS)[number];
/** The one item to fix first. */
interface NextItem {
    tier: NextTier;
    /** The diagnostic's `E_*`/`W_*` code, the intent violation's `E_INTENT_*` code, or the taste
     *  criterion's `A_*` advice code. `null` only for a diagnostic without a code, for a
     *  `--graph` mismatch, which has none, and for `validate --stage drafting`'s north hint (an
     *  `info` item the CLI adds when no tier has anything left; RM1.2a). */
    code: string | null;
    message: string;
    /** `[start, end)` byte range, as in a JSON diagnostic; present only when the item has one. */
    span?: [number, number];
    /** The module `span` is measured in, when it is not the source being checked (an `import`). */
    file?: string;
    /** The storey that raised it, on a multi-storey plan. */
    level?: number;
    /** What to do: the diagnostic's first hint, else its catalogued fix; the intent violation's
     *  correction prompt; or the taste criterion, its score and its source. */
    hint?: string;
}
/** Everything `validate` has measured. Leave a field out and its tier is empty. */
interface NextInput {
    /** The `compile()` diagnostics (errors and compile-channel warnings). */
    diagnostics: readonly Diagnostic[];
    /** Default-ruleset `lint()` diagnostics. */
    lint?: readonly Diagnostic[];
    /** Code → layer; default {@link LINT_CODE_LAYERS}. */
    layers?: Readonly<Record<string, LintLayer>>;
    /** `validateIntent()`'s result (`validate --intent`). */
    intent?: IntentCheckResult;
    /** `checkGraph()`'s result (`validate --graph`). */
    graph?: GraphCheck;
    /** `lint()` under a named profile (`validate --profile`). */
    profileLint?: readonly Diagnostic[];
    /** `taste()`'s report (`validate --taste`). */
    taste?: TasteReport;
    /** The plan's measured keeps (ADR 0033); only a broken `soft` one is an item (tier `intent`). */
    keeps?: readonly KeepResult[];
}
/** The one item to fix first, or `null` when there is nothing left to fix. Pure. */
declare function nextDiagnostic(input: NextInput): NextItem | null;

/**
 * The authoring stages (plan-soundness PS7.1): the order in which a plan's decisions are taken,
 * lowest frequency first, and which findings mean anything at each.
 *
 * > brief → rooms → walls → openings → fixtures → drafting
 *
 * - `brief`: the "does it parse" stage: the frame the brief fixes (the plan, its units, `site`,
 *   `level`s, `let`s, `keep`s on the brief's numbers). Only the language's own errors and warnings
 *   count here; no lint code does.
 * - `rooms`: the room graph and its zoning on a grid, which ArchLang takes in one act: a `room`
 *   is declared with its place and size (rooms-first, ADR 0028), together with stairs, voids and
 *   outdoor surfaces, which hold their place above every partition (the hold-fixed ladder).
 * - `walls`: the walls, derived (`walls from rooms`) or written.
 * - `openings`: doors, windows and cased openings, and so everything that reads the door graph.
 * - `fixtures`: fixtures and furniture.
 * - `drafting`: the sheet; at this stage everything counts, and taste is reported.
 *
 * A finding's stage is the EARLIEST stage at which its check can be judged: the stage whose
 * elements it needs, present or absent, as the check is defined. `W_NO_ENTRANCE` reports a missing
 * door, so it is `openings`; `W_ROOM_TOO_NARROW` is defined on the clear width between wall faces,
 * so it is `walls`; `W_FLOOR_UNASSIGNED` reads a walled face, which a doorless wall ring cannot
 * leave, so it is `openings`; `W_ROOM_NO_CLEAR_PATH` is a room packed by furniture, so it is
 * `fixtures`. A later stage can still ADD or RE-RAISE an earlier stage's finding: walls take the
 * clear width a room's area was drawn to, a bed makes a bedroom a double, furniture pinches a walk
 * that was wide enough. So "clean at stage s" is not permanent: the later stage's view includes
 * every earlier stage's codes, and they are fixed there too.
 *
 * A lint code's stage is declared by its rule (`LintRule.stage`, read into
 * {@link LINT_CODE_STAGES}); a compile-channel code's comes from its family, below; an intent
 * assertion's from its predicate ({@link predicateStage}; {@link INTENT_CODE_STAGES} is a bare
 * code's earliest); a `keep`'s from what it measures.
 *
 * Errors are never held back: a plan that does not resolve has no stage that is clean.
 *
 * Pure data and pure functions; nothing here reads or moves `compile()`, `describe()` or
 * `lint()`.
 *
 * Each code's stage (`LintRule.stage`, `codeStage`) is what `validate --stage` reads.
 */

/** The stages, in authoring order. */
declare const AUTHORING_STAGES: readonly ["brief", "rooms", "walls", "openings", "fixtures", "drafting"];
type AuthoringStage = (typeof AUTHORING_STAGES)[number];
/** Whether `s` is a stage name. */
declare const isAuthoringStage: (s: string) => s is AuthoringStage;
/** Whether a finding of stage `s` is shown at stage `at` (it belongs to `at` or an earlier one). */
declare const stageAtMost: (s: AuthoringStage, at: AuthoringStage) => boolean;
/**
 * The compile-channel warnings (`compile()`'s, not `lint()`'s), each by what it is about. Every
 * catalogued `W_*` code no lint rule declares is listed (`test/stages.test.ts`).
 */
declare const COMPILE_WARNING_STAGES: Readonly<Record<string, AuthoringStage>>;
/**
 * The intent blame codes (`validate --intent`), each at the earliest stage its predicate can be
 * judged. A violation carries its predicate, and {@link predicateStage} is what `--stage` reads;
 * this table only answers for a bare code. `E_INTENT_UNMEASURED` comes from a room dimension
 * (`rooms`) or the gross internal area (`walls`), so the bare code answers `rooms`.
 */
declare const INTENT_CODE_STAGES: Readonly<Record<string, AuthoringStage>>;
/**
 * The stage of a diagnostic code: a lint code's declared stage, a compile warning's from
 * {@link COMPILE_WARNING_STAGES}, an intent code's from {@link INTENT_CODE_STAGES}, an error's
 * from its family. A diagnostic with no code, or an uncatalogued code, is `brief`: it is shown at
 * every stage.
 */
declare function codeStage(code: string | undefined): AuthoringStage;
/**
 * The stage of an intent assertion (`validate --intent`), by its predicate. The room program, the
 * areas and the centreline sizes exist once the rooms do; the gross internal area is read inside
 * the exterior walls' faces; adjacency is read through interior doors, reachability from the
 * entrance, window counts off the windows.
 */
declare function predicateStage(p: Predicate): AuthoringStage;
/** A `--graph` check reads interior-door adjacency, so it is an `openings` finding. */
declare const GRAPH_STAGE: AuthoringStage;
/** The stage of a resolved element's kind: the stage at which it is placed. */
declare const ELEMENT_KIND_STAGES: Readonly<Record<ResolvedElement["kind"], AuthoringStage>>;
/** What {@link keepStage} needs: the kind of the element an id names, if any. */
type KindOf = (id: string) => ResolvedElement["kind"] | undefined;
/**
 * The stage of a `keep` (ADR 0033): the stage of its measure. `min clear` measures between wall
 * faces and `on axis` names a wall, so both are `walls` at least; every other form is the latest
 * stage among its targets: a room's edge or an axis is `rooms`, a wall segment `walls`, a bare id
 * the stage of the element it names ({@link ELEMENT_KIND_STAGES}; `rooms` when nothing is found).
 */
declare function keepStage(node: KeepNode, kindOf: KindOf): AuthoringStage;
/** A {@link KindOf} over a resolved plan's storeys. */
declare function kindsOf(plans: ReadonlyArray<{
    elements: readonly ResolvedElement[];
}>): KindOf;
/**
 * The stage of a diagnostic: {@link codeStage}, except a `W_KEEP_VIOLATED`, which is the stage of
 * the keep it reports, matched by (file, span, storey). A keep is refused inside a component body
 * or an imported file (`E_KEEP_PLACEMENT`), so its warning never carries a `file`; one that did
 * would match no keep and fall back to {@link codeStage}.
 */
declare function diagnosticStage(d: Diagnostic, keeps?: readonly KeepResult[], kindOf?: KindOf): AuthoringStage;
/** What {@link atStage} hands back: the input as seen at the stage, and how much it held back. */
interface StageView {
    stage: AuthoringStage;
    /** `NextInput` with every later-stage finding taken out (taste kept only at `drafting`). */
    input: NextInput;
    /** The diagnostics shown: errors always, warnings of this stage or an earlier one. */
    diagnostics: Diagnostic[];
    /** Later-stage findings held back: warnings, intent violations, a `--graph` mismatch and broken
     *  soft keeps (a broken hard keep is counted once, as its warning). */
    held: number;
    /** With an intent: the assertions of this stage or an earlier one, satisfied and in all. The
     *  intent block's own `satisfied`/`total`/`subscores` stay the whole brief's meter. */
    intent?: {
        satisfied: number;
        total: number;
    };
}
/**
 * The view of everything `validate` measured from one stage (`validate --stage`): what `next`, the
 * tiers and the report read when the author has reached `stage`. Errors are always kept. Pure: it
 * filters what it is handed and measures nothing.
 *
 * `diagnostics` is the report's set (compile diagnostics plus the lint run the report shows, the
 * profile's when one is named); `input` is `nextDiagnostic`'s input.
 */
declare function atStage(stage: AuthoringStage, diagnostics: readonly Diagnostic[], input: NextInput, kindOf: KindOf): StageView;

/**
 * The shared, precomputed context every lint rule checks against — element
 * subsets, room rectangles and the hoisted wall-segment list are built exactly
 * once per `lint()` run, so no rule re-derives them.
 *
 * `LintRule` carries its `family`, its `layer` (`validity` or `drafting`) and every code it may emit
 * (`codes`); `lint/rules/index.ts` is the ordered rule list (order is contract); `lint/coverage.ts`
 * says which families ran or were skipped and why (`ctx.skip`), beside the diagnostics and never
 * inside them.
 */

/** The soundness layer a lint rule judges (ADR 0032): the plan itself, or only its annotation. */
type LintLayer = "validity" | "drafting";
/** A lint rule's authoring stage (PS7.1): every stage of `AUTHORING_STAGES` but `brief`, which
 *  holds no lint finding. */
type LintStage = Exclude<AuthoringStage, "brief">;

/**
 * `lint(source)` — architectural soundness rules, as diagnostics.
 *
 * The compiler tells you a plan is *valid* (it parses and resolves). Lint tells you
 * it is *sound* — that an agent-drawn plan is actually habitable: every room can be
 * entered, bedrooms have a window, rooms aren't implausibly tiny, doors are wide
 * enough to pass, and the building has an entrance. These are exactly the mistakes a
 * model makes when it invents coordinates, and they ship as the same errors-as-data
 * the rest of ArchLang uses (a `W_*` code + byte span + a catalog `fix`), so an agent
 * self-corrects from them with no extra plumbing.
 *
 * Pure and deterministic. Each rule is its own module in `lint/rules/` checking a
 * shared, precomputed {@link import("./lint/context.js").LintContext}; this entry
 * point builds the context and folds the ordered rule list (`LINT_RULES`) — the
 * emission order is part of the output contract. Thresholds/profiles live in
 * `lint/ruleset.ts` (re-exported here, so the public surface is unchanged).
 */

/**
 * Each lint code's {@link LintLayer}, read off the rule that declares it in its `codes` (ADR
 * 0032). Built once from `LINT_RULES`, in rule order; frozen. A code no rule declares is absent.
 */
declare const LINT_CODE_LAYERS: Readonly<Record<string, LintLayer>>;
/**
 * Each lint code's {@link LintStage} (plan-soundness PS7.1, `src/stages.ts`), read off the rule
 * that declares it: its one stage, or its entry for that code. Built once from `LINT_RULES`, in
 * rule order; frozen. `lint()` never reads it; `validate --stage` does.
 */
declare const LINT_CODE_STAGES: Readonly<Record<string, LintStage>>;

/**
 * Lint ArchLang `source` and return architectural-soundness warnings. Returns `[]`
 * when the plan has fatal errors (resolution failed — there is nothing sound to
 * check; compile/validate surfaces those). Never throws.
 *
 * **Multi-storey** (`level <n> { … }`): every storey is a building in its own right —
 * each needs its own reachable rooms and its own windows — so the rules run per level and
 * the results are concatenated in level order, each warning tagged with
 * {@link Diagnostic.level}. What a storey does NOT need is its own front door: a
 * `stair`/`elevator`/`escalator` with the same id on two storeys is a shaft, and a
 * storey joined by one to a storey that reaches the outside is itself reached — you arrive
 * in the room the shaft lands in. That building-level fact is computed once here (see
 * {@link buildingContexts}) and handed to each storey's rules; a single-storey plan takes
 * the one-plan path with an inert context, so it lints exactly as before.
 */
declare function lint(source: string, opts?: LintOptions): Diagnostic[];
/**
 * `lint()`'s diagnostics, plus the coverage report (plan-soundness PS2.13): which rule
 * families ran, which skipped and why, and the rooms with no classified use. One run of the
 * rules produces both. `diagnostics` is exactly what `lint()` returns, element for element;
 * the report sits beside it and never inside it, so nothing that reads diagnostics can see a
 * difference. `coverage` is `null` when the plan does not resolve (nothing ran). `layers` is
 * {@link LINT_CODE_LAYERS}, each code's soundness layer (ADR 0032), beside the diagnostics and
 * never inside them: `taste()` reads it to cap on validity warnings only. Pure.
 */
declare function lintWithCoverage(source: string, opts?: LintOptions): {
    diagnostics: Diagnostic[];
    coverage: LintCoverage | null;
    layers: Readonly<Record<string, LintLayer>>;
};
/** {@link lintWithCoverage}'s report alone; `null` when the plan does not resolve. */
declare function lintCoverage(source: string, opts?: LintOptions): LintCoverage | null;

/**
 * The `arch lint --json` document as a pure function (card CR10): what the CLI's `lint` reports
 * for one source, built here once so the hosted `POST /check` (`packages/mcp-worker`) returns the
 * same document for the same input. `cmdLint` (`src/cli/commands-analyze.ts`) takes its
 * diagnostics from {@link lintFindings}; `test/lint-report.test.ts` holds {@link lintReport} to
 * the CLI's stdout, byte for byte, over the public check set and the examples.
 *
 * Read by the CLI and by the Worker, never by `compile()` or the playground, so a bundle that does
 * not call it drops it. `lint()`'s own return value is not touched.
 */

/** The options of {@link lintFindings} and {@link lintReport}. */
interface LintReportOptions {
    /** A built-in lint profile name (`LINT_PROFILE_NAMES`); the caller has checked it. */
    profile?: string;
    /** The environment imports are read through; default: none (an `import` is refused). */
    world?: World;
}
/** The `arch lint --json` document, in its key order. */
interface LintReport {
    /** The count and the codes (PS7.6), first, so output cut short still says how much there is. */
    summary: string;
    /** No error, and with `strict` no warning either: what the CLI's exit code says. */
    ok: boolean;
    strict: boolean;
    /** Each diagnostic as `diagnosticToJson` writes it, with its ruleset number (`rule`, RM1.6b)
     *  and, on a `W_ANNOTATION_OVERLAP` warning, what overprints what (`overprint`, AL6). */
    diagnostics: DiagnosticJson[];
    /** Which rule families ran or skipped, and why; absent when the plan did not resolve. */
    coverage?: LintCoverage;
}
/**
 * The document `arch lint <file> --json [--profile P] [--strict]` prints for `source`, as data:
 * the same keys in the same order, so `JSON.stringify(lintReport(src), null, 2) + "\n"` is the
 * CLI's stdout byte for byte when both read imports through the same World. Pure; never throws
 * for a source (its errors are the report's diagnostics).
 */
declare function lintReport(source: string, opts?: LintReportOptions & {
    strict?: boolean;
}): LintReport;

/**
 * The taste criteria's advice codes, names and sources (ADR 0032). `A_*` codes are advice, not
 * diagnostics: they never enter `lint()`, `describe()` or `src/error-catalog.ts`, and `arch
 * explain` does not know them yet. Every criterion has exactly one row here, with a code, a
 * source and the words its message is built from (the guard is in `test/taste.test.ts`).
 */

interface TasteAdviceRow {
    /** The criterion id, `R<n>` as numbered in the plan-soundness taste design (R20 from its
     *  catalogue, which ends at R37; R38, the entrance room, and R39, the
     *  bedroom hierarchy, are numbered past it by product-roadmap RM9.20 and RM9.21). */
    id: string;
    name: string;
    subscore: TasteSubscore;
    /** The `A_*` code reported when the criterion scores below 1. */
    code: string;
    source: string;
    verified: TasteVerified;
    /** What the criterion asks, as the message's lead clause when it cannot judge. */
    asks: string;
}
/** In criterion (R-number) order. */
declare const TASTE_ADVICE: readonly TasteAdviceRow[];

/** A non-negative rational `num/den` (`den > 0`). */
interface Ratio {
    num: bigint;
    den: bigint;
}

/**
 * The eleven taste criteria of PS5.1 (R3, R6, R7, R9, R11, R12, R14, R15, R16, R17, R18), as
 * defined in the plan-soundness taste design, and
 * R20 (wet-room stacking, product-roadmap RM1.2b item 2), R38 (the entrance room, RM9.20) and R39
 * (the bedroom hierarchy, RM9.21). Each reads
 * `describe()` facts (what an agent sees) and, where `describe()` rounds or omits, the resolved
 * IR: window sizes and heights (R7), room rings at full precision (R6, R9, R16, R17, R18, R20), door
 * positions and hosts (R16), wall centrelines (R17), furniture footprints (R6), and beside the IR the
 * plan's measured `keep equal` statements (R39, `keepStateOfIr`). None reads an id
 * or a label as meaning (uses come from `describe().rooms[].uses`, which is `roomUses`). Pure,
 * deterministic, integer arithmetic (`./arith.ts`, `../geometry/min-rect.ts`).
 *
 * A criterion is a COST and a judge. The cost is an upper bound on the judge's work, in the
 * units the judge counts on its {@link Work} counter (one unit per loop step: a room, a window,
 * an element, an edge, a pair, a BFS visit), charged against the call's counted budget BEFORE
 * the judge runs (design §2.4); `test/taste-budget.test.ts` holds work ≤ cost on a probe plan.
 * Every lookup the judge repeats goes through a map it builds once and counts. Evidence is
 * collected up to {@link MAX_EVIDENCE} entries and only counted past that. Rooms are named in
 * messages by label; ids go only in `evidence[].ids`.
 */

/** A profile's taste numbers (PS5.2 adds `cn-`, `uk-`, `us-residential-advisory`). */
interface TasteProfile {
    /** R7's target glazing-to-floor ratio (generic: 8 %, IRC R303.1 [S]). */
    daylightTarget: Ratio;
}

/**
 * The taste profiles (ADR 0032; plan-soundness PS5.2). A profile is an honestly named bundle of
 * taste numbers (ADR 0005: never a standard's name, never a compliance claim); every number cites
 * its source and how it was checked ([V] read in the source, [S] second-hand).
 *
 * The three `*-residential-advisory` names are also lint profiles (`LINT_PROFILES`,
 * `src/lint/ruleset.ts`), so `lint --profile`, `score --taste` and `validate --profile/--taste`
 * take the same names. A taste profile that names a lint profile lists that profile's own lint
 * warnings under the report's `advisory`, where they never cap the score (design §6 Q2).
 */

declare const TASTE_PROFILES: Readonly<Record<string, TasteProfile>>;
/** The names `taste()` accepts, in a stable order. */
declare const TASTE_PROFILE_NAMES: readonly string[];

/**
 * `taste(source, { profile?, world? })` — the taste layer (ADR 0032, plan-soundness PS5.1).
 *
 * A separate, sourced score in [0, 1] of how well a plan meets profile- and culture-dependent
 * quality criteria (privacy gradient, daylight, a common room at the heart). It is ADVICE: it
 * never gates, never sets an exit code, and neither `lint()` nor `describe()` ever reads it (an
 * import-graph law, `test/taste-invisible.test.ts`). Only plain defects are lint rules (D2).
 *
 * - **Coverage first.** A criterion that cannot judge says so (`assessable: false`, a reason)
 *   and is excluded, never counted as a pass; `coverage.weight` says how much was judged.
 * - **The validity cap.** The total is capped at 0.5 while default-ruleset `lint()` reports a
 *   warning from a VALIDITY-layer rule (`LintRule.layer`, read through
 *   `lintWithCoverage().layers`). Drafting-layer warnings (the annotation family) are listed in
 *   `validity.drafting` and never cap; compile-channel warnings never cap.
 * - **Exact.** Scores are integer permyriads decided in `BigInt` (`./arith.ts`) and printed by
 *   `fmtPermyriad`; the JSON numbers are the parse of those strings.
 * - **Bounded by counts.** One {@link TASTE_BUDGET} per call, charged before each criterion's
 *   work at its declared cost; a criterion that would exceed it is `taste-budget`, never a hang.
 *
 * Pure, sync, deterministic: it reads `describe()`, `lintWithCoverage()` and the resolved IR
 * through the shared parse/resolve memos and mutates none of them.
 *
 * The score reads `describe()`, `lintWithCoverage()` and the IR, and is never read by them; scores
 * are integer permyriads, and the validity cap reads each rule's `layer`.
 */

/**
 * The counted budget of one `taste()` call, in work units: each criterion declares a cost that
 * bounds the loop steps its judge counts (R3 about rooms + P·B pairs, R7 about elements +
 * windows + rooms, R14 about V·(V + 2E) on the access graph, R9/R18 about Σ V log V over the
 * room rings, R15 about V + E + B², R16 about D·V, R17 about L log L, R20 about V + E per storey
 * and the wet-room pairs of neighbouring storeys, R38 about V + E per storey (+ X and the balcony
 * probes where its candidate path is asked), R39 about V + E + B on the storey of bedrooms and the
 * targets of its keeps; `src/taste/criteria.ts`),
 * and the cost is charged before the judge runs. Set by measurement: the largest charge over the
 * examples, the defect corpus and the taste corpus was 6,163 units with the eleven criteria of
 * PS5.1 (`examples/terrace-row.arch`; it was 1,559 with PS5.1a's three), and the budget,
 * 6,500,000, 1,054 times that (at least 1,000 times, as the step budget was). With R20 it is 6,204
 * (`examples/hillside-villa.arch`; re-measured by `test/taste-budget.test.ts`, which also holds
 * every judge's counted work at or under its cost), 1,047 times under the same budget; with R38 it
 * is 6,319 (`hillside-villa` again), 1,028 times under the same budget; with the CV11 examples edit
 * (counters beside the hobs) it is 6,345 (`examples/terrace-row.arch`), 1,024 times under it; with R39
 * it is 6,486 (`terrace-row` again), 1,002 times under it. A
 * storey at the 5,000-element cap (`MAX_ELEMENTS`) exceeds it on the all-pairs criteria (R14,
 * R15): they then report `taste-budget` instead of running.
 */
declare const TASTE_BUDGET = 6500000;
interface TasteOptions {
    /** A name from {@link TASTE_PROFILE_NAMES}; default `"generic"`. */
    profile?: string;
    /** How `import` resolves (the same seam as `compile()`). */
    world?: World;
}
/**
 * Score `source` under a taste profile. Never throws on user source: a plan that does not
 * resolve returns `ok: false` with nothing scored.
 *
 * **An unknown `profile` throws a `RangeError`** naming the available profiles
 * ({@link TASTE_PROFILE_NAMES}). This differs from `lint()`, which ignores an unknown profile
 * and runs the defaults: a taste report names its profile and its thresholds come from it, so a
 * silent fallback would report a score under a profile the caller did not ask for. The profile
 * is the caller's argument, never user source, and `arch score --taste` validates it first
 * (exit 3 with a did-you-mean). ADR 0032, Consequences.
 */
declare function taste(source: string, opts?: TasteOptions): TasteReport;

/**
 * `repair(source)` — an explicit, opt-in source-to-source corrector.
 *
 * Per [ADR 0006](../docs/adr/0006-solver-as-explicit-transform.md), ArchLang's
 * `compile()` never auto-fixes a plan: it renders exactly what is written and `lint`
 * flags problems. Corrective arranging lives **here**, behind an explicit command, and
 * its output is *new `.arch` source plus a change log* the author reviews — never an
 * invisible render-time edit.
 *
 * It fixes the furniture-placement faults a geometry-blind generator produces, each by
 * a closed-form move (no search, no optimizer), applied in priority order:
 *   1. a piece drawn **through a wall** → pushed flush against the nearest face;
 *   2. a fixture outside its declared `in <room>` → moved back inside that room;
 *   3. two **overlapping** pieces → the later one separated off the earlier;
 *   4. a piece in a **door's clear landing** → pushed out, preferring an exit that
 *      doesn't drive it into a wall;
 *   5. a piece in a **door's swing arc** → moved out of the quarter-disc the leaf sweeps;
 *   6. a piece on a **stair** (its flight, or a landing it owes) → moved off every part of it
 *      at once, by a move that runs into no wall;
 *   7. a wall-requiring **fixture floating** mid-room → snapped onto the nearest wall.
 *
 * Then, once every position is final, one **orientation** pass: a fixture standing
 * flush against a single wall but with its back to the room is turned to face it
 * (a `rotate` rewrite, not a move — the `W_FIXTURE_BACK_TO_ROOM` correction). A sofa, loveseat or
 * armchair a move left with its drawn front on a wall face is turned half a turn onto its back,
 * footprint unchanged; a seat that cannot be turned so (an L-sofa, a scripted turn, a seat between
 * two walls) is reported instead (ruling RM-D80, `W_SEAT_FACING_WALL`).
 *
 * A global fixpoint iterates every piece (in source order, so overlap separation has a
 * deterministic mover) until nothing moves. A piece that sits with no majority side or
 * floats too far is left where it stands and **reported**, and one that cycles is parked
 * on that cycle's canonical member and reported — repair never lets which of several
 * answers it ships depend on where it started. Two choices between equally good walls are
 * made, by one stated order that reads only the plan ({@link wallChoiceOrder}), and the
 * change log names the rule that made each: the wall a floating fixture snaps to when two
 * are equally near, and the wall a corner fixture is turned to back onto (RM9.11).
 *
 * **The result is never worse than the input**: it holds no hard conflict (an overlap, a
 * piece through a wall, in a door's landing or in its swing, or on a stair) the input did not,
 * and no piece goes onto floor no room covers or through a wall. A piece whose move would do
 * either is left where it stands and reported — see `checkedRun`.
 *
 * That pass is run to a **cycle** and the cycle's canonical member is what ships, so
 * `repair(repair(s))` equals `repair(s)` byte for byte. See {@link repair} for why one
 * pass does not have that property and why the remedy cannot be closed-form.
 *
 * **Every flagged piece is accounted for — a silent no-op is a bug.** The statement
 * scan walks *into* `for`/`while`/`if`/component bodies, and reads the resolved
 * position of each statement's instances, so it sees the pieces a top-level-only scan
 * used to miss. What it can rewrite depends on how the position is *written*:
 *
 *   * `at (x,y)` with literal coordinates → a new `at`;
 *   * `in <room> anchor <a> [flush] [inset N]` → a minimal `inset` edit when the move
 *     runs along the anchored axis, else the whole placement becomes an absolute `at`
 *     (carrying the rotation the anchor had derived, so nothing is silently dropped);
 *   * a statement with **more than one** resolved instance (a `for` body, a component
 *     instantiated twice), expression coordinates, or an `against wall` anchor → left
 *     exactly as written and **reported** in `unresolved`, naming the construct and the
 *     instances, so a scripted overlap can never look like a clean run.
 *
 * Pure: parse → resolve (wall/door/room geometry) → mutate a private clone of the
 * parsed AST → re-emit via the formatter. No I/O, deterministic.
 *
 * This is the geometric corrector; `fix-apply.ts` is the separate `arch fix` path, which skips a fix
 * carrying `file`.
 */

interface RepairChange {
    id: string;
    category: string;
    /**
     * What was done: the piece was `moved` (a new position), or `rotated` in place (a new
     * `rotate`, so its back faces the wall it stands against). A piece that needed both
     * gets one entry of each — a move and a turn are separate, separately-reviewable
     * edits. A single move may combine reasons across iteration steps.
     */
    kind: "moved" | "rotated";
    /** Footprint corner before/after. Equal for a `rotated` change (nothing moves). */
    from: {
        x: number;
        y: number;
    };
    to: {
        x: number;
        y: number;
    };
    /** Quarter-turn before/after — present on a `rotated` change only. */
    fromRotate?: number;
    toRotate?: number;
    /**
     * Which clause was rewritten to express the change: the absolute `at` point, the
     * `inset` of a room-anchored placement, the whole `in <room> …` placement (replaced by
     * an absolute `at`), or the `rotate`. Append-only detail — `kind` still says *what*
     * happened, this says *where in the source* it happened.
     */
    via?: "at" | "inset" | "placement" | "rotate";
    /** Byte span of the furniture statement in the ORIGINAL source. */
    span?: Span;
    /** Human summary of every fix applied to this piece, in order. */
    reason: string;
    /** The storey this piece is on, for a multi-storey plan (`level <n> { … }`). Absent for
     *  a single-storey plan. Ids are unique per LEVEL, so this is what tells two `wc`
     *  entries on different floors apart. */
    level?: number;
}
interface RepairNote {
    id: string;
    reason: string;
    /** Byte span of the furniture statement the note is about, when there is one. */
    span?: Span;
    /** The storey the note is about (multi-storey plans only) — see {@link RepairChange.level}. */
    level?: number;
}
interface RepairResult {
    /** The corrected `.arch` source (canonical formatting). Equal to the input when
     *  there was nothing to fix or the plan could not be parsed. */
    source: string;
    changes: RepairChange[];
    /** Problems repair declined to (fully) fix — ambiguous, conflicting, scripted,
     *  `against wall`, or floating too far from any wall. */
    unresolved: RepairNote[];
    /** True when at least one change was applied. */
    changed: boolean;
}
/**
 * Correct a plan and return new source + a change log.
 *
 * **`repair` is idempotent: `repair(repair(s)).source === repair(s).source`, byte for
 * byte.** That is a law, pinned by `test/fuzz.test.ts`, and it is not free — a single
 * pass does not have it. A pass moves each piece by the highest-priority closed-form fix
 * until nothing moves, and stops a piece that would revisit a position it has already
 * held. Where two rules disagree, *where* it stops is then an accident of where it
 * started: a piece 1800 mm wide in an 1800 mm gap whose only exact position is off the
 * grid is pushed off the left wall onto the right one and back for ever, and the pass
 * banks whichever of the two it happened to reach. Run the pass again from there and it
 * banks the other. So which arrangement `arch repair` returns would depend on how many times
 * you had run it.
 *
 * There is no closed-form cause fix for that, because nothing is miscomputed: on a
 * gridded plan the two constraints are jointly **unsatisfiable**, and each remedy is
 * individually right. What can be fixed is the arbitrariness, and the same trick works
 * twice. Iterating anything deterministic walks a trajectory that must eventually
 * repeat, and the repeated stretch is a *cycle* — a property of the plan, not of where
 * the walk began. So both levels park on the cycle's **canonical member**, chosen by a
 * key that reads only the members and never the order they were reached in:
 *
 *   * a **piece** that returns to a position it has held is parked on the lowest `(x,y)`
 *     of the cycle it is walking, rather than wherever the pass happened to catch it;
 *   * the **pass** is then run until the emitted source repeats, and the
 *     lexicographically smallest source of that cycle is what ships.
 *
 * Every member of a cycle has that same cycle as its orbit, so re-running from the
 * canonical member returns it unchanged — which is the law. A plan whose pass already
 * reaches a fixpoint has a cycle of one and comes back byte-identical to before any of
 * this existed; only the plans that never settled move.
 *
 * The pieces that keep moving inside the cycle are named in `unresolved` — repair never
 * pretends a plan it could not settle is clean. Anything else left unfixable goes there
 * too, including a piece repair may not rewrite at all.
 */
declare function repair(source: string): RepairResult;

/**
 * The furnish table and the family reading of a held piece, shared by `src/furnish.ts` (the
 * `finish` stage that writes the pieces) and the `W_ROOM_MISSING_DEFINING` lint rule
 * (`src/lint/rules/room-contents.ts`, which reads the piece that defines a room). Moved here
 * verbatim from `furnish.ts` so the lint layer can read the table without importing the
 * stage, which itself imports `lint.ts`. Pure data and three pure functions.
 */

/** How a piece is placed. */
type FurnishPlacement = 
/** A services fixture on a wall: `against wall <id> offset <mm>`, the catalogued footprint. */
"wall"
/** A free-standing piece with its back to a wall: `in <room> anchor <edge or corner> flush`. */
 | "back"
/** In the middle of the room: `in <room> anchor center`. */
 | "centre"
/** In front of the piece listed before it: the same edge anchor, `inset` past that piece. */
 | "front";
interface FurnishItem {
    /** The catalogue word that is written. */
    category: string;
    /** Catalogue words tried, in order, when `category` cannot be placed. */
    or?: readonly string[];
    /** A required piece that cannot be placed leaves the whole room empty; an optional one is left out. */
    required: boolean;
    place: FurnishPlacement;
    /**
     * Footprints tried in order, `along` the wall × `depth` into the room, in mm. Absent =
     * the catalogue's own footprint. `finish` writes the one it used as an explicit `size`.
     */
    sizes?: readonly (readonly [along: number, depth: number])[];
}
/**
 * What goes in a room, by use. Every word is one `src/fixtures-catalog.ts` already has; the
 * wet-room and kitchen rows are read through the catalogue's own zones. A use with no row
 * (`hall`, `circulation`, `entry`, `storage`, `garage`, `utility`) is never furnished; a room
 * left empty for it is named in `unresolved`.
 *
 * The rows describe the rooms of a DWELLING. `utility` has no row because the tag does not
 * say laundry: a plant room carries it too. A room larger than {@link MAX_ROOM_AREA_M2} is
 * not a dwelling room whatever its tag says, and is reported instead of furnished.
 */
declare const FURNISH_TABLE: Readonly<Partial<Record<UseKind, readonly FurnishItem[]>>>;

/**
 * `finish()` — make a plan a complete DRAWING: the furniture its empty rooms imply (the
 * `furnish` stage, `src/furnish.ts`, `docs/adr/0025-furnish-as-explicit-transform.md`), then
 * the sheet statements its author left out (the `sheet` stage, below,
 * `docs/adr/0024-finish-as-explicit-transform.md`). Furniture goes first because a
 * `legend all` lists it, and the sheet is fitted to the plan as it will be drawn.
 *
 * An explicit source-to-source transform, like `repair` and `arch fix`, and for the same
 * reason (ADR 0005/0006): `compile()` renders what is written. Nothing here runs inside
 * it, and no grammar, `describe()` or `lint()` path is touched.
 *
 * **Fill only what is missing; delete nothing.** For each of `paper`, `scale`,
 * `dims auto`, `title`, `schedule rooms` and `legend` the statement is added only when the
 * plan has none. An authored `dim`, `axes`, `north` or title block is never rewritten.
 * `reissue: true` is the one exception, and it reaches `paper`/`scale` only: when the
 * drawing does not fit the sheet the author declared, those two statements are replaced.
 *
 * The edits are span-based inserts through the {@link Data} piece table, never a
 * re-emission through the formatter — every authored byte and comment survives, and a
 * plan that needs nothing comes back byte-identical with `changed: false`.
 *
 * Four laws, each pinned by the `test/finish*.test.ts` files / `test/fuzz.test.ts`:
 *
 *   1. **Fixpoint** — `finish(finish(s).source).source === finish(s).source`.
 *   2. **Never worse** — the result has no compile error and no diagnostic code (compile +
 *      lint under every profile, as a multiset, on each storey as well as over the plan) the
 *      input did not have, and no new hard furniture conflict. A statement that would break this is left out and reported in
 *      `unresolved`; the sheet stage writes the rest (see {@link sheetStage}). One code is named
 *      instead of refused: `W_HOB_NO_LANDING` (`NAMED_NOT_GATED`, `src/furnish.ts`), in a kitchen
 *      where no layout the furnish stage tries stands a worktop each side of the hob; the kitchen
 *      keeps its layout and its note in `unresolved` names the code (RM9.6, CV11).
 *   3. **A sheet finish chose fits** — whenever `paper` or `scale` was written the result
 *      raises neither `W_SCALE_OVERFLOW` nor `W_DRAWING_OVERFLOW`.
 *   4. **A source that does not compile is returned untouched.**
 *
 * The fit is decided with the compiler's own rule ({@link fitsOnSheet} and {@link drawingOverrun}, on
 * {@link sheetExtents}, {@link planTableRows} and {@link titleRows}) — the numbers
 * `resolve()` decides `sheet.fits` with — never by reading a diagnostic's message.
 *
 * It runs the stages in `FINISH_STAGE_ORDER` until a round changes nothing; the sheet stage inserts
 * spans through `fix-apply.ts`'s `Data`, the fit decided by `sheet.ts` `fitsOnSheet` on
 * `ir/sheet.ts` `sheetExtents`.
 */

/** The stages `finish` is made of, as `--only` names them. */
declare const FINISH_STAGES: readonly ["sheet", "furnish"];
type FinishStage = (typeof FINISH_STAGES)[number];
/** The stages this version can run. */
declare const FINISH_STAGES_AVAILABLE: readonly FinishStage[];
/** The order a full run takes them in: a `legend all`'s rows depend on the furniture. */
declare const FINISH_STAGE_ORDER: readonly FinishStage[];
/** The statements `finish` may write: the six sheet statements, and `furniture`. */
type FinishStatement = "paper" | "scale" | "dims" | "title" | "schedule" | "legend" | "furniture";
interface FinishOptions extends AnalyzeOptions {
    /** Run only this stage. Default: every stage, `furnish` then `sheet`. */
    only?: FinishStage;
    /**
     * Allow `paper` and `scale` — and nothing else — to be REPLACED when the drawing does
     * not fit the sheet the author declared. Default `false`: an authored sheet is kept and
     * the misfit is reported in `unresolved`.
     */
    reissue?: boolean;
}
interface FinishChange {
    stage: FinishStage;
    /** `added`: a statement the plan did not have. `replaced`: `paper`/`scale` under `reissue`. */
    kind: "added" | "replaced";
    statement: FinishStatement;
    /** The statement as written into the source. */
    text: string;
    /** The statement it replaced (a `replaced` change only). */
    from?: string;
    /** Where in the ORIGINAL source: an empty span at the insertion point, or the replaced range. */
    span: Span;
    reason: string;
    /** The room a `furniture` statement was written for (the `furnish` stage only). */
    room?: string;
    /** The storey of {@link room} on a plan of several: the same id on two levels is two rooms. */
    level?: number;
}
interface FinishNote {
    stage: FinishStage;
    /** The statement the note is about, when it is about one. */
    statement?: FinishStatement;
    /**
     * The room the note is about, when the `furnish` stage left one empty (every such room has a
     * note, one the furnish table has no row for included), or found one that holds furniture but
     * lacks a piece its use requires (named in `reason`; never topped up).
     */
    room?: string;
    /** The storey of {@link room} on a plan of several: the same id on two levels is two rooms. */
    level?: number;
    /** The diagnostic codes furnishing that room, or writing that sheet statement, would have raised. */
    codes?: string[];
    /**
     * Set on a note that declines nothing the plan needs: `outside-table` is a room the `furnish`
     * stage has no pieces for, with nothing on its floor. Absent on a note the author must act on.
     * Read this, never `reason`, to tell the two apart.
     */
    scope?: "outside-table";
    reason: string;
    /** The authored statement the note points at, when there is one. */
    span?: Span;
}
interface FinishResult {
    /** The finished `.arch` source. Byte-identical to the input when nothing was added. */
    source: string;
    changes: FinishChange[];
    /** What `finish` declined to do, and why. */
    unresolved: FinishNote[];
    /** True when at least one change was applied. */
    changed: boolean;
}
/**
 * Finish a plan. See the module header for the contract; `opts.world`/`opts.plugins` are
 * the ones `compile()` takes, so a plan with `import`s is measured on the same modules.
 *
 * The fixpoint law is held by construction as well as by test: the stages run once, in
 * order, and each is then run on the result. A result any stage would edit again is not
 * returned; the source comes back untouched.
 */
declare function finish(source: string, opts?: FinishOptions): FinishResult;

/**
 * The command name every help line, example and doc writes. `package.json` installs two bins,
 * `archlang` and `arch`, for the same `dist/cli.js`; `arch` stays as an alias, but coreutils ships
 * an `arch` on Linux, macOS and Git Bash, so a bare `arch context` there runs the wrong program.
 * Without a global install the call is `npx -y @chanmeng666/archlang <cmd>` (the unscoped npm name
 * `archlang` belongs to another publisher).
 *
 * A leaf with no imports, so a lint rule or `repair` can name the command in a hint without
 * importing `manifest.ts`, which itself imports `lint.ts`. `manifest.ts` re-exports it.
 */
declare const CLI_NAME = "archlang";

/**
 * CLI capability manifest — the whole `archlang` API surface as one structured
 * document, so an AI agent can discover commands, flags, formats, elements, lint
 * profiles, error codes, and fixture categories in a single `archlang manifest --json`
 * call instead of parsing `--help`/`SKILL.md` prose.
 *
 * Pure: it assembles values that already exist as exports (`KEYWORDS`,
 * `ERROR_CODES`, `LINT_PROFILES`, `FIXTURE_CATEGORIES`) — there is **no new source
 * of truth** here except the command/flag table, which a drift test
 * (`test/cli-manifest.test.ts`) keeps in sync with the CLI's command dispatch.
 *
 * It is the CLI contract; a new output format is a row in `EXPORT_FORMATS` plus a `case` in
 * `serialize()` (`src/cli/serialize.ts`), which `tsc` demands.
 */

/**
 * The export formats the CLI can emit — the single source for `-f` validation
 * (cli.ts `parseFormat`), the capability manifest, and the CLI serializer
 * dispatch. Adding a format = one row here + one serializer line in cli.ts.
 * `json` is the one row that is not a drawing: it writes the Plan JSON (`planToJson`,
 * one document per storey) that `compile --from-json` reads back.
 * Deliberately NOT a public registry seam like elements/themes/hatches: formats
 * drag optional native deps and CLI flags with them, which a registry cannot
 * abstract cleanly (see AGENTS.md).
 */
declare const EXPORT_FORMATS: readonly [{
    readonly id: "svg";
    readonly zeroDep: true;
}, {
    readonly id: "dxf";
    readonly zeroDep: true;
}, {
    readonly id: "txt";
    readonly zeroDep: true;
}, {
    readonly id: "json";
    readonly zeroDep: true;
}, {
    readonly id: "pdf";
    readonly zeroDep: false;
    readonly optionalDep: "pdfkit";
}, {
    readonly id: "png";
    readonly zeroDep: false;
    readonly optionalDep: "@resvg/resvg-js";
}];
/** A format id the CLI accepts for `-f`. */
type ExportFormat = (typeof EXPORT_FORMATS)[number]["id"];

interface ManifestFlag {
    flag: string;
    alias?: string;
    /** Placeholder for a flag that takes a value (e.g. `<file>`), else omitted. */
    arg?: string;
    description: string;
}
/**
 * A copy-pasteable invocation. `cmd` always starts with `archlang ` and its verb is the
 * command's `name` or one of its `aliases` (a test enforces both); `note` says what
 * the call does. Agent-oriented on purpose: prefer `--json`, stdin `-`, and `-o -`.
 */
interface ManifestExample {
    cmd: string;
    note: string;
}
interface ManifestCommand {
    name: string;
    aliases?: string[];
    summary: string;
    /**
     * EXACTLY the flags this command honors — the CLI's flag parser rejects anything
     * else, so a flag a `cmd*` function reads must be listed here or it stops working.
     * Global flags (`--json`/`--quiet`) are repeated per command when the command
     * actually honors them (`manifest`/`spec`/`context`/`explain` ignore `--quiet`).
     */
    flags: ManifestFlag[];
    /** Accepted input (e.g. `<file.arch|->`), or `none`. */
    input: string;
    /** Where output goes (stdout, a file, etc.). */
    output: string;
    /** At least one worked invocation (see {@link ManifestExample}). */
    examples: readonly ManifestExample[];
}
interface Manifest {
    name: "arch";
    /**
     * The command to type, `archlang`. `name` stays `"arch"` for existing readers, but a command
     * built from it runs coreutils on Linux, macOS and Git Bash; build commands from `invoke`.
     */
    invoke: typeof CLI_NAME;
    version: string;
    description: string;
    exitCodes: Record<string, string>;
    globalFlags: ManifestFlag[];
    commands: ManifestCommand[];
    formats: Array<{
        id: string;
        zeroDep: boolean;
        optionalDep?: string;
    }>;
    elements: readonly string[];
    keywords: typeof KEYWORDS;
    fixtureCategories: readonly string[];
    lint: {
        profiles: readonly string[];
        defaultRuleset: typeof DEFAULT_RULESET;
        profileOverrides: Record<string, Partial<typeof DEFAULT_RULESET>>;
    };
    errorCodes: Array<{
        code: string;
        severity: "error" | "warning";
    }>;
    /**
     * The vertical datum's DEFAULTS in millimetres, so a consumer reads them once
     * from the compiler rather than hard-coding six numbers that would then drift.
     *
     * They are here, in the manifest, rather than in `describe()` for a reason worth
     * keeping: `describe()` reports what a PLAN is, and a default is a property of the
     * LANGUAGE. A plan that authors no height reports no heights at all (the byte-identity
     * law) — and an agent still needs to know what the compiler would use if it did.
     */
    datum: {
        /** Floor-to-floor height of a storey when the plan declares none. */
        storeyHeight: number;
        /** Head height of a door leaf when the statement declares none. */
        doorHead: number;
        /** Sill height of a window when the statement declares none. */
        windowSill: number;
        /** Head height of a window when the statement declares none. */
        windowHead: number;
        /** Head height of a cased opening in a default-height storey — the RULE is "as tall
         *  as the host wall", and this is what that evaluates to when the wall is default. */
        casedOpeningHead: number;
        /** The largest height any clause may name; anything above is `E_HEIGHT_RANGE`. */
        maxHeight: number;
    };
}
/** Assemble the full {@link Manifest}. `version` is injected by the CLI. */
declare function buildManifest(version: string): Manifest;
/** The verb names the manifest documents (incl. aliases) — used by the drift test. `@__PURE__`:
 *  the flatMap is this value alone, and a bundler that cannot tell keeps every command's help text
 *  for it in a bundle that never reads the manifest (card RM0.7: about 10 KB gzip of the
 *  playground's compiler chunk). */
declare const MANIFEST_COMMAND_NAMES: readonly string[];

/**
 * Markdown embedding helpers — extract ` ```arch ` fenced blocks from a
 * Markdown document and rewrite each to an image reference, mirroring
 * mermaid-cli's markdown mode.
 *
 * Pure and isomorphic: no IO, no clock. The CLI (`arch md`) does the rendering
 * and file writes; these two functions are the testable text core. Offsets are
 * character indices into the original `md` string; {@link rewriteMarkdown}
 * splices back-to-front so earlier ranges stay valid.
 */
/** One ` ```arch ` fenced code block located in a Markdown document. */
interface ArchBlock {
    /** 0-based order of appearance. */
    index: number;
    /** The ArchLang source inside the fence (fences excluded). */
    source: string;
    /** The info string after the opening fence (e.g. `arch`, or `arch title=…`). */
    info: string;
    /**
     * `[start, end)` char offsets covering the whole fenced block — from the
     * opening fence's indentation through the closing fence (its trailing newline
     * is left in place, so a replacement without a newline still separates cleanly).
     */
    range: [number, number];
}
/**
 * Find every fenced code block whose language is exactly `arch`. Handles ` ``` `
 * and `~~~` fences of three-or-more characters; the closing fence must use the
 * same character and be at least as long. An unterminated fence ends the scan
 * (the remainder is treated as prose, never a block).
 */
declare function extractArchBlocks(md: string): ArchBlock[];
/**
 * Replace each block with `replacements[block.index]`, splicing from the last
 * block to the first so the unmodified earlier offsets stay correct. A block with
 * no replacement (e.g. it failed to render) is left untouched.
 */
declare function rewriteMarkdown(md: string, blocks: ArchBlock[], replacements: ReadonlyArray<string | undefined>): string;

/**
 * Pure language-services core for the ArchLang LSP (T5.3).
 *
 * Every function takes `(source, offset, registry?)` and returns plain data —
 * no `vscode-languageserver` types — so it is zero-dependency, isomorphic, and
 * unit-testable. The VS Code server (`editors/vscode/src/server.ts`) is a thin
 * adapter that converts byte offsets ↔ LSP ranges and these results ↔ LSP types.
 *
 * It is built on `parse()` + `lex()` (both memoized), the AST cursor
 * ({@link import("./cursor.js")}), the registry's parameter schemas, and a
 * lexical-scope walk that mirrors `ir.ts`. Hover, completion, go-to-definition,
 * rename, and signature help are all derived from the same symbol model.
 */

interface HoverResult {
    /** Markdown contents. */
    contents: string;
    /** The span the hover applies to (the token under the cursor). */
    span?: Span;
}
/** Every completion kind the core can emit — editors map these to their icon
 *  enums; typing that map `Record<CompletionKind, …>` (or checking coverage
 *  against this list) catches a newly added kind at build time instead of a
 *  silent icon fallback. */
declare const COMPLETION_KINDS: readonly ["keyword", "element", "variable", "function", "component", "enum"];
type CompletionKind = (typeof COMPLETION_KINDS)[number];
interface CompletionItem {
    label: string;
    kind: CompletionKind;
    detail?: string;
    doc?: string;
}
/** A single text replacement (span → newText). Unified with — and an alias of —
 *  the core {@link FixEdit}; both names name one shape so an LSP `TextEdit` and a
 *  diagnostic `FixEdit` are interchangeable. */
type TextEdit = FixEdit;
interface SignatureResult {
    label: string;
    params: string[];
    activeParameter: number;
}
/** Hover info for the token at `offset`, or null. */
declare function hover(source: string, offset: number, registry?: Registry): HoverResult | null;
/**
 * Completion items in scope at `offset`.
 *
 * Context-free everywhere except two places. In a `furniture` statement's category slot it
 * returns the fixture vocabulary and nothing else (see {@link inFixtureCategorySlot}), and in a
 * block `stair` its two pieces, or inside a piece the words of an expression, and no statement
 * (see {@link stairBlockPlace}). The full set is returned mid-word too — both shipped clients
 * filter by the typed prefix themselves (VS Code's handler maps items 1:1 with no `filterText`,
 * and the playground's CodeMirror source anchors the popup at the matched word's start with a
 * `validFor` pattern), so narrowing here would only fight them.
 */
declare function completion(source: string, offset: number, registry?: Registry): CompletionItem[];
/** The defining occurrence's span for the symbol at `offset`, or null. */
declare function definition(source: string, offset: number, registry?: Registry): Span | null;
/** All edit sites to rename the symbol at `offset` to `newName`, or null. */
declare function rename(source: string, offset: number, newName: string, registry?: Registry): TextEdit[] | null;
/**
 * An editor quickfix derived from a {@link import("./diagnostics.js").FixSuggestion}:
 * a titled bundle of {@link TextEdit}s the editor applies as one. Structurally what
 * an LSP `CodeAction` of kind `quickfix` needs (the VS Code server maps it to a
 * `WorkspaceEdit`); `diagnostic` is the JSON projection of the diagnostic it
 * resolves, so the adapter can echo it back on the action.
 */
interface CodeAction {
    title: string;
    kind: "quickfix";
    /** The diagnostic this action resolves (agent-facing JSON projection). */
    diagnostic: DiagnosticJson;
    edits: TextEdit[];
    /** True only when this is the single machine-applicable fix on offer — the
     *  editor may then apply it with one keystroke. */
    isPreferred: boolean;
}
/**
 * Quickfix code actions for the diagnostics overlapping `range` — one action per
 * {@link import("./diagnostics.js").FixSuggestion} on those diagnostics. Pure: it
 * re-resolves the source (the fixes are attached during resolve) and projects each
 * suggestion's edits (already in original-source byte coordinates) to
 * {@link TextEdit}s. `isPreferred` is set only when exactly one machine-applicable
 * action is produced, so the editor never auto-elevates an ambiguous choice.
 */
declare function codeActions(source: string, range: Span): CodeAction[];
/**
 * An editor refactor derived from a `reroll` suggestion: a titled bundle of
 * {@link TextEdit}s that rewrites a run of statements in arithmetic progression as one
 * proven-equivalent `for` loop. Structurally what an LSP `CodeAction` of kind
 * `refactor.rewrite` needs. It carries no diagnostic — nothing is WRONG with the source
 * it offers to restructure (ADR 0005) — so it is never preferred and is a separate type
 * from the diagnostic-bound {@link CodeAction}.
 */
interface RefactorAction {
    title: string;
    kind: "refactor.rewrite";
    edits: TextEdit[];
}
/**
 * Refactor actions touching `range`: one `refactor.rewrite` per `reroll`
 * suggestion whose span touches it. Pure and synchronous. Candidates are filtered to
 * `range` BEFORE any of them is proven (`rerollInRange`), since the proof — compiling,
 * describing and linting each candidate's twin — is the expensive part and an editor
 * asks on selection changes. `opts.world`/`opts.plugins` are threaded through as
 * `reroll` takes them. `[]` on a plan that fails to parse or carries any error.
 */
declare function refactorActions(source: string, range: Span, opts?: RerollOptions): RefactorAction[];
/** Signature help for an enclosing `callee(…)` at `offset`, or null. */
declare function signatureHelp(source: string, offset: number, registry?: Registry): SignatureResult | null;

/**
 * `suggestTopology(source)` — topology repair suggestions as DATA, never applied.
 *
 * Per [ADR 0005](../docs/adr/0005-facts-and-lint-not-an-architect.md) the compiler
 * is a faithful renderer and never invents architecture. This is the *advisory*
 * counterpart to `arch lint`: for the connectivity faults a generator most often
 * produces — a room with no path back to the entrance (`W_ROOM_UNREACHABLE`), a
 * bedroom with no window (`W_BEDROOM_NO_WINDOW`), a building with no way in
 * (`W_NO_ENTRANCE`), and a wet room reachable only through a bedroom
 * (`W_BATH_VIA_BEDROOM`) — it emits concrete, ready-to-paste `.arch` statements
 * (each referencing its host wall by a stable ref, or by absolute coordinates — see
 * the next paragraph) that would resolve the
 * fault, with a rationale. Each builder mirrors the SEMANTICS of the matching lint
 * rule so a suggestion fires iff the lint fires. The agent (or human) chooses;
 * nothing here edits the plan.
 *
 * Every candidate references its host wall only by a STABLE ref that cannot silently
 * re-bind: an author-declared wall id, else a unique wall category, else absolute
 * coordinates (see {@link composeOpening}). A positional auto-id (`partition_3`) is
 * never emitted, since a later same-category wall would re-index it and corrupt a
 * persisted suggestion.
 *
 * Pure and deterministic: rooms are processed in source order; each candidate is
 * the midpoint of the longest opening-free run of a shared/exterior wall, ordered
 * by that run's length. Zero-dependency; built on the same resolve + access-graph
 * layer as `describe`/`lint`.
 */

/** One concrete statement that would resolve a suggested fault, with a reason. */
interface SuggestionCandidate {
    /** A complete `.arch` statement to paste. References its host wall by a stable ref
     *  — `on <id>`, `on <category>` (when unique), or absolute `at (x, y)` — never a
     *  positional auto-id (see {@link composeOpening}). */
    insertText: string;
    /** Why this candidate is proposed (which wall, what it connects / lights). */
    rationale: string;
}
/** A topology suggestion: a fault, the `W_*` code it would resolve, and 1–3
 *  candidate statements ordered best-first. */
interface Suggestion {
    /** Human-readable description of the fault. */
    problem: string;
    /** The lint code this suggestion would resolve. */
    code: "W_ROOM_UNREACHABLE" | "W_BEDROOM_NO_WINDOW" | "W_NO_ENTRANCE" | "W_BATH_VIA_BEDROOM";
    /** Id of the room the suggestion is about. */
    roomId: string;
    candidates: SuggestionCandidate[];
    /** On a plan of `level` blocks only: the storey the room is on (RM9.10). Ids repeat across
     *  storeys, so this says which storey's room `roomId` names. */
    level?: number;
    /** On a plan of `level` blocks only: where a candidate statement goes, the source offset of that
     *  storey's closing `}` (insert the statement and a newline before it). A plan-level statement
     *  beside `level` blocks is `E_LEVEL_MIX`, so the plan's own closing brace is no place for it. */
    insertAt?: number;
}
type SuggestOptions = AnalyzeOptions;
/**
 * Suggest topology fixes for a plan's connectivity faults. Returns an empty array
 * when the plan has errors (nothing to reason about) or no faults. Deterministic.
 */
declare function suggestTopology(source: string, opts?: SuggestOptions): Suggestion[];

/**
 * **Wall joinery** — one boundary for a whole set of walls, with no line drawn inside
 * another wall's solid.
 *
 * ## What it replaces, and why it is one algorithm rather than three
 *
 * Until now a plan's poché came from one of three lowering paths, chosen by shape: an
 * axis-aligned grid union for orthogonal walls, a `clipper2-wasm` polygon boolean for
 * angled ones (only when the OPTIONAL dependency happened to be installed), and
 * per-segment rectangles with un-trimmed face lines for anything curved. Three paths
 * mean three sets of corner cases, an optional dependency that can move a drawing's
 * bytes, and a curved plan that draws its junctions wrong by construction.
 *
 * This is one path. It works on {@link EdgeLoop}s from `./band.ts`, so a straight run,
 * an oblique facade and a true arc are the same kind of thing; it is zero-dependency and
 * closed form, so a curved plan renders identically with and without clipper2; and it is
 * exact on rectilinear input, which `test/joinery-oracle.test.ts` checks against
 * `./union.ts` as an ORACLE (that module is kept for exactly that purpose).
 *
 * ## The algorithm, in four movements
 *
 * 1. **Split.** Every band edge and every opening-cut edge goes into one universe,
 *    tagged `(kind, wallIndex, loopIndex, edgeIndex)` — the canonical order, derived
 *    from the caller's own indices, so nothing depends on iteration order of a Map or on
 *    which pair happened to be tested first. Pairs are found through the shared
 *    {@link GridIndex} and each pair is intersected ONCE; both edges are split at the
 *    same INTERNED point object, so a junction is one vertex and not two that agree to
 *    fourteen decimal places.
 *
 * 2. **Classify.** Each sub-edge is probed just off either side of its own
 *    midpoint. A probe's *owner* is the thickest wall whose band contains it — or
 *    nothing, if any opening cut contains it. Thickest-wins is what makes a 100 mm
 *    partition on the same centreline as a 250 mm shell disappear INTO the shell rather
 *    than drawing its own faces inside it.
 *
 * 3. **Keep and direct.** An edge is on the OUTLINE iff exactly one side has an owner.
 *    It is on group `g`'s FILL iff exactly one side is owned by that group — so a
 *    thinner wall's end cap buried in a thicker wall of another material belongs to the
 *    thicker wall, and two groups' fills tile without overlapping. Every kept edge is
 *    directed so its solid side is on the right of travel (positive signed area,
 *    clockwise on screen — the sign `elements/roof.ts` and `geometry/polygon.ts` use).
 *
 * 4. **Chain.** Kept edges are walked into loops, taking the right-most turn at a vertex
 *    where several are unused so a pinch point yields simple loops rather than one
 *    figure-of-eight. Consecutive collinear lines and co-circular same-direction arcs
 *    merge; each loop is rotated to its lexicographically smallest vertex and the loops
 *    are sorted, so the output is a function of the input and not of the walk order.
 *
 * ## Determinism
 *
 * No `Math.random()`, no time, no Map-iteration-order dependence in any decision: every
 * ordering is either the caller's index tuple or a lexicographic sort of a quantised
 * key. `joinWalls` called twice on the same input is deep-equal, and permuting the
 * caller's arrays while keeping the `index` fields is a no-op — `test/joinery-oracle.test.ts`
 * asserts both.
 */

/** What {@link joinWalls} produces: one outline, and one fill per requested group. */
interface JoineryResult {
    outline: EdgeLoop[];
    fills: Array<{
        group: string;
        loops: EdgeLoop[];
    }>;
    /** Present only when {@link joinWalls} was given `faces`. */
    split?: JoinerySplit;
}
/**
 * The same join, partitioned by each wall's {@link JoineryWall.face} — what a CAD export
 * needs to put exterior and interior walls on separate layers WITHOUT a second joinery.
 *
 * Both halves are read off the one classification the outline and fills come from, so a
 * split can only ever partition the drawing, never redraw it:
 *
 *  - `faces[f].runs` — the OUTLINE's edges whose solid side is face `f`'s: the owning wall's
 *    face, except that a tie between walls of equal thickness and the same group goes to
 *    the face listed first (see `faceAt`).
 *    The outline's own chains are cut wherever the owner's face changes, so a loop one face
 *    owns entirely comes out as that loop (merged and rotated exactly as the outline is), and
 *    a loop two faces share comes out as OPEN runs that together trace it. A chain the
 *    outline drops as dust is dropped here too.
 *  - `fills[g, f]` — group `g`'s fill restricted to face `f`: kept iff exactly one side is
 *    owned by that group and reads face `f`. The face is a function of the point, so the
 *    pairs tile group `g`'s fill without overlapping, as the groups tile the solid.
 */
interface JoinerySplit {
    faces: Array<{
        face: string;
        runs: EdgeLoop[];
    }>;
    fills: Array<{
        group: string;
        face: string;
        loops: EdgeLoop[];
    }>;
}
/** Loops → plain polygons, for a hatch fill (arcs tessellated once, shared ends dropped).
 *  Public from the package root (ADR 0031); the arc step is not part of the promise. */
declare const loopsToPolygons: (loops: readonly EdgeLoop[]) => Point[][];

/**
 * **The one wall-lowering path** — a set of resolved walls to the Scene nodes that draw
 * them: one poché fill per material group, and ONE outline for the whole set.
 *
 * One path, for every wall, so there is one set of corner cases, no optional dependency
 * that could move a drawing's bytes, and no shape of plan whose junctions are drawn wrong
 * by construction: `geometry/band.ts` turns each wall into exact mitred
 * edge loops, `geometry/joinery.ts` intersects them and keeps only the edges with solid
 * on exactly one side. It is closed form and zero-dependency, so a curved plan renders
 * identically with and without clipper2, and exact on rectilinear input (checked against
 * the old rectangle union as an oracle in `test/joinery-oracle.test.ts`).
 *
 * ## Why this is not in `scene-build.ts`
 *
 * `elements/wall.ts` delegates its `render` here so a plugin holding the registry's wall
 * def gets the joined drawing rather than the retired per-segment one. `scene-build.ts`
 * imports the registry, which imports `elements/defs.ts`, which imports `elements/wall.ts`
 * — so this has to be a module both can import, not a function on either side of that
 * cycle.
 *
 * ## Node order
 *
 * Fills first, in `hatchesUsed` order (the same order the legend draws its rows), then
 * the single outline. For the one-material plan that is every shipped example bar
 * `materials.arch`, that is exactly the order — and the node shapes — the old
 * `emitRegion` produced.
 */

/** What the joinery reads of a wall: its band, its hatch and the openings cut through it.
 *  `id` is optional because the joinery only ever prints it in a diagnostic. */
type JoinableWall = Pick<RWall, "thickness" | "points" | "arcs" | "closed" | "material" | "hatchScale" | "hatchAngle" | "openings" | "_derived"> & {
    id?: string;
};
/** One opening's cut volume, joined back to the wall it was cut from. */
interface JoinedCut {
    /** Index into the `walls` array {@link joinWallSet} was given. */
    wall: number;
    /** The resolved opening, so a consumer can read its `kind`/`sill`/`head`. */
    opening: Opening;
    /** The plan footprint the opening removes — `openingCut`'s loop. */
    loop: EdgeLoop;
}
/** What {@link joinWallSet} produces: the joinery result, plus the cuts that made it. */
interface JoinedWallSet {
    result: JoineryResult;
    /** Every opening's cut, in the order they were cut (the `JoineryCut.index` order). */
    cuts: JoinedCut[];
}
/**
 * **Wall set → joined geometry.** `wallBand` → `openingCut` → `joinWalls`, and nothing
 * else: no theme, no paint, no Scene.
 *
 * Split out of {@link lowerWallSet} so the axonometric view (`src/view/`) can
 * consume {@link JoineryResult.outline} — the exact `EdgeLoop[]` the plan view lowers —
 * *before* `emitLoops` narrows it to a `region`/`path`. A 3D extrusion needs the edges,
 * not the primitive: it lifts each one to a side quad and caps the whole loop set at the
 * wall's height, so the third dimension computes no new footprint. Re-deriving the
 * footprint in the view would be a second joinery, and two of those is exactly how a
 * drawing and its own extrusion come to disagree.
 *
 * `groupKeys` fixes which fills are produced and in what order; pass `[]` when only the
 * outline is wanted. Returns `null` for a set with no bandable wall, which is what
 * `lowerWallSet` has always treated as "draw nothing".
 *
 * Pure and deterministic: one {@link PointInterner} for the whole call (see `joinWalls`
 * for why that matters), no clock, no randomness, no Map-order dependence.
 *
 * Public from the package root (ADR 0031), with the `split` argument that yields one
 * ownership polygon per wall; its numeric tolerances are not part of the promise.
 */
declare function joinWallSet<W extends JoinableWall>(walls: readonly W[], groupKeys: readonly string[], split?: {
    faceOf: (w: W) => string;
    faces: readonly string[];
}): JoinedWallSet | null;

/**
 * Plan symbols for the vertical-circulation elements (`stair`, `elevator`,
 * `escalator`).
 *
 * The three element modules own their own grammar and resolve rules; the DRAWING lives
 * here once, the way `fixtures-glyphs.ts` holds the fixture symbols — so the tread
 * spacing, the break-line convention and the UP/DN arrow are defined in a single place
 * and every run reads the same on every storey.
 *
 * Everything is parameterised in the run's own frame: `a` measures ALONG the flight from
 * its entry edge (the arrow's tail) toward the far end, `c` measures ACROSS it from the
 * flight centreline. {@link runFrame} maps that frame onto plan millimetres for whichever
 * of the four orientations {@link import("../vertical.js").entryEdges} chose, so no symbol
 * repeats the orientation arithmetic. Pure, closed-form, no trigonometry — output stays
 * byte-stable.
 *
 * Tone follows the fixture symbols' rule (`elements/glyph-lib.ts`): the OUTLINE — the
 * footprint and the direction arrow — is drawn in the derived symbol ink
 * (`symbolInk(furnitureStroke, wallStroke)`), and the interior DETAIL — treads, the break
 * line, a lift car's cross, an escalator's chevrons — in `furnitureStroke`. Every width is
 * the thin pen, as before; only the colours follow the hierarchy, so a stair never reads
 * paler than the sofa beside it.
 */

/**
 * How many tread divisions a run of `length` mm gets (≥ {@link MIN_TREADS}): the stair symbol
 * draws its tread lines at `length / treadCount(length)` along each flight. Public from the
 * package root (ADR 0031, amendment 2026-11-06): `(length: number) => number`, a whole number of
 * at least 2 for any finite length; a change to the count is a change to every stair drawing.
 */
declare function treadCount(length: number): number;

/**
 * Lowers a resolved plan (IR) to the backend-neutral {@link Scene}.
 *
 * This is the single place geometry is assembled: each element contributes
 * positioned primitives via its registry `render`, the whole wall set is joined into one
 * boundary by `wall-lowering.ts` (walls are the only element needing cross-STATEMENT
 * treatment, not merely cross-segment), and the page-level sizing
 * (reference dimension, derived font/stroke sizes, bounds) is computed once and
 * carried on the Scene for the backends. Pure & deterministic — no I/O, no time.
 *
 * `renderOrder()` draws `underlay` fixtures before the other furniture; `RenderCtx.floorAt`
 * (`registry.ts`) answers "inside the building?" from rooms and voids, the probe that puts a
 * window's sill on the side with no floor; `planTheme()` is the one theme cascade shared by the
 * drawing and the pipeline's `lineWeight` check.
 */

/**
 * Build the {@link Scene} for a resolved plan. The theme is merged + sanitized
 * once here and baked into node paint; it is also carried on the Scene for the
 * page chrome (north/scale/title). `opts.width` does not affect the Scene (it is
 * an SVG-only attribute) — only `opts.theme` participates.
 *
 * **`compile()` is the guarded entry point.** It refuses, before calling this, a plan whose
 * drawing is estimated past the drawing budget (`E_DRAWING_LIMIT`, `MAX_DRAW_UNITS`,
 * `src/draw-budget.ts`) and a `lineWeight` from the options whose pen leaves the modelling
 * range. This function applies neither: a caller who draws a resolved IR directly
 * (`toScene(resolve(ast).ir)`) takes that budget on, and 500 escalators at the tread cap
 * drawn this way make 1.1 million nodes and about 240 MB. Use `compile().scene`.
 *
 * One storey of a building, drawn alone, cannot know which stairs or lifts arrive on it, so its
 * `--overlay circulation` is walked as a storey no shaft reaches; `compile().pages` passes each
 * page the building's arriving runs (M.4), and is the page `describe()` measures.
 */
declare function toScene(plan: ResolvedPlan, opts?: CompileOptions, runtime?: Runtime): Scene;

/**
 * **`toIso` — the axonometric sibling of `toScene`.**
 *
 * It takes the same resolved plans, the same theme cascade and the same `RenderSizes`
 * arithmetic, and produces the same {@link Scene} type — so every serializer ArchLang has
 * (SVG, PDF, PNG, DXF) draws the view with no backend change at all. The one thing it
 * adds to the Scene is {@link Scene.view}, which tells the two backends that draw page
 * chrome to leave it out.
 *
 * ## Why the chrome goes
 *
 * A north arrow points at a compass direction on a plan; on an axonometric the plan has
 * been turned, so an arrow drawn straight up is simply false. A scale bar measures a plan
 * at a stated scale; an isometric foreshortens every axis by `√(2/3)`, so a bar taken from
 * the plan would be wrong by a factor nobody would think to apply. And a title block is
 * what makes a drawing look **issuable** — which this one must never be. `sheet` is left
 * undefined for the same reason: no `paper`, no scale denominator, no drawing frame.
 *
 * That is the whole of the view's contract with the rest of the compiler. It reads
 * `ResolvedPlan`; it writes a `Scene`. `describe()` and `lint()` never learn it exists —
 * they take no view option and cannot be given one, and `test/iso-describe-blind.test.ts`
 * greps them for an import of this directory.
 */

/**
 * Build the axonometric Scene for a whole building.
 *
 * `plans` is every storey, ascending — one entry for a single-storey plan. All of them go
 * into ONE Scene, each at its own {@link ResolvedPlan.elevation}, because a building's
 * axonometric is one picture; splitting it per storey would be a set of drawings, which
 * is what the plan view already gives you.
 *
 * @deprecated illustrative only; removed in 2.0 — ArchLang draws plans. See ADR 0021.
 */
declare function toIso(plans: readonly ResolvedPlan[], view: ViewName, opts?: CompileOptions, runtime?: Runtime): Scene;

/**
 * **Plan → faces.** The geometry half of the axonometric view: it turns a resolved plan
 * (or a stack of them, one per storey) into a flat list of closed 3D {@link Face}s, and
 * knows nothing about cameras, sorting, paint or the Scene.
 *
 * ## It computes no footprint of its own
 *
 * Every horizontal outline here comes from somewhere that already owns it:
 *
 *  - a wall solid is `joinWallSet(…).result.outline` — the very `EdgeLoop[]` the plan
 *    view lowers, taken *before* `emitLoops` narrows it to a `region`/`path`. Junction
 *    trimming, exact mitres and opening subtraction are therefore identical in the two
 *    drawings by construction, not by agreement;
 *  - an opening's hole is `openingCut`, the same rectangle-or-annular-sector the plan
 *    view subtracts, and the glazing band is that same function asked for a thinner
 *    wall — so the inset is right on a curved host without a second rule;
 *  - a floor is `roomRing`, which is the room's polygon when it has one (a circular room
 *    already carries its 48-gon) and its rectangle otherwise.
 *
 * The only thing this module invents is the third coordinate.
 *
 * ## Walls are grouped by height
 *
 * `joinWallSet` answers "what is the solid these walls make", and a solid has one height.
 * So the walls of one storey are partitioned by their resolved {@link RWall.height} and
 * each subset is joined on its own, with its own openings. A plan where every wall is the
 * same height — which is every plan that writes no `height` clause — has exactly one
 * subset and therefore one seamless solid, with its courtyards and its door and window
 * holes already cut. A plan that mixes heights gets one solid per height, and those
 * solids are NOT trimmed against each other: where a wall of one height meets a wall of
 * another, each runs to its own centreline and the two interpenetrate. The centroid-keyed
 * painter can then draw the nearer-by-centroid solid over a face that really hides it, so
 * a mixed-height joint is drawn wrongly (`docs/backlog.md` V.1).
 *
 * ## Openings are filled back in, they are not re-cut
 *
 * The joined outline has a **full-height slot** where each opening is. The opening's own
 * vertical extent is then restored by putting the wall *back*: a window gets a solid block
 * from the floor to its sill and another from its head to the top of the wall, plus a thin
 * glazing band between; a door and a cased opening get the header block alone. Those blocks
 * are extruded exactly like walls, from the same cut loop, so their faces land on the wall's
 * own planes and the jamb reveals read correctly.
 *
 * The heights are the **real millimetres** the vertical datum resolved (`src/datum.ts`),
 * never a fraction of the wall.
 *
 * ## What is deliberately not here
 *
 * Furniture, dimensions, labels, schedules, legends, axes, title blocks, hatches, stairs,
 * roofs, outdoor ground, fences and the site boundary. Some of those are annotation, which
 * a pictorial view has no business carrying. `roof` is the interesting refusal: ArchLang
 * stores an eaves *outline*, not a pitch, so there is no datum from which to build a roof
 * surface — and inventing one is exactly the "approximate rather than refuse" move this
 * project rules out. It is left out by name.
 */

/** What a face is made of, which decides its layer and its paint. */
type FaceKind = "wall" | "floor" | "glaz";

/**
 * **Faces → Scene nodes.** The painter: it culls what faces away, orders what is left
 * from far to near, projects it through the camera, and paints it.
 *
 * ## The order is TOTAL, and quantised to what the file will say
 *
 * The reference implementation sorts by depth with **no tie-break** (`Arch.typ:2296`),
 * which is not byte-stable: two faces at equal depth swap on whatever order the engine's
 * sort happens to produce, and two faces a floating-point hair apart swap on a difference
 * no reader could ever see. Both are the kind of instability this repository's whole
 * verification system is built to exclude.
 *
 * So the key here is a tuple, and its first component is the depth **rounded through
 * `fmt2`** — the very formatter the SVG coordinates are printed at. Two faces whose depths
 * serialise identically are therefore *equal* to the sort, not merely close, and can never
 * be separated by a 1e-15 difference that no output byte records. The remaining three
 * components — element id, loop index, face index — are unique per face by construction,
 * so the order is total and reversing the input list changes no byte.
 *
 * ## Opaque faces are the hidden-line algorithm
 *
 * There is no depth buffer and no visibility computation. Every face is filled with the
 * page's own paper colour and stroked, and drawn in order, so a nearer face simply covers
 * what is behind it. That is the classic painter's algorithm and it is why the fill may
 * never be `none`.
 *
 * ## Every node lands on ONE render pass
 *
 * Backends bucket nodes by {@link RenderPass} and emit the buckets in `RENDER_PASSES`
 * order (`src/backends/svg.ts`, `src/export/pdf.ts`), preserving collection order *within*
 * a bucket. A painter's order spread across two passes would therefore be re-sorted by
 * pass and destroyed. Everything here goes on `floor`, the first pass, and carries its CAD
 * identity in {@link SceneNode.layerName} instead.
 *
 * ## The `V-` layers
 *
 * `V-3D-WALL`, `V-3D-FLOR`, `V-3D-GLAZ` — deliberately **outside** the `A-`/`L-`/`C-`
 * NCS discipline namespace the plan view uses. A CAD user freezes by discipline, and an
 * illustrative view is not a discipline's drawing: putting an extruded wall on `A-WALL`
 * would make a 3D face appear and disappear with the architectural plan it is not part
 * of. `V-` is a VIEW namespace, and the DXF export declares its rows only on a drawing
 * that actually uses them (`src/export/dxf.ts`), so a plan-view DXF is byte-identical.
 */

/**
 * The CAD layer each kind of face lands on. Exported so the DXF table is derived, not retyped.
 *
 * @deprecated illustrative only; removed in 2.0 — ArchLang draws plans. See ADR 0021.
 */
declare const VIEW_LAYERS: Record<FaceKind, string>;
/**
 * Every `V-` layer the view can emit, in a stable order — the DXF table's source.
 *
 * @deprecated illustrative only; removed in 2.0 — ArchLang draws plans. See ADR 0021.
 */
declare const VIEW_LAYER_NAMES: readonly string[];

/**
 * **Positioning axes** (定位轴线) — GB/T 50001's structural datum grid.
 *
 * An architectural drawing is not dimensioned from the paper edge: it is dimensioned
 * from a named grid of datum lines that the structure sits on. GB/T 50001 draws each
 * as a thin dash-dot line protruding past the building, tagged at one end with a
 * circled label — vertical axes numbered `1 2 3 …` read LEFT-TO-RIGHT, horizontal
 * axes lettered `A B C …` read BOTTOM-TO-TOP.
 *
 * Two halves, deliberately split (ADR 0005 — facts, no invisible architect):
 *
 * - **Positions are author-declared** (`axes { x at 0, 6000 … }`) and never derived
 *   from walls. The compiler does not guess where your structural grid is.
 * - **Labels are always derived** and never authorable: they fall out of sorted
 *   position, so an axis inserted in the middle renumbers everything after it exactly
 *   as a draughtsman would. (There is deliberately no explicit label override.)
 *
 * Pure and deterministic: sorting, deduping, and label assignment are closed-form,
 * and every emitted size derives from {@link RenderSizes} so axes scale with the rest
 * of the drawing (a `sizesFromPaper` variant flows through unchanged).
 */

/**
 * The GB/T 50001 letter sequence: the Latin alphabet **without `I`, `O` and `Z`**,
 * which are barred because they misread as `1`, `0` and `2` at drawing scale. 23
 * letters.
 */
declare const AXIS_LETTERS = "ABCDEFGHJKLMNPQRSTUVWXY";
/**
 * The `i`-th horizontal-axis label (0-based). Within the 23 permitted letters it is
 * that letter; past them it continues `AA, AB, … AY, BA, …` — a bijective base-23
 * counter over the same reduced alphabet.
 *
 * GB/T 50001 §6.2 allows either a doubled letter (`AA`) or a letter-with-subscript
 * (`A1`) once the alphabet runs out but does not fix the order. We take the doubled
 * form and continue it lexicographically, so the sequence never repeats a label and
 * never needs a subscript glyph the drawing font might lack.
 */
declare function axisLetter(i: number): string;
/**
 * Sort, dedupe and label declared axis positions into the resolved axis list.
 *
 * - **Sorted + deduped.** Exact duplicates collapse silently: declaring the same datum
 *   twice is declarative idempotence, not an error.
 * - **`x` axes are numbered `1 2 3 …` left-to-right** (ascending x).
 * - **`y` axes are lettered `A B C …` bottom-to-top.** ArchLang's +y points DOWN, so
 *   bottom-to-top means DESCENDING y — the axis with the largest y is `A`.
 *
 * The returned list is in **label order** (x axes `1…n`, then y axes `A…`), so
 * `axes[0]` is always ① and the first y entry is always Ⓐ.
 */
declare function numberAxes(xs: readonly number[], ys: readonly number[]): RAxis[];

/**
 * DXF export backend — a pure serializer of the {@link Scene}. Emits a complete ASCII
 * AutoCAD 2000 (`AC1015`) file: LINE/ARC/CIRCLE/TEXT entities plus the `HATCH` entity
 * (introduced after R12, hence the version) so wall poché survives to CAD as a real hatch, not
 * just boundary lines. Pure, synchronous, zero-dep: DXF is plain text, so this needs no
 * external library and ships in the core. Build a Scene with
 * `toScene(resolve(ast).ir)` (or `compile().scene`). `compile().scene` is the guarded route:
 * `compile()` refuses a drawing past the drawing budget (`E_DRAWING_LIMIT`) before building the
 * Scene, and `toScene()` on a resolved IR does not.
 *
 * The geometry is NOT re-derived here: door arcs, window panes, and
 * dimension ticks are the very `ScenePrim`s the elements produced. Each primitive
 * maps generically to a DXF entity; the only element-aware step is mapping a draw
 * layer to a DXF layer name. DXF's Y axis points up while ArchLang's points down,
 * so every Y is negated to keep plans right-side-up in CAD.
 *
 * The HEADER declares the drawing unit (`$INSUNITS` 4 = millimetres, `$MEASUREMENT` 1 =
 * metric), so a CAD program inserts the plan at its true size instead of guessing.
 *
 * ## The AutoCAD 2000 structure
 *
 * AutoCAD and the Open Design Alliance's readers refuse a file headed `AC1015` that is written the
 * R12 way, so the file is a whole R2000 one: HEADER (with `$HANDSEED`), CLASSES, TABLES (VPORT,
 * LTYPE, LAYER, STYLE, VIEW, UCS, APPID, DIMSTYLE, BLOCK_RECORD, each row the format requires
 * among them: layer `0`, the `ByBlock`/`ByLayer` linetypes, the `Standard` styles, the reserved
 * `*Model_Space`/`*Paper_Space` blocks), BLOCKS, ENTITIES and OBJECTS (the root dictionary, the
 * group dictionary, the two layouts, the `Standard` multiline style and the `Normal` plot style
 * every layer names). Every object carries a handle (group 5, 105 on a DIMSTYLE row), its owner's
 * handle (330) and its subclass markers (100); an entity is owned by the block record of model space
 * or of the block it stands in. Handles are hex, numbered in one fixed order per call
 * ({@link Handles}), so the file is a pure function of the Scene.
 *
 * ## Pattern hatches
 *
 * A pattern HATCH names its standard pattern (`ANSI31` …, `src/hatches.ts` `dxfPatternName`) AND
 * carries that pattern's definition lines (78 and the 53/43/44/45/46/79/49 of each line), turned
 * and scaled as AutoCAD writes them, so a reader with no pattern library draws it too. Its scale
 * (41) makes the definition repeat where the SVG pattern's tile does: the SVG's own repeat, from
 * the same `hatchGap`, over the definition's own spacing (`dxfPatternScale`; the definitions and
 * that arithmetic are `./dxf-patterns.ts`). Its angle (52) is the SVG's turn read in the file's
 * y-up axes, where a clockwise screen turn is negative. It carries its own lineweight (370): the
 * width the SVG strokes the pattern with, on paper. A hatch that would draw more short lines than a web
 * viewer takes (`MAX_HATCH_SEGMENTS`) repeats every `k`th SVG repeat instead, `k` the smallest whole
 * number that brings it within (`hatchDensityStep`): in a very large room the CAD pattern is `k` times
 * sparser than the SVG's. A hatch whose lines would hold a length outside
 * the modelling range is written by name and scale alone (78 = 0). A solid fill (`none`, a new
 * wall's fill) is unchanged: no pattern data, the layer's lineweight.
 *
 * Walls are the one place the export knows more than a node says. The drawn walls are ONE
 * joined outline and one fill per material, which no longer say which wall drew which
 * face; a CAD user still wants exterior and interior walls on separate layers. So the wall
 * nodes are re-filed (never redrawn) through {@link classifyWallSet} — see
 * {@link wallRefiling}.
 *
 * Doors, windows, catalogued fixtures and dimensions go through {@link Scene.parts}: the nodes an
 * element drew become a `BLOCK` with one `INSERT`, or a `DIMENSION` with its own anonymous block.
 * The entities are the ones a flat file holds, written in the block's frame; nothing is redrawn. A
 * block holds no block and no `INSERT` is an array, so the file stays linear in what the drawing
 * budget bounds, and exploding it gives the flat drawing back. A Scene with no `parts` (hand-built,
 * copied, or an axonometric view) writes that flat file: no block but the two reserved ones.
 */

/** Render a {@link Scene} as an ASCII DXF document string. */
declare function toDxf(scene: Scene): string;

/**
 * PDF export backend — a **true vector** serializer of the {@link Scene}.
 *
 * Walks the Scene's positioned primitives into pdfkit drawing ops, so strokes
 * are real vector paths and text is selectable (no SVG rasterization round-trip).
 * Text is drawn with the SAME bundled Unicode font the PNG backend embeds
 * (Roboto) via `doc.registerFont`, so the two Node-only backends agree and labels
 * outside Windows-1252 survive; pdfkit's standard-14 Helvetica fallback
 * (`/Encoding /WinAnsiEncoding`) silently dropped or remapped them.
 * `pdfkit` is an OPTIONAL dependency, lazy-`import()`ed so the zero-dep core never
 * hard-requires it; a clear error is thrown if it is absent. Async + Node-oriented
 * — NOT part of `compile()`. Build a Scene with `toScene(ir)` or `compile().scene`. The latter
 * is the guarded route: `compile()` refuses a drawing past the drawing budget
 * (`E_DRAWING_LIMIT`) before building the Scene, and `toScene()` on a resolved IR does not.
 *
 * Coordinates: ArchLang is mm, top-left origin, +y down — pdfkit's user space is
 * the same orientation, so we map the viewBox by translating by its top-left and
 * treat 1mm as 1pt (as the previous SVG-based exporter did with `assumePt`).
 *
 * Page chrome (north arrow, scale bar, title block) is drawn with PDF-native
 * helpers to keep parity with the SVG output. This duplicates the chrome geometry
 * (also in `backends/svg.ts`) — a deliberate, bounded cost until chrome itself
 * moves into the Scene in a later phase. Hatch patterns are SVG-specific, so
 * poché regions fill with the solid poché base colour in PDF: a `hatch` is the same
 * multi-loop nonzero path a `region` is, so both share one `case` in {@link drawNode}
 * and `fillColor` collapses the `url(#…)` pattern ref to {@link Theme.pocheBase}. A pattern
 * whose colour underneath shows instead draws no fill, so that colour shows: an `outdoor`
 * surface's pattern over its tint (`isGroundSurfacePattern`, `src/elements/outdoor.ts`), and
 * `tintUnderPattern` (`src/sheet-tables.ts`: a floor's `rendered` wash, a `sand` or `soil`
 * ground's tint, on the plan and in the legend swatch).
 * The `wallFill` layer is exactly one `hatch` primitive, so a switch with no `hatch`
 * case draws every wall hollow; the `default` below is an exhaustiveness guard so a
 * new `ScenePrim` cannot be dropped that silent way.
 *
 * **Output is byte-reproducible.** pdfkit defaults `info.CreationDate` to
 * `new Date()` and derives the trailer `/ID` as an MD5 over the whole info dict, so
 * a stock document differs between two renders of the same Scene — which contradicts
 * this project's central determinism guarantee and made PDF the one shipped format
 * without it. A PDF derived entirely from source text carries no information in a
 * wall-clock stamp that the source does not already carry, so {@link toPdf} passes a
 * fixed {@link PDF_EPOCH_MS} instead and both fields become constant. `Producer` and
 * `Creator` are pdfkit's own literal `PDFKit` strings and there is no `ModDate`, so
 * `CreationDate` was the only variable input. Note this is a CONSTANT, not a clock
 * read: `src/` outside the CLI may not read the time (the `World` seam exists for
 * that), which is also why `SOURCE_DATE_EPOCH` is deliberately not honoured here.
 */

/** Options for {@link toPdf}. */
interface PdfOptions {
    /**
     * Receives the render-time warnings — `W_CJK_FONT_MISSING` when a label needs the
     * optional `@chanmeng666/archlang-font-cjk` package and it is absent, and
     * `W_GLYPH_UNSUPPORTED` for characters no embedded face can draw. Rendering still
     * succeeds either way; those characters come out as empty boxes.
     */
    onDiagnostic?: (d: Diagnostic) => void;
}
/** Convert a {@link Scene} to a vector PDF (Uint8Array). Requires optional `pdfkit`. */
declare function toPdf(scene: Scene, opts?: PdfOptions): Promise<Uint8Array>;

/**
 * The page width, in pixels, of a PNG meant to be LOOKED AT (on a screen, or by a model's
 * vision) when the caller names none. The native render is thousands of pixels wide; this keeps
 * the image legible and small. `archlang preview` and the MCP `compile` tool both default to it,
 * and the manifest's help states it. A module of its own, with no imports, so the manifest can
 * read it without loading the raster backend.
 */
declare const PNG_PREVIEW_WIDTH = 1600;

/**
 * PNG backend — a **deterministic raster** serializer of the {@link Scene}.
 *
 * Rasterizes the SVG produced by {@link renderSvg} with resvg
 * (`@resvg/resvg-js`), a pure-Rust renderer, so geometry is defined exactly once
 * (the SVG path) and PNG can never drift from SVG. `@resvg/resvg-js` is an
 * OPTIONAL dependency, lazy-`import()`ed so the zero-dep core never hard-requires
 * it and the default bundle pulls nothing; a clear error is thrown if absent.
 *
 * Determinism: system fonts are DISABLED and a single bundled font (Roboto) is
 * supplied, so text rasterizes identically on any machine/runner regardless of
 * which fonts happen to be installed — the precondition for the visual-regression
 * goldens (T6.4). Node-only (resvg is a native binding) and async — NOT part of
 * `compile()`. Build a Scene with `toScene(ir)` or `compile().scene`. The latter is the
 * guarded route: `compile()` refuses a drawing past the drawing budget (`E_DRAWING_LIMIT`)
 * before building the Scene, and `toScene()` on a resolved IR does not.
 */

/** Options for {@link renderPng}: the SVG options plus an optional pixel scale. */
interface PngOptions extends CompileOptions {
    /** Uniform raster scale (default 1). 2 ⇒ double-resolution PNG. */
    scale?: number;
    /**
     * Receives the render-time warnings — `W_CJK_FONT_MISSING` when a label needs the
     * optional `@chanmeng666/archlang-font-cjk` package and it is absent, and
     * `W_GLYPH_UNSUPPORTED` for characters no embedded face can draw. Rendering still
     * succeeds either way; those characters come out as empty boxes.
     */
    onDiagnostic?: (d: Diagnostic) => void;
}

/**
 * Does this error mean a lazy optional render dependency (`@resvg/resvg-js`, or `pdfkit` for
 * PDF) is absent? The one test the CLI and the MCP shim share, so the two cannot disagree.
 */
declare function isOptionalDepError(e: unknown): boolean;
/**
 * Rasterize an already-rendered SVG string to a deterministic PNG
 * (`Uint8Array`) — the shared raster core. Requires the optional
 * `@resvg/resvg-js`; throws a clear, actionable error when it is absent. Used
 * both by {@link renderPng} (the Scene path) and to rasterize the opt-in error
 * card for `arch preview`/`md --error-svg`.
 */
declare function renderPngFromSvg(svg: string, opts?: PngOptions): Promise<Uint8Array>;
/**
 * Rasterize a {@link Scene} to a deterministic PNG (`Uint8Array`). Requires the
 * optional `@resvg/resvg-js`; throws a clear, actionable error when it is absent.
 */
declare function renderPng(scene: Scene, opts?: PngOptions): Promise<Uint8Array>;

/**
 * Error-card SVG backend — a pure, deterministic serializer of a list of
 * {@link Diagnostic}s into a self-describing "error card" SVG.
 *
 * ArchLang's default contract is that a plan with errors produces **no image**
 * (`compile()` returns `svg: ""`). Borrowing Mermaid's "error diagram" lesson,
 * this backend lets a caller *opt in* (`compile(src, { onError: "svg" })` /
 * `arch … --error-svg`) so a broken plan still yields a visual: a titled panel
 * that lists each diagnostic's severity, code, line:col, message, and catalogued
 * fix. Agent loops and Markdown/embeds always get feedback instead of a blank.
 *
 * Like the main SVG backend it is pure and zero-dependency: every number routes
 * through {@link fmt}, all interpolated user text is escaped via {@link xml}, and
 * the same input always yields byte-identical output. It never participates in the
 * **default** output — only the explicit opt-in reaches it (see ADR 0007's
 * precedent: additive, off by default, no golden churn for existing users).
 */

/** Options for {@link renderErrorSvg}. All have deterministic defaults. */
interface ErrorSvgOptions {
    /** Card width in px (default 800). Height is derived from the diagnostic count. */
    width?: number;
    /** Max diagnostic rows to draw before collapsing the rest into a "+K more" line (default 20). */
    maxRows?: number;
    /** Theme to source font/colours from (default {@link DEFAULT_THEME}). */
    theme?: Theme;
}

/**
 * Render a deterministic "error card" SVG describing `diagnostics`.
 *
 * The card is a fixed-width panel (default 800px) with a title summarising the
 * error/warning counts and one bordered row per diagnostic (severity accent, a
 * monospace code chip, `line:col`, the message, and the catalogued fix). When
 * there are more than `maxRows` diagnostics the overflow collapses into a
 * "+K more" line. Height is computed from the content, so output is stable.
 *
 * @param source       The source that produced `diagnostics` (used only to
 *                      resolve byte spans to `line:col`; never rendered verbatim).
 * @param diagnostics  The problems to display (errors and/or warnings).
 * @param opts         Width / max rows / theme overrides.
 */
declare function renderErrorSvg(source: string, diagnostics: Diagnostic[], opts?: ErrorSvgOptions): string;

/**
 * ASCII backend — a pure, zero-dependency serializer of the {@link Scene} to a
 * fixed-width text floor plan.
 *
 * This is the one backend a sandboxed, text-only agent can actually *read* without
 * rasterizing anything: it draws walls, door/window openings, furniture markers and
 * room labels into a character grid. It is deliberately coarse — the precise facts
 * live in `describe()`; this is the "glance at the plan" channel.
 *
 * Determinism (a hard invariant — goldens are byte-asserted):
 *   - No optional deps, no Node APIs, no time, no randomness.
 *   - A single **fixed integer mm→cell map** with NO floating-point accumulation:
 *     a point (x,y) in the scene's mm bbox `[minX,minY]..[maxX,maxY]` lands in
 *         col = floor((x - minX) * cols / W)   (clamped to 0..cols-1)
 *         row = floor((y - minY) * rows / H)   (clamped to 0..rows-1)
 *     where W = max(1, maxX-minX), H = max(1, maxY-minY). Each cell is computed
 *     from the raw coordinate by one multiply + one divide + one floor — there is
 *     no running sum, so the same mm coordinate always maps to the same cell
 *     regardless of draw order or which primitive references it.
 *
 * Grid sizing preserves the plan's aspect ratio. A character cell reads ~2:1 tall,
 * so `rows ≈ cols * (H/W) / 2`. When that would exceed the row cap we clamp rows
 * and recompute cols back from rows (again ×2 for the cell aspect) so a very tall
 * plan is scaled down rather than squashed.
 *
 * Furniture markers rely on the opt-in `annotate` metadata (`elementId`/
 * `elementKind`, stamped by `toScene` under `compile(src, { annotate: true })`) —
 * it is the only way to recover a fixture's category/identity from the otherwise
 * geometry-only Scene. Without it the renderer still draws walls, openings, room
 * rectangles/labels, and *labelled* furniture; fixture glyphs are simply omitted.
 *
 * Pass 2 carves an opening from its one unstroked cover polygon only.
 */

interface AsciiOptions {
    /** Target grid width in characters (default 80). Clamped to ≥ 1. */
    cols?: number;
    /** Glyph set: box-drawing `unicode` (default) or portable `ascii`. */
    charset?: "unicode" | "ascii";
}
/**
 * Render a {@link Scene} to a fixed-width ASCII floor plan (trailing newline).
 * Pure & deterministic; see the module header for the exact mm→cell rule.
 */
declare function renderAscii(scene: Scene, opts?: AsciiOptions): string;

/**
 * Optional {@link GeometryBackend} adapter over `clipper2-wasm`.
 *
 * ---------------------------------------------------------------------------
 * **DEPRECATED: not consulted by the renderer.** Retained for API
 * compatibility only.
 *
 * `src/wall-lowering.ts` joins every wall — orthogonal, angled and curved alike —
 * in one closed-form, zero-dependency pass (`geometry/joinery.ts`). Nothing in the
 * rendering path calls a `GeometryBackend` any more, so registering one changes no
 * byte of any output; `test/union.test.ts` and `test/miter-limit.test.ts` assert
 * exactly that, in both directions. `clipper2-wasm` has moved from
 * `optionalDependencies` to `devDependencies`, where it survives as the ANGLED
 * ORACLE in `test/joinery-oracle.test.ts` — nothing zero-dependency can answer an
 * oblique or curved boolean, so the property suite still needs it.
 *
 * These exports are kept because `src/index.ts` is append-only and a plugin may hold
 * them. **Removing them is a MAJOR**, deferred by name in ADR 0018. See that ADR for
 * why the seam existed and what replaced it.
 * ---------------------------------------------------------------------------
 *
 * `clipper2-wasm` is a **devDependency**, pinned for determinism. This module is the only place
 * that references it, and it does so via a lazy `import()` so the core bundle
 * never hard-requires it — exactly how `export/pdf.ts` loads `pdfkit`. When the
 * package is absent, {@link loadClipperBackend} rejects with an actionable error
 * and callers fall back to the zero-dependency rectilinear path.
 *
 * Clipper works in an integer coordinate space. ArchLang points are millimetres
 * (grid-snapped, but angled-segment offset corners are fractional), so we scale
 * by {@link SCALE} and round on the way in, then divide on the way out. Rounding
 * is deterministic, so the engine's output is stable run-to-run.
 */

/**
 * Load the `clipper2-wasm` adapter. Rejects with an actionable error when the
 * optional dependency is not installed. The returned backend's operations are
 * synchronous (the WASM is already instantiated), so it can be registered via
 * `setGeometryBackend` and consulted from the synchronous `toScene` pipeline.
 */
declare function loadClipperBackend(): Promise<GeometryBackend>;

/**
 * Config sanitization — a denylist for **untrusted** `.arch`-sourced config.
 *
 * Source-derived config (theme/style values) is escaped at the serialization
 * boundary (see `sanitizeTheme`), but a few shapes are better rejected outright:
 * prototype-polluting keys (`__proto__`, `constructor`, `prototype`) and string
 * values carrying markup (`<`, `>`) or a `data:` URL (`url(data:…)`), which could
 * smuggle active content into an SVG `fill`/`stroke`. Trusted `CompileOptions`
 * are author-controlled and skip this entirely.
 */

/** True if a config string value carries a disallowed token (markup or a data: URL). */
declare function isDisallowedConfigValue(s: string): boolean;
/**
 * Deep-sanitize an untrusted config value: drop prototype-polluting keys and
 * blank disallowed string values, collecting a diagnostic for each. Objects are
 * rebuilt with safe assignment (denied keys are never written), so prototype
 * pollution is impossible regardless of input shape.
 */
declare function sanitizeConfig<T>(raw: unknown): {
    value: T;
    diagnostics: Diagnostic[];
};

/**
 * FNV-1a — a tiny, fast, deterministic non-cryptographic string hash, used to
 * key the per-stage memo caches (lex → tokens, parse → ast). The length is
 * appended to make accidental collisions vanishingly unlikely; callers that need
 * certainty also verify the source matches on a cache hit.
 */
declare function fnv1a(s: string): string;

/**
 * Compile ArchLang source to a professional SVG floor plan.
 *
 * Pure, synchronous, and isomorphic (Node + browser): the same `source` always
 * yields byte-identical output. The result is append-only — `{ svg, errors,
 * warnings, diagnostics, ast, scene }` — and never throws on a user-source
 * problem; errors are returned as {@link CompileResult.diagnostics} (with byte
 * spans) and reflected in `errors`, with `svg` left `""` when any error is
 * present. Results are memoized by `source` + extension identity unless
 * `opts.noCache` is set.
 *
 * The default path is zero-dependency and emits SVG; the `scene` field exposes
 * the backend-neutral {@link Scene} so consumers can target other backends
 * ({@link toDxf}, {@link toPdf}, {@link renderPng}) without re-resolving. Pass a
 * {@link World} (via `opts.world`) to resolve `import`s and inject `now`.
 *
 * @param source  ArchLang source text (a `plan "…" { … }`).
 * @param opts    Width, theme, plugins/backend/hatches/themes, world, noCache.
 * @returns A {@link CompileResult}.
 *
 * @example
 * const { svg, diagnostics, scene } = compile(`plan "Demo" {
 *   room at (0,0) size 4000x3000 label "Room"
 * }`);
 */
declare function compile(source: string, opts?: CompileOptions): CompileResult;

/**
 * ArchLang — compile declarative floor-plan source to a professional SVG.
 *
 * @example
 * import { compile } from "@chanmeng666/archlang";
 * const { svg, errors } = compile(`plan "Demo" { room at (0,0) size 4000x3000 label "Room" }`);
 *
 * The full list of exports, with each one's declaring module and in-repo consumers, is the
 * generated `docs/agents/public-surface.md` (`npm run gen:surface`).
 *
 * State (everything below is invisible from the export list):
 *  - Process-wide memo caches, all cleared by {@link clearCache}: the compile result cache
 *    (`src/compile.ts`), and the lex, line-table, parse, resolve, net-area, Scene and `reroll` baseline memos
 *    (`src/lexer.ts`, `src/diagnostics.ts`, `src/parser.ts`, `src/ir.ts`,
 *    `src/analyze/net-area-memo.ts`, `src/scene-memo.ts`, `src/reroll.ts`). Results are keyed by
 *    content (the Scene memo by the `ResolvedPlan`'s identity and its drawing flags, weight-bounded),
 *    so a hit is byte-identical to a miss. Not cleared by it: the font caches in `src/backends/font.ts` (the
 *    resolved font path, the CJK face, per-file glyph coverage), which only the PDF/PNG backends use.
 *  - Per-resolution side tables: `WeakMap`s keyed on the `ResolvedPlan` in `src/ir/side-tables.ts`
 *    (datum tables, instance bodies, steps spent, keep state); `src/ir.ts` writes them while it
 *    resolves, everything else reads through accessors, and no serialisation can see them.
 *  - Internal IR facts: `_`-prefixed fields on the resolved IR types (`src/ir/types.ts`). They are
 *    not public API.
 *  - Global registries: `setGeometryBackend` (`src/geometry/backend.ts`), `registerElement`,
 *    `registerTheme`, `registerHatch` and `registerBackend` (`src/registry.ts`) mutate process-wide state. The per-call `plugins`,
 *    `hatches`, `themes` and `backend` options of {@link compile} do not; prefer them.
 *  - A new internal fact: a side table keyed on the `ResolvedPlan` (ADR 0033's keep precedent),
 *    never a new `_` field and never a new global.
 */

/** Clear the internal compile cache + all per-stage memos (lex/parse/resolve, Scene, net area) and the `reroll` baseline memo. */
declare function clearCache(): void;

export { ARC_DIRS, AUTHORING_STAGES, AUTO_DIMS_MODES, AUTO_SCALE_DENOMINATORS, AXIS_ALIGNS, AXIS_LETTERS, type AccessEdge, type AccessGraph, type AccessRoomNode, type AnalyzeOptions, type Applicability, type ApplyFixesOptions, type ApplyReport, type ApproachFact, type Arc, type ArcDirWord, type ArchBlock, type AsciiOptions, type AssertionResult, type AssignNode, type AstElement, type AttachFrom, type AttachPos, type AuthoringStage, type AutoDimsMode, type AxesNode, type AxesSummary, type AxisSummary, type BBox, BUILTIN_REGISTRY, type BlockedRoom, CASED_OPENING_HEAD, CLEAR_ZONES, COMPASS_DIRECTIONS, COMPILE_WARNING_STAGES, COMPLETION_KINDS, CONCEPTS, type CadPart, type CadTurn, type Camera, type CatalogEntry, type ChromeHide, type CirculationChange, type CirculationModel, type CirculationRoute, type ClearFact, type ClearHeightOmitted, type ClearZone, type ClearanceFacts, type ClearanceObstacle, type CodeAction, type ColumnJson, type ColumnNode, type CompassLetter, type CompassWord, type CompileError, type CompileOptions, type CompilePage, type CompileResult, type CompileWarning, type CompletionItem, type CompletionKind, type ComponentDef, type Concept, type ContactFact, type D4, DEFAULT_RULESET, DEFAULT_THEME, DESCRIBE_FACTS, DIM_REFS, DIM_TICK, DOOR_HEAD, type DependsEntry, type DependsFacts, type DerivedWallDepends, type DerivedWallRow, type DescribeFact, type DescribeOptions, type Diagnostic, type DiagnosticJson, type DiagnosticJsonOptions, type DiagnosticOverprintJson, type DiagnosticRuleJson, type DimCurve, type DimJson, type DimNode, type DimRef, type DoorHinge, type DoorKind, type DoorLike, type DoorNode, type DoorQuantity, type DoorSummary, type DoorSwing, type DoorSwingDir, type DoorwayFact, ELEMENT_KIND_STAGES, ERROR_CATALOG, ERROR_CODES, EXPORT_FORMATS, type Edge, type EdgeJson, type EdgeLoop, type ElementDef, type ElementKind, type ElevatorNode, type EnclosureBudgetCap, type ErrorNode, type ErrorSvgOptions, type EscalatorNode, type ExportFormat, type ExprPoint, FACINGS, FENCE_STYLES, FINISH_STAGES, FINISH_STAGES_AVAILABLE, FINISH_STAGE_ORDER, FIXTURE_FAMILY_MATERIALS, FIXTURE_MATERIALS, FURNISH_TABLE, FURNITURE_ANCHORS, type FamilyMaterials, type FenceJson, type FenceNode, type FenceStyle, type FenceSummary, type FinishChange, type FinishNote, type FinishOptions, type FinishResult, type FinishStage, type FinishStatement, type FixEdit, type FixSuggestion, type FixSuggestionJson, type FixtureMaterial, type FloorArcSummary, type FloorClause, type ForNode, type FreedomElement, type FreedomReport, type FurnishItem, type FurnishPlacement, type FurnitureAgainst, type FurnitureAgainstEdge, type FurnitureAnchor, type FurnitureChange, type FurnitureClear, type FurnitureJson, type FurnitureNode, type FurniturePlace, type FurniturePlacement, type FurnitureSummary, GRAPH_STAGE, type GeometryBackend, type GraphCheck, type GrossAreaReason, HEMISPHERES, type HatchMetaInput, type HatchPlugin, type HatchSpec, type HeightFacts, type Hemisphere, type HobFact, type HobWindowFact, type HoverResult, INTENT_CODE_STAGES, INTENT_JSON_SCHEMA, type IfNode, type ImpactChange, type ImpactContact, type ImpactDiagnostic, type ImpactHeld, type ImpactKeeps, type ImpactLet, type ImpactLock, type ImpactOptions, type ImpactReport, type ImpactStep, type ImportItem, type ImportNode, type InstanceNode, type InstanceSummary, type Intent, type IntentCheckResult, type IntentCode, type IntentFacing, type IntentMeasure, type IntentMeasureReading, type IntentUnmeasuredReason, type IntentViolation, type JoinKind, type JoinableWall, type JoinedCut, type JoinedWallSet, type JoineryResult, type JoinerySplit, type KeepAt, type KeepFact, type KeepForm, type KeepGrade, type KeepImpact, type KeepNode, type KeepRedundancy, type KeepRef, type KeepSkipped, type KeepSummary, type KindOf, LEVEL_MIX_STAYS_OUTSIDE, LEVEL_SHARED_KINDS, LINT_CODE_LAYERS, LINT_CODE_STAGES, LINT_PROFILES, LINT_PROFILE_NAMES, type LabelPart, type LandingFact, type LayerSymmetry, type LegendEntry, type LetNode, type LetOverride, type LevelNode, type LevelSummary, type LineType, type LineWeight, type LintCoverage, type LintCoverageFamily, type LintCoverageSkip, type LintFamily, type LintLayer, type LintOptions, type LintReport, type LintReportOptions, type LintRuleset, type LintSkipReason, type LintStage, type LintUnclassifiedRoom, type LockElement, type LockRefusal, type LockSide, type LockSpan, type LockViolation, type LowUnitFact, MANIFEST_COMMAND_NAMES, MAX_HEIGHT, MAX_WASTE_PCT, MAX_WHY_DEPTH, type MainEntranceBasis, type MainEntranceFact, type Manifest, type ManifestCommand, type ManifestExample, type ManifestFlag, type MirrorAxis, type MirrorRepeat, NEXT_TIERS, NORTH_DIRS, NULL_WORLD, type NextInput, type NextItem, type NextTier, type NodeBase, type NorthArrowBox, type NorthCardinal, type NorthDir, type NorthSpot, OUTDOOR_KINDS, type KindCount as OpenPlan3dCount, type DroppedEntity as OpenPlan3dDropped, type DroppedField as OpenPlan3dDroppedField, type OpenPlan3dFormat, type OpenPlan3dIdChange, type OpenPlan3dImportOptions, type OpenPlan3dImportReport, type OpenPlan3dImportResult, type Opening, type OpeningAttach, type OpeningBetween, type OpeningChange, type OpeningJson, type OpeningNode, type OpeningOnJson, type OpeningPlacement, type OpeningSummary, type OutdoorJson, type OutdoorKind, type OutdoorNode, type OutdoorSummary, type OverprintItemJson, type OverprintKind, PAPER_MM, PAPER_ORIENTATIONS, PAPER_SIZES, PER_STOREY_OPTIONAL_KEYS, PLAN_JSON_SCHEMA, PLAN_SETTING_KEYWORDS, PNG_PREVIEW_WIDTH, type Paint, type PaperJson, type PaperOrientation, type PaperSize, type PaperSpec, type ParseCtx, type PathEdge, type PathLoop, type PlaceNode, type PlaceRotate, type PlanDiff, type PlanJson, type PlanJsonDropped, type PlanJsonDroppedClause, type PlanJsonPage, type PlanNode, type PlanResolution, type PngOptions, type Point, type Point3, type PointJson, type Predicate, type Projected, type QuantityFacts, type QuarterTurn, RAIL_EDGES, RAIL_SIDES, type RAxis, type RColumn, type RDim, type RDoor, REL_ALIGNS, REL_ALIGN_CENTERS, REL_DIRS, REL_DIR_AXIS, REPEATED_SETTING_SLOTS, type RElevator, type REscalator, type RFence, type RFurniture, ROOM_TYPES, ROOM_TYPE_TO_USE, type ROpening, type ROutdoor, type RRoof, type RRoom, type RSection, type RStair, type RStairPiece, type RVertical, type RVoid, type RWall, type RWindow, type RZone, type RailEdge, type RailSide, type RectEdge, type RefactorAction, type Registry, type RelAlign, type RelDir, type RelatedSpan, type RelatedSpanJson, type RenderCtx, type RenderPass, type RenderSizes, type RepairChange, type RepairNote, type RepairResult, type Repeat, type RepeatedSettingSlot, type RerollOptions, type RerollSuggestion, type ResolveCtx, type ResolvedElement, type ResolvedLevel, type ResolvedPlan, type ResolvedSheet, type RoofNode, type RoomChange, type RoomCirculation, type RoomDimensionIntent, type RoomEdge, type RoomJson, type RoomNode, type RoomPlacement, type RoomQuantity, type RoomRel, type RoomSchedule, type RoomSummary, type RoomType, type RuleSourceJson, type Runtime, SCHEDULE_SUBJECTS, SHEET_MM, SITE_FIELDS, STOREY_HEIGHT, STRIP_DIRS, SYMBOLIC_FACINGS, SYNONYMS_VERSION, type Scene, type SceneNode, type ScenePart, type ScenePrim, type SceneSheet, type SceneSummary, type SceneWall, type ScheduleGroup, type ScheduleRow, type ScheduleSubject, type SectionNode, type SectionSummary, type SegmentSelect, type SetNode, type SetOverride, type Severity, type SheetFitInput, type SheetSummary, type SheetText, type SheetTextEntry, type SheetTextNode, type SignatureResult, type SiteFacts, type SiteField, type SiteLotFacts, type SiteNode, type SiteNodeWithoutStreet, type Span, type StageView, type StairFact, type StairFlightSummary, type StairLandingSummary, type StairNode, type StairPiece, type StairStepFact, type StairStepFlight, type StairStepLanding, type StairTurn, type Statement, type StoreyRoomReach, type StoreySeeds, type StripDir, type StripNode, type StripRoomChild, type StyleMap, type Subscores, type SuggestOptions, type Suggestion, type SuggestionCandidate, type SymbolicFacing, type SymmetryElement, type SymmetryFacts, type SymmetryGroup, type SyntaxFacts, type SyntaxRoom, TASTE_ADVICE, TASTE_BUDGET, TASTE_PROFILES, TASTE_PROFILE_NAMES, TASTE_SUBSCORES, THEMES, TITLE_FIELD_KEY, type TallUnitFact, type TasteAdviceRow, type TasteAdvisory, type TasteCriterion, type TasteEvidence, type TasteOptions, type TasteReport, type TasteSkip, type TasteSkipReason, type TasteSubscore, type TasteVerified, type TextEdit, type Theme, type ThemePlugin, type TitleJson, type TitleNode, type TransformCtx, type TranslationRepeat, USE_KINDS, USE_TO_ROOM_TYPE, type UnmeasuredReason, type UnmeasuredRoom, type UseKind, VERTICAL_DIRS, VERTICAL_KINDS, VIEW_LAYERS, VIEW_LAYER_NAMES, VIEW_NAMES, type VerticalConnection, type VerticalDir, type VerticalKind, type VerticalLevelInput, type VerticalObstacle, type VerticalReach, type VerticalReport, type VerticalStop, type VerticalSummary, type ViewName, type VoidNode, type VoidSummary, WINDOW_HEAD, WINDOW_SILL, type WallArcJson, type WallArcNode, type WallChange, type WallJson, type WallNode, type WallPointJson, type WallQuantity, type WallRelationNode, type WallStatus, type WallStatusFacts, type WallsFromRoomsJson, type WallsFromRoomsNode, type WallsPairClause, type WallsPairRoom, type WcFact, type WcSideFact, type WhileNode, type WindowCoverFact, type WindowKind, type WindowNode, type WindowQuantity, type WindowSummary, type World, type WorldRefusal, type ZoneNode, type ZoneSummary, applyFixes, applyLetOverride, astToJson, atStage, axisLetter, buildInputGraph, buildManifest, cameraFor, checkGraph, checkLocks, checkPredicates, chooseScaleDenominator, clearCache, codeActions, codeStage, compassLetter, compile, compileIntent, completion, createRegistry, definition, derivePoche, deriveSite, describe, describeLevel, diagnosticFix, diagnosticOverprint, diagnosticRule, diagnosticStage, diagnosticToJson, diffPlans, doorLeaves, doorSwing, elevationOf, entryEdges, equatorSide, explain, extractArchBlocks, familyMaterials, feedbackForResult, finish, fitsOnSheet, flightAxis, fnv1a, format, formatDiagnostic, getGeometryBackend, hatchKey, hatchOf, hexToHsl, historicalNorth, hover, hslToHex, impact, inputTooLarge, instanceTransform, intentFromJson, isAuthoringStage, isCirculationRoom, isDisallowedConfigValue, isDrawableHeight, isKnownConcept, isOptionalDepError, isPlacedHeight, isVertical, isViewName, joinWallSet, keepStage, kindsOf, legendEntries, levelBlocks, lint, lintCoverage, lintReport, lintWithCoverage, loadClipperBackend, loopsToPolygons, makeVirtualWorld, mergeTheme, nextDiagnostic, numberAxes, offsetToLineCol, openPlan3dToArch, oppositeLetter, paperMm, parseLockList, planCenterOfRooms, planFromJson, planJsonToArch, planToJson, plansAuthorHeights, predicateStage, projectSubscores, projectedArea2, rankFixes, rateLimited, refactorActions, registerBackend, registerElement, registerHatch, registerTheme, relAlignCounterpart, rename, renderAscii, renderErrorSvg, renderPng, renderPngFromSvg, repair, reroll, resolve, resolveAll, resolvePlan, resolveSheetSpec, resolveSymbolicFacing, resolvedToJson, rewriteMarkdown, roomSchedule, roomTypeForUses, roomsMatchingConcept, sanitizeConfig, scaleDenominator, setGeometryBackend, signatureHelp, sizesFromPaper, stageAtMost, suggestTopology, takeoffCsv, taste, toCompass, toDxf, toIso, toPdf, toScene, treadCount, unifiedDiff, usablePlanMm, usesForRoomType, utf8ByteLength, validateIntent, verticalConnections, verticalReach, verticalsOf, winderTreads, windowFacingPage };
