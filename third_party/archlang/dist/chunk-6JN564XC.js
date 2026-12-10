import {
  catalogFix,
  diagnosticFix
} from "./chunk-4U4TRNQU.js";
import {
  offsetToLineCol
} from "./chunk-M6LSCFCH.js";

// src/error-catalog-fixes-intent.ts
var INTENT_CATALOG_FIXES = {
  E_INTENT_GROSS_AREA: "Grow or shrink the shell so the enclosed floor lands in the band; partitions inside the shell do not change the figure. Gating tier: this failure fails `validateIntent`'s `ok`. Assert a band only where the brief states a number.",
  E_INTENT_INFEASIBLE: "Relax one of the numbers the message names (ask whoever wrote the brief which one gives); no edit to the plan clears it. Gating tier: listed first, and the plan already fails `validateIntent`'s `ok`.",
  E_INTENT_NOT_ADJACENT: "Add a `door` (or `opening`) on the wall the two rooms share so they are directly connected. Advisory tier: this is scored and reported by `validateIntent` but does NOT fail `ok` (gate: false) \u2014 one-shot topology is what the loop tools address.",
  E_INTENT_NO_DOOR: "Add an exterior entrance `door` on a perimeter wall. Advisory tier: reported and scored by `validateIntent` but does NOT fail `ok` (gate: false).",
  E_INTENT_NO_SITE: "Declare `site { street \u2026 }` in the plan, or add the `street` to a site that has none (that is what gives the derived names their letters), or assert a plain compass letter instead. Gating tier: this failure fails `validateIntent`'s `ok` \u2014 it is a refusal, never a silent pass and never a silent miss.",
  E_INTENT_NO_WINDOW: "Add a `window` on one of that room's walls. Gating tier: this failure DOES fail `validateIntent`'s `ok`.",
  E_INTENT_ROOM_AREA: "Resize the room so its floor area lands in the band. Gating tier: this failure fails `validateIntent`'s `ok`. Assert a band only where the brief states a number \u2014 qualitative size words license none.",
  E_INTENT_ROOM_COUNT: "Add or remove rooms to reach the enumerated count. Gating tier: this failure fails `validateIntent`'s `ok`.",
  E_INTENT_ROOM_DIMENSION: "Resize that room's `size` to the stated dimension; every number the brief does not state is free to flex. Gating tier: this failure fails `validateIntent`'s `ok`.",
  E_INTENT_ROOM_MISSING: "Add a `room` whose label, `uses`, or type matches the concept. Gating tier: this failure fails `validateIntent`'s `ok`.",
  E_INTENT_TOTAL_AREA: "Grow or shrink rooms so the total lands in the band. Gating tier: this failure fails `validateIntent`'s `ok`. Assert a band only where the brief states a number.",
  E_INTENT_UNMEASURED: "Bind the room by its id or a unique label, give it a rectangular `size`, or close the shell with one `exterior` wall ring (`walls from rooms` derives one). Gating tier: this failure fails `validateIntent`'s `ok` \u2014 a refusal, never a silent pass.",
  E_INTENT_UNREACHABLE: "Add interior doors so every room connects back to the entrance. Advisory tier: reported and scored by `validateIntent` but does NOT fail `ok` (gate: false)."
};

// src/any-catalog-fix.ts
function anyCatalogFix(code) {
  return catalogFix(code) ?? (code && Object.hasOwn(INTENT_CATALOG_FIXES, code) ? INTENT_CATALOG_FIXES[code] : void 0);
}

// src/diagnostic-json.ts
function located(source, head, at) {
  const j = { ...head };
  if (at.file === void 0) {
    const { line, col } = offsetToLineCol(source, at.span.start);
    j.line = line;
    j.col = col;
  }
  j.span = [at.span.start, at.span.end];
  if (at.file !== void 0) j.file = at.file;
  return j;
}
function diagnosticToJson(source, d, opts) {
  const out = {};
  if (d.code) out.code = d.code;
  out.severity = d.severity;
  out.message = d.message;
  if (d.span) Object.assign(out, located(source, {}, { span: d.span, file: d.file }));
  else if (d.file !== void 0) out.file = d.file;
  const fix = diagnosticFix(d, anyCatalogFix);
  if (fix) out.fix = fix;
  if (d.hints?.length) out.hints = d.hints;
  if (d.fixes?.length)
    out.fixes = d.fixes.map((f) => {
      const j = {
        title: f.title,
        applicability: f.applicability,
        edits: f.edits.map((e) => ({ span: [e.span.start, e.span.end], newText: e.newText }))
      };
      if (f.fixId !== void 0) j.fixId = f.fixId;
      if (f.file !== void 0) j.file = f.file;
      return j;
    });
  if (d.level !== void 0) out.level = d.level;
  if (d.instance !== void 0) out.instance = d.instance;
  if (d.component !== void 0) out.component = d.component;
  if (d.relatedSpans?.length) out.related = d.relatedSpans.map((r) => located(source, { message: r.message }, r));
  if (d.cause) out.cause = located(source, { code: d.cause.code }, d.cause);
  if (d.expected?.length) {
    out.expected = [...d.expected];
    if (d.expectedAt !== void 0) out.expectedAt = d.expectedAt;
    if (d.expectedMore !== void 0) out.expectedMore = d.expectedMore;
  }
  const rule = opts?.rule?.(d);
  if (rule) out.rule = rule;
  const overprint = opts?.overprint?.(d);
  if (overprint) out.overprint = overprint;
  return out;
}

export {
  anyCatalogFix,
  diagnosticToJson
};
//# sourceMappingURL=chunk-6JN564XC.js.map