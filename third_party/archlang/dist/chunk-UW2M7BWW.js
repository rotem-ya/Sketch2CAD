import {
  FINISH_STAGES,
  FINISH_STAGES_AVAILABLE,
  FINISH_STAGE_ORDER,
  compileUncached,
  format,
  rankFixes,
  renderErrorCard
} from "./chunk-5HRZBMZB.js";
import {
  clearCompileCache,
  memoised
} from "./chunk-K5SD5DBV.js";
import {
  renderSvg,
  unknownThemeDiagnostic
} from "./chunk-EZPHX6CM.js";
import {
  anyCatalogFix,
  diagnosticToJson
} from "./chunk-6JN564XC.js";
import {
  LINT_CODE_LAYERS,
  LINT_CODE_STAGES,
  LINT_RULES,
  definingItems,
  diagnosticOverprint,
  lint,
  lintWithCoverage
} from "./chunk-VB3TPLW2.js";
import {
  BUILTIN_REGISTRY,
  CANONICAL_FIXTURES,
  CASED_OPENING_HEAD,
  CLI_NAME,
  DEFAULT_RULESET,
  DEFAULT_TOL,
  DESCRIBE_FACTS,
  DOOR_HEAD,
  EXTERIOR_NODE,
  FACINGS,
  FIXTURE_CATEGORIES,
  KEYWORDS,
  LEVEL_MIX_FIX,
  LINT_PROFILES,
  LINT_PROFILE_NAMES,
  MAX_HEIGHT,
  MAX_WASTE_PCT,
  MITER_LIMIT,
  MODEL_RANGE_MM,
  RENDER_PASSES,
  STOREY_HEIGHT,
  SYMBOLIC_FACINGS,
  THEMES,
  TITLE_FIELDS,
  UNRESERVED_KEYWORDS,
  WINDOW_HEAD,
  WINDOW_SILL,
  accessDigraph,
  buildDoorAccessGraph,
  buildingContexts,
  buildingGround,
  canonicalFixture,
  capFirst,
  chargeSteps,
  clearLexCache,
  clearNetAreaMemo,
  clearParseCache,
  clearResolveCache,
  clearSceneMemo,
  closest,
  collinearOverlapLength,
  concat,
  defaultFootprint,
  dependsFacts,
  describe,
  describeWithAutoIds,
  doorFacesBalcony,
  dwellingReading,
  eachExpr,
  eachStatement,
  entranceCandidates,
  entranceInputs,
  exprChildren,
  fixtureSpec,
  fmt2,
  fmt3,
  fmtHalfLattice,
  fmtMessage,
  fmtPermyriad,
  fmtSource,
  hardline,
  hasFixtureGlyph,
  historicalNorth,
  indent,
  indexStatements,
  isBedroom,
  isCirculation,
  isCjkCodePoint,
  isGroundSurfacePattern,
  isKitchen,
  isLivingOrDining,
  isTable,
  isWetRoom,
  keepHalfOf,
  keepRefsOf,
  keepResultsOf,
  keepStateOfIr,
  layoutChrome,
  lex,
  liesOnLine,
  makeNaming,
  mmNumber,
  normalizeLabel,
  northBearingDeg,
  openRunsOf,
  oppositeLetter,
  outdoorsOf,
  parse,
  plainDigits,
  plainText,
  pointInRoomBox,
  polygonEdges,
  polygonLabelPoint,
  printDoc,
  projectPointOntoWall,
  pure,
  reachFrom,
  rectOf,
  rectRing,
  resolvePlan,
  resolveRuleset,
  ringWithArcs,
  roomBox,
  roomEdgeLine,
  ruleRefOf,
  scaleBarLabel,
  segmentsOfWall,
  siteBlock,
  siteOrientation,
  sizeWords,
  statementBodies,
  statementText,
  storeyWalkDigraph,
  synonymMatchesLabel,
  textLines,
  tintUnderPattern,
  titleRowLines,
  valueAt,
  wallPhraseOf,
  wetRoomsOnlyViaBedroom,
  withStepMeter
} from "./chunk-DUM2IPO3.js";
import {
  clearLineTableCache
} from "./chunk-M6LSCFCH.js";

// src/reroll.ts
var PRINT_WIDTH = 80;
var BLOCK_KINDS = /* @__PURE__ */ new Set(["for", "if", "while", "level", "zone"]);
var LOOP_VAR_CANDIDATES = ["i", "j", "k", "n", "idx"];
var spansTouch = (a, b) => a.start <= b.end && a.end >= b.start;
var sameLine = (a, b, src) => !src.slice(Math.min(a, b), Math.max(a, b)).includes("\n");
function skipKey(k) {
  return k === "span" || k === "line" || k.endsWith("Span");
}
function isExprNum(v) {
  return v !== null && typeof v === "object" && v.t === "num" && typeof v.value === "number";
}
function isExprStr(v) {
  return v !== null && typeof v === "object" && v.t === "str";
}
function stripKeys(v) {
  if (Array.isArray(v)) return v.map(stripKeys);
  if (v !== null && typeof v === "object") {
    const out = {};
    for (const [k, val] of Object.entries(v)) {
      if (skipKey(k)) continue;
      out[k] = stripKeys(val);
    }
    return out;
  }
  return v;
}
var deepEqual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function collectSlots(nodes) {
  const slots = [];
  function visit(vs) {
    const v0 = vs[0];
    if (isExprNum(v0)) {
      if (!vs.every(isExprNum)) return false;
      slots.push(vs.map((v) => v.value));
      return true;
    }
    if (isExprStr(v0)) {
      const s0 = stripKeys(v0);
      return vs.every((v) => isExprStr(v) && deepEqual(stripKeys(v), s0));
    }
    if (Array.isArray(v0)) {
      if (!vs.every((v) => Array.isArray(v) && v.length === v0.length)) return false;
      for (let i = 0; i < v0.length; i++) if (!visit(vs.map((v) => v[i]))) return false;
      return true;
    }
    if (v0 !== null && typeof v0 === "object") {
      if (!vs.every((v) => v !== null && typeof v === "object" && !Array.isArray(v))) return false;
      const keys = Object.keys(v0).filter((k) => !skipKey(k));
      for (const v of vs.slice(1)) {
        const vk = new Set(Object.keys(v).filter((k) => !skipKey(k)));
        if (vk.size !== keys.length || !keys.every((k) => vk.has(k))) return false;
      }
      for (const k of keys) if (!visit(vs.map((v) => v[k]))) return false;
      return true;
    }
    return vs.every((v) => v === v0);
  }
  return visit(nodes) ? slots : null;
}
function slotExpr(a, d, loopVar) {
  const mul = d === 1 ? { t: "ref", name: loopVar } : { t: "bin", op: "*", l: { t: "ref", name: loopVar }, r: { t: "num", value: d } };
  return a === 0 ? mul : { t: "bin", op: "+", l: { t: "num", value: a }, r: mul };
}
function buildReplacement(template, replacements) {
  const idx = { i: 0 };
  function build(node) {
    if (isExprNum(node)) {
      const r = replacements[idx.i++];
      return r ?? node;
    }
    if (isExprStr(node)) return node;
    if (Array.isArray(node)) return node.map(build);
    if (node !== null && typeof node === "object") {
      const out = {};
      for (const [k, v] of Object.entries(node)) out[k] = skipKey(k) ? v : build(v);
      return out;
    }
    return node;
  }
  return build(template);
}
function collectBoundNames(plan) {
  const names = /* @__PURE__ */ new Set();
  const visit = (stmts) => {
    for (const s of stmts) {
      if (s.kind === "let") names.add(s.name);
      if (s.kind === "for") names.add(s.varName);
      for (const body of statementBodies(s)) visit(body);
    }
  };
  visit(plan.body);
  for (const comp of plan.components.values()) {
    names.add(comp.name);
    for (const p of comp.params) names.add(p);
    visit(comp.body);
  }
  return names;
}
function pickLoopVar(bound, runSource) {
  const used = new Set(
    lex(runSource).tokens.filter((t) => t.type === "ident").map((t) => t.value)
  );
  return LOOP_VAR_CANDIDATES.find((c) => !bound.has(c) && !used.has(c));
}
function indentBy(n, doc) {
  let out = doc;
  for (let i = 0; i < n; i++) out = indent(out);
  return out;
}
function printForLoop(loopVar, count, body, depth, eol) {
  const block = concat(["{", indent(concat([hardline, statementText(body)])), hardline, "}"]);
  const text = printDoc(indentBy(depth, concat([`for ${loopVar} in 0..${count} `, block])), PRINT_WIDTH);
  return eol === "\n" ? text : text.replace(/\n/g, eol);
}
var tokenCount = (text) => lex(text).tokens.filter((t) => t.type !== "eof").length;
function commentInOrTrailingRun(comments, start, end, source) {
  return comments.some((c) => {
    if (c.span.start >= start && c.span.start < end) return true;
    if (c.span.start >= end && sameLine(end, c.span.start, source)) return true;
    return false;
  });
}
function toProofPipeline(result) {
  return {
    ok: result.errors.length === 0,
    diagnostics: result.diagnostics,
    pages: result.pages ? result.pages.map((p) => p.svg) : [result.svg]
  };
}
function compileForProof(source, pipelineOpts) {
  return toProofPipeline(compileUncached(source, pipelineOpts));
}
var diagTriples = (ds) => ds.map((d) => JSON.stringify([d.code, d.severity, d.message])).sort();
var lintPairs = (ds) => ds.map((d) => JSON.stringify([d.code, d.message])).sort();
var sameMultiset = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
function describeFacts(s) {
  const { diagnostics: _diagnostics, ...rest } = s;
  return rest;
}
function proves(source, span, replacement, pipelineOpts, baseline) {
  const twin = source.slice(0, span.start) + replacement + source.slice(span.end);
  const twinPipeline = compileForProof(twin, pipelineOpts);
  if (!twinPipeline.ok) return false;
  if (twinPipeline.pages.length !== baseline.pipeline.pages.length) return false;
  if (twinPipeline.pages.some((svg, i) => svg !== baseline.pipeline.pages[i])) return false;
  if (!sameMultiset(diagTriples(twinPipeline.diagnostics), diagTriples(baseline.pipeline.diagnostics))) return false;
  const twinDescribe = describe(twin, pipelineOpts);
  if (!deepEqual(describeFacts(twinDescribe), baseline.describeFacts)) return false;
  if (!sameMultiset(diagTriples(twinDescribe.diagnostics), baseline.describeDiagTriples)) return false;
  if (!sameMultiset(lintPairs(lint(twin, pipelineOpts)), baseline.lintPairs)) return false;
  return true;
}
function isEligible(s) {
  return !BLOCK_KINDS.has(s.kind) && s.kind !== "error" && "id" in s && s.id === "";
}
function findRun(stmts, start) {
  const first = stmts[start];
  if (!isEligible(first)) return null;
  let slots = [];
  let steps = [];
  let constant = [];
  let progression = [];
  let len = 1;
  for (let i = start + 1; i < stmts.length; i++) {
    const s = stmts[i];
    if (!isEligible(s) || s.kind !== first.kind) break;
    const pair = collectSlots([first, s]);
    if (!pair) break;
    const j = i - start;
    if (j === 1) {
      slots = pair.map(([v0, v1]) => [v0, v1]);
      steps = pair.map(([v0, v1]) => v1 - v0);
      constant = pair.map(([v0, v1]) => v1 === v0);
      progression = pair.map(([v0, v1], k) => v0 + 0 * steps[k] === v0 && v0 + 1 * steps[k] === v1);
    } else {
      const next = pair.map(([v0, vj], k) => ({
        vj,
        c: constant[k] && vj === v0,
        p: progression[k] && v0 + j * steps[k] === vj
      }));
      if (!next.every((n) => n.c || n.p)) break;
      next.forEach((n, k) => {
        slots[k].push(n.vj);
        constant[k] = n.c;
        progression[k] = n.p;
      });
    }
    len = j + 1;
  }
  return len >= 3 ? { length: len, slots } : null;
}
function buildCandidate(source, comments, eol, stmts, start, run, depth, bound) {
  const group = stmts.slice(start, start + run.length);
  const spanStart = group[0].span.start;
  const spanEnd = group[group.length - 1].span.end;
  if (commentInOrTrailingRun(comments, spanStart, spanEnd, source)) return void 0;
  const runSource = source.slice(spanStart, spanEnd);
  const loopVar = pickLoopVar(bound, runSource);
  if (!loopVar) return void 0;
  const replacements = run.slots.map((vals) => {
    if (vals.every((v) => v === vals[0])) return void 0;
    return slotExpr(vals[0], vals[1] - vals[0], loopVar);
  });
  const bodyStmt = buildReplacement(group[0], replacements);
  const replacement = printForLoop(loopVar, run.length, bodyStmt, depth, eol);
  const tokensBefore = tokenCount(runSource);
  const tokensAfter = tokenCount(replacement);
  if (tokensAfter >= tokensBefore) return void 0;
  return {
    span: { start: spanStart, end: spanEnd },
    replacement,
    count: run.length,
    loopVar,
    tokensBefore,
    tokensAfter
  };
}
function detectCandidates(plan, source, bound, find) {
  const comments = lex(source).comments;
  const eol = source.includes("\r\n") ? "\r\n" : "\n";
  const out = [];
  function scan(stmts, depth) {
    let i = 0;
    while (i < stmts.length) {
      const run = find(stmts, i);
      if (run) {
        const candidate = buildCandidate(source, comments, eol, stmts, i, run, depth + 1, bound);
        if (candidate) {
          out.push(candidate);
          i += run.length;
          continue;
        }
      }
      for (const body of statementBodies(stmts[i])) scan(body, depth + 1);
      i++;
    }
  }
  scan(plan.body, 0);
  for (const comp of plan.components.values()) scan(comp.body, 1);
  return out;
}
var cached;
function resetRerollCache() {
  cached = void 0;
}
function getBaseline(source, opts) {
  if (cached && cached.source === source && cached.world === opts.world && cached.plugins === opts.plugins) {
    return cached.ctx;
  }
  cached = void 0;
  const pipelineOpts = { world: opts.world, plugins: opts.plugins };
  const compiled = compileUncached(source, pipelineOpts);
  if (!compiled.ast || compiled.errors.length > 0) return null;
  const plan = compiled.ast;
  const describeResult = describe(source, pipelineOpts);
  const baseline = {
    pipeline: toProofPipeline(compiled),
    describeFacts: describeFacts(describeResult),
    describeDiagTriples: diagTriples(describeResult.diagnostics),
    lintPairs: lintPairs(lint(source, pipelineOpts))
  };
  const ctx = { plan, bound: collectBoundNames(plan), pipelineOpts, baseline };
  cached = { source, world: opts.world, plugins: opts.plugins, ctx };
  return ctx;
}
function reroll(source, opts = {}) {
  return rerollWith(source, opts, findRun);
}
function rerollWith(source, opts, find) {
  const ctx = getBaseline(source, opts);
  if (!ctx) return [];
  const candidates = detectCandidates(ctx.plan, source, ctx.bound, find);
  const out = [];
  for (const c of candidates) if (proves(source, c.span, c.replacement, ctx.pipelineOpts, ctx.baseline)) out.push(c);
  return out;
}
function rerollInRange(source, range, opts = {}) {
  const ctx = getBaseline(source, opts);
  if (!ctx) return [];
  const candidates = detectCandidates(ctx.plan, source, ctx.bound, findRun).filter((c) => spansTouch(c.span, range));
  const out = [];
  for (const c of candidates) if (proves(source, c.span, c.replacement, ctx.pipelineOpts, ctx.baseline)) out.push(c);
  return out;
}

// src/lint/provenance.ts
var CONVENTION = { verification: "convention" };
var conv = (note) => ({ verification: "convention", note });
var gb50096 = (clause) => ({
  document: "GB 50096-2011 \u4F4F\u5B85\u8BBE\u8BA1\u89C4\u8303 (Design code for residential buildings)",
  clause,
  edition: "2011",
  verification: "S-full",
  note: "Full text read in a university-hosted copy. GB 55038-2025 partly supersedes this standard."
});
var gb55038 = (clause) => ({
  document: "GB 55038-2025 \u4F4F\u5B85\u9879\u76EE\u89C4\u8303 (Residential project code)",
  clause,
  edition: "2025",
  verification: "V",
  note: "Ministry text republished by the Pingliang housing bureau, PDF p. 12."
});
var gbBathRepeal = "MOHURD Announcement 2025 No. 39 [V] repealed \xA75.4.4 and left \xA7\xA75.4.1\u20135.4.2 in place.";
var gb50096Stair = (clause) => ({
  ...gb50096(clause),
  verification: "S-secondary",
  note: "read in an article quoting the clause (gf.cabr-fire.com, article 7235), not the full text"
});
var ndss = (clause) => ({
  document: "Nationally Described Space Standard",
  clause,
  edition: "2015",
  verification: "V"
});
var adm = (clause, edition = "2015") => ({
  document: "Approved Document M, Volume 1: Dwellings",
  clause,
  edition,
  verification: "V"
});
var admHall = /* @__PURE__ */ pure(() => ({
  ...adm(null),
  verification: "S-secondary",
  note: "the hall width of a category M4(2) dwelling, clause not named; second-hand: guidance summaries (designingbuildings.co.uk, LABC), not the Approved Document's text"
}));
var adk = (clause) => ({
  document: "Approved Document K",
  clause,
  edition: "2013",
  verification: "V"
});
var irc = (clause, note, edition = "2021") => ({
  document: "International Residential Code",
  clause,
  edition,
  verification: "S-secondary",
  note
});
var ada = (clause, verification, note) => ({
  document: "2010 ADA Standards for Accessible Design",
  clause,
  edition: "2010",
  verification,
  note
});
var buckinghamshire = (clause) => ({
  document: "Buckinghamshire Council, Parking guidance for new developments",
  clause,
  edition: "2022",
  verification: "V"
});
var monmouthshire = (clause) => ({
  document: "Monmouthshire County Council, SPG Domestic Garages",
  clause,
  edition: "2013",
  verification: "V"
});
var which = () => ({
  document: "Which?, UK mattress sizes: bed and mattress size guide",
  clause: 'table "Standard UK bed and mattress sizes"',
  edition: "8 May 2026",
  verification: "M"
});
var NO_STORE_AREA = /* @__PURE__ */ pure(
  () => conv("exempt, no floor: GB 50096-2011 sets no area for a store or a laundry")
);
var NO_PASSAGE_AREA = /* @__PURE__ */ pure(
  () => conv("exempt, no floor: a passage is judged by its width, never its area")
);
var OFF = /* @__PURE__ */ pure(() => conv("off by default; a profile sets it"));
var R304_NOTE = "second-hand: a forum quote of the 2012 text (thebuildingcodeforum.com); the 2021 text was not read";
var R311_6_NOTE = "second-hand, the source not named in the research record; the ICC text was not read";
var R311_3_NOTE = "read verbatim in two state training copies (Indiana DHS, Montana DLI), not the ICC text";
var R311_7_NOTE = 'read in jurisdiction handouts (e.g. Placer County "Residential Stairs"), not the ICC text';
var P2705_NOTE = "read in trade articles (supplyht.com, hunker.com), not the ICC text";
var DEFAULTS = /* @__PURE__ */ pure(() => ({
  minRoomAreaM2: CONVENTION,
  minDoorWidthMm: CONVENTION,
  tolMm: CONVENTION,
  maxUnenclosedMm: CONVENTION,
  swingClearanceMm: CONVENTION,
  fixtureWallTolMm: CONVENTION,
  doorwayLandingMm: CONVENTION,
  minClearAreaM2: CONVENTION,
  minPathClearWidthMm: CONVENTION,
  maxDetourRatio: CONVENTION,
  pocketRunClearanceMm: CONVENTION,
  minCornerNibRatio: CONVENTION,
  minJunctionNibMm: {
    document: 'BuildHub forum, "Architrave offset" thread',
    clause: null,
    edition: null,
    verification: "S-secondary",
    note: "the low end of the 100-150 mm trade practice it reports"
  },
  junctionNibThicknessRatio: CONVENTION,
  minMullionMm: CONVENTION,
  minStraddleCoverMm: CONVENTION,
  wetDoorKitchenProximityMm: gb50096("5.3.5"),
  maxBoundaryGapMm: CONVENTION,
  minFaceCoverRatio: CONVENTION,
  minUnassignedM2: CONVENTION,
  minStandableMm: conv(
    "A standing person's footprint as a circle 600 mm across; ArchLang's own figure, read from no source."
  ),
  minOutsideShellM2: CONVENTION,
  "minRoomAreaByUseM2.wc": {
    ...gb50096("5.4.2(5)"),
    note: `A toilet alone. ${gbBathRepeal}`
  },
  "minRoomAreaByUseM2.bath": {
    ...gb50096("5.4.2(2)\u2013(3)"),
    note: `A bathing fixture paired with a toilet or washbasin. GB 55038-2025 \xA74.1.6 [V] gives 2.50 m\xB2 when all three share a room, as does GB 50096-2011 \xA75.4.1 [S-full]. ${gbBathRepeal}`
  },
  "minRoomAreaByUseM2.storage": NO_STORE_AREA,
  "minRoomAreaByUseM2.utility": NO_STORE_AREA,
  "minRoomAreaByUseM2.hall": NO_PASSAGE_AREA,
  "minRoomAreaByUseM2.circulation": NO_PASSAGE_AREA,
  "minRoomAreaByUseM2.entry": NO_PASSAGE_AREA,
  roomAreaFloorMode: conv('"at-least-generic" whenever a profile or the caller sets minRoomAreaM2'),
  assumeDwelling: CONVENTION,
  seatTableReachMm: CONVENTION,
  minDoubleBedroomAreaM2: OFF,
  minDoubleBedroomShortSideMm: OFF,
  minMainDoubleBedroomShortSideMm: OFF,
  minEntryPassageWidthMm: OFF,
  roomAreaMeasure: CONVENTION,
  wcSideClearanceMm: {
    ...adm("M4(2) Diagram 2.5"),
    note: "the low end of its 400-500 mm; between the IRC P2705.1 minimum of 15 in (381 mm) and the NKBA's recommended 18 in (457 mm), both second-hand"
  },
  wcAccessibleSideWallMaxMm: {
    ...adm("M4(2) Diagram 2.5"),
    note: "the high end of its 400-500 mm; the 2010 ADA Standards 604.2 give 16-18 in (406-457 mm), second-hand: a lower maximum",
    also: [adm("M4(3) Diagrams 3.11 and 3.16", "2015, 2016 corrections")]
  },
  stairMaxRiseMm: adk("Table 1.1, private stair"),
  stairMinGoingMm: adk("Table 1.1, private stair"),
  stairMaxPitchRatio: conv("no pitch cap by default; a profile sets one"),
  stairDrawnMaxRiseMm: adk("Table 1.1, private stair"),
  hobLandingMm: {
    document: "NKBA Kitchen Planning Guidelines with Access Standards",
    clause: "guideline 17",
    edition: null,
    verification: "V",
    note: "12 in (305 mm), the lesser of its two landing figures; read in NKBA's own PDF (kb.nkba.org, uploaded 2022-05), which names no edition"
  },
  hobLandingLongMm: {
    document: "NKBA Kitchen Planning Guidelines with Access Standards",
    clause: "guideline 17",
    edition: null,
    verification: "V",
    note: `15 in (381 mm), the greater of its two landing figures, from the same sentence as hobLandingMm's: "a minimum of 12" of landing area on one side of a cooking surface and 15" on the other side"; read in NKBA's own PDF (kb.nkba.org, uploaded 2022-05), which names no edition`
  },
  maxHingedLeafMm: {
    document: "International Building Code",
    clause: "1010.1.1",
    edition: "2018",
    verification: "S-secondary",
    note: "the 2018 text, quoted by the door-hardware reference iDigHardware (2018); the 2021 edition dropped the sentence; other editions not read"
  },
  garageDepthMm: { ...buckinghamshire("\xA78 Table 9"), also: [monmouthshire("\xB621")] },
  exitApproachMm: irc("R311.3", R311_3_NOTE),
  exitApproachPullMm: conv("the same as exitApproachMm"),
  bedMinLengthMm: which(),
  bedMinWidthMm: which(),
  wallGapMm: CONVENTION
}));
var PROFILES = /* @__PURE__ */ pure(() => ({
  "residential-basic": {
    assumeDwelling: conv("the profile judges every plan as a dwelling, as its name asserts")
  },
  "accessibility-advisory": {
    minDoorWidthMm: conv(
      "no document gives 850: a nominal door width chosen to leave about the 815 mm (32 in) clear opening accessibility guidance asks"
    ),
    minRoomAreaM2: CONVENTION,
    swingClearanceMm: CONVENTION,
    doorwayLandingMm: CONVENTION,
    minPathClearWidthMm: conv("a continuous clear width for wheelchair passage"),
    wcSideClearanceMm: {
      ...adm("M4(3) Diagrams 3.11 and 3.16", "2015, 2016 corrections"),
      note: "the low end of its 450-500 mm; the 2010 ADA Standards 604.2 give 16-18 in (406-457 mm), second-hand: a lower minimum"
    },
    exitApproachMm: ada(
      "404.2.4.1, Table 404.2.4.1 (front approach, push side)",
      "S-full",
      "read in a third-party transcription of the Standards (corada.com), not the official publication"
    ),
    exitApproachPullMm: ada(
      "404.2.4.1, Table 404.2.4.1 (front approach, pull side)",
      "S-full",
      "read in a third-party transcription of the Standards (corada.com), not the official publication"
    )
  },
  "cn-residential-advisory": {
    roomAreaMeasure: { ...gb55038("4.1.1, 4.1.4, 4.1.6 (\u4F7F\u7528\u9762\u79EF)"), also: [gb50096("5.2\u20135.4 (\u4F7F\u7528\u9762\u79EF)")] },
    "minRoomAreaByUseM2.bedroom": gb55038("4.1.1(1)"),
    "minRoomAreaByUseM2.living": gb50096("5.2.2"),
    "minRoomAreaByUseM2.kitchen": gb55038("4.1.4"),
    "minRoomShortSideByUseMm.bedroom": gb55038("4.1.1(3)"),
    minDoubleBedroomAreaM2: gb50096("5.2.1(1)"),
    minEntryPassageWidthMm: gb50096("5.7.1"),
    "minPathClearWidthByUseMm.bedroom": gb50096("5.7.1"),
    "minPathClearWidthByUseMm.living": gb50096("5.7.1"),
    "minPathClearWidthByUseMm.kitchen": gb50096("5.7.1"),
    "minPathClearWidthByUseMm.bath": gb50096("5.7.1"),
    "minPathClearWidthByUseMm.wc": gb50096("5.7.1"),
    "minPathClearWidthByUseMm.storage": gb50096("5.7.1"),
    stairMaxRiseMm: gb50096Stair("5.7.4"),
    stairMinGoingMm: gb50096Stair("5.7.4")
  },
  "uk-residential-advisory": {
    roomAreaMeasure: {
      ...ndss("10"),
      verification: "S-secondary",
      note: "that the areas are internal floor area is a review's reading, not quoted from the clause"
    },
    "minRoomAreaByUseM2.bedroom": ndss("10(c)"),
    minDoubleBedroomAreaM2: ndss("10(d)"),
    "minRoomShortSideByUseMm.bedroom": ndss("10(c)"),
    "minRoomShortSideByUseMm.hall": admHall,
    "minRoomShortSideByUseMm.circulation": admHall,
    "minRoomShortSideByUseMm.entry": admHall,
    minDoubleBedroomShortSideMm: ndss("10(e)"),
    minMainDoubleBedroomShortSideMm: ndss("10(e)"),
    wcSideClearanceMm: { ...adm("M4(2) Diagram 2.5"), note: "the low end of its 400-500 mm" },
    stairMaxRiseMm: adk("Table 1.1, private stair"),
    stairMinGoingMm: adk("Table 1.1, private stair"),
    stairMaxPitchRatio: { ...adk("Table 1.1 note 1, private stair"), note: "42\xB0, as its tangent" },
    garageDepthMm: { ...monmouthshire("\xB612, \xB625"), also: [buckinghamshire("\xA79 Table 11")] }
  },
  "us-residential-advisory": {
    roomAreaMeasure: irc(
      "R304.1",
      "that R304.1 measures net floor area is a review's reading (the PS5.2 review), not quoted from the clause"
    ),
    "minRoomAreaByUseM2.living": irc("R304.1", R304_NOTE, "2012"),
    "minRoomAreaByUseM2.dining": irc("R304.1", R304_NOTE, "2012"),
    "minRoomAreaByUseM2.bedroom": irc("R304.1", R304_NOTE, "2012"),
    "minRoomShortSideByUseMm.living": irc("R304.2", R304_NOTE, "2012"),
    "minRoomShortSideByUseMm.dining": irc("R304.2", R304_NOTE, "2012"),
    "minRoomShortSideByUseMm.bedroom": irc("R304.2", R304_NOTE, "2012"),
    "minRoomShortSideByUseMm.hall": irc("R311.6", R311_6_NOTE),
    "minRoomShortSideByUseMm.circulation": irc("R311.6", R311_6_NOTE),
    "minRoomShortSideByUseMm.entry": irc("R311.6", R311_6_NOTE),
    wcSideClearanceMm: irc("P2705.1", P2705_NOTE),
    stairMaxRiseMm: irc("R311.7.5.1", R311_7_NOTE),
    stairMinGoingMm: irc("R311.7.5.2", R311_7_NOTE),
    exitApproachMm: irc("R311.3", R311_3_NOTE)
  }
}));
function rulesetKeys(rules) {
  return Object.entries(rules).flatMap(
    ([key, v]) => isTable(v) ? Object.keys(v).map((use) => `${key}.${use}`) : [key]
  );
}
function unitsOf(key) {
  const field = key.split(".")[0];
  if (field.endsWith("Mm")) return "mm";
  if (field.endsWith("M2")) return "m2";
  if (field.endsWith("Ratio")) return "ratio";
  return null;
}
var RULES_ADVISORY = "Advisory thresholds and where each comes from. Passing them is not compliance with any code or standard.";
function rowOf(key, value, from, p) {
  const src = p.verification === "convention" ? void 0 : p;
  return {
    key,
    value,
    units: unitsOf(key),
    from,
    verification: p.verification,
    document: src?.document ?? null,
    clause: src?.clause ?? null,
    edition: src?.edition ?? null,
    ...p.note !== void 0 ? { note: p.note } : {},
    ...src?.also ? { also: src.also } : {}
  };
}
function effectiveRuleset(profile) {
  const overrides = profile !== void 0 ? LINT_PROFILES[profile] ?? {} : {};
  const own2 = new Set(rulesetKeys(overrides));
  const resolved = resolveRuleset(overrides);
  const rows = rulesetKeys(resolved).map((key) => {
    const value = valueAt(resolved, key);
    if (profile !== void 0 && own2.has(key)) return rowOf(key, value, profile, PROFILES[profile][key]);
    const from = value === valueAt(DEFAULT_RULESET, key) ? "default" : "cascade";
    return rowOf(key, value, from, DEFAULTS[key]);
  });
  return {
    schema: { status: "draft", id: LINT_RULES_SCHEMA_ID },
    profile: profile ?? null,
    advisory: RULES_ADVISORY,
    rules: rows
  };
}
function diagnosticRule(d) {
  const ref = ruleRefOf(d);
  if (!ref) return void 0;
  const row = effectiveRuleset(ref.profile ?? void 0).rules.find((r) => r.key === ref.key);
  if (!row || row.value !== ref.value) return void 0;
  return { profile: ref.profile, ...row };
}
var LINT_RULES_SCHEMA_ID = "https://archlang.uk/schemas/lint-rules/v0.schema.json";

// src/input-limit.ts
function utf8ByteLength(s) {
  let n = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c < 128) n += 1;
    else if (c < 2048) n += 2;
    else if (c >= 55296 && c <= 56319 && i + 1 < s.length) {
      const d = s.charCodeAt(i + 1);
      if (d >= 56320 && d <= 57343) {
        n += 4;
        i++;
      } else n += 3;
    } else n += 3;
  }
  return n;
}
function inputTooLarge(input, capBytes, what = "source", exact = true) {
  const bytes = typeof input === "number" ? input : utf8ByteLength(input);
  if (bytes <= capBytes) return void 0;
  const size = exact ? plainDigits(bytes) : `more than ${plainDigits(capBytes)}`;
  return {
    severity: "error",
    code: "E_INPUT_TOO_LARGE",
    message: `${what} is ${size} bytes; this host accepts at most ${plainDigits(capBytes)}`
  };
}
function rateLimited(scope, limit, periodSeconds) {
  return {
    severity: "error",
    code: "E_RATE_LIMITED",
    message: `too many ${scope} requests from this address: this host answers at most ${plainDigits(limit)} every ${plainDigits(periodSeconds)} s`
  };
}
var MODULE_CAP_BYTES = 1024 * 1024;

// src/analyze/takeoff.ts
function takeoffRows(q, level) {
  const rows = [];
  const add = (section, item, obj, skip, width) => {
    for (const [field, value] of Object.entries(obj)) {
      if (skip.includes(field) || typeof value !== "number" && typeof value !== "string") continue;
      rows.push({ level, section, item, ...width !== void 0 ? { width_mm: width } : {}, field, value });
    }
  };
  for (const w2 of q.walls) add("walls", w2.category, w2, ["category"]);
  if (q.faces_omitted) add("walls", "*", { faces_omitted: q.faces_omitted }, []);
  for (const r of q.rooms) add("rooms", r.id, r, ["id"]);
  const { floor_area_net_m2, waste_pct, floor_area_with_waste_m2 } = q;
  add("floor", "storey", { floor_area_net_m2, waste_pct, floor_area_with_waste_m2 }, []);
  for (const d of q.doors) add("doors", d.kind, { count: d.count }, [], d.width_mm);
  for (const w2 of q.windows) add("windows", "window", { count: w2.count }, [], w2.width_mm);
  return rows;
}
var cell = (v) => v === void 0 ? "" : typeof v === "number" ? fmt2(v) : v;
var csvField = (s) => /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
function takeoffStoreys(s) {
  return s.levels ? s.levels.map((l) => ({ level: l.level, name: l.name, q: l.quantities })) : [{ level: void 0, name: void 0, q: s.quantities }];
}
function takeoffCsv(s) {
  const rows = takeoffStoreys(s).flatMap((st) => takeoffRows(st.q, st.level));
  const lines = ["level,section,item,width_mm,field,value"];
  for (const r of rows)
    lines.push(
      [cell(r.level), r.section, r.item, cell(r.width_mm), r.field, cell(r.value)].map((s2) => csvField(s2)).join(",")
    );
  return `${lines.join("\n")}
`;
}

// src/import/openplan3d-catalog.ts
var OPENPLAN3D_CATALOG_SIZES = {
  sofa: [200, 90],
  loveseat: [140, 85],
  chair: [80, 80],
  coffee_table: [120, 60],
  tv_stand: [150, 45],
  bookshelf: [80, 30],
  side_table: [50, 50],
  bed_queen: [200, 150],
  bed_twin: [190, 100],
  nightstand: [50, 40],
  dresser: [120, 50],
  wardrobe: [120, 60],
  stove: [60, 60],
  fridge: [70, 70],
  sink_k: [60, 45],
  counter: [120, 60],
  dishwasher: [60, 60],
  oven: [60, 60],
  toilet: [40, 65],
  bathtub: [170, 75],
  shower: [90, 90],
  sink_b: [60, 45],
  washer_dryer: [60, 65],
  desk: [140, 70],
  office_chair: [45, 45],
  dining_table: [120, 80],
  dining_chair: [45, 45],
  fireplace: [120, 40],
  television: [120, 8],
  storage: [100, 50],
  table: [100, 60],
  rug: [200, 300],
  round_rug: [200, 200],
  runner_rug: [80, 250],
  potted_plant: [40, 40],
  floor_plant: [50, 50],
  hanging_plant: [30, 30],
  curtain: [120, 10],
  sheer_curtain: [120, 10],
  wall_art: [80, 5],
  mirror: [60, 5],
  clock: [30, 5],
  ceiling_light: [40, 40],
  chandelier: [60, 60],
  recessed_light: [15, 15],
  floor_lamp: [40, 40],
  table_lamp: [25, 25],
  wall_sconce: [15, 10],
  pendant_light: [30, 30],
  patio_table: [120, 120],
  patio_chair: [55, 55],
  bench_outdoor: [150, 50],
  lounger: [70, 190],
  umbrella: [200, 200],
  bbq_grill: [80, 50],
  fire_pit: [90, 90],
  campfire: [60, 60],
  picnic_table: [180, 140],
  tent: [200, 200],
  outdoor_sign: [40, 10],
  outdoor_pot_large: [40, 40],
  outdoor_pot_small: [25, 25],
  tree_oak: [300, 300],
  tree_default: [250, 250],
  tree_detailed: [280, 280],
  tree_pine: [150, 150],
  tree_pine_tall: [120, 120],
  tree_palm: [200, 200],
  tree_palm_bend: [200, 200],
  tree_palm_tall: [150, 150],
  tree_fat: [350, 350],
  tree_simple: [200, 200],
  tree_thin: [100, 100],
  tree_tall: [200, 200],
  tree_cone: [150, 150],
  tree_blocky: [200, 200],
  tree_small: [120, 120],
  bush: [80, 80],
  bush_detailed: [90, 90],
  bush_large: [120, 120],
  bush_large_triangle: [120, 120],
  bush_small: [50, 50],
  bush_triangle: [80, 80],
  hedge_row: [200, 60],
  cactus_short: [30, 30],
  cactus_tall: [30, 30],
  hanging_moss: [40, 40],
  flower_purple: [20, 20],
  flower_red: [20, 20],
  flower_yellow: [20, 20],
  flower_purple_b: [25, 25],
  flower_red_b: [25, 25],
  flower_yellow_b: [25, 25],
  flower_bed: [100, 40],
  lily: [30, 30],
  grass_tuft: [30, 30],
  grass_large: [40, 40],
  grass_leafs: [30, 30],
  grass_leafs_large: [40, 40],
  rock_large: [100, 80],
  rock_large_b: [90, 70],
  rock_tall: [60, 50],
  rock_small: [30, 25],
  rock_small_b: [25, 20],
  stone_large: [80, 60],
  stone_tall: [50, 40],
  boulder: [150, 120],
  mushroom_red: [20, 20],
  mushroom_group: [30, 30],
  mushroom_tan: [20, 20],
  log_single: [30, 100],
  log_large: [40, 120],
  log_stack: [80, 60],
  stump_old: [40, 40],
  stump_round: [35, 35],
  corn: [30, 30],
  pumpkin: [30, 30],
  statue_column: [30, 30],
  obelisk: [40, 40],
  fence_simple: [200, 10],
  fence_planks: [200, 10],
  fence_gate: [100, 10],
  fence_corner: [100, 100],
  picket_fence: [200, 10],
  metal_fence: [200, 10],
  pergola: [300, 300],
  deck_patio: [400, 300],
  raised_garden_bed: [120, 60],
  shed: [200, 250],
  gazebo: [300, 300],
  planter_box: [80, 30],
  raised_bed: [180, 90],
  pool_rectangular: [500, 300],
  pool_round: [300, 300],
  pool_lshaped: [600, 400],
  pool_kidney: [500, 280],
  hot_tub: [200, 200],
  pool_ladder: [50, 30],
  diving_board: [50, 200],
  pool_lounge: [70, 190],
  car_sedan: [180, 450],
  car_suv: [190, 480],
  garage_door_single: [280, 10],
  garage_door_double: [500, 10],
  workbench: [180, 60],
  tool_cabinet: [70, 45],
  bike: [60, 170],
  motorcycle: [80, 210],
  lawn_rect: [400, 300],
  lawn_square: [300, 300],
  lawn_large: [600, 400],
  path_straight: [100, 300],
  path_wide: [150, 300],
  patio_stone: [300, 300],
  gravel_area: [200, 200],
  stepping_stones: [60, 300],
  driveway: [300, 600],
  sandbox: [200, 200],
  lamp_post: [30, 30],
  lamp_post_double: [60, 30],
  bollard_light: [15, 15],
  wall_sconce_outdoor: [20, 15],
  spot_light_outdoor: [15, 15],
  string_lights: [300, 10],
  solar_path_light: [12, 12],
  flood_light: [25, 20],
  greenhouse: [300, 400],
  greenhouse_small: [200, 250],
  trellis: [150, 10],
  arbor: [150, 60],
  compost_bin: [80, 80],
  rain_barrel: [60, 60],
  bird_bath: [50, 50],
  fountain: [120, 120],
  statue: [40, 40],
  mailbox: [30, 20],
  sym_outlet: [15, 15],
  sym_switch: [15, 15],
  sym_ceiling_light: [20, 20],
  sym_recessed_light: [15, 15],
  sym_pendant: [18, 18],
  sym_ceiling_fan: [25, 25],
  sym_junction: [12, 12],
  sym_smoke: [15, 15],
  sym_water_supply: [15, 15],
  sym_drain: [15, 15],
  sym_water_heater: [20, 20],
  sym_washer_hookup: [15, 15],
  sym_gas_line: [15, 15],
  imported_object: [50, 50],
  stairs: [90, 300]
};
var OPENPLAN3D_TO_FAMILY = {
  sofa: "sofa",
  loveseat: "loveseat",
  chair: "chair",
  coffee_table: "coffee_table",
  tv_stand: "tv_unit",
  bookshelf: "bookshelf",
  side_table: "side_table",
  bed_queen: "double_bed",
  bed_twin: "bed",
  nightstand: "nightstand",
  dresser: "dresser",
  wardrobe: "wardrobe",
  stove: "stove",
  fridge: "fridge",
  sink_k: "kitchen_sink",
  counter: "counter",
  dishwasher: "dishwasher",
  oven: "oven",
  toilet: "wc",
  bathtub: "bathtub",
  shower: "shower",
  sink_b: "basin",
  washer_dryer: "washer",
  desk: "desk",
  office_chair: "office_chair",
  dining_table: "dining_table",
  dining_chair: "chair",
  fireplace: "fireplace",
  television: "tv",
  table: "table",
  rug: "rug",
  runner_rug: "rug",
  potted_plant: "plant",
  floor_plant: "plant",
  mirror: "mirror",
  floor_lamp: "floor_lamp",
  patio_table: "outdoor_table",
  patio_chair: "outdoor_chair",
  bench_outdoor: "bench",
  lounger: "sun_lounger",
  umbrella: "umbrella",
  bbq_grill: "bbq",
  fire_pit: "fire_pit",
  picnic_table: "picnic_table",
  tree_oak: "tree",
  tree_default: "tree",
  tree_detailed: "tree",
  tree_fat: "tree",
  tree_simple: "tree",
  tree_thin: "tree",
  tree_tall: "tree",
  tree_blocky: "tree",
  tree_small: "tree",
  tree_pine: "conifer",
  tree_pine_tall: "conifer",
  tree_cone: "conifer",
  tree_palm: "palm",
  tree_palm_bend: "palm",
  tree_palm_tall: "palm",
  bush: "shrub",
  bush_detailed: "shrub",
  bush_large: "shrub",
  bush_small: "shrub",
  bush_triangle: "shrub",
  bush_large_triangle: "shrub",
  hedge_row: "hedge",
  flower_bed: "flower_bed",
  rock_large: "boulder",
  rock_large_b: "boulder",
  boulder: "boulder",
  pergola: "pergola",
  shed: "shed",
  raised_garden_bed: "raised_bed",
  raised_bed: "raised_bed",
  hot_tub: "hot_tub",
  car_sedan: "car",
  car_suv: "car",
  bike: "bicycle",
  motorcycle: "motorcycle",
  sandbox: "sandpit",
  mailbox: "mailbox"
};
var ROOMPLAN_CATEGORY_ALIASES = {
  refrigerator: "fridge",
  sink: "sink_b",
  washerDryer: "washer_dryer",
  washerdryer: "washer_dryer"
};
function roomPlanCatalogId(category, widthCm) {
  if (Object.hasOwn(OPENPLAN3D_CATALOG_SIZES, category)) return category;
  if (category === "bed") return widthCm > 140 ? "bed_queen" : "bed_twin";
  if (Object.hasOwn(ROOMPLAN_CATEGORY_ALIASES, category)) return ROOMPLAN_CATEGORY_ALIASES[category];
  return null;
}

// src/import/limits.ts
var MAX_IMPORT_LEVELS = 200;

// src/import/openplan3d-model.ts
var Ledger = class {
  counts = /* @__PURE__ */ new Map();
  dropped = [];
  fieldRows = /* @__PURE__ */ new Map();
  /** Editor post-processing this import does not reproduce (said once each). */
  notes = [];
  seen(kind, n = 1) {
    const c = this.count(kind);
    c.in += n;
  }
  mapped(kind) {
    this.count(kind).mapped++;
  }
  drop(kind, id, path, reason) {
    chargeSteps(1);
    this.count(kind).dropped++;
    this.dropped.push({ kind, id, path, reason });
  }
  field(field, reason) {
    const key = `${field}\0${reason}`;
    const row = this.fieldRows.get(key);
    if (row) row.count++;
    else {
      chargeSteps(1);
      this.fieldRows.set(key, { field, count: 1, reason });
    }
  }
  fields() {
    return [...this.fieldRows.values()].sort(
      (a, b) => a.field < b.field ? -1 : a.field > b.field ? 1 : a.reason < b.reason ? -1 : a.reason > b.reason ? 1 : 0
    );
  }
  count(kind) {
    let c = this.counts.get(kind);
    if (!c) {
      c = { in: 0, mapped: 0, dropped: 0 };
      this.counts.set(kind, c);
    }
    return c;
  }
};
var MAX_FORMAT_ERRORS = 100;
var isRecord = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var finite = (v) => typeof v === "number" && Number.isFinite(v);
function tooManyStoreys(n) {
  return {
    severity: "error",
    code: "E_IMPORT_LIMIT",
    message: `The OpenPlan3D file has ${n} storeys, more than the ${MAX_IMPORT_LEVELS} one import writes; nothing was written`,
    hints: ["Split the plan into several files, a few storeys each, and import them one by one."]
  };
}
function detectFormat(data) {
  if (!isRecord(data)) return "web";
  if (data.openplanPrepared === true || data.openplanHandoffVersion !== void 0) return "handoff";
  const walls = data.walls;
  if (Array.isArray(walls)) {
    chargeSteps(walls.length);
    if (walls.some((w2) => isRecord(w2) && w2.dimensions !== void 0)) return "handoff";
  }
  return "web";
}
var Refusals = class {
  constructor(prefix) {
    this.prefix = prefix;
  }
  prefix;
  diagnostics = [];
  fail(path, reason) {
    if (this.diagnostics.length < MAX_FORMAT_ERRORS) {
      chargeSteps(1);
      this.diagnostics.push({
        severity: "error",
        code: "E_IMPORT_FORMAT",
        message: `${this.prefix}: ${path} ${reason}.`
      });
    }
    return false;
  }
  get full() {
    return this.diagnostics.length >= MAX_FORMAT_ERRORS;
  }
};
function own(table, key) {
  return Object.hasOwn(table, key) ? table[key] : void 0;
}
function leftover(ledger, rec, where, read, reasons) {
  const keys = Object.keys(rec);
  chargeSteps(keys.length);
  for (const k of keys) {
    if (read.includes(k)) continue;
    ledger.field(`${where}.${k}`, own(reasons, k) ?? "not read by the importer");
  }
}
var NOT_DRAWN_FINISH = "a finish (colour or texture): ArchLang draws no finishes";
var DETAILS = "item details (note, material, price, photos) are not modelled";
var WALL_REASONS = {
  color: NOT_DRAWN_FINISH,
  texture: NOT_DRAWN_FINISH,
  interiorColor: NOT_DRAWN_FINISH,
  interiorTexture: NOT_DRAWN_FINISH,
  exteriorColor: NOT_DRAWN_FINISH,
  exteriorTexture: NOT_DRAWN_FINISH,
  details: DETAILS
};
var OPENING_REASONS = { details: DETAILS };
var ROOM_REASONS = {
  floorTexture: NOT_DRAWN_FINISH,
  color: NOT_DRAWN_FINISH,
  labelOffset: "ArchLang places a room's label itself",
  area: "ArchLang computes the area from the outline"
};
var FURNITURE_REASONS = {
  color: NOT_DRAWN_FINISH,
  material: NOT_DRAWN_FINISH,
  height: "furniture heights are not modelled",
  locked: "an editor setting",
  customModelId: "a project 3D model; the catalogue id is used",
  sourceCategory: "the original category of an unrecognised item",
  details: DETAILS
};
var COLUMN_REASONS = {
  height: "ArchLang columns have no height",
  color: NOT_DRAWN_FINISH
};
var FLOOR_REASONS = {
  slabThickness: "ArchLang draws no floor slab"
};
var PROJECT_REASONS = {
  id: "project metadata",
  activeFloorId: "an editor setting",
  createdAt: "project metadata",
  updatedAt: "project metadata",
  description: "project metadata",
  customModels: "project 3D models are not modelled",
  customEntourage: "presentation symbols are not modelled",
  projectPackage: "native app data is not modelled",
  interchange: "sibling planner data is not modelled",
  attachmentNames: "attachments are not modelled"
};
var WHOLE_FLOOR_KINDS = {
  guides: "editor guide lines draw nothing on a plan",
  measurements: "measuring-tool lines are not part of the plan",
  annotations: "dimension lines are not imported; `dims auto` draws dimensions",
  textAnnotations: "free text on the plan is not modelled",
  groups: "selection groups carry no geometry",
  entourage: "presentation symbols are not modelled"
};
function readWebProject(data, ledger) {
  const r = new Refusals("Invalid project");
  const fail = (p, why) => r.fail(p, why);
  if (!isRecord(data)) {
    fail("document", "must be an object");
    return { model: null, diagnostics: r.diagnostics };
  }
  const text = (v, p, nonempty = false) => typeof v !== "string" || nonempty && !v.trim() ? fail(p, nonempty ? "must be nonempty text" : "must be text") : true;
  const number = (v, p, min = -Infinity, max = Infinity) => !finite(v) || v < min || v > max ? fail(p, "must be a finite number in range") : true;
  const positive = (v, p) => number(v, p) && v > 0 ? true : finite(v) ? fail(p, "must be greater than zero") : false;
  const point = (v, p) => {
    if (!isRecord(v)) return fail(p, "must be an object");
    const a = number(v.x, `${p}.x`);
    const b = number(v.y, `${p}.y`);
    return a && b;
  };
  const optText = (rec, keys, p) => {
    let ok = true;
    for (const k of keys) if (rec[k] !== void 0) ok = text(rec[k], `${p}.${k}`) && ok;
    return ok;
  };
  const optBool = (rec, keys, p) => {
    let ok = true;
    for (const k of keys)
      if (rec[k] !== void 0 && typeof rec[k] !== "boolean") ok = fail(`${p}.${k}`, "must be a boolean") && ok;
    return ok;
  };
  const choice = (v, allowed, p) => typeof v === "string" && allowed.includes(v) ? true : fail(p, "has an unsupported value");
  const ids = (v, p) => {
    if (!Array.isArray(v)) return fail(p, "must be an array");
    chargeSteps(v.length);
    let ok = true;
    v.forEach((id, i) => {
      ok = text(id, `${p}[${i}]`, true) && ok;
    });
    return ok;
  };
  chargeSteps(1);
  text(data.id, "id", true);
  const name = data.name === void 0 ? "Untitled Project" : data.name;
  text(name, "name");
  optText(data, ["description"], "document");
  if (data.attachmentNames !== void 0 && !isRecord(data.attachmentNames))
    fail("attachmentNames", "must be an object");
  if (data.interchange !== void 0 && !isRecord(data.interchange)) fail("interchange", "must be an object");
  const floorsRaw = data.floors;
  if (!Array.isArray(floorsRaw)) {
    fail("document.floors", "must be an array");
    return { model: null, diagnostics: r.diagnostics };
  }
  if (floorsRaw.length === 0) fail("floors", "must contain at least one floor");
  if (floorsRaw.length > MAX_IMPORT_LEVELS) return { model: null, diagnostics: [tooManyStoreys(floorsRaw.length)] };
  leftover(ledger, data, "project", ["name", "floors"], PROJECT_REASONS);
  const floorIds = /* @__PURE__ */ new Set();
  const floors = [];
  for (let fi = 0; fi < floorsRaw.length && !r.full; fi++) {
    const p = `floors[${fi}]`;
    const fl = floorsRaw[fi];
    chargeSteps(1);
    if (!isRecord(fl)) {
      fail(p, "must be an object");
      continue;
    }
    if (text(fl.id, `${p}.id`, true)) {
      if (floorIds.has(fl.id)) fail(`${p}.id`, "duplicates another floor");
      floorIds.add(fl.id);
    }
    const fname = fl.name === void 0 ? fi === 0 ? "Ground Floor" : `Floor ${fi}` : fl.name;
    text(fname, `${p}.name`);
    const level = fl.level === void 0 ? fi : fl.level;
    if (!Number.isSafeInteger(level)) fail(`${p}.level`, "must be an integer");
    if (fl.elevation !== void 0) number(fl.elevation, `${p}.elevation`);
    if (fl.slabThickness !== void 0) positive(fl.slabThickness, `${p}.slabThickness`);
    const floor = {
      id: typeof fl.id === "string" ? fl.id : "",
      path: p,
      name: typeof fname === "string" ? fname : "",
      level: Number.isSafeInteger(level) ? level : fi,
      elevation: 0,
      walls: [],
      doors: [],
      windows: [],
      rooms: [],
      sections: [],
      stairs: [],
      columns: [],
      furniture: []
    };
    floor.elevation = finite(fl.elevation) ? fl.elevation : floor.level * 300;
    const seen = /* @__PURE__ */ new Set();
    const elements = (key, optional, visit) => {
      const list = fl[key];
      if (list === void 0 && optional) return;
      if (!Array.isArray(list)) {
        fail(`${p}.${key}`, "must be an array");
        return;
      }
      chargeSteps(list.length);
      for (let i = 0; i < list.length && !r.full; i++) {
        const ip = `${p}.${key}[${i}]`;
        const item = list[i];
        if (!isRecord(item)) {
          fail(ip, "must be an object");
          continue;
        }
        if (!text(item.id, `${ip}.id`, true)) continue;
        if (seen.has(item.id)) {
          fail(`${ip}.id`, "duplicates another element on this floor");
          continue;
        }
        seen.add(item.id);
        visit(item, ip);
      }
    };
    const positioned = (item, ip) => {
      const a = point(item.position, `${ip}.position`);
      const b = item.rotation === void 0 || number(item.rotation, `${ip}.rotation`);
      return a && b;
    };
    elements("walls", false, (w2, ip) => {
      let ok = point(w2.start, `${ip}.start`);
      ok = point(w2.end, `${ip}.end`) && ok;
      ok = positive(w2.thickness, `${ip}.thickness`) && ok;
      for (const k of ["startHeight", "endHeight"]) if (w2[k] !== void 0) ok = number(w2[k], `${ip}.${k}`, 0) && ok;
      const sh = finite(w2.startHeight) ? w2.startHeight : 280;
      const eh = finite(w2.endHeight) ? w2.endHeight : 280;
      const height = w2.height === void 0 ? Math.max(sh, eh) : w2.height;
      ok = number(height, `${ip}.height`, 0) && ok;
      if (w2.curvePoint !== void 0) ok = point(w2.curvePoint, `${ip}.curvePoint`) && ok;
      ok = optText(w2, ["color", "texture", "interiorColor", "interiorTexture", "exteriorColor", "exteriorTexture"], ip) && ok;
      if (!ok) return;
      const legacy = height;
      const startHeight = finite(w2.startHeight) && w2.startHeight >= 0 ? w2.startHeight : legacy;
      const endHeight = finite(w2.endHeight) && w2.endHeight >= 0 ? w2.endHeight : legacy;
      const s = w2.start;
      const e2 = w2.end;
      const c = w2.curvePoint;
      floor.walls.push({
        id: w2.id,
        path: ip,
        start: { x: s.x, y: s.y },
        end: { x: e2.x, y: e2.y },
        thickness: w2.thickness,
        startHeight,
        endHeight,
        ...c ? { curvePoint: { x: c.x, y: c.y } } : {}
      });
      leftover(
        ledger,
        w2,
        "floors[].walls[]",
        ["id", "start", "end", "thickness", "height", "startHeight", "endHeight", "curvePoint"],
        WALL_REASONS
      );
    });
    const wallIds = new Set(floor.walls.map((w2) => w2.id));
    const rawWalls = Array.isArray(fl.walls) ? fl.walls : [];
    for (const w2 of rawWalls) if (isRecord(w2) && typeof w2.id === "string") wallIds.add(w2.id);
    for (const kind of ["doors", "windows"]) {
      elements(kind, true, (o, ip) => {
        let ok = text(o.wallId, `${ip}.wallId`, true);
        if (ok && !wallIds.has(o.wallId)) ok = fail(`${ip}.wallId`, "must refer to a wall on the same floor");
        ok = number(o.position, `${ip}.position`, 0, 1) && ok;
        ok = positive(o.width, `${ip}.width`) && ok;
        const height = o.height === void 0 ? kind === "doors" ? 210 : 120 : o.height;
        ok = positive(height, `${ip}.height`) && ok;
        if (kind === "doors") {
          const type = o.type === void 0 ? "single" : o.type;
          const swing = o.swingDirection === void 0 ? "left" : o.swingDirection;
          ok = choice(
            type,
            ["single", "double", "sliding", "french", "pocket", "bifold", "opening", "garage"],
            `${ip}.type`
          ) && ok;
          ok = choice(swing, ["left", "right"], `${ip}.swingDirection`) && ok;
          ok = optBool(o, ["flipSide"], ip) && ok;
          if (!ok) return;
          floor.doors.push({
            kind: "doors",
            id: o.id,
            path: ip,
            wallId: o.wallId,
            position: o.position,
            width: o.width,
            height,
            type,
            swingDirection: swing,
            flipSide: o.flipSide === true
          });
          leftover(
            ledger,
            o,
            "floors[].doors[]",
            ["id", "wallId", "position", "width", "height", "type", "swingDirection", "flipSide"],
            OPENING_REASONS
          );
        } else {
          const type = o.type === void 0 ? "standard" : o.type;
          const sill = o.sillHeight === void 0 ? 90 : o.sillHeight;
          ok = choice(type, ["standard", "fixed", "casement", "sliding", "bay"], `${ip}.type`) && ok;
          ok = number(sill, `${ip}.sillHeight`, 0) && ok;
          if (!ok) return;
          floor.windows.push({
            id: o.id,
            path: ip,
            wallId: o.wallId,
            position: o.position,
            width: o.width,
            height,
            sillHeight: sill,
            type
          });
          leftover(
            ledger,
            o,
            "floors[].windows[]",
            ["id", "wallId", "position", "width", "height", "type", "sillHeight"],
            OPENING_REASONS
          );
        }
      });
    }
    elements("furniture", true, (f, ip) => {
      let ok = text(f.catalogId, `${ip}.catalogId`, true);
      ok = positioned(f, ip) && ok;
      const scale = f.scale === void 0 ? { x: 1, y: 1, z: 1 } : f.scale;
      if (!isRecord(scale)) ok = fail(`${ip}.scale`, "must be an object") && ok;
      else for (const k of ["x", "y", "z"]) ok = number(scale[k], `${ip}.scale.${k}`) && ok;
      for (const k of ["width", "depth", "height"]) if (f[k] !== void 0) ok = positive(f[k], `${ip}.${k}`) && ok;
      ok = optText(f, ["color", "material", "sourceCategory"], ip) && ok;
      ok = optBool(f, ["locked"], ip) && ok;
      if (!ok) return;
      const sc = scale;
      if (sc.z !== 1) ledger.field("floors[].furniture[].scale.z", "furniture heights are not modelled");
      const pos = f.position;
      floor.furniture.push({
        kind: "furniture",
        id: f.id,
        path: ip,
        catalogId: f.catalogId,
        category: typeof f.sourceCategory === "string" ? `${f.catalogId} (${f.sourceCategory})` : f.catalogId,
        position: { x: pos.x, y: pos.y },
        quarter: quarterOfDegrees(finite(f.rotation) ? f.rotation : 0),
        ...finite(f.width) ? { width: f.width } : {},
        ...finite(f.depth) ? { depth: f.depth } : {},
        scaleX: sc.x,
        scaleY: sc.y
      });
      leftover(
        ledger,
        f,
        "floors[].furniture[]",
        ["id", "catalogId", "position", "rotation", "scale", "width", "depth"],
        FURNITURE_REASONS
      );
    });
    elements("stairs", true, (s, ip) => {
      let ok = positioned(s, ip);
      ok = positive(s.width, `${ip}.width`) && ok;
      ok = positive(s.depth, `${ip}.depth`) && ok;
      if (!Number.isSafeInteger(s.riserCount) || s.riserCount < 1)
        ok = fail(`${ip}.riserCount`, "must be a positive integer") && ok;
      const stairType = s.stairType === void 0 ? "straight" : s.stairType;
      const direction = s.direction === void 0 ? "up" : s.direction;
      ok = choice(stairType, ["straight", "l-shaped", "u-shaped", "spiral"], `${ip}.stairType`) && ok;
      ok = choice(direction, ["up", "down"], `${ip}.direction`) && ok;
      if (!ok) return;
      const pos = s.position;
      floor.stairs.push({
        id: s.id,
        path: ip,
        position: { x: pos.x, y: pos.y },
        rotation: finite(s.rotation) ? s.rotation : 0,
        width: s.width,
        depth: s.depth,
        riserCount: s.riserCount,
        direction,
        stairType
      });
      leftover(
        ledger,
        s,
        "floors[].stairs[]",
        ["id", "position", "rotation", "width", "depth", "riserCount", "direction", "stairType"],
        {}
      );
    });
    elements("columns", true, (c, ip) => {
      let ok = positioned(c, ip);
      ok = positive(c.diameter, `${ip}.diameter`) && ok;
      ok = number(c.height, `${ip}.height`, 0) && ok;
      ok = choice(c.shape, ["round", "square"], `${ip}.shape`) && ok;
      if (c.color !== void 0) ok = text(c.color, `${ip}.color`) && ok;
      if (!ok) return;
      const pos = c.position;
      floor.columns.push({
        id: c.id,
        path: ip,
        position: { x: pos.x, y: pos.y },
        rotation: finite(c.rotation) ? c.rotation : 0,
        shape: c.shape,
        diameter: c.diameter
      });
      leftover(ledger, c, "floors[].columns[]", ["id", "position", "rotation", "shape", "diameter"], COLUMN_REASONS);
    });
    elements("rooms", true, (rm, ip) => {
      let ok = optBool(rm, ["floorOpening"], ip);
      ok = ids(rm.walls, `${ip}.walls`) && ok;
      ok = optText(rm, ["name", "floorTexture", "color", "roomType"], ip) && ok;
      if (rm.area !== void 0) ok = number(rm.area, `${ip}.area`, 0) && ok;
      if (rm.labelOffset !== void 0) ok = point(rm.labelOffset, `${ip}.labelOffset`) && ok;
      if (rm.details !== void 0 && !isRecord(rm.details)) ok = fail(`${ip}.details`, "must be an object") && ok;
      if (!ok) return;
      const det = isRecord(rm.details) ? rm.details : void 0;
      const use = typeof det?.roomType === "string" ? det.roomType : void 0;
      floor.rooms.push({
        id: rm.id,
        path: ip,
        name: typeof rm.name === "string" ? rm.name : "",
        walls: [...rm.walls],
        ...typeof rm.roomType === "string" ? { category: rm.roomType } : {},
        ...use !== void 0 ? { use } : {},
        floorOpening: rm.floorOpening === true
      });
      if (det) {
        const keys = Object.keys(det);
        chargeSteps(keys.length);
        for (const k of keys) {
          if (k === "roomType") continue;
          ledger.field(
            `floors[].rooms[].details.${k}`,
            k === "ceilingHeight" ? "a room's ceiling height is metadata, not a wall height" : DETAILS
          );
        }
      }
      leftover(
        ledger,
        rm,
        "floors[].rooms[]",
        ["id", "name", "walls", "roomType", "details", "floorOpening"],
        ROOM_REASONS
      );
    });
    elements("guides", true, (g, ip) => {
      choice(g.orientation, ["horizontal", "vertical"], `${ip}.orientation`);
      number(g.position, `${ip}.position`);
    });
    for (const key of ["measurements", "annotations"]) {
      elements(key, true, (m, ip) => {
        for (const k of ["x1", "y1", "x2", "y2"]) number(m[k], `${ip}.${k}`);
        if (key === "annotations") {
          if (m.offset !== void 0) number(m.offset, `${ip}.offset`);
          optText(m, ["label"], ip);
        }
      });
    }
    elements("textAnnotations", true, (t, ip) => {
      number(t.x, `${ip}.x`);
      number(t.y, `${ip}.y`);
      text(t.text, `${ip}.text`);
      if (t.fontSize !== void 0) positive(t.fontSize, `${ip}.fontSize`);
      if (t.rotation !== void 0) number(t.rotation, `${ip}.rotation`);
      if (t.color !== void 0) text(t.color, `${ip}.color`);
    });
    elements("groups", true, (g, ip) => {
      ids(g.elementIds, `${ip}.elementIds`);
    });
    if (fl.entourage !== void 0) {
      elements("entourage", true, (e2, ip) => {
        text(e2.defId, `${ip}.defId`, true);
        positioned(e2, ip);
        positive(e2.width, `${ip}.width`);
        if (e2.opacity !== void 0) number(e2.opacity, `${ip}.opacity`, 0, 1);
        optBool(e2, ["locked"], ip);
      });
    }
    if (fl.backgroundImage !== void 0) {
      const bp = `${p}.backgroundImage`;
      const bg = fl.backgroundImage;
      if (!isRecord(bg)) fail(bp, "must be an object");
      else {
        text(bg.dataUrl, `${bp}.dataUrl`, true);
        positioned(bg, bp);
        positive(bg.scale, `${bp}.scale`);
        if (bg.opacity !== void 0) number(bg.opacity, `${bp}.opacity`, 0, 1);
        optBool(bg, ["locked"], bp);
      }
    }
    for (const [key, why] of Object.entries(WHOLE_FLOOR_KINDS)) {
      const list = fl[key];
      if (!Array.isArray(list)) continue;
      ledger.seen(key, list.length);
      list.forEach((item, i) => {
        ledger.drop(key, isRecord(item) && typeof item.id === "string" ? item.id : "", `${p}.${key}[${i}]`, why);
      });
    }
    if (fl.backgroundImage !== void 0) {
      ledger.seen("backgroundImage");
      ledger.drop("backgroundImage", "", `${p}.backgroundImage`, "a tracing image is not part of the plan");
    }
    leftover(
      ledger,
      fl,
      "floors[]",
      [
        "id",
        "name",
        "level",
        "elevation",
        "walls",
        "doors",
        "windows",
        "furniture",
        "stairs",
        "columns",
        "rooms",
        "backgroundImage",
        ...Object.keys(WHOLE_FLOOR_KINDS)
      ],
      FLOOR_REASONS
    );
    floors.push(floor);
  }
  if (data.activeFloorId !== void 0) text(data.activeFloorId, "activeFloorId");
  if (data.customEntourage !== void 0 && !Array.isArray(data.customEntourage))
    fail("document.customEntourage", "must be an array");
  for (const key of ["createdAt", "updatedAt"]) {
    const v = data[key];
    if (v !== void 0 && typeof v !== "string") fail(key, "must be a date");
  }
  if (r.diagnostics.length > 0) return { model: null, diagnostics: r.diagnostics };
  return { model: { format: "web", name, floors }, diagnostics: [] };
}
function quarterOfDegrees(deg) {
  const r = (deg % 360 + 360) % 360;
  for (const q of [0, 90, 180, 270, 360]) if (Math.abs(r - q) <= 1e-6) return q % 360;
  return null;
}
var COLLAPSED_WALL_LENGTH = 1e-6;
var centimetres = (metres) => Math.round(metres * 100 * 1e8) / 1e8;
var categoryKey = (cat) => typeof cat === "string" ? cat : isRecord(cat) ? Object.keys(cat)[0] ?? "" : "";
var SECTION_NAMES = {
  livingRoom: "Living Room",
  bedroom: "Bedroom",
  kitchen: "Kitchen",
  bathroom: "Bathroom",
  diningRoom: "Dining Room",
  laundryRoom: "Laundry",
  office: "Office",
  hallway: "Hallway",
  garage: "Garage",
  closet: "Closet",
  pantry: "Pantry",
  entryway: "Entryway"
};
var sectionName = (label) => own(SECTION_NAMES, label) ?? label;
var HANDOFF_TOP_REASONS = {
  openplanPrepared: "format marker",
  openplanHandoffVersion: "format marker",
  version: "Apple capture metadata, ignored by OpenPlan3D too",
  floors: "Apple capture metadata, ignored by OpenPlan3D too",
  story: "Apple capture metadata, ignored by OpenPlan3D too",
  coreModel: "Apple capture metadata, ignored by OpenPlan3D too",
  referenceOriginTransform: "Apple capture metadata, ignored by OpenPlan3D too",
  defaults: "sibling planner data is not modelled",
  planNotes: "sibling planner data is not modelled",
  openkitchen3d: "sibling planner data is not modelled",
  openlandscape3d: "sibling planner data is not modelled",
  opencatio3d: "sibling planner data is not modelled"
};
var HANDOFF_ITEM_REASONS = {
  attributes: "sibling planner attributes are not modelled",
  confidence: "capture metadata",
  curve: "capture metadata",
  edges: "capture metadata",
  polygonCorners: "capture metadata",
  completedEdges: "capture metadata",
  parentIdentifier: "the host wall",
  color: NOT_DRAWN_FINISH
};
function readHandoff(data, ledger, fileName) {
  const r = new Refusals("Invalid RoomPlan file");
  const fail = (p, why) => r.fail(p, why);
  if (!isRecord(data)) {
    fail("document", "must be an object");
    return { model: null, diagnostics: r.diagnostics };
  }
  if (!Array.isArray(data.walls)) {
    fail("walls", "must be an array");
    return { model: null, diagnostics: r.diagnostics };
  }
  if (data.openplanHandoffVersion !== void 0 && data.openplanHandoffVersion !== 1)
    fail("openplanHandoffVersion", "is not supported by this version of the editor");
  const list = (key) => {
    const v = data[key];
    if (v === void 0) return [];
    if (!Array.isArray(v)) {
      fail(key, "must be an array");
      return [];
    }
    chargeSteps(v.length);
    return v;
  };
  const LISTS = ["walls", "doors", "windows", "openings", "objects"];
  const idents = /* @__PURE__ */ new Set();
  const wallStory = /* @__PURE__ */ new Map();
  for (const key of LISTS) {
    const items = list(key);
    for (let i = 0; i < items.length && !r.full; i++) {
      const p = `${key}[${i}]`;
      const item = items[i];
      chargeSteps(1);
      if (!isRecord(item)) {
        fail(p, "must be an object");
        continue;
      }
      if (typeof item.identifier !== "string" || !item.identifier.trim()) {
        fail(p, "needs an identifier");
        continue;
      }
      if (idents.has(item.identifier)) fail(p, "has a duplicate identifier");
      idents.add(item.identifier);
      const size = item.dimensions;
      if (!Array.isArray(size) || size.length < 2 || !size.every(finite)) {
        fail(`${p}.dimensions`, "must list a finite width and height, and optionally depth, in metres");
      } else {
        const s = size;
        if (key === "walls" ? s[0] < 0 : s[0] <= 0)
          fail(`${p}.dimensions`, key === "walls" ? "must have a nonnegative length" : "must have a positive width");
        if (s[1] <= 0) fail(`${p}.dimensions`, "must have a positive height");
        if (key === "objects" ? !(s[2] > 0) : s[2] < 0)
          fail(`${p}.dimensions`, key === "objects" ? "must have a positive depth" : "must have a nonnegative depth");
      }
      const t = item.transform;
      if (!Array.isArray(t) || t.length !== 16 || !t.every(finite) || Math.sqrt(t[0] * t[0] + t[2] * t[2]) < 1e-8)
        fail(`${p}.transform`, "must be a finite 4\xD74 transform with a horizontal direction");
      if (item.story !== void 0 && !Number.isSafeInteger(item.story)) fail(`${p}.story`, "must be an integer");
      for (const f of ["hingeLeft", "opensInward"])
        if (item[f] !== void 0 && typeof item[f] !== "boolean") fail(`${p}.${f}`, "must be a boolean");
      if (item.sillHeight !== void 0 && (!finite(item.sillHeight) || item.sillHeight < 0))
        fail(`${p}.sillHeight`, "must be a nonnegative number in metres");
      if (item.style !== void 0) {
        const allowed = key === "doors" ? ["single", "double", "sliding", "patio"] : ["fixed", "sliding"];
        if (typeof item.style !== "string" || !allowed.includes(item.style))
          fail(`${p}.style`, "is not supported for this opening");
      }
      if (key === "walls")
        wallStory.set(item.identifier, Number.isSafeInteger(item.story) ? item.story : 0);
    }
  }
  for (const key of ["doors", "windows", "openings"]) {
    const items = list(key);
    items.forEach((item, i) => {
      if (!isRecord(item)) return;
      const host = typeof item.parentIdentifier === "string" ? wallStory.get(item.parentIdentifier) : void 0;
      const story = Number.isSafeInteger(item.story) ? item.story : 0;
      if (host === void 0 || host !== story)
        fail(`${key}[${i}].parentIdentifier`, "must refer to a wall on the same floor");
    });
  }
  const storyNames = /* @__PURE__ */ new Map();
  list("stories").forEach((s, i) => {
    if (!isRecord(s) || !Number.isSafeInteger(s.index) || typeof s.name !== "string") {
      fail(`stories[${i}]`, "needs an integer index and a name");
      return;
    }
    if (storyNames.has(s.index)) fail(`stories[${i}]`, "has a duplicate floor index");
    storyNames.set(s.index, s.name);
  });
  list("sections").forEach((s, i) => {
    const p = `sections[${i}]`;
    if (!isRecord(s) || !Array.isArray(s.center) || s.center.length !== 3 || !s.center.every(finite) || typeof s.label !== "string") {
      fail(p, "needs a finite centre and room label");
      return;
    }
    if (s.story !== void 0 && !Number.isSafeInteger(s.story)) fail(`${p}.story`, "must be an integer");
    for (const f of ["displayName", "color"])
      if (s[f] !== void 0 && typeof s[f] !== "string") fail(`${p}.${f}`, "must be text");
  });
  const opts = data.openplanImportOptions;
  if (opts !== void 0 && (!isRecord(opts) || typeof opts.straighten !== "boolean" || typeof opts.orthogonal !== "boolean"))
    fail("openplanImportOptions", "needs boolean straighten and orthogonal choices");
  if (r.diagnostics.length > 0) return { model: null, diagnostics: r.diagnostics };
  const prepared = Boolean(data.openplanPrepared);
  const straighten = isRecord(opts) ? opts.straighten === true || opts.orthogonal === true : !prepared;
  if (straighten) {
    ledger.notes.push(
      isRecord(opts) ? "openplanImportOptions asks OpenPlan3D to straighten the walls and merge corners within 15 cm; this import keeps the walls exactly as written" : "OpenPlan3D straightens an unprepared RoomPlan capture on import (walls squared within 5\xB0, corners merged within 15 cm); this import keeps the walls exactly as captured"
    );
  }
  for (const [k, why] of Object.entries(HANDOFF_TOP_REASONS))
    if (data[k] !== void 0 && k !== "openplanPrepared" && k !== "openplanHandoffVersion") ledger.field(k, why);
  leftover(
    ledger,
    data,
    "document",
    [...LISTS, "sections", "stories", "openplanImportOptions", ...Object.keys(HANDOFF_TOP_REASONS)],
    {}
  );
  const storyOf = (item) => typeof item.story === "number" ? item.story : 0;
  const recs = (key) => Array.isArray(data[key]) ? data[key] : [];
  const buckets = /* @__PURE__ */ new Map();
  const bucket = (index) => {
    let b = buckets.get(index);
    if (!b) {
      chargeSteps(1);
      b = /* @__PURE__ */ new Map();
      buckets.set(index, b);
    }
    return b;
  };
  for (const key of [...LISTS, "sections"]) {
    const items = recs(key);
    chargeSteps(items.length);
    for (const it of items) {
      const b = bucket(storyOf(it));
      const list2 = b.get(key);
      if (list2) list2.push(it);
      else b.set(key, [it]);
    }
  }
  for (const s of recs("stories")) bucket(s.index);
  if (buckets.size === 0) bucket(0);
  if (buckets.size > MAX_IMPORT_LEVELS) return { model: null, diagnostics: [tooManyStoreys(buckets.size)] };
  const sorted = [...buckets.keys()].sort((a, b) => a - b);
  const of = (index, key) => buckets.get(index)?.get(key) ?? [];
  const openingIds = new Set(recs("openings").map((o) => o.identifier));
  const sourceWalls = new Map(recs("walls").map((w2) => [w2.identifier, w2]));
  const stories = recs("stories").length;
  ledger.seen("stories", stories);
  for (let i = 0; i < stories; i++) ledger.mapped("stories");
  const pathOf = /* @__PURE__ */ new Map();
  for (const key of [...LISTS, "sections"]) {
    const items = recs(key);
    for (let i = 0; i < items.length; i++) pathOf.set(items[i], `${key}[${i}]`);
  }
  const floors = [];
  for (const index of sorted) {
    chargeSteps(1);
    const floor = {
      id: `story-${index}`,
      path: `stories[index=${index}]`,
      name: storyName(index, storyNames),
      level: index,
      elevation: index * 300,
      walls: [],
      doors: [],
      windows: [],
      rooms: [],
      sections: [],
      stairs: [],
      columns: [],
      furniture: []
    };
    const rpWalls = of(index, "walls");
    const wallById = /* @__PURE__ */ new Map();
    for (const rw of rpWalls) {
      chargeSteps(1);
      const id = rw.identifier;
      const p = pathOf.get(rw);
      const dims = rw.dimensions;
      const t = rw.transform;
      if (dims[0] < COLLAPSED_WALL_LENGTH) {
        ledger.seen("walls");
        ledger.drop("walls", id, p, "the wall is 0 long, so OpenPlan3D leaves it out with its openings");
        continue;
      }
      const halfWidth = dims[0] / 2 * 100;
      const height = centimetres(dims[1]);
      const cx = t[12] * 100;
      const cy = t[14] * 100;
      const norm = Math.sqrt(t[0] * t[0] + t[2] * t[2]);
      const dx = t[0] / norm;
      const dz = t[2] / norm;
      const wall = {
        id,
        path: p,
        start: { x: cx - dx * halfWidth, y: cy - dz * halfWidth },
        end: { x: cx + dx * halfWidth, y: cy + dz * halfWidth },
        // Apple scans often report zero depth: OpenPlan3D then uses 15 cm.
        thickness: dims[2] > 0 ? centimetres(dims[2]) : 15,
        startHeight: height,
        endHeight: height
      };
      floor.walls.push(wall);
      wallById.set(id, wall);
      handoffLeftover(ledger, rw, "walls[]");
    }
    for (const rd of [...of(index, "doors"), ...of(index, "openings")]) {
      chargeSteps(1);
      const kind = openingIds.has(rd.identifier) ? "openings" : "doors";
      const id = rd.identifier;
      const p = pathOf.get(rd);
      const wall = wallById.get(rd.parentIdentifier);
      if (!wall) {
        ledger.seen(kind);
        ledger.drop(kind, id, p, "its wall is 0 long and was left out");
        continue;
      }
      const dims = rd.dimensions;
      const t = rd.transform;
      const style = rd.style;
      const type = kind === "openings" ? "opening" : style === "patio" ? "sliding" : style !== void 0 ? style : doorTypeOfCategory(rd.category);
      const hingeLeft = typeof rd.hingeLeft === "boolean" ? rd.hingeLeft : prepared;
      floor.doors.push({
        kind,
        id,
        path: p,
        wallId: wall.id,
        position: projectOntoWall(wall, { x: t[12] * 100, y: t[14] * 100 }),
        width: centimetres(dims[0]),
        height: centimetres(dims[1]),
        type,
        swingDirection: hingeLeft ? "right" : "left",
        flipSide: !(typeof rd.opensInward === "boolean" ? rd.opensInward : true)
      });
      handoffLeftover(ledger, rd, `${kind}[]`, ["style", "hingeLeft", "opensInward"]);
    }
    for (const rw of of(index, "windows")) {
      chargeSteps(1);
      const id = rw.identifier;
      const p = pathOf.get(rw);
      const wall = wallById.get(rw.parentIdentifier);
      if (!wall) {
        ledger.seen("windows");
        ledger.drop("windows", id, p, "its wall is 0 long and was left out");
        continue;
      }
      const dims = rw.dimensions;
      const t = rw.transform;
      const source = sourceWalls.get(rw.parentIdentifier);
      const st = source.transform;
      const sd = source.dimensions;
      const floorY = st[13] - sd[1] / 2;
      const sill = typeof rw.sillHeight === "number" ? rw.sillHeight : Math.max(0, t[13] - dims[1] / 2 - floorY);
      const style = rw.style;
      floor.windows.push({
        id,
        path: p,
        wallId: wall.id,
        position: projectOntoWall(wall, { x: t[12] * 100, y: t[14] * 100 }),
        width: centimetres(dims[0]),
        height: centimetres(dims[1]),
        sillHeight: centimetres(sill),
        type: style !== void 0 ? style : windowTypeOfCategory(rw.category)
      });
      handoffLeftover(ledger, rw, "windows[]", ["style", "sillHeight"]);
    }
    for (const ro of of(index, "objects")) {
      chargeSteps(1);
      const id = ro.identifier;
      const p = pathOf.get(ro);
      const dims = ro.dimensions;
      const t = ro.transform;
      const key = categoryKey(ro.category);
      const width = centimetres(dims[0]);
      const reflected = t[0] * t[10] - t[2] * t[8] < 0;
      floor.furniture.push({
        kind: "objects",
        id,
        path: p,
        catalogId: roomPlanCatalogId(key, width),
        category: key,
        position: { x: t[12] * 100, y: t[14] * 100 },
        quarter: quarterOfHeading(t[0], t[2]),
        width,
        depth: centimetres(dims[2]),
        scaleX: 1,
        scaleY: reflected ? -1 : 1
      });
      handoffLeftover(ledger, ro, "objects[]", [], "an object's height is not modelled");
    }
    for (const s of of(index, "sections")) {
      chargeSteps(1);
      const c = s.center;
      floor.sections.push({
        path: pathOf.get(s),
        center: { x: c[0] * 100, y: c[2] * 100 },
        label: s.label,
        ...typeof s.displayName === "string" && s.displayName !== "" ? { displayName: s.displayName } : {}
      });
      if (s.color !== void 0) ledger.field("sections[].color", NOT_DRAWN_FINISH);
    }
    floors.push(floor);
  }
  let name = fileName?.trim() ? fileName : "RoomPlan Import";
  for (const k of ["openkitchen3d", "openlandscape3d", "opencatio3d"]) {
    const block = data[k];
    if (isRecord(block) && typeof block.name === "string" && block.name.trim()) {
      name = block.name;
      break;
    }
  }
  return { model: { format: "handoff", name, floors }, diagnostics: [] };
}
function handoffLeftover(ledger, item, where, read = [], heightReason) {
  leftover(
    ledger,
    item,
    where,
    ["identifier", "dimensions", "transform", "story", "category", "parentIdentifier", ...read],
    HANDOFF_ITEM_REASONS
  );
  if (heightReason) ledger.field(`${where}.dimensions[1]`, heightReason);
}
function storyName(index, names) {
  const named2 = names.get(index);
  if (named2) return named2;
  if (index === 0) return "Ground Floor";
  if (index < 0) return index === -1 ? "Basement" : `Basement ${-index}`;
  return `Floor ${index}`;
}
function doorTypeOfCategory(cat) {
  const key = categoryKey(cat);
  if (key === "doubleDoor" || key === "french") return "double";
  if (key === "slidingDoor") return "sliding";
  if (key === "foldingDoor") return "bifold";
  return "single";
}
function windowTypeOfCategory(cat) {
  const key = categoryKey(cat);
  if (key === "slidingWindow") return "sliding";
  if (key === "bayWindow") return "bay";
  return "standard";
}
function projectOntoWall(wall, pt2) {
  const dx = wall.end.x - wall.start.x;
  const dy = wall.end.y - wall.start.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return 0.5;
  const t = ((pt2.x - wall.start.x) * dx + (pt2.y - wall.start.y) * dy) / lenSq;
  return Math.max(0, Math.min(1, t));
}
function quarterOfHeading(dx, dz) {
  const n = Math.sqrt(dx * dx + dz * dz);
  if (Math.abs(dz) <= 1e-9 * n) return dx > 0 ? 0 : 180;
  if (Math.abs(dx) <= 1e-9 * n) return dz > 0 ? 90 : 270;
  return null;
}

// src/import/openplan3d-rooms.ts
var EPSILON = 5;
var PAIR_TESTS_PER_STEP = 8;
var ptEq = (a, b) => Math.abs(a.x - b.x) < EPSILON && Math.abs(a.y - b.y) < EPSILON;
function wallSpans(w2) {
  if (!w2.curvePoint) return [{ start: w2.start, end: w2.end }];
  const c = w2.curvePoint;
  const count = 16;
  const at = (t) => ({
    x: (1 - t) * (1 - t) * w2.start.x + 2 * (1 - t) * t * c.x + t * t * w2.end.x,
    y: (1 - t) * (1 - t) * w2.start.y + 2 * (1 - t) * t * c.y + t * t * w2.end.y
  });
  const out = [];
  for (let i = 0; i < count; i++) out.push({ start: at(i / count), end: at((i + 1) / count) });
  return out;
}
function splitWallsAtJunctions(walls) {
  let n = 0;
  for (const w2 of walls) n += w2.curvePoint ? 16 : 1;
  const ends = 2 * walls.length;
  chargeSteps(Math.ceil((n * ends + n * (n - 1) / 2) / PAIR_TESTS_PER_STEP));
  const endpoints = [];
  for (const w2 of walls) endpoints.push(w2.start, w2.end);
  const splitWalls = [];
  for (const w2 of walls)
    for (const s of wallSpans(w2)) splitWalls.push({ wallId: w2.id, start: s.start, end: s.end, splitPoints: [] });
  for (const w2 of splitWalls) {
    const dx = w2.end.x - w2.start.x;
    const dy = w2.end.y - w2.start.y;
    const lenSq = dx * dx + dy * dy;
    if (lenSq < EPSILON * EPSILON) continue;
    const len = Math.sqrt(lenSq);
    for (const ep of endpoints) {
      if (ptEq(ep, w2.start) || ptEq(ep, w2.end)) continue;
      const t = ((ep.x - w2.start.x) * dx + (ep.y - w2.start.y) * dy) / lenSq;
      if (t <= EPSILON / len || t >= 1 - EPSILON / len) continue;
      const projX = w2.start.x + t * dx;
      const projY = w2.start.y + t * dy;
      const dist2 = Math.sqrt((ep.x - projX) * (ep.x - projX) + (ep.y - projY) * (ep.y - projY));
      if (dist2 < EPSILON && !w2.splitPoints.some((sp) => ptEq(sp.point, ep))) {
        chargeSteps(1);
        w2.splitPoints.push({ point: { x: ep.x, y: ep.y }, t });
      }
    }
  }
  for (let i = 0; i < n; i++) {
    const a = splitWalls[i];
    for (let j = i + 1; j < n; j++) {
      const b = splitWalls[j];
      if (a.wallId === b.wallId) continue;
      if (Math.max(a.start.x, a.end.x) < Math.min(b.start.x, b.end.x) || Math.max(b.start.x, b.end.x) < Math.min(a.start.x, a.end.x) || Math.max(a.start.y, a.end.y) < Math.min(b.start.y, b.end.y) || Math.max(b.start.y, b.end.y) < Math.min(a.start.y, a.end.y))
        continue;
      const ax = a.end.x - a.start.x;
      const ay = a.end.y - a.start.y;
      const bx = b.end.x - b.start.x;
      const by = b.end.y - b.start.y;
      const cross4 = ax * by - ay * bx;
      if (Math.abs(cross4) <= 1e-10 * Math.sqrt(ax * ax + ay * ay) * Math.sqrt(bx * bx + by * by)) continue;
      const dx = b.start.x - a.start.x;
      const dy = b.start.y - a.start.y;
      const t = (dx * by - dy * bx) / cross4;
      const u = (dx * ay - dy * ax) / cross4;
      if (t < 0 || t > 1 || u < 0 || u > 1) continue;
      const point = { x: a.start.x + t * ax, y: a.start.y + t * ay };
      for (const [wall, position] of [
        [a, t],
        [b, u]
      ]) {
        if (ptEq(point, wall.start) || ptEq(point, wall.end) || wall.splitPoints.some((p) => ptEq(p.point, point)))
          continue;
        chargeSteps(1);
        wall.splitPoints.push({ point, t: position });
      }
    }
  }
  const edges = [];
  for (const sw of splitWalls) {
    if (sw.splitPoints.length === 0) {
      edges.push({ wallId: sw.wallId, start: sw.start, end: sw.end });
      continue;
    }
    sw.splitPoints.sort((p, q) => p.t - q.t);
    let prev = sw.start;
    for (const sp of sw.splitPoints) {
      edges.push({ wallId: sw.wallId, start: prev, end: sp.point });
      prev = sp.point;
    }
    edges.push({ wallId: sw.wallId, start: prev, end: sw.end });
  }
  chargeSteps(Math.ceil(edges.length * edges.length / 2 / PAIR_TESTS_PER_STEP));
  const unique = [];
  for (const edge of edges) {
    if (ptEq(edge.start, edge.end)) continue;
    const existing = unique.find(
      (e2) => ptEq(e2.start, edge.start) && ptEq(e2.end, edge.end) || ptEq(e2.start, edge.end) && ptEq(e2.end, edge.start)
    );
    if (existing) existing.wallIds = [.../* @__PURE__ */ new Set([...existing.wallIds, edge.wallId])].sort();
    else unique.push({ wallIds: [edge.wallId], start: edge.start, end: edge.end });
  }
  return unique;
}
function withoutSpikes(walk) {
  const steps = [];
  for (let i = 0; i < walk.length; i++) {
    const from = walk[i];
    const to = walk[(i + 1) % walk.length];
    const last = steps[steps.length - 1];
    if (last && last[0] === to && last[1] === from) steps.pop();
    else steps.push([from, to]);
  }
  while (steps.length > 1 && steps[0][1] === steps[steps.length - 1][0]) {
    steps.shift();
    steps.pop();
  }
  return steps.map(([from]) => from);
}
function shoelace2(pts) {
  let sum = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    sum += a.x * b.y - b.x * a.y;
  }
  return sum;
}
var half = (v) => v.y < 0 || v.y === 0 && v.x >= 0 ? 0 : 1;
var cross = (a, b) => a.x * b.y - a.y * b.x;
function angleOrder(a, b) {
  const ha = half(a);
  const hb = half(b);
  if (ha !== hb) return ha - hb;
  const c = cross(a, b);
  return c > 0 ? -1 : c < 0 ? 1 : 0;
}
function turnClass(back, v) {
  const c = cross(back, v);
  if (c < 0) return 0;
  if (c > 0) return 2;
  return back.x * v.x + back.y * v.y < 0 ? 1 : 3;
}
function smallerTurn(back, a, b) {
  const ca = turnClass(back, a);
  const cb = turnClass(back, b);
  if (ca !== cb) return ca < cb;
  if (ca === 1 || ca === 3) return false;
  return cross(b, a) > 0;
}
function detectFloorRooms(walls) {
  const edges = walls.length < 2 ? [] : splitWallsAtJunctions(walls);
  const vertices = [];
  const findOrAdd = (p) => {
    chargeSteps(Math.ceil(vertices.length / PAIR_TESTS_PER_STEP) + 1);
    for (let i = 0; i < vertices.length; i++) if (ptEq(vertices[i], p)) return i;
    vertices.push({ x: p.x, y: p.y });
    return vertices.length - 1;
  };
  const gedges = [];
  for (const e2 of edges) {
    const si = findOrAdd(e2.start);
    const ei = findOrAdd(e2.end);
    if (si !== ei) gedges.push({ a: si, b: ei, wallIds: e2.wallIds });
  }
  const adj = /* @__PURE__ */ new Map();
  const dirOf = (from, to) => ({
    x: vertices[to].x - vertices[from].x,
    y: vertices[to].y - vertices[from].y
  });
  for (const e2 of gedges) {
    if (!adj.has(e2.a)) adj.set(e2.a, []);
    if (!adj.has(e2.b)) adj.set(e2.b, []);
    adj.get(e2.a).push({ to: e2.b, wallIds: e2.wallIds, dir: dirOf(e2.a, e2.b) });
    adj.get(e2.b).push({ to: e2.a, wallIds: e2.wallIds, dir: dirOf(e2.b, e2.a) });
  }
  for (const [, nbs] of adj) {
    chargeSteps(nbs.length);
    nbs.sort((p, q) => angleOrder(p.dir, q.dir));
  }
  const usedDirected = /* @__PURE__ */ new Set();
  const faceOf = /* @__PURE__ */ new Map();
  const faces = [];
  const rooms = [];
  const roomOfFace = /* @__PURE__ */ new Map();
  const maxCycleSteps = 2 * gedges.length + 1;
  for (const e2 of gedges) {
    for (const [from, to] of [
      [e2.a, e2.b],
      [e2.b, e2.a]
    ]) {
      const key0 = `${from}-${to}`;
      if (usedDirected.has(key0)) continue;
      const cycle = [from];
      const wallIds = [];
      const traced = [];
      let cur = from;
      let next = to;
      let closed = false;
      for (let step = 0; step < maxCycleSteps; step++) {
        chargeSteps(1);
        if (step > 0 && cur === from && next === to) {
          closed = true;
          break;
        }
        const dk = `${cur}-${next}`;
        if (usedDirected.has(dk)) break;
        usedDirected.add(dk);
        traced.push(dk);
        cycle.push(next);
        const here = adj.get(cur)?.find((nb) => nb.to === next);
        if (here) wallIds.push(...here.wallIds);
        const back = dirOf(next, cur);
        const nbs = adj.get(next);
        if (!nbs || nbs.length === 0) break;
        chargeSteps(Math.ceil(nbs.length / PAIR_TESTS_PER_STEP));
        let best = -1;
        for (let i = 0; i < nbs.length; i++) {
          const nb = nbs[i];
          if (nb.to === cur && nbs.length > 1) continue;
          if (best < 0 || smallerTurn(back, nb.dir, nbs[best].dir)) best = i;
        }
        if (best === -1) break;
        cur = next;
        next = nbs[best].to;
      }
      const faceIndex = faces.length;
      faces.push({ accepted: false, vertexIds: cycle });
      for (const dk of traced) faceOf.set(dk, faceIndex);
      if (!closed || cycle.length < 4) continue;
      const ring = withoutSpikes(cycle.slice(0, -1));
      const poly = ring.map((i) => ({ x: vertices[i].x, y: vertices[i].y }));
      const signed2 = shoelace2(poly);
      if (signed2 <= 0) continue;
      const area = signed2 / 2;
      if (area < 1e3) continue;
      const unique = [...new Set(wallIds)];
      chargeSteps(rooms.length);
      const dup = rooms.some((r) => {
        const rw = new Set(r.walls);
        return unique.length === rw.size && unique.every((w2) => rw.has(w2));
      });
      if (dup) continue;
      faces[faceIndex].accepted = true;
      roomOfFace.set(faceIndex, rooms.length);
      rooms.push({ polygon: poly, walls: unique, area });
    }
  }
  const parent = vertices.map((_, i) => i);
  const root = (i) => {
    while (parent[i] !== i) {
      parent[i] = parent[parent[i]];
      i = parent[i];
    }
    return i;
  };
  for (const e2 of gedges) parent[root(e2.a)] = root(e2.b);
  const roomComponent = rooms.map((r) => {
    const v = vertices.findIndex((p) => p.x === r.polygon[0].x && p.y === r.polygon[0].y);
    return root(v);
  });
  const exterior = /* @__PURE__ */ new Set();
  if (rooms.length === 0) for (const w2 of walls) exterior.add(w2.id);
  else {
    const islandInside = /* @__PURE__ */ new Map();
    const sideInRoom = (from, to) => {
      const f = faceOf.get(`${from}-${to}`);
      if (f === void 0) return false;
      if (faces[f].accepted) return true;
      let inside = islandInside.get(f);
      if (inside === void 0) {
        const v = faces[f].vertexIds[0];
        const comp = root(v);
        const p = vertices[v];
        chargeSteps(rooms.length);
        inside = rooms.some((r, ri) => roomComponent[ri] !== comp && pointInPolygon(p, r.polygon));
        islandInside.set(f, inside);
      }
      return inside;
    };
    for (const e2 of gedges) {
      if (sideInRoom(e2.a, e2.b) !== sideInRoom(e2.b, e2.a)) for (const id of e2.wallIds) exterior.add(id);
    }
  }
  chargeSteps(Math.ceil(rooms.length * rooms.length / PAIR_TESTS_PER_STEP));
  const nested = rooms.map(
    (outer, oi) => rooms.flatMap(
      (inner, ii) => ii !== oi && roomComponent[ii] !== roomComponent[oi] && inner.polygon.every((p) => pointInPolygon(p, outer.polygon)) ? [ii] : []
    )
  );
  const aliasEdges = edges.filter((e2) => e2.wallIds.length > 1);
  const key = (ids) => {
    const set = new Set(ids);
    let changed = true;
    while (changed) {
      changed = false;
      chargeSteps(aliasEdges.length + 1);
      for (const edge of aliasEdges)
        if (edge.wallIds.some((id) => set.has(id))) {
          for (const id of edge.wallIds)
            if (!set.has(id)) {
              set.add(id);
              changed = true;
            }
        }
    }
    return JSON.stringify([...set].sort());
  };
  return { rooms, exterior, key, nested };
}
function pointInPolygon(point, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const a = polygon[i];
    const b = polygon[j];
    if (a.y > point.y !== b.y > point.y && point.x < (b.x - a.x) * (point.y - a.y) / (b.y - a.y) + a.x)
      inside = !inside;
  }
  return inside;
}
function matchRecords(found, records) {
  const saved = /* @__PURE__ */ new Map();
  for (const r of records) {
    const k = found.key(r.walls);
    saved.set(k, saved.has(k) ? null : r);
  }
  const cancelled = /* @__PURE__ */ new Set();
  for (const r of records) if (saved.get(found.key(r.walls)) === null) cancelled.add(r);
  const byRoom = found.rooms.map((room) => saved.get(found.key(room.walls)) ?? void 0);
  return { byRoom, cancelled };
}
function matchSections(found, sections) {
  const polys = found.rooms.map((r) => r.polygon);
  chargeSteps(Math.ceil(sections.length * (polys.length + 1) / PAIR_TESTS_PER_STEP));
  const enclosing = sections.map((s) => {
    let best = -1;
    polys.forEach((poly, di) => {
      if (poly.length >= 3 && pointInPolygon(s.center, poly) && (best < 0 || found.rooms[di].area < found.rooms[best].area))
        best = di;
    });
    return best;
  });
  const claimed = /* @__PURE__ */ new Set();
  const matched = enclosing.map(() => -1);
  enclosing.forEach((di, si) => {
    if (di >= 0 && !claimed.has(di)) {
      claimed.add(di);
      matched[si] = di;
    }
  });
  enclosing.forEach((di, si) => {
    if (di >= 0) return;
    const anchor = sections[si].center;
    let bestDistance = Infinity;
    for (let ci = 0; ci < polys.length; ci++) {
      if (claimed.has(ci) || polys[ci].length < 3) continue;
      const poly = polys[ci];
      let cx = 0;
      let cy = 0;
      for (const p of poly) {
        cx += p.x;
        cy += p.y;
      }
      cx /= poly.length;
      cy /= poly.length;
      const d = Math.sqrt((cx - anchor.x) * (cx - anchor.x) + (cy - anchor.y) * (cy - anchor.y));
      if (d < bestDistance) {
        bestDistance = d;
        matched[si] = ci;
      }
    }
    if (matched[si] >= 0) claimed.add(matched[si]);
  });
  return matched;
}

// src/import/openplan3d.ts
function openPlan3dToArch(json, options = {}) {
  const run = withStepMeter(0, () => convert(json, options));
  if ("signal" in run) {
    return {
      ok: false,
      diagnostics: [
        {
          severity: "error",
          code: "E_IMPORT_LIMIT",
          message: "The OpenPlan3D file needs more work to convert than any plan does (its floors hold too many walls or elements to compare); nothing was written",
          hints: ["Split the plan into smaller files, a floor or a wing each, and import them one by one."]
        }
      ]
    };
  }
  const r = run.value;
  return r.source === void 0 ? r : { ...r, source: format(r.source) };
}
function mmOf(cm) {
  const um = cm * 1e4;
  const r = um < 0 ? -Math.round(-um) : Math.round(um);
  return r / 1e3;
}
var inRange = (mm2) => Number.isFinite(mm2) && Math.abs(mm2) <= MODEL_RANGE_MM;
var writtenOutOfRange = null;
var num = (mm2) => {
  if (!inRange(mm2) && writtenOutOfRange !== null && writtenOutOfRange.length < 10) writtenOutOfRange.push(mm2);
  return fmtSource(Object.is(mm2, -0) ? 0 : mm2);
};
var pt = (p) => `(${num(p.x)},${num(p.y)})`;
var MAX_HEIGHT_MM = 1e5;
function str(s) {
  let out = '"';
  for (const ch of s) {
    if (ch === "\\") out += "\\\\";
    else if (ch === '"') out += '\\"';
    else if (ch === "{") out += "\\{";
    else if (ch === "}") out += "\\}";
    else if (ch === "\n" || ch === "\r") out += " ";
    else out += ch;
  }
  return `${out}"`;
}
var commentText = (s) => s.replace(/[\r\n]+/g, " ");
var RESERVED = /* @__PURE__ */ pure(
  () => new Set(Object.values(KEYWORDS).flat().filter((w2) => !UNRESERVED_KEYWORDS.includes(w2)))
);
var MAX_ID = 64;
var Ids = class {
  constructor(changes, level) {
    this.changes = changes;
    this.level = level;
  }
  changes;
  level;
  taken = /* @__PURE__ */ new Set();
  take(kind, prefix, from) {
    chargeSteps(1);
    let s = from.replace(/[^A-Za-z0-9_]/g, "_");
    if (s.length > MAX_ID) s = s.slice(0, MAX_ID);
    if (s === "" || !/^[A-Za-z_]/.test(s) || RESERVED.has(s)) s = `${prefix}_${s}`.replace(/_$/, "");
    let id = s;
    for (let k = 2; this.taken.has(id); k++) id = `${s}_${k}`;
    this.taken.add(id);
    if (id !== from)
      this.changes.push({ kind, from, to: id, ...this.level !== void 0 ? { level: this.level } : {} });
    return id;
  }
};
var USE_OF = {
  livingRoom: "living",
  bedroom: "bedroom",
  kitchen: "kitchen",
  bathroom: "bath",
  diningRoom: "dining",
  laundryRoom: "utility",
  office: "office",
  hallway: "hall",
  garage: "garage",
  closet: "storage",
  pantry: "storage",
  entryway: "entry"
};
var QUIET_REASONS = /* @__PURE__ */ new Set([
  "project metadata",
  "an editor setting",
  "format marker",
  "capture metadata",
  "Apple capture metadata, ignored by OpenPlan3D too",
  "ArchLang computes the area from the outline"
]);
var DOOR_WORD = {
  single: "",
  double: "double ",
  french: "double ",
  sliding: "sliding ",
  pocket: "pocket ",
  bifold: "bifold ",
  garage: "garage "
};
var WINDOW_WORD = {
  standard: "",
  bay: "",
  fixed: "fixed ",
  casement: "casement ",
  sliding: "sliding "
};
function convert(json, options) {
  writtenOutOfRange = [];
  try {
    const r = convertBody(json, options);
    const bad = writtenOutOfRange;
    if (r.source === void 0 || bad.length === 0) return r;
    return {
      ok: false,
      diagnostics: bad.map((mm2) => ({
        severity: "error",
        code: "E_OUT_OF_RANGE",
        message: `A position derived from the file comes to ${String(mm2)} mm, past the modelling range of \xB1${MODEL_RANGE_MM} mm; nothing was written`
      }))
    };
  } finally {
    writtenOutOfRange = null;
  }
}
function convertBody(json, options) {
  const format2 = options.format ?? detectFormat(json);
  const ledger = new Ledger();
  const read = format2 === "web" ? readWebProject(json, ledger) : readHandoff(json, ledger, options.name);
  if (read.model === null) return { ok: false, diagnostics: read.diagnostics };
  const model = read.model;
  const diagnostics = [];
  const range = rangeErrors(model);
  if (range.length > 0) return { ok: false, diagnostics: range };
  const ids = [];
  const levels = [];
  const components = [];
  const bodies = [];
  let detected = 0;
  let named2 = 0;
  const floors = [...model.floors].sort((a, b) => a.level - b.level);
  const usedLevels = /* @__PURE__ */ new Set();
  const kept = [];
  for (const f of floors) {
    if (format2 === "web") ledger.seen("floors");
    if (usedLevels.has(f.level)) {
      ledger.drop(
        "floors",
        f.id,
        f.path,
        `level ${f.level} is already another floor's, and ArchLang storeys need distinct levels`
      );
      dropFloorContents(f, ledger);
      continue;
    }
    usedLevels.add(f.level);
    if (format2 === "web") ledger.mapped("floors");
    kept.push(f);
  }
  const multi = kept.length > 1;
  if (kept.length > 0 && kept[0].elevation !== 0)
    ledger.field(
      "floors[].elevation",
      "ArchLang measures storeys from the lowest one: its height above the ground is not kept"
    );
  let flips = 0;
  kept.forEach((floor, i) => {
    const out = [];
    const idc = new Ids(ids, multi ? floor.level : void 0);
    const above = kept[i + 1];
    let height;
    if (above) {
      const h = mmOf(above.elevation - floor.elevation);
      if (h > 0 && h <= MAX_HEIGHT_MM) height = h;
      else
        ledger.notes.push(
          `floor "${floor.name}": the next floor's elevation leaves no storey height ArchLang can hold (${num(h)} mm), so the default is used`
        );
    }
    levels.push({ level: floor.level, name: floor.name, ...height !== void 0 ? { height_mm: height } : {} });
    const r = emitFloor(floor, format2, ledger, idc, out, () => `stair_flip_${++flips}`, components);
    detected += r.detected;
    named2 += r.named;
    if (multi) {
      const head = `  level ${floor.level} ${str(floor.name)}${height !== void 0 ? ` height ${num(height)}` : ""} {`;
      bodies.push(head, ...out.map((l) => `    ${l}`), "  }");
    } else {
      if (floor.name) bodies.push(`  # ${commentText(`floor "${floor.name}"`)}`);
      bodies.push(...out.map((l) => `  ${l}`));
    }
  });
  const groups = /* @__PURE__ */ new Map();
  for (const d of ledger.dropped) {
    const k = `${d.kind}\0${d.reason}`;
    const g = groups.get(k);
    if (g) g.push(d);
    else groups.set(k, [d]);
  }
  for (const g of groups.values()) {
    const first = g[0];
    const named3 = g.filter((d) => d.id !== "").map((d) => d.id);
    const list = named3.length > 0 ? ` (${named3.slice(0, 5).join(", ")}${named3.length > 5 ? `, \u2026 ${named3.length - 5} more` : ""})` : "";
    diagnostics.push({
      severity: "warning",
      code: "W_IMPORT_DROPPED",
      message: `${g.length} ${first.kind} not imported${list}: ${first.reason}`
    });
  }
  const fields = ledger.fields();
  for (const f of fields) {
    if (QUIET_REASONS.has(f.reason)) continue;
    diagnostics.push({
      severity: "warning",
      code: "W_IMPORT_DROPPED",
      message: `\`${f.field}\` not imported on ${f.count} record${f.count === 1 ? "" : "s"}: ${f.reason}`
    });
  }
  for (const n of ledger.notes)
    diagnostics.push({ severity: "warning", code: "W_IMPORT_DROPPED", message: `Not reproduced: ${n}` });
  const units = format2 === "web" ? "cm" : "m";
  const kindWord = format2 === "web" ? "web project JSON" : "prepared RoomPlan interchange JSON";
  const lines = [
    `# Imported from an OpenPlan3D ${kindWord} (${units === "cm" ? "centimetres" : "metres"}) by \`archlang import --from openplan3d\`.`,
    "# Lengths are millimetres, rounded to 0.001 mm. What was not carried over is in the import report.",
    `plan ${str(model.name)} {`,
    "  units mm",
    ...components,
    ...bodies,
    "}",
    ""
  ];
  chargeSteps(lines.length);
  const counts = {};
  for (const [k, c] of [...ledger.counts.entries()].sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    counts[k] = { ...c };
  return {
    ok: true,
    source: lines.join("\n"),
    diagnostics,
    report: {
      format: format2,
      units,
      levels,
      counts,
      rooms: { detected, named: named2 },
      dropped: ledger.dropped,
      fields,
      notes: ledger.notes,
      ids
    }
  };
}
function rangeErrors(model) {
  const out = [];
  const check = (path, values) => {
    chargeSteps(1);
    const bad = values.find((v) => !inRange(mmOf(v)));
    if (bad === void 0 || out.length >= 100) return;
    out.push({
      severity: "error",
      code: "E_OUT_OF_RANGE",
      message: `${path} has a value of ${String(bad)} in the file's units, which is ${String(mmOf(bad))} mm: past the modelling range of \xB1${MODEL_RANGE_MM} mm`
    });
  };
  for (const f of model.floors) {
    check(`${f.path}.elevation`, [f.elevation]);
    for (const w2 of f.walls)
      check(w2.path, [
        w2.start.x,
        w2.start.y,
        w2.end.x,
        w2.end.y,
        w2.thickness,
        ...w2.curvePoint ? [w2.curvePoint.x, w2.curvePoint.y] : []
      ]);
    for (const d of f.doors) check(d.path, [d.width, d.height]);
    for (const w2 of f.windows) check(w2.path, [w2.width, w2.height, w2.sillHeight, w2.sillHeight + w2.height]);
    for (const s of f.stairs)
      check(s.path, [
        s.position.x - s.width - s.depth,
        s.position.x + s.width + s.depth,
        s.position.y - s.width - s.depth,
        s.position.y + s.width + s.depth
      ]);
    for (const c of f.columns)
      check(c.path, [
        c.position.x - c.diameter,
        c.position.x + c.diameter,
        c.position.y - c.diameter,
        c.position.y + c.diameter
      ]);
    for (const p of f.furniture) {
      const w2 = (p.width ?? 0) * Math.abs(p.scaleX);
      const d = (p.depth ?? 0) * Math.abs(p.scaleY);
      check(p.path, [p.position.x - w2 - d, p.position.x + w2 + d, p.position.y - w2 - d, p.position.y + w2 + d]);
    }
    for (const s of f.sections) check(s.path, [s.center.x, s.center.y]);
  }
  return out;
}
function dropFloorContents(f, ledger) {
  const why = "its floor was not imported";
  for (const w2 of f.walls) {
    ledger.seen("walls");
    ledger.drop("walls", w2.id, w2.path, why);
  }
  for (const d of f.doors) {
    ledger.seen(d.kind);
    ledger.drop(d.kind, d.id, d.path, why);
  }
  for (const w2 of f.windows) {
    ledger.seen("windows");
    ledger.drop("windows", w2.id, w2.path, why);
  }
  for (const r of f.rooms) {
    ledger.seen("rooms");
    ledger.drop("rooms", r.id, r.path, why);
  }
  for (const s of f.sections) {
    ledger.seen("sections");
    ledger.drop("sections", "", s.path, why);
  }
  for (const s of f.stairs) {
    ledger.seen("stairs");
    ledger.drop("stairs", s.id, s.path, why);
  }
  for (const c of f.columns) {
    ledger.seen("columns");
    ledger.drop("columns", c.id, c.path, why);
  }
  for (const p of f.furniture) {
    ledger.seen(p.kind);
    ledger.drop(p.kind, p.id, p.path, why);
  }
}
var mmPt = (p) => ({ x: mmOf(p.x), y: mmOf(p.y) });
var dist = (a, b) => Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.y - a.y) * (b.y - a.y));
var round3 = (mm2) => {
  const um = mm2 * 1e3;
  return (um < 0 ? -Math.round(-um) : Math.round(um)) / 1e3;
};
function runAt(w2, position) {
  const total = w2.runs[w2.runs.length - 1];
  if (!w2.curved) return round3(position * total);
  const n = w2.points.length - 1;
  const scaled = Math.max(0, Math.min(1, position)) * n;
  const i = Math.min(n - 1, Math.floor(scaled));
  return round3(w2.runs[i] + (scaled - i) * (w2.runs[i + 1] - w2.runs[i]));
}
function dedupeRing(ring) {
  const out = [];
  for (const p of ring) {
    const last = out[out.length - 1];
    if (!last || last.x !== p.x || last.y !== p.y) out.push(p);
  }
  while (out.length > 1 && out[0].x === out[out.length - 1].x && out[0].y === out[out.length - 1].y) out.pop();
  return out;
}
function rectOf2(ring) {
  const pts = ring.filter((p, i) => {
    const a = ring[(i - 1 + ring.length) % ring.length];
    const b = ring[(i + 1) % ring.length];
    return (p.x - a.x) * (b.y - p.y) - (p.y - a.y) * (b.x - p.x) !== 0;
  });
  if (pts.length !== 4) return null;
  for (let i = 0; i < 4; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % 4];
    if (a.x !== b.x && a.y !== b.y) return null;
  }
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
}
function emitFloor(floor, format2, ledger, idc, out, flipName, components) {
  const list = (p) => format2 === "web" ? `floors[].${p}` : p;
  const found = detectFloorRooms(floor.walls);
  const walls = /* @__PURE__ */ new Map();
  for (const w2 of floor.walls) {
    ledger.seen("walls");
    const spans = wallSpans(w2);
    const points = [mmPt(spans[0].start), ...spans.map((s) => mmPt(s.end))];
    const runs = [0];
    for (let i = 1; i < points.length; i++) runs.push(runs[i - 1] + dist(points[i - 1], points[i]));
    if (runs[runs.length - 1] < 1e-3 || dedupeRing(points).length < 2) {
      ledger.drop("walls", w2.id, w2.path, "the wall is 0 long");
      continue;
    }
    const id = idc.take("walls", "w", w2.id);
    const category = found.exterior.has(w2.id) ? "exterior" : "partition";
    const high = Math.max(w2.startHeight, w2.endHeight);
    if (w2.startHeight !== w2.endHeight)
      ledger.field(
        list("walls[].startHeight/endHeight"),
        "a sloped wall: ArchLang walls have one height, so the higher end is kept"
      );
    if (w2.curvePoint)
      ledger.field(list("walls[].curvePoint"), "a curved wall is drawn as OpenPlan3D's own 16 straight facets");
    const h = mmOf(high);
    let heightClause = "";
    if (h > 0 && h <= MAX_HEIGHT_MM) heightClause = ` height ${num(h)}`;
    else ledger.field(list("walls[].height"), "a wall height of 0, or above 100 m, is not one ArchLang can hold");
    out.push(
      `wall id=${id} ${category} thickness ${num(mmOf(w2.thickness))}${heightClause} { ${points.map(pt).join(" ")} }`
    );
    walls.set(w2.id, { id, points, runs, curved: w2.curvePoint !== void 0 });
    ledger.mapped("walls");
  }
  const { byRoom, cancelled } = format2 === "web" ? matchRecords(found, floor.rooms) : { byRoom: [], cancelled: /* @__PURE__ */ new Set() };
  const sectionMatch = format2 === "handoff" ? matchSections(found, floor.sections) : [];
  const sectionOf = /* @__PURE__ */ new Map();
  sectionMatch.forEach((ri, si) => {
    if (ri >= 0 && !sectionOf.has(ri)) sectionOf.set(ri, si);
  });
  const shown = /* @__PURE__ */ new Set();
  let named2 = 0;
  const roomIds = [];
  found.rooms.forEach((room, ri) => {
    chargeSteps(room.polygon.length);
    const ring = dedupeRing(room.polygon.map(mmPt));
    let label = "";
    let use;
    let floorOpening = false;
    let fromId = `room_${ri + 1}`;
    const rec = byRoom[ri];
    if (rec) {
      shown.add(rec);
      label = rec.name;
      fromId = rec.id;
      floorOpening = rec.floorOpening;
      if (rec.use !== void 0) {
        if (own(USE_OF, rec.use) !== void 0) use = own(USE_OF, rec.use);
        else ledger.field(list("rooms[].details.roomType"), `the room type "${rec.use}" has no ArchLang use`);
      }
      if (rec.category === "garage" || rec.category === "utility") use ??= rec.category;
      else if (rec.category === "outdoor")
        ledger.field(list("rooms[].roomType"), "an outdoor room is imported as an indoor room");
    }
    const si = sectionOf.get(ri);
    if (si !== void 0) {
      const s = floor.sections[si];
      shown.add(s);
      label = s.displayName ?? sectionName(s.label);
      if (own(USE_OF, s.label) !== void 0) use = own(USE_OF, s.label);
    }
    const rect = rectOf2(ring);
    if (floorOpening) {
      if (rect) {
        const id2 = idc.take("rooms", "void", fromId);
        out.push(`void id=${id2} at (${num(rect.x)},${num(rect.y)}) size ${num(rect.w)}x${num(rect.h)}`);
        roomIds.push(id2);
        return;
      }
      ledger.field(
        list("rooms[].floorOpening"),
        "a floor opening that is not a rectangle is imported as a room (ArchLang voids are rectangles)"
      );
    }
    const id = idc.take("rooms", "room", fromId);
    roomIds.push(id);
    const shape = rect ? `at (${num(rect.x)},${num(rect.y)}) size ${num(rect.w)}x${num(rect.h)}` : `polygon ${ring.map(pt).join(" ")}`;
    if (label !== "") named2++;
    out.push(`room id=${id} ${shape}${label !== "" ? ` label ${str(label)}` : ""}${use ? ` uses ${use}` : ""}`);
  });
  found.nested.forEach((inner, oi) => {
    if (inner.length === 0) return;
    ledger.notes.push(
      `room ${roomIds[oi]} on floor "${floor.name}" surrounds ${inner.map((i) => roomIds[i]).join(", ")}: OpenPlan3D subtracts it, an ArchLang polygon has no hole, so the two overlap`
    );
  });
  for (const rec of floor.rooms) {
    ledger.seen("rooms");
    if (shown.has(rec)) ledger.mapped("rooms");
    else if (cancelled.has(rec))
      ledger.drop("rooms", rec.id, rec.path, "another record names the same walls, so OpenPlan3D shows neither");
    else ledger.drop("rooms", rec.id, rec.path, "its walls enclose no closed loop, so OpenPlan3D shows no room for it");
  }
  floor.sections.forEach((s) => {
    ledger.seen("sections");
    if (shown.has(s)) ledger.mapped("sections");
    else
      ledger.drop(
        "sections",
        s.displayName ?? s.label,
        s.path,
        "no detected room is left for it to name (OpenPlan3D keeps it as a room with no walls)"
      );
  });
  for (const d of floor.doors) {
    ledger.seen(d.kind);
    const host = walls.get(d.wallId);
    if (!host) {
      ledger.drop(d.kind, d.id, d.path, "its wall was not imported");
      continue;
    }
    const at = runAt(host, d.position);
    const width = mmOf(d.width);
    const head = mmOf(d.height);
    const headClause = head > 0 && head <= MAX_HEIGHT_MM ? ` head ${num(head)}` : "";
    if (headClause === "")
      ledger.field(list(`${d.kind}[].height`), "a door height above 100 m is not one ArchLang can hold");
    if (d.type === "opening") {
      const id2 = idc.take(d.kind, "o", d.id);
      out.push(`opening id=${id2} on ${host.id} at ${num(at)} width ${num(width)}${headClause}`);
      ledger.mapped(d.kind);
      continue;
    }
    const id = idc.take(d.kind, "d", d.id);
    let clauses = "";
    if (d.type === "single") {
      clauses = ` hinge near ${d.swingDirection === "left" ? "end" : "start"} swing ${d.flipSide ? "out" : "in"}`;
    } else if (d.type === "double" || d.type === "french") {
      const toNormal = d.swingDirection === "left" !== d.flipSide;
      clauses = ` swing ${toNormal ? "in" : "out"}`;
      if (d.type === "french")
        ledger.field(
          list("doors[].type"),
          "a French door is drawn as a double door (ArchLang has no glazed hinged kind)"
        );
    } else if (d.type === "pocket") {
      clauses = ` slide ${d.swingDirection === "left" ? "right" : "left"}`;
    } else if (d.type === "bifold") {
      clauses = ` swing ${d.swingDirection === "left" ? "in" : "out"}`;
    } else if (d.type === "garage" && d.flipSide) {
      ledger.field(
        list("doors[].flipSide"),
        "ArchLang puts a garage door's overhead track on the side with floor itself"
      );
    }
    out.push(
      `door id=${id} ${own(DOOR_WORD, d.type) ?? ""}on ${host.id} at ${num(at)} width ${num(width)}${clauses}${headClause}`
    );
    ledger.mapped(d.kind);
  }
  for (const w2 of floor.windows) {
    ledger.seen("windows");
    const host = walls.get(w2.wallId);
    if (!host) {
      ledger.drop("windows", w2.id, w2.path, "its wall was not imported");
      continue;
    }
    const id = idc.take("windows", "win", w2.id);
    if (w2.type === "bay")
      ledger.field(list("windows[].type"), "a bay window is drawn as a plain window (ArchLang has no bay)");
    const sill = mmOf(w2.sillHeight);
    const head = mmOf(w2.sillHeight + w2.height);
    let heights = "";
    if (head <= MAX_HEIGHT_MM && sill < head) heights = ` sill ${num(sill)} head ${num(head)}`;
    else ledger.field(list("windows[].sillHeight/height"), "a window head above 100 m is not one ArchLang can hold");
    out.push(
      `window id=${id} ${own(WINDOW_WORD, w2.type) ?? ""}on ${host.id} at ${num(runAt(host, w2.position))} width ${num(mmOf(w2.width))}${heights}`
    );
    ledger.mapped("windows");
  }
  for (const s of floor.stairs) {
    ledger.seen("stairs");
    const q = quarterOfDegrees(s.rotation);
    if (s.stairType !== "straight") {
      ledger.drop("stairs", s.id, s.path, `its type is ${s.stairType}, and only straight flights are imported`);
      continue;
    }
    if (q === null) {
      ledger.drop(
        "stairs",
        s.id,
        s.path,
        "turned by a fraction of a quarter turn; ArchLang stairs run along the page's axes"
      );
      continue;
    }
    const w2 = mmOf(s.width);
    const d = mmOf(s.depth);
    const across = q === 90 || q === 270;
    const W = across ? d : w2;
    const H = across ? w2 : d;
    if (across ? !(d > w2) : !(d >= w2)) {
      ledger.drop(
        "stairs",
        s.id,
        s.path,
        "it climbs along its shorter side, and an ArchLang flight runs along the longer one"
      );
      continue;
    }
    const x = round3(mmOf(s.position.x) - W / 2);
    const y = round3(mmOf(s.position.y) - H / 2);
    const id = idc.take("stairs", "stair", s.id);
    ledger.field(list("stairs[].riserCount"), "ArchLang chooses the risers from the storey height and the run");
    if (q === 0 || q === 270) {
      out.push(`stair id=${id} at (${num(x)},${num(y)}) size ${num(W)}x${num(H)} dir ${s.direction}`);
    } else {
      const comp = flipName();
      components.push(
        `  component ${comp}() {`,
        `    stair id=s at (0,0) size ${num(W)}x${num(H)} dir ${s.direction}`,
        "  }"
      );
      out.push(
        q === 180 ? `place ${comp}() as ${id} at (${num(x)},${num(round3(y + H))}) mirror y` : `place ${comp}() as ${id} at (${num(round3(x + W))},${num(y)}) mirror x`
      );
    }
    ledger.mapped("stairs");
  }
  for (const c of floor.columns) {
    ledger.seen("columns");
    if (c.shape === "round") {
      ledger.drop("columns", c.id, c.path, "a round column (ArchLang columns are rectangles)");
      continue;
    }
    if (quarterOfDegrees(c.rotation) === null) {
      ledger.drop("columns", c.id, c.path, "turned off the page's axes (ArchLang columns are axis-aligned)");
      continue;
    }
    const side = mmOf(c.diameter);
    const id = idc.take("columns", "col", c.id);
    out.push(
      `column id=${id} at (${num(round3(mmOf(c.position.x) - side / 2))},${num(round3(mmOf(c.position.y) - side / 2))}) size ${num(side)}x${num(side)}`
    );
    ledger.mapped("columns");
  }
  for (const p of floor.furniture) {
    ledger.seen(p.kind);
    if (p.catalogId === null) {
      ledger.drop(p.kind, p.id, p.path, `the category "${p.category}" is no OpenPlan3D catalogue item`);
      continue;
    }
    const family = own(OPENPLAN3D_TO_FAMILY, p.catalogId);
    if (family === void 0) {
      ledger.drop(p.kind, p.id, p.path, `"${p.category}" has no ArchLang fixture family`);
      continue;
    }
    if (p.quarter === null) {
      ledger.drop(
        p.kind,
        p.id,
        p.path,
        "turned by a fraction of a quarter turn; ArchLang turns furniture by quarter turns"
      );
      continue;
    }
    const size = own(OPENPLAN3D_CATALOG_SIZES, p.catalogId);
    const w2 = mmOf((p.width ?? size[0]) * Math.abs(p.scaleX));
    const d = mmOf((p.depth ?? size[1]) * Math.abs(p.scaleY));
    if (!(w2 > 0 && d > 0)) {
      ledger.drop(p.kind, p.id, p.path, "a scale of 0 leaves it no footprint");
      continue;
    }
    let rot = p.quarter;
    let mirror = p.scaleX < 0;
    if (p.scaleY < 0) {
      rot = (rot + 180) % 360;
      mirror = !mirror;
    }
    const across = rot === 90 || rot === 270;
    const W = across ? d : w2;
    const H = across ? w2 : d;
    const id = idc.take(p.kind, "f", p.id);
    out.push(
      `furniture id=${id} ${family} at (${num(round3(mmOf(p.position.x) - W / 2))},${num(round3(mmOf(p.position.y) - H / 2))}) size ${num(W)}x${num(H)}${rot !== 0 ? ` rotate ${rot}` : ""}${mirror ? " mirror" : ""}`
    );
    ledger.mapped(p.kind);
  }
  return { detected: roomIds.length, named: named2 };
}

// src/intent-concepts.ts
var SYNONYMS_VERSION = 1;
var CONCEPTS = Object.freeze({
  bathroom: {
    labels: [
      "bathroom",
      "bath",
      "wc",
      "toilet",
      "shower room",
      "wet room",
      "washroom",
      "cloakroom",
      "lavatory",
      "restroom",
      "ensuite",
      "en suite"
    ],
    roomTypes: ["Bathroom"],
    uses: ["bath", "wc"]
  },
  bedroom: {
    labels: ["bedroom", "bed room"],
    roomTypes: ["MasterRoom", "SecondRoom", "ChildRoom", "GuestRoom"],
    uses: ["bedroom"]
  },
  "consulting-room": {
    labels: ["consulting room", "consult", "treatment room", "exam room", "room"]
  },
  corridor: {
    labels: ["corridor", "hall", "hallway", "passage", "circulation"],
    roomTypes: ["Entrance"]
  },
  dining: {
    labels: ["dining", "dining room", "dining area"],
    roomTypes: ["DiningRoom"]
  },
  hall: {
    labels: [
      "hall",
      "hallway",
      "entry",
      "entrance",
      "entrance hall",
      "foyer",
      "vestibule",
      "corridor",
      "passage",
      "landing"
    ],
    roomTypes: ["Entrance"],
    uses: ["hall"]
  },
  kitchen: {
    labels: ["kitchen", "kitchenette", "galley"],
    roomTypes: ["Kitchen"],
    uses: ["kitchen"]
  },
  kitchenette: {
    labels: ["kitchenette", "kitchen", "tea point", "pantry"],
    roomTypes: ["Kitchen"]
  },
  "living-room": {
    labels: [
      "living room",
      "living",
      "lounge",
      "sitting room",
      "living area",
      "family room",
      "living dining",
      "kitchen living"
    ],
    roomTypes: ["LivingRoom"],
    uses: ["living"]
  },
  "main-bathroom": {
    labels: ["main bathroom", "family bathroom", "bathroom 1", "bathroom", "master bath"],
    roomTypes: ["Bathroom"]
  },
  "master-bedroom": {
    labels: ["master bedroom", "main bedroom", "primary bedroom", "principal bedroom", "bedroom 1", "master suite"],
    roomTypes: ["MasterRoom"]
  },
  "meeting-room": {
    labels: ["meeting room", "meeting", "conference room", "boardroom"]
  },
  "open-office": {
    labels: ["open office", "open plan", "open work area", "work area", "workspace", "open area", "office"],
    uses: ["office"]
  },
  "private-office": {
    labels: ["office", "private office"]
  },
  reception: {
    labels: ["reception", "lobby", "waiting area", "front desk"]
  },
  "studio-room": {
    labels: ["studio", "studio room", "living", "main room", "living space", "bedsit"],
    roomTypes: ["LivingRoom"]
  },
  study: {
    labels: ["study", "office", "home office", "den", "workroom"],
    roomTypes: ["StudyRoom"],
    uses: ["office"]
  },
  suite: {
    labels: ["suite", "demised suite", "tenant suite", "office suite", "unit"]
  },
  "tea-point": {
    labels: ["tea point", "teapoint", "kitchenette", "pantry", "break area", "breakout", "tea"],
    uses: ["kitchen"]
  },
  unit: {
    labels: ["unit", "studio", "apartment", "flat"]
  },
  utility: {
    labels: ["utility", "utility room", "laundry"],
    roomTypes: ["Storage"]
  },
  wc: {
    labels: ["wc", "toilet", "restroom", "lavatory", "cloakroom", "washroom", "bathroom"],
    roomTypes: ["Bathroom"]
  },
  "wet-room": {
    labels: ["wet room", "wetroom", "shower room", "accessible bathroom", "bathroom"],
    roomTypes: ["Bathroom"]
  }
});
function roomMatchesConcept(concept, room) {
  const label = room.label ?? "";
  if (concept.labels.some((syn) => synonymMatchesLabel(syn, label))) return true;
  if (concept.roomTypes?.includes(room.room_type)) return true;
  if (concept.uses && room.uses.some((u) => concept.uses.includes(u))) return true;
  return false;
}
function isKnownConcept(concept) {
  return Object.hasOwn(CONCEPTS, concept);
}
function roomsMatchingConcept(concept, rooms) {
  const c = CONCEPTS[concept];
  if (c) return rooms.filter((r) => roomMatchesConcept(c, r));
  const norm = normalizeLabel(concept);
  const lower = concept.toLowerCase();
  return rooms.filter((r) => {
    if (normalizeLabel(r.id) === norm) return true;
    if (synonymMatchesLabel(concept, r.label ?? "")) return true;
    if (r.uses.includes(concept)) return true;
    if (r.room_type.toLowerCase() === lower) return true;
    return false;
  });
}
var CIRCULATION_CONCEPTS = ["hall", "corridor"];
function isCirculationRoom(room) {
  if (room.room_type === "Entrance") return true;
  if (room.uses.includes("hall")) return true;
  const label = room.label ?? "";
  return CIRCULATION_CONCEPTS.some((key) => CONCEPTS[key]?.labels.some((syn) => synonymMatchesLabel(syn, label)));
}

// src/intent-feasibility.ts
var round2 = (n) => Math.round(n * 100) / 100;
var slackM2 = (rooms) => (rooms + 1) * 5e-3;
var exceeds = (demand, rooms, cap) => demand - cap > slackM2(rooms);
function conceptsMayOverlap(a, b) {
  const ca = CONCEPTS[a];
  const cb = CONCEPTS[b];
  if (ca === void 0 || cb === void 0) return true;
  if (ca.roomTypes?.some((t) => cb.roomTypes?.includes(t))) return true;
  if (ca.uses?.some((u) => cb.uses?.includes(u))) return true;
  return ca.labels.some((x) => cb.labels.some((y) => synonymMatchesLabel(x, y) || synonymMatchesLabel(y, x)));
}
var sortUnique = (ids) => [...new Set(ids)].sort();
function proveInfeasible(requirements) {
  const proofs = [];
  const areaFloors = requirements.filter((r) => r.kind === "room-area" && r.op === "at-least");
  const areaCeils = requirements.filter((r) => r.kind === "room-area" && r.op === "at-most");
  const counts = requirements.filter((r) => r.kind === "room-count");
  let cap;
  for (const r of requirements) {
    if (r.kind === "total-area" && r.op === "at-most" && (cap === void 0 || cap.kind === "total-area" && r.m2 < cap.m2))
      cap = r;
  }
  if (cap !== void 0 && cap.kind === "total-area") {
    const byConcept = /* @__PURE__ */ new Map();
    for (const r of areaFloors) {
      if (r.kind !== "room-area" || r.concept === void 0) continue;
      const cur = byConcept.get(r.concept);
      if (cur === void 0 || r.m2 > cur.m2) byConcept.set(r.concept, r);
    }
    const names = [...byConcept.keys()];
    const parent = names.map((_, i) => i);
    const find = (i) => {
      let r = i;
      while (parent[r] !== r) r = parent[r];
      return r;
    };
    for (let i = 0; i < names.length; i++)
      for (let j = i + 1; j < names.length; j++)
        if (conceptsMayOverlap(names[i], names[j])) parent[find(j)] = find(i);
    const best = /* @__PURE__ */ new Map();
    names.forEach((concept, i) => {
      const floor = byConcept.get(concept);
      const c = counts.find((x) => x.kind === "room-count" && x.concept === concept);
      const n = c !== void 0 && c.kind === "room-count" ? c.exact : 1;
      const demand = floor.m2 * n;
      const root = find(i);
      const cur = best.get(root);
      if (cur === void 0 || demand > cur.demand) {
        const ids = c !== void 0 ? [floor.id, c.id] : [floor.id];
        best.set(root, { demand, ids, term: { ids, concept, rooms: n, m2: floor.m2 } });
      }
    });
    let specific = 0;
    let specificRooms = 0;
    const specificIds = [];
    const terms = [];
    for (const { demand, ids, term } of best.values()) {
      specific += demand;
      specificRooms += term.rooms;
      specificIds.push(...ids);
      terms.push(term);
    }
    if (specificIds.length > 0 && exceeds(specific, specificRooms, cap.m2)) {
      proofs.push({
        rule: "capacity",
        conflicts: sortUnique([...specificIds, cap.id]),
        reason: `the stated per-room minima demand ${round2(specific)} m\xB2 of floor, above the stated ceiling of ${cap.m2} m\xB2`,
        demand: { terms, m2: specific, ceiling: { id: cap.id, m2: cap.m2 } }
      });
    }
    const planCount = counts.find((x) => x.kind === "room-count" && x.concept === void 0);
    let widest;
    for (const r of areaFloors) {
      if (r.kind !== "room-area" || r.concept !== void 0) continue;
      if (widest === void 0 || r.m2 > widest.m2) widest = r;
    }
    if (widest !== void 0) {
      const n = planCount !== void 0 && planCount.kind === "room-count" ? planCount.exact : 1;
      const wide = widest.m2 * n;
      const ids = [widest.id, ...planCount !== void 0 ? [planCount.id] : []];
      if (exceeds(wide, n, cap.m2)) {
        proofs.push({
          rule: "capacity",
          conflicts: sortUnique([...ids, cap.id]),
          reason: `every room being at least its stated minimum demands ${round2(wide)} m\xB2 of floor, above the stated ceiling of ${cap.m2} m\xB2`,
          demand: { terms: [{ ids, rooms: n, m2: widest.m2 }], m2: wide, ceiling: { id: cap.id, m2: cap.m2 } }
        });
      } else {
        const need = /* @__PURE__ */ new Map();
        for (const r of requirements) {
          const concept = "concept" in r ? r.concept : void 0;
          if (concept === void 0) continue;
          const rooms2 = r.kind === "room-count" ? r.exact : r.kind === "room-area" && r.op === "at-least" ? 1 : 0;
          const cur = need.get(concept);
          if (rooms2 > 0 && (cur === void 0 || rooms2 > cur.rooms)) need.set(concept, { rooms: rooms2, id: r.id });
        }
        const keys = [...need.keys()];
        const up = keys.map((_, i) => i);
        const root = (i) => {
          let r = i;
          while (up[r] !== r) r = up[r];
          return r;
        };
        for (let i = 0; i < keys.length; i++)
          for (let j = i + 1; j < keys.length; j++) if (conceptsMayOverlap(keys[i], keys[j])) up[root(j)] = root(i);
        const group = /* @__PURE__ */ new Map();
        keys.forEach((k, i) => {
          const x = need.get(k);
          const cur = group.get(root(i));
          if (cur === void 0 || x.rooms > cur.rooms) group.set(root(i), x);
        });
        let rooms = 0;
        const counted = [];
        for (const g of group.values()) {
          rooms += g.rooms;
          counted.push(g.id);
        }
        const conceptWide = widest.m2 * rooms;
        if (rooms > n && exceeds(conceptWide, rooms, cap.m2)) {
          const cIds = [widest.id, ...counted];
          proofs.push({
            rule: "capacity",
            conflicts: sortUnique([...cIds, cap.id]),
            reason: `every room being at least its stated minimum, over the ${rooms} rooms the stated counts require, demands ${round2(conceptWide)} m\xB2 of floor, above the stated ceiling of ${cap.m2} m\xB2`,
            demand: {
              terms: [{ ids: cIds, rooms, m2: widest.m2 }],
              m2: conceptWide,
              ceiling: { id: cap.id, m2: cap.m2 }
            }
          });
        }
      }
    }
  }
  for (const lo of areaFloors) {
    if (lo.kind !== "room-area") continue;
    for (const hi of areaCeils) {
      if (hi.kind !== "room-area") continue;
      const overlaps = hi.concept === void 0 || lo.concept === void 0 || hi.concept === lo.concept;
      if (overlaps && lo.m2 > hi.m2) {
        proofs.push({
          rule: "contradiction",
          conflicts: sortUnique([lo.id, hi.id]),
          reason: `a floor of ${lo.m2} m\xB2 sits above a ceiling of ${hi.m2} m\xB2 on the same room(s)`,
          bounds: { floor: { id: lo.id, m2: lo.m2 }, ceiling: { id: hi.id, m2: hi.m2 } }
        });
      }
    }
  }
  const totalFloor = requirements.find((r) => r.kind === "total-area" && r.op === "at-least");
  if (totalFloor !== void 0 && cap !== void 0 && totalFloor.kind === "total-area" && cap.kind === "total-area") {
    if (totalFloor.m2 > cap.m2) {
      proofs.push({
        rule: "contradiction",
        conflicts: sortUnique([totalFloor.id, cap.id]),
        reason: `a total-area floor of ${totalFloor.m2} m\xB2 sits above a ceiling of ${cap.m2} m\xB2`,
        bounds: { floor: { id: totalFloor.id, m2: totalFloor.m2 }, ceiling: { id: cap.id, m2: cap.m2 } }
      });
    }
  }
  return proofs;
}
function intentRequirements(intent) {
  const stated = (n) => Number.isFinite(n) && n >= 0;
  const out = [];
  const entries = intent.roomsInclude ?? [];
  const named2 = /* @__PURE__ */ new Map();
  for (const inc of entries) named2.set(inc.concept, (named2.get(inc.concept) ?? 0) + 1);
  entries.forEach((inc, i) => {
    const min = inc.count?.min ?? 1;
    if (!stated(min) || min === 0) return;
    const path = `/roomsInclude/${i}`;
    const unique = named2.get(inc.concept) === 1;
    const band2 = inc.areaM2;
    if (band2?.min !== void 0 && stated(band2.min))
      out.push({
        id: `${path}/areaM2`,
        kind: "room-area",
        concept: inc.concept,
        op: "at-least",
        m2: band2.min,
        quote: band2.source
      });
    if (band2?.max !== void 0 && stated(band2.max) && unique)
      out.push({
        id: `${path}/areaM2`,
        kind: "room-area",
        concept: inc.concept,
        op: "at-most",
        m2: band2.max,
        quote: band2.source
      });
    if (inc.count?.min !== void 0 && min > 1 && unique)
      out.push({ id: `${path}/count`, kind: "room-count", concept: inc.concept, exact: min, quote: `${path}/count` });
  });
  const total = intent.totalAreaM2;
  if (total?.max !== void 0 && stated(total.max))
    out.push({ id: "/totalAreaM2", kind: "total-area", op: "at-most", m2: total.max, quote: total.source });
  if (total?.min !== void 0 && stated(total.min))
    out.push({ id: "/totalAreaM2", kind: "total-area", op: "at-least", m2: total.min, quote: total.source });
  return out;
}

// src/intent.ts
var INF = Number.POSITIVE_INFINITY;
function isSymbolicFacing(f) {
  return SYMBOLIC_FACINGS.includes(f);
}
function facingLetter(f, site) {
  if (!isSymbolicFacing(f)) return f;
  return site ? site[f] : null;
}
var CIRCULATION_CONCEPTS2 = /* @__PURE__ */ new Set(["hall", "corridor"]);
function compileWithPaths(e2) {
  const predicates = [];
  const paths = [];
  const push = (p, path) => {
    predicates.push(p);
    paths.push(path);
  };
  if (e2.rooms !== void 0) {
    let expectedCirc = 0;
    for (const inc of e2.roomsInclude ?? []) {
      if (CIRCULATION_CONCEPTS2.has(inc.concept)) expectedCirc += inc.count?.min ?? 1;
    }
    push({ kind: "room-count", exact: e2.rooms, expectedCirc, gate: true }, "/rooms");
  }
  (e2.roomsInclude ?? []).forEach((inc, i) => {
    const min = inc.count?.min ?? 1;
    push(
      {
        kind: "room-exists",
        concept: inc.concept,
        min,
        ...inc.count?.max !== void 0 ? { max: inc.count.max } : {},
        gate: true
      },
      `/roomsInclude/${i}`
    );
    if (inc.areaM2) {
      push(
        {
          kind: "room-area",
          concept: inc.concept,
          min,
          ...inc.areaM2.min !== void 0 ? { minM2: inc.areaM2.min } : {},
          ...inc.areaM2.max !== void 0 ? { maxM2: inc.areaM2.max } : {},
          source: inc.areaM2.source,
          gate: true
        },
        `/roomsInclude/${i}/areaM2`
      );
    }
    if (inc.windows) {
      push(
        {
          kind: "room-windows",
          concept: inc.concept,
          min: inc.windows.min ?? 1,
          ...inc.windows.max !== void 0 ? { max: inc.windows.max } : {},
          ...inc.windows.facing !== void 0 ? { facing: inc.windows.facing } : {},
          gate: true
        },
        `/roomsInclude/${i}/windows`
      );
    }
  });
  if (e2.totalAreaM2) {
    push(
      {
        kind: "total-area",
        minM2: e2.totalAreaM2.min ?? 0,
        maxM2: e2.totalAreaM2.max ?? INF,
        source: e2.totalAreaM2.source,
        gate: true
      },
      "/totalAreaM2"
    );
  }
  if (e2.grossInternalAreaM2) {
    push(
      {
        kind: "gross-area",
        minM2: e2.grossInternalAreaM2.min ?? 0,
        maxM2: e2.grossInternalAreaM2.max ?? INF,
        source: e2.grossInternalAreaM2.source,
        gate: true
      },
      "/grossInternalAreaM2"
    );
  }
  (e2.roomDimensions ?? []).forEach((d, i) => {
    const path = `/roomDimensions/${i}`;
    for (const [axis, b] of [
      ["width", d.widthMm],
      ["depth", d.depthMm]
    ]) {
      if (!b) continue;
      push(
        {
          kind: "room-dimension",
          room: d.room,
          axis,
          ...b.min !== void 0 ? { minMm: b.min } : {},
          ...b.max !== void 0 ? { maxMm: b.max } : {},
          source: b.source,
          gate: true
        },
        `${path}/${axis}Mm`
      );
    }
    if (d.sizeMm) {
      push(
        {
          kind: "room-size",
          room: d.room,
          w: d.sizeMm.w,
          h: d.sizeMm.h,
          toleranceMm: d.sizeMm.tolerance ?? 0,
          source: d.sizeMm.source,
          gate: true
        },
        `${path}/sizeMm`
      );
    }
  });
  if (e2.adjacency) {
    for (const [a, bs] of Object.entries(e2.adjacency.requiredEdges)) {
      for (const b of bs) push({ kind: "adjacent", a, b, source: e2.adjacency.source, gate: false }, "/adjacency");
    }
  }
  if (e2.reachable) push({ kind: "reachable", gate: false }, "/reachable");
  return { predicates, paths };
}
function compileIntent(intent) {
  return compileWithPaths(intent).predicates;
}
var band = (lo, hi) => `[${lo}, ${hi === INF ? "\u221E" : hi}]`;
var storeysOf = (summary) => summary.levels?.length ? summary.levels : [summary];
var allRooms = (summary) => storeysOf(summary).flatMap((s) => s.rooms);
function totalFloorArea(summary) {
  const storeys = storeysOf(summary);
  if (storeys.length === 1) return storeys[0].totals.floor_area_m2;
  return r2(storeys.reduce((n, s) => n + s.totals.floor_area_m2, 0));
}
function ringAreaMm2(ring) {
  let s = 0;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % ring.length];
    s += a.x * b.y - b.x * a.y;
  }
  return Math.abs(s) / 2;
}
function arcRingAreaMm2(r) {
  const ring = r.floor_polygon;
  let s = 0;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % ring.length];
    s += a.x * b.y - b.x * a.y;
  }
  let bulge = 0;
  for (const a of r.floor_arcs ?? []) bulge += a.r * a.r * (a.sweep - Math.sin(a.sweep)) / 2;
  return Math.abs(s / 2 + bulge);
}
function exactRoomMm2(r) {
  const c = r.floor_circle;
  const mm2 = c ? Math.PI * c.r * c.r : r.floor_arcs ? arcRingAreaMm2(r) : ringAreaMm2(r.floor_polygon);
  return r2(Math.round(mm2) / 1e6) === r.area_m2 ? mm2 : void 0;
}
function exactRoomArea(r) {
  const mm2 = exactRoomMm2(r);
  return mm2 === void 0 ? r.area_m2 : Math.round(mm2) / 1e6;
}
function exactTotalFloorArea(summary) {
  let mm2 = 0;
  for (const s of storeysOf(summary)) {
    if (r2(s.rooms.reduce((n, r) => n + r.area_m2, 0)) !== s.totals.floor_area_m2) return totalFloorArea(summary);
    for (const r of s.rooms) {
      const x = exactRoomMm2(r);
      if (x === void 0) return totalFloorArea(summary);
      mm2 += x;
    }
  }
  return Math.round(mm2) / 1e6;
}
function conceptsAdjacent(a, b, summary) {
  return storeysOf(summary).some((storey) => {
    const as = roomsMatchingConcept(a, storey.rooms);
    const bs = roomsMatchingConcept(b, storey.rooms);
    for (const ra of as) {
      const nbrs = storey.input_graph[ra.id] ?? [];
      for (const rb of bs) {
        if (ra.id === rb.id) continue;
        if (nbrs.includes(rb.id)) return true;
        if ((storey.input_graph[rb.id] ?? []).includes(ra.id)) return true;
      }
    }
    return false;
  });
}
function checkOne(p, summary) {
  switch (p.kind) {
    case "room-count": {
      const got = storeysOf(summary).reduce((n, s) => n + s.totals.rooms, 0);
      const exactMatch = got === p.exact;
      let pass = exactMatch;
      let note = "";
      const surplus = got - p.exact;
      if (surplus >= 1 && surplus <= storeysOf(summary).length) {
        const planCirc = allRooms(summary).filter(isCirculationRoom).length;
        if (planCirc >= p.expectedCirc + surplus) {
          pass = true;
          note = surplus === 1 ? " (surplus is a circulation room \u2014 policy B)" : ` (surplus is ${surplus} circulation rooms \u2014 policy B)`;
        } else {
          note = " (surplus is not a circulation room)";
        }
      }
      const score = exactMatch ? 1 : pass || Math.abs(surplus) <= 1 ? 0.5 : 0;
      return { predicate: p, pass, detail: `rooms: expected ${p.exact}, got ${got}${note}`, score };
    }
    case "total-area": {
      const a = totalFloorArea(summary);
      const exact = exactTotalFloorArea(summary);
      const pass = exact >= p.minM2 && exact <= p.maxM2;
      const shown = (a >= p.minM2 && a <= p.maxM2) !== pass ? exact : a;
      const detail = pass ? `area: total ${shown} m\xB2 within ${band(p.minM2, p.maxM2)}` : `area: total ${shown} m\xB2 outside ${band(p.minM2, p.maxM2)} (${p.source})`;
      return { predicate: p, pass, detail };
    }
    case "adjacent": {
      const pass = conceptsAdjacent(p.a, p.b, summary);
      const detail = pass ? `adjacency: "${p.a}" \u2194 "${p.b}" connected` : `adjacency: "${p.a}" not connected to "${p.b}" (${p.source})`;
      return { predicate: p, pass, detail };
    }
    case "reachable": {
      const unreachable = summary.access.rooms.filter((r) => !r.reachable).map((r) => r.id);
      const reachableLevels = new Set(summary.vertical?.reachable_levels ?? []);
      const cutOff = summary.access.hasEntrance ? (summary.levels ?? []).filter((l) => !reachableLevels.has(l.level) && !l.access.hasEntrance).map((l) => l.level) : [];
      const upstairs = summary.access.hasEntrance ? (summary.levels ?? []).slice(1).flatMap((l) => {
        if (cutOff.includes(l.level)) return [];
        const ids = l.access.rooms.filter((r) => !r.reachable).map((r) => r.id);
        return ids.length > 0 ? [`unreachable on level ${l.level}: ${ids.join(", ")}`] : [];
      }) : [];
      const pass = summary.access.hasEntrance && unreachable.length === 0 && upstairs.length === 0 && cutOff.length === 0;
      const causes = !summary.access.hasEntrance ? ["no modeled entrance"] : unreachable.length > 0 ? [`unreachable: ${unreachable.join(", ")}`] : [];
      causes.push(...upstairs);
      if (cutOff.length > 0) {
        causes.push(
          `no way into storey(s): ${cutOff.join(", ")} (no exterior door and no live shaft \u2014 a shaft counts only from a room you can reach)`
        );
      }
      const detail = pass ? `reachable: all ${summary.access.rooms.length} room(s) reachable` : `reachable: ${causes.join("; ")}`;
      return { predicate: p, pass, detail };
    }
  }
}
function assignRooms(preds, summary) {
  const rooms = allRooms(summary);
  const idx = new Map(rooms.map((r, i) => [r, i]));
  const exists = [];
  preds.forEach((p, pi) => {
    if (p.kind !== "room-exists") return;
    const matches = roomsMatchingConcept(p.concept, rooms).map((r) => idx.get(r)).filter((i) => i !== void 0);
    exists.push({ pi, min: p.min, matches });
  });
  const firstOwner = new Array(rooms.length).fill(-1);
  exists.forEach((e2, k) => {
    for (const ri of e2.matches) if (firstOwner[ri] === -1) firstOwner[ri] = k;
  });
  const prefs = exists.map((e2, k) => [
    ...e2.matches.filter((ri) => firstOwner[ri] === k),
    ...e2.matches.filter((ri) => firstOwner[ri] !== k)
  ]);
  const slotOwner = [];
  exists.forEach((e2, k) => {
    for (let n = 0; n < e2.min; n++) slotOwner.push(k);
  });
  const roomSlot = new Array(rooms.length).fill(-1);
  const tryAugment = (slot, seen) => {
    const cands = prefs[slotOwner[slot]];
    for (const ri of cands) {
      if (!seen[ri] && roomSlot[ri] === -1) {
        roomSlot[ri] = slot;
        return true;
      }
    }
    for (const ri of cands) {
      if (seen[ri]) continue;
      seen[ri] = true;
      const held = roomSlot[ri];
      if (held === -1 || tryAugment(held, seen)) {
        roomSlot[ri] = slot;
        return true;
      }
    }
    return false;
  };
  for (let slot = 0; slot < slotOwner.length; slot++) {
    tryAugment(slot, new Array(rooms.length).fill(false));
  }
  const claimant = rooms.map((_, ri) => {
    const slot = roomSlot[ri];
    return slot !== -1 ? slotOwner[slot] : firstOwner[ri];
  });
  const claims = /* @__PURE__ */ new Map();
  exists.forEach((e2, k) => {
    claims.set(
      e2.pi,
      e2.matches.filter((ri) => claimant[ri] === k).map((ri) => rooms[ri])
    );
  });
  return claims;
}
function checkRoomExists(p, assigned, claims) {
  claims.set(p.concept, assigned);
  const n = assigned.length;
  const pass = n >= p.min && (p.max === void 0 || n <= p.max);
  const want = p.max !== void 0 ? `${p.min}\u2013${p.max}` : `${p.min}`;
  const detail = pass ? `label: concept "${p.concept}" ok (found ${n})` : `label: no room matching concept "${p.concept}" (needed ${want}, found ${n})`;
  return { predicate: p, pass, detail };
}
function checkRoomArea(p, summary, claims) {
  const lo = p.minM2 ?? 0;
  const hi = p.maxM2 ?? INF;
  const assigned = claims.get(p.concept) ?? roomsMatchingConcept(p.concept, allRooms(summary));
  const within = assigned.filter((r) => {
    const a = exactRoomArea(r);
    return a >= lo && a <= hi;
  }).length;
  const pass = within >= p.min;
  const detail = pass ? `area: concept "${p.concept}" ok (${within} within ${band(lo, hi)} m\xB2)` : `area: only ${within} room(s) matching "${p.concept}" within ${band(lo, hi)} m\xB2 (needed ${p.min}) (${p.source})`;
  return { predicate: p, pass, detail };
}
function checkRoomWindows(p, summary, claims, siteWithoutStreet) {
  const assigned = new Set(claims.get(p.concept) ?? roomsMatchingConcept(p.concept, allRooms(summary)));
  const letter = p.facing === void 0 ? void 0 : facingLetter(p.facing, summary.site);
  if (letter === null && siteWithoutStreet) {
    return {
      predicate: p,
      pass: false,
      detail: `windows: facing "${p.facing}" needs a \`street\` in the plan's \`site\` block \u2014 the site names none, so the direction has no value`,
      siteWithoutStreet: true
    };
  }
  if (letter === null) {
    return {
      predicate: p,
      pass: false,
      detail: `windows: facing "${p.facing}" needs a \`site\` block \u2014 the plan declares none, so the direction has no value`
    };
  }
  const count = storeysOf(summary).reduce((n, storey) => {
    const ids = new Set(storey.rooms.filter((r) => assigned.has(r)).map((r) => r.id));
    return n + storey.windows.filter(
      (w2) => w2.room !== null && ids.has(w2.room) && (letter === void 0 || w2.facing === letter)
    ).length;
  }, 0);
  const pass = count >= p.min && (p.max === void 0 || count <= p.max);
  const want = p.max !== void 0 ? `${p.min}\u2013${p.max}` : `${p.min}`;
  const facing = p.facing === void 0 ? "" : p.facing === letter ? ` facing ${letter}` : ` facing ${p.facing} (${letter})`;
  const detail = pass ? `windows: concept "${p.concept}" ok (found ${count}${facing})` : `windows: only ${count} window(s)${facing} in room(s) matching "${p.concept}" (needed ${want})`;
  return { predicate: p, pass, detail };
}
var UNMEASURED_TEXT = {
  "room-not-found": "no room on any storey has that id or label",
  "room-ambiguous": "more than one room has that id or label (bind it by an id no other room shares)",
  "room-not-rectangular": "the room is not a rectangle, so it has no single width or depth",
  "plan-unresolved": "the plan did not resolve",
  "no-closed-exterior-ring": "the plan has no closed exterior wall ring",
  "exterior-ring-subdivided": "an exterior wall divides the shell, so which side is the building is not stated",
  "nested-exterior-rings": "something is enclosed inside a courtyard ring",
  "too-much-work": "the measurement is over its counted cap",
  inconsistent: "the shell's joinery gave an inconsistent figure"
};
var bandResidual = (v, lo, hi) => v < lo ? v - lo : v > hi ? v - hi : 0;
var r2 = (n) => Math.round(n * 100) / 100;
var signedText = (n) => n > 0 ? `+${fmt2(n)}` : n < 0 ? `\u2212${fmt2(-n)}` : "0";
function rectOfRoom(r) {
  if (r.floor_circle || r.floor_arcs) return null;
  const ring = r.floor_polygon;
  if (ring.length !== 4) return null;
  for (let k = 0; k < 4; k++) {
    const a = ring[k];
    const b = ring[(k + 1) % 4];
    if (a.x !== b.x && a.y !== b.y) return null;
  }
  const xs = ring.map((p) => p.x);
  const ys = ring.map((p) => p.y);
  const w2 = Math.max(...xs) - Math.min(...xs);
  const h = Math.max(...ys) - Math.min(...ys);
  return w2 > 0 && h > 0 ? { w: w2, h } : null;
}
function storeyRooms(summary) {
  const levels = summary.levels ?? [];
  if (levels.length === 0) return summary.rooms.map((room) => ({ room }));
  const multi = levels.length > 1;
  return levels.flatMap((l) => l.rooms.map((room) => multi ? { room, level: l.level } : { room }));
}
function roomNames(rooms) {
  const out = /* @__PURE__ */ new Map();
  const byLevel = /* @__PURE__ */ new Map();
  for (const r of rooms) byLevel.set(r.level, [...byLevel.get(r.level) ?? [], r]);
  for (const [level, group] of byLevel) {
    const list = group.map(({ room: r }) => ({
      id: r.id,
      ...r.label !== void 0 ? { label: r.label } : {},
      uses: r.uses,
      point: r.floor_circle ? { x: r.floor_circle.cx, y: r.floor_circle.cy } : r.floor_arcs ? polygonLabelPoint(ringWithArcs(r.floor_polygon, r.floor_arcs)) : r.floor_polygon.length >= 3 ? polygonLabelPoint(r.floor_polygon) : { x: r.bbox.x + r.bbox.w / 2, y: r.bbox.y + r.bbox.h / 2 },
      bounds: { x0: r.bbox.x, y0: r.bbox.y, x1: r.bbox.x + r.bbox.w, y1: r.bbox.y + r.bbox.h },
      size: sizeWords(rectOfRoom(r), r.area_m2 * 1e6)
    }));
    const naming = makeNaming(list, level);
    const where = level !== void 0 ? ` on level ${level}` : "";
    for (const [i, { room: r }] of group.entries())
      out.set(r, r.label !== void 0 ? `"${r.label}"${where}` : naming.phrase(list[i]));
  }
  return out;
}
function boundRoom(sel, summary, index) {
  if (!summary.ok) return { reason: "plan-unresolved" };
  const hits = index.rooms().filter(({ room: r }) => r.id === sel || r.label === sel);
  if (hits.length === 0) return { reason: "room-not-found" };
  if (hits.length > 1) return { reason: "room-ambiguous" };
  const at = hits[0];
  return { at, rect: rectOfRoom(at.room) };
}
function unmeasured(p, what, unit, reason, level) {
  const where = level !== void 0 ? `level ${level}: ` : "";
  return {
    predicate: p,
    pass: false,
    detail: `${p.kind === "gross-area" ? "area" : "size"}: cannot measure ${what}: ${where}${UNMEASURED_TEXT[reason]}`,
    measure: { what, unit, reason, ...level !== void 0 ? { level } : {} }
  };
}
function checkGrossArea(p, summary) {
  const storeys = summary.levels?.length ?? 0;
  const what = storeys > 1 ? `gross internal area over ${storeys} storeys` : "gross internal area";
  if (!summary.ok) return unmeasured(p, what, "m2", "plan-unresolved");
  const t = summary.totals;
  const a = storeys > 0 ? t.gross_internal_area_all_levels_m2 : t.gross_internal_area_m2;
  if (a === void 0) {
    const missing = t.gross_internal_area_all_levels_omitted;
    const reason = (storeys > 0 ? missing?.reason : t.gross_internal_area_omitted) ?? "no-closed-exterior-ring";
    return unmeasured(p, what, "m2", reason, storeys > 1 ? missing?.level : void 0);
  }
  const residual = r2(bandResidual(a, p.minM2, p.maxM2));
  const pass = a >= p.minM2 && a <= p.maxM2;
  const detail = pass ? `area: ${what} ${fmt2(a)} m\xB2 within ${band(p.minM2, p.maxM2)}` : `area: ${what} ${fmt2(a)} m\xB2 outside ${band(p.minM2, p.maxM2)}, residual ${signedText(residual)} m\xB2 (${p.source})`;
  return { predicate: p, pass, detail, measure: { what, unit: "m2", measured: [a], residual: [residual] } };
}
var nameOfBound = (bound, index) => "at" in bound ? index.names().get(bound.at.room) ?? "the room" : "the room";
var levelOf = (bound) => "at" in bound && bound.at.level !== void 0 ? { level: bound.at.level } : {};
function checkRoomDimension(p, summary, index) {
  const bound = boundRoom(p.room, summary, index);
  const what = `${nameOfBound(bound, index)} ${p.axis}`;
  if ("reason" in bound) return unmeasured(p, what, "mm", bound.reason);
  if (!bound.rect) return unmeasured(p, what, "mm", "room-not-rectangular", levelOf(bound).level);
  const v = r2(p.axis === "width" ? bound.rect.w : bound.rect.h);
  const lo = p.minMm ?? 0;
  const hi = p.maxMm ?? INF;
  const residual = r2(bandResidual(v, lo, hi));
  const pass = v >= lo && v <= hi;
  const detail = pass ? `size: ${what} ${fmt2(v)} mm on centrelines within ${band(lo, hi)} mm` : `size: ${what} ${fmt2(v)} mm on centrelines outside ${band(lo, hi)} mm, residual ${signedText(residual)} mm (${p.source})`;
  return {
    predicate: p,
    pass,
    detail,
    measure: { what, unit: "mm", measured: [v], residual: [residual], ...levelOf(bound) }
  };
}
function checkRoomSize(p, summary, index) {
  const bound = boundRoom(p.room, summary, index);
  const what = `${nameOfBound(bound, index)} size`;
  if ("reason" in bound) return unmeasured(p, what, "mm", bound.reason);
  if (!bound.rect) return unmeasured(p, what, "mm", "room-not-rectangular", levelOf(bound).level);
  const w2 = r2(bound.rect.w);
  const h = r2(bound.rect.h);
  const asWritten = [r2(w2 - p.w), r2(h - p.h)];
  const turned = [r2(h - p.w), r2(w2 - p.h)];
  const worst = (r) => Math.max(Math.abs(r[0]), Math.abs(r[1]));
  const isTurned = worst(turned) < worst(asWritten);
  const residual = isTurned ? turned : asWritten;
  const measured = isTurned ? [h, w2] : [w2, h];
  const pass = worst(residual) <= p.toleranceMm;
  const tol = p.toleranceMm > 0 ? ` \xB1 ${fmt2(p.toleranceMm)}` : "";
  const turnedNote = isTurned ? " (turned)" : "";
  const got = `${fmt2(w2)} \xD7 ${fmt2(h)} mm on centrelines`;
  const want = `${fmt2(p.w)} \xD7 ${fmt2(p.h)}${tol} mm`;
  const detail = pass ? `size: ${what} ${got} matches ${want}${turnedNote}` : `size: ${what} ${got}, wanted ${want}${turnedNote}, residual ${signedText(residual[0])} \xD7 ${signedText(residual[1])} mm (${p.source})`;
  return {
    predicate: p,
    pass,
    detail,
    measure: {
      what,
      unit: "mm",
      measured,
      residual,
      ...isTurned ? { turned: true } : {},
      ...levelOf(bound)
    }
  };
}
function checkPredicates(preds, summary, plan = {}) {
  const assignment = assignRooms(preds, summary);
  const claims = /* @__PURE__ */ new Map();
  let rooms;
  let names;
  const index = {
    rooms: () => rooms ??= storeyRooms(summary),
    names: () => names ??= roomNames(index.rooms())
  };
  return preds.map((p, i) => {
    if (p.kind === "room-exists") return checkRoomExists(p, assignment.get(i) ?? [], claims);
    if (p.kind === "room-area") return checkRoomArea(p, summary, claims);
    if (p.kind === "room-windows") return checkRoomWindows(p, summary, claims, plan.siteWithoutStreet === true);
    if (p.kind === "gross-area") return checkGrossArea(p, summary);
    if (p.kind === "room-dimension") return checkRoomDimension(p, summary, index);
    if (p.kind === "room-size") return checkRoomSize(p, summary, index);
    return checkOne(p, summary);
  });
}
var frac = (rs) => rs.length === 0 ? null : rs.filter((r) => r.pass).length / rs.length;
function projectSubscores(results) {
  const of = (k) => results.filter((r) => r.predicate.kind === k);
  const roomCount = of("room-count")[0];
  const labelRs = [...of("room-exists"), ...of("room-windows")];
  const areaRs = [
    ...of("room-area"),
    ...of("total-area"),
    ...of("gross-area"),
    ...of("room-dimension"),
    ...of("room-size")
  ];
  const adjRs = [...of("adjacent"), ...of("reachable")];
  return {
    rooms: roomCount?.score ?? 1,
    labels: frac(labelRs) ?? 1,
    area: frac(areaRs),
    adjacency: frac(adjRs)
  };
}
var DIMENSION_PREFIX = /^(?:rooms|label|area|adjacency|reachable|windows|size): /;
var factOf = (detail) => detail.replace(DIMENSION_PREFIX, "");
function makeViolation(a, path, summary) {
  const message = `intent ${path}: ${factOf(a.detail)}`;
  const gate = a.predicate.gate;
  const predicate = a.predicate;
  switch (predicate.kind) {
    case "room-count":
      return { code: "E_INTENT_ROOM_COUNT", message, gate, predicate };
    case "room-exists":
      return { code: "E_INTENT_ROOM_MISSING", message, gate, predicate };
    case "room-area":
      return { code: "E_INTENT_ROOM_AREA", message, gate, predicate };
    case "total-area":
      return { code: "E_INTENT_TOTAL_AREA", message, gate, predicate };
    case "adjacent":
      return { code: "E_INTENT_NOT_ADJACENT", message, gate, predicate };
    case "room-windows":
      return predicate.facing !== void 0 && facingLetter(predicate.facing, summary.site) === null ? { code: "E_INTENT_NO_SITE", message, gate, predicate } : { code: "E_INTENT_NO_WINDOW", message, gate, predicate };
    case "reachable":
      return summary.access.hasEntrance ? { code: "E_INTENT_UNREACHABLE", message, gate, predicate } : { code: "E_INTENT_NO_DOOR", message, gate, predicate };
    case "gross-area":
    case "room-dimension":
    case "room-size":
      if (a.measure?.reason !== void 0) return { code: "E_INTENT_UNMEASURED", message, gate, predicate };
      return predicate.kind === "gross-area" ? { code: "E_INTENT_GROSS_AREA", message, gate, predicate } : { code: "E_INTENT_ROOM_DIMENSION", message, gate, predicate };
  }
}
var decOf = (n) => {
  const s = plainDigits(n);
  const dot = s.indexOf(".");
  return dot < 0 ? { units: BigInt(s), scale: 0 } : { units: BigInt(s.slice(0, dot) + s.slice(dot + 1)), scale: s.length - dot - 1 };
};
var decMul = (a, b) => ({ units: a.units * b.units, scale: a.scale + b.scale });
var decAdd = (a, b) => {
  const k = Math.max(a.scale, b.scale);
  return { units: a.units * 10n ** BigInt(k - a.scale) + b.units * 10n ** BigInt(k - b.scale), scale: k };
};
function decText(d) {
  if (d.scale === 0) return d.units.toString();
  const digits = d.units.toString().padStart(d.scale + 1, "0");
  const whole = digits.slice(0, digits.length - d.scale);
  const frac2 = digits.slice(digits.length - d.scale).replace(/0+$/, "");
  return frac2 === "" ? whole : `${whole}.${frac2}`;
}
function demandTermText(t) {
  const what = t.concept === void 0 ? "rooms" : `"${t.concept}"`;
  return `${decText(decOf(t.rooms))} ${what} \xD7 at least ${decText(decOf(t.m2))} m\xB2 = ${decText(decMul(decOf(t.rooms), decOf(t.m2)))} m\xB2`;
}
function proofArithmetic(proof) {
  const d = proof.demand;
  if (d) {
    const sum = d.terms.reduce((n, t) => decAdd(n, decMul(decOf(t.rooms), decOf(t.m2))), { units: 0n, scale: 0 });
    const total = d.terms.length > 1 ? ` = ${decText(sum)} m\xB2` : "";
    return `${d.terms.map(demandTermText).join(" + ")}${total} of rooms, above the total floor area of at most ${decText(decOf(d.ceiling.m2))} m\xB2 (${d.ceiling.id})`;
  }
  const b = proof.bounds;
  if (b) {
    return `a floor of ${decText(decOf(b.floor.m2))} m\xB2 (${b.floor.id}) sits above a ceiling of ${decText(decOf(b.ceiling.m2))} m\xB2 (${b.ceiling.id})`;
  }
  return proof.reason;
}
function infeasibleViolation(proof, predicates, paths) {
  if (proof === void 0) return void 0;
  const anchor = proof.demand?.ceiling.id;
  let at = anchor === void 0 ? -1 : paths.indexOf(anchor);
  if (at < 0) at = paths.findIndex((p) => proof.conflicts.includes(p));
  const predicate = predicates[at];
  if (predicate === void 0) return void 0;
  return {
    code: "E_INTENT_INFEASIBLE",
    message: `intent ${proof.conflicts.join(" + ")}: no plan can meet these numbers together: ${proofArithmetic(proof)}`,
    gate: true,
    predicate,
    conflicts: proof.conflicts
  };
}
function validateIntent(source, intent, opts = {}) {
  const { predicates, paths } = compileWithPaths(intent);
  const infeasible = infeasibleViolation(proveInfeasible(intentRequirements(intent))[0], predicates, paths);
  const summary = describe(source, opts);
  const siteWithoutStreet = parse(source).plan?.siteWithoutStreet !== void 0;
  const assertions = checkPredicates(predicates, summary, siteWithoutStreet ? { siteWithoutStreet } : {});
  const subscores = projectSubscores(assertions);
  const violations = infeasible ? [infeasible] : [];
  assertions.forEach((a, i) => {
    if (!a.pass) violations.push(makeViolation(a, paths[i] ?? "", summary));
  });
  const ok = summary.ok && assertions.every((a) => !(a.predicate.gate && !a.pass));
  const satisfied = assertions.filter((a) => a.pass).length;
  const measures = [];
  assertions.forEach((a, i) => {
    if (a.measure) measures.push({ path: paths[i] ?? "", ...a.measure, pass: a.pass });
  });
  return {
    ok,
    satisfied,
    total: assertions.length,
    violations,
    subscores,
    assertions,
    diagnostics: summary.diagnostics,
    ...measures.length > 0 ? { measures } : {}
  };
}
function feedbackForViolation(v, result) {
  const p = v.predicate;
  const a = result.assertions.find((x) => x.predicate === p);
  const fact = a ? factOf(a.detail) : "";
  switch (v.code) {
    case "E_INTENT_INFEASIBLE":
      return `Relax one of: ${(v.conflicts ?? []).join(", ")}. These numbers cannot all hold, so no edit to the plan meets them; ask whoever wrote the brief which one gives, and fix this before the area misses it causes.`;
    case "E_INTENT_ROOM_MISSING": {
      const concept = p.kind === "room-exists" ? p.concept : "";
      return `Add a room for "${concept}" \u2014 a \`room\` whose label, \`uses\`, or type matches the concept (${fact}).`;
    }
    case "E_INTENT_ROOM_COUNT":
      return `Room count is off (${fact}). Add or remove rooms to hit the target; one extra circulation room (a hall/corridor) is allowed (policy B).`;
    case "E_INTENT_ROOM_AREA": {
      const concept = p.kind === "room-area" ? p.concept : "";
      return `Resize the "${concept}" room(s) so their floor area falls in the target band (${fact}).`;
    }
    case "E_INTENT_TOTAL_AREA":
      return `Adjust room sizes so the total floor area lands in the target band (${fact}).`;
    case "E_INTENT_NOT_ADJACENT": {
      const a2 = p.kind === "adjacent" ? p.a : "";
      const b2 = p.kind === "adjacent" ? p.b : "";
      return `Connect "${a2}" and "${b2}" with an interior door on their shared wall so the rooms are adjacent (${fact}).`;
    }
    case "E_INTENT_NO_DOOR":
      return `Add an exterior entrance \u2014 a \`door\` on a perimeter wall \u2014 so the plan is enterable (${fact}).`;
    case "E_INTENT_UNREACHABLE":
      return `Add interior doors to connect the unreachable room(s) to the rest of the plan (${fact}).`;
    case "E_INTENT_NO_WINDOW": {
      const concept = p.kind === "room-windows" ? p.concept : "";
      const facing = p.kind === "room-windows" && p.facing !== void 0 ? ` facing ${p.facing}` : "";
      return `Add a window${facing} to the "${concept}" room \u2014 e.g. \`window on <wall> at <pos>\` (${fact}).`;
    }
    case "E_INTENT_NO_SITE": {
      const facing = p.kind === "room-windows" && p.facing !== void 0 ? p.facing : "";
      if (a?.siteWithoutStreet)
        return `Name the street in the plan's \`site\` block so "${facing}" has a direction \u2014 add \`street north|south|east|west\` inside the block it already has, or assert a plain compass letter instead (${fact}).`;
      return `Declare the plan's site so "${facing}" has a direction \u2014 add \`site { street north|south|east|west }\` (and \`hemisphere south\` below the equator), or assert a plain compass letter instead (${fact}).`;
    }
    case "E_INTENT_GROSS_AREA":
      return `Grow or shrink the shell so the floor inside the exterior walls' inner faces lands in the brief's band; the partitions inside it do not change this figure (${fact}).`;
    case "E_INTENT_ROOM_DIMENSION":
      return `Resize that room's \`size\` (on centrelines) to the dimension the brief states; every other number may flex around it (${fact}).`;
    case "E_INTENT_UNMEASURED":
      return `The plan has no value for this brief-bound measure (${fact}). Bind a room by its id or a unique label, give it a rectangular \`size\`, or close the shell with one \`exterior\` wall ring (\`walls from rooms\` derives one).`;
  }
}
function feedbackForResult(result) {
  return result.violations.map((v) => feedbackForViolation(v, result));
}
var isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var isNum = (v) => typeof v === "number" && Number.isFinite(v);
var isInt = (v) => isNum(v) && Number.isInteger(v);
var isStr = (v) => typeof v === "string";
var IntentErrors = class {
  errors = [];
  push(path, msg) {
    this.errors.push(`${path || "/"}: ${msg}`);
  }
  ok() {
    return this.errors.length === 0;
  }
};
function checkBand(v, path, errs, opts) {
  if (!isObj(v)) {
    errs.push(path, "expected an object");
    return;
  }
  const allowed = /* @__PURE__ */ new Set(["min", "max", ...opts.requireSource ? ["source"] : [], ...opts.extraKeys ?? []]);
  for (const k of Object.keys(v)) if (!allowed.has(k)) errs.push(`${path}/${k}`, "unknown key");
  const okNum = opts.integer ? isInt : isNum;
  const label = opts.integer ? "an integer" : "a number";
  let hasMin = false;
  let hasMax = false;
  if (v.min !== void 0) {
    if (!okNum(v.min) || v.min < 0) errs.push(`${path}/min`, `expected ${label} \u2265 0`);
    else hasMin = true;
  }
  if (v.max !== void 0) {
    if (!okNum(v.max) || v.max < 0) errs.push(`${path}/max`, `expected ${label} \u2265 0`);
    else hasMax = true;
  }
  if (hasMin && hasMax && v.min > v.max) errs.push(path, "min must be \u2264 max");
  if (opts.requireSource) {
    if (!isStr(v.source)) errs.push(`${path}/source`, "expected a string");
  }
  if (opts.requireOne && !hasMin && !hasMax) errs.push(path, "expected at least one of min/max");
}
var FACING_VALUES = ["N", "S", "E", "W", ...SYMBOLIC_FACINGS];
var FACINGS2 = new Set(FACING_VALUES);
var ROOMS_INCLUDE_KEYS = /* @__PURE__ */ new Set(["concept", "count", "areaM2", "windows"]);
var INTENT_KEYS = /* @__PURE__ */ new Set([
  "$schema",
  "$id",
  "rooms",
  "roomsInclude",
  "totalAreaM2",
  "adjacency",
  "reachable",
  "grossInternalAreaM2",
  "roomDimensions"
]);
var ROOM_DIMENSION_KEYS = /* @__PURE__ */ new Set(["room", "widthMm", "depthMm", "sizeMm"]);
var SIZE_KEYS = /* @__PURE__ */ new Set(["w", "h", "tolerance", "source"]);
function intentFromJson(value) {
  const errs = new IntentErrors();
  if (!isObj(value)) {
    errs.push("", "expected a top-level object");
    return { intent: null, errors: errs.errors };
  }
  for (const k of Object.keys(value)) if (!INTENT_KEYS.has(k)) errs.push(`/${k}`, "unknown key");
  for (const k of ["$schema", "$id"]) {
    if (value[k] !== void 0 && !isStr(value[k])) errs.push(`/${k}`, "expected a string");
  }
  if (value.rooms !== void 0 && (!isInt(value.rooms) || value.rooms < 0)) {
    errs.push("/rooms", "expected an integer \u2265 0");
  }
  if (value.roomsInclude !== void 0) {
    if (!Array.isArray(value.roomsInclude)) {
      errs.push("/roomsInclude", "expected an array");
    } else {
      value.roomsInclude.forEach((inc, i) => {
        const path = `/roomsInclude/${i}`;
        if (!isObj(inc)) {
          errs.push(path, "expected an object");
          return;
        }
        for (const k of Object.keys(inc)) if (!ROOMS_INCLUDE_KEYS.has(k)) errs.push(`${path}/${k}`, "unknown key");
        if (!isStr(inc.concept)) errs.push(`${path}/concept`, "expected a string");
        if (inc.count !== void 0)
          checkBand(inc.count, `${path}/count`, errs, { integer: true, requireSource: false, requireOne: false });
        if (inc.areaM2 !== void 0)
          checkBand(inc.areaM2, `${path}/areaM2`, errs, { integer: false, requireSource: true, requireOne: true });
        if (inc.windows !== void 0) {
          checkBand(inc.windows, `${path}/windows`, errs, {
            integer: true,
            requireSource: false,
            requireOne: false,
            extraKeys: ["facing"]
          });
          if (isObj(inc.windows) && inc.windows.facing !== void 0) {
            if (!isStr(inc.windows.facing) || !FACINGS2.has(inc.windows.facing))
              errs.push(`${path}/windows/facing`, `expected one of ${FACING_VALUES.map((v) => `"${v}"`).join(", ")}`);
          }
        }
      });
    }
  }
  if (value.totalAreaM2 !== void 0)
    checkBand(value.totalAreaM2, "/totalAreaM2", errs, { integer: false, requireSource: true, requireOne: true });
  if (value.adjacency !== void 0) {
    const adj = value.adjacency;
    if (!isObj(adj)) {
      errs.push("/adjacency", "expected an object");
    } else {
      for (const k of Object.keys(adj))
        if (k !== "requiredEdges" && k !== "source") errs.push(`/adjacency/${k}`, "unknown key");
      if (!isStr(adj.source)) errs.push("/adjacency/source", "expected a string");
      if (!isObj(adj.requiredEdges)) {
        errs.push("/adjacency/requiredEdges", "expected an object of concept \u2192 concept[]");
      } else {
        for (const [key, list] of Object.entries(adj.requiredEdges)) {
          if (!Array.isArray(list) || !list.every(isStr))
            errs.push(`/adjacency/requiredEdges/${key}`, "expected an array of strings");
        }
      }
    }
  }
  if (value.reachable !== void 0 && typeof value.reachable !== "boolean") {
    errs.push("/reachable", "expected a boolean");
  }
  if (value.grossInternalAreaM2 !== void 0)
    checkBand(value.grossInternalAreaM2, "/grossInternalAreaM2", errs, {
      integer: false,
      requireSource: true,
      requireOne: true
    });
  if (value.roomDimensions !== void 0) {
    if (!Array.isArray(value.roomDimensions)) {
      errs.push("/roomDimensions", "expected an array");
    } else {
      value.roomDimensions.forEach((d, i) => {
        const path = `/roomDimensions/${i}`;
        if (!isObj(d)) {
          errs.push(path, "expected an object");
          return;
        }
        for (const k of Object.keys(d)) if (!ROOM_DIMENSION_KEYS.has(k)) errs.push(`${path}/${k}`, "unknown key");
        if (!isStr(d.room) || d.room === "") errs.push(`${path}/room`, "expected a room id or label");
        for (const k of ["widthMm", "depthMm"])
          if (d[k] !== void 0)
            checkBand(d[k], `${path}/${k}`, errs, { integer: false, requireSource: true, requireOne: true });
        if (d.sizeMm !== void 0) {
          const sz = d.sizeMm;
          if (!isObj(sz)) {
            errs.push(`${path}/sizeMm`, "expected an object");
          } else {
            for (const k of Object.keys(sz)) if (!SIZE_KEYS.has(k)) errs.push(`${path}/sizeMm/${k}`, "unknown key");
            for (const k of ["w", "h"])
              if (!isNum(sz[k]) || sz[k] <= 0) errs.push(`${path}/sizeMm/${k}`, "expected a number > 0");
            if (sz.tolerance !== void 0 && (!isNum(sz.tolerance) || sz.tolerance < 0))
              errs.push(`${path}/sizeMm/tolerance`, "expected a number \u2265 0");
            if (!isStr(sz.source)) errs.push(`${path}/sizeMm/source`, "expected a string");
          }
        }
        if (d.widthMm === void 0 && d.depthMm === void 0 && d.sizeMm === void 0)
          errs.push(path, "expected at least one of widthMm/depthMm/sizeMm");
      });
    }
  }
  if (!errs.ok()) return { intent: null, errors: errs.errors };
  return { intent: value, errors: [] };
}
var INTENT_JSON_SCHEMA = /* @__PURE__ */ pure(() => ({
  $schema: "https://json-schema.org/draft/2020-12/schema",
  $id: "https://archlang.uk/intent.schema.json",
  title: "ArchLang Intent",
  description: 'A floor-plan brief\'s checkable INTENT as structured data \u2014 what the source TEXT asked for, independent of any one drawing. Every field is BRIEF-grounded (derived from the prompt\'s words, not a golden\'s geometry). Area bands follow one convention everywhere: a brief\'s "about/around/~N m\xB2" or a bare "N m\xB2" sets both bounds to \xB110% of N; "at least N m\xB2" sets `min` only (open top); qualitative size words (compact, generous, large, spacious) license NO area assertion \u2014 omit the band rather than invent bounds. Assertions are checked against `describe()` facts; room count / existence / area / windows / gross internal area / room dimensions GATE (a real deliverable miss), while `adjacency`/`reachable` are ADVISORY (scored, never gating).',
  type: "object",
  additionalProperties: false,
  properties: {
    $schema: {
      type: "string",
      description: "Optional. The URI of the schema this file follows (e.g. this schema's `$id`), for editor tooling; ignored by the check."
    },
    $id: {
      type: "string",
      description: "Optional. An identifier for this intent file; ignored by the check."
    },
    rooms: {
      type: "integer",
      minimum: 0,
      description: 'Exact expected room count, over every storey of a plan with `level` blocks. RULE: assert a count ONLY when the brief ENUMERATES the rooms; do not derive a count from under-determined wording ("a few rooms", "some bedrooms"). A single surplus room is tolerated only when it is pure circulation (a hall/corridor) \u2014 policy B.'
    },
    roomsInclude: {
      type: "array",
      description: "Rooms the brief names, as CONCEPTS (bathroom, master-bedroom, tea-point, \u2026) rather than literal labels, each optionally carrying a count band, area band, and window requirement. Rooms on any storey count.",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["concept"],
        properties: {
          concept: {
            type: "string",
            description: 'A brief-level room concept the plan must contain (e.g. "bathroom", "living-room"). Matched against produced rooms by label \u2192 room_type \u2192 uses.'
          },
          count: {
            type: "object",
            additionalProperties: false,
            description: "How many rooms of this concept the brief calls for (default: at least 1).",
            properties: {
              min: { type: "integer", minimum: 0, description: "Minimum rooms of this concept (default 1)." },
              max: { type: "integer", minimum: 0, description: "Maximum rooms of this concept." }
            }
          },
          areaM2: {
            type: "object",
            additionalProperties: false,
            required: ["source"],
            anyOf: [{ required: ["min"] }, { required: ["max"] }],
            description: 'Per-room floor-area band in square metres. RULE \u2014 assert ONLY where the brief gives a number for this room: "about/around/~N m\xB2" or a bare "N m\xB2" \u2192 min/max at \xB110% of N; "at least N m\xB2" \u2192 `min` only; qualitative words (compact/generous/large) \u2192 assert NOTHING (omit areaM2).',
            properties: {
              min: { type: "number", description: "Lower bound (m\xB2)." },
              max: { type: "number", description: 'Upper bound (m\xB2); omit for an open "at least" band.' },
              source: {
                type: "string",
                description: "The brief phrase that licensed the band, quoted, so a failure can cite it."
              }
            }
          },
          windows: {
            type: "object",
            additionalProperties: false,
            description: 'Window presence/count the brief requires for this room (GATING). Assert only where the brief asks for a window ("give the bedroom a window").',
            properties: {
              min: {
                type: "integer",
                minimum: 0,
                description: "Minimum windows (defaults to 1 when `windows` is present)."
              },
              max: { type: "integer", minimum: 0, description: "Maximum windows in the room." },
              facing: {
                type: "string",
                enum: [...FACING_VALUES],
                description: "TRUE COMPASS direction the window's wall faces, read against the plan's `north` setting. Under the default `north up` the page's top is north, so a top-edge window faces N, bottom S, left W, right E; under e.g. `north right` a right-edge window faces N instead. Restricts the count to windows facing this way. Assert ONLY when the brief states an orientation. The five NAMES (`street`, `back`, `equator_side`, `sunrise_side`, `sunset_side`) are the same assertion written against the plan's `site` block, which resolves each to a letter \u2014 asserting one against a plan with no `site` is E_INTENT_NO_SITE, not a silent miss. NOTE: `equator_side`/`sunrise_side`/`sunset_side` are a DRAFTING HEURISTIC for an aspect, NOT a measured daylight outcome \u2014 ArchLang has no sun model, latitude or date, so `equator_side` asserts \"a window on the equator-facing facade\" and nothing more. Prefer them only where the brief itself speaks in those terms."
              }
            }
          }
        }
      }
    },
    totalAreaM2: {
      type: "object",
      additionalProperties: false,
      required: ["source"],
      anyOf: [{ required: ["min"] }, { required: ["max"] }],
      description: 'Total floor-area band in square metres, summed over every storey of a plan with `level` blocks. Same band conventions as `areaM2`: "about/~N" or bare N \u2192 \xB110%; "at least N" \u2192 `min` only; qualitative words \u2192 omit. At least one of min/max is required. A `max` below what the `roomsInclude` area floors add up to (each times its `count.min`) is reported first as E_INTENT_INFEASIBLE, with the sum: the brief cannot be met, so relax a number rather than redraw.',
      properties: {
        min: { type: "number", description: "Lower bound (m\xB2)." },
        max: { type: "number", description: 'Upper bound (m\xB2); omit for an open "at least" band.' },
        source: { type: "string", description: "The brief phrase that licensed the band, quoted." }
      }
    },
    adjacency: {
      type: "object",
      additionalProperties: false,
      required: ["requiredEdges", "source"],
      description: "Interior-door adjacency the brief licenses. ADVISORY tier: each edge scores as a subscore but NEVER gates (a one-shot topology miss is what the loop tools \u2014 `archlang fix`/`suggest`/`validate --graph` \u2014 address, not a hard fail). Assert only where the brief's words license it.",
      properties: {
        requiredEdges: {
          type: "object",
          description: "{ conceptA: [conceptB, \u2026] } \u2014 each named pair of concepts must share an interior door or cased opening in the plan, on any one storey.",
          additionalProperties: { type: "array", items: { type: "string" } }
        },
        source: { type: "string", description: "The brief phrase that licensed the adjacency, quoted." }
      }
    },
    reachable: {
      type: "boolean",
      description: `Assert that every room is reachable from a modeled entrance. ADVISORY tier: scored, never gating. Assert only where the brief's words license it (e.g. "no room reached through another").`
    },
    grossInternalAreaM2: {
      type: "object",
      additionalProperties: false,
      required: ["source"],
      anyOf: [{ required: ["min"] }, { required: ["max"] }],
      description: "Gross internal area band in square metres: the floor inside the exterior walls' INNER FACES (`describe().totals.gross_internal_area_m2`), which is what a client's \"about 70 m\xB2\" means \u2014 `totalAreaM2` runs to wall centrelines and reads several per cent larger. On a plan with `level` blocks it binds the BUILDING: the sum over every storey (`totals.gross_internal_area_all_levels_m2`). Same band conventions as `areaM2`. GATING. A plan with no closed exterior wall ring has no such figure and fails as E_INTENT_UNMEASURED, never a silent pass.",
      properties: {
        min: { type: "number", description: "Lower bound (m\xB2)." },
        max: { type: "number", description: 'Upper bound (m\xB2); omit for an open "at least" band.' },
        source: { type: "string", description: "The brief phrase that licensed the band, quoted." }
      }
    },
    roomDimensions: {
      type: "array",
      description: `Room sizes the brief STATES, each bound to one room (GATING): "the living room at least 4 m wide", "a 3.2 \xD7 3.6 m bedroom". Measured on wall centrelines from the room's own rectangle; every number the brief does not state is free to flex. A polygon or circular room has no single width and fails as E_INTENT_UNMEASURED, as does a selector that names no room or more than one. Assert only numbers the brief gives.`,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["room"],
        anyOf: [{ required: ["widthMm"] }, { required: ["depthMm"] }, { required: ["sizeMm"] }],
        properties: {
          room: {
            type: "string",
            minLength: 1,
            description: "The room's id, or its label exactly as written, on any storey. A selector that matches more than one room (a shared label, an id repeated on two storeys, an id of one room that is another's label) is refused: bind by an id no other room shares."
          },
          widthMm: {
            type: "object",
            additionalProperties: false,
            required: ["source"],
            anyOf: [{ required: ["min"] }, { required: ["max"] }],
            description: "Band on the room's extent along the page's x axis (its `size` W), in mm.",
            properties: {
              min: { type: "number", description: "Lower bound (mm)." },
              max: { type: "number", description: "Upper bound (mm)." },
              source: { type: "string", description: "The brief phrase that licensed the band, quoted." }
            }
          },
          depthMm: {
            type: "object",
            additionalProperties: false,
            required: ["source"],
            anyOf: [{ required: ["min"] }, { required: ["max"] }],
            description: "Band on the room's extent along the page's y axis (its `size` H), in mm.",
            properties: {
              min: { type: "number", description: "Lower bound (mm)." },
              max: { type: "number", description: "Upper bound (mm)." },
              source: { type: "string", description: "The brief phrase that licensed the band, quoted." }
            }
          },
          sizeMm: {
            type: "object",
            additionalProperties: false,
            required: ["w", "h", "source"],
            description: "An exact size: the room's rectangle is `w \xD7 h` mm in EITHER orientation (a brief's \"3.2 \xD7 3.6 m\" names a rectangle, not which way it faces), each side within `tolerance` mm. Use `widthMm`/`depthMm` to bind an orientation.",
            properties: {
              w: { type: "number", exclusiveMinimum: 0, description: "One side (mm)." },
              h: { type: "number", exclusiveMinimum: 0, description: "The other side (mm)." },
              tolerance: { type: "number", minimum: 0, description: "Allowed difference per side (mm); default 0." },
              source: { type: "string", description: "The brief phrase that licensed the size, quoted." }
            }
          }
        }
      }
    }
  }
}));

// src/diff.ts
var AREA_EPS_M2 = 0.05;
var EDGE_EPS_MM = 10;
var WALK_EPS_MM = 250;
var PINCH_EPS_MM = 50;
function edgesOf(b) {
  return { top: b.y, bottom: b.y + b.h, left: b.x, right: b.x + b.w };
}
function uniqueLabels(rooms) {
  const count = /* @__PURE__ */ new Map();
  for (const r of rooms) if (r.label) count.set(r.label, (count.get(r.label) ?? 0) + 1);
  return new Set([...count].filter(([, n]) => n === 1).map(([l]) => l));
}
function matchRooms(before, after, autoBefore, autoAfter) {
  const pairs = [];
  const unmatchedAfter = new Map(after.map((r) => [r.id, r]));
  const authoredAfter = /* @__PURE__ */ new Map();
  for (const b of after) if (!autoAfter.has(b.id)) authoredAfter.set(b.id, b);
  const partner = /* @__PURE__ */ new Map();
  const claimed = /* @__PURE__ */ new Set();
  for (const a of before) {
    const b = autoBefore.has(a.id) ? void 0 : authoredAfter.get(a.id);
    if (!b) continue;
    partner.set(a, b);
    claimed.add(b);
  }
  const uniqBefore = uniqueLabels(before);
  const uniqAfter = uniqueLabels(after);
  const byLabelAfter = /* @__PURE__ */ new Map();
  for (const b of after) if (b.label && uniqAfter.has(b.label) && !claimed.has(b)) byLabelAfter.set(b.label, b);
  for (const a of before) {
    if (partner.has(a) || !a.label || !uniqBefore.has(a.label)) continue;
    const b = byLabelAfter.get(a.label);
    if (!b) continue;
    partner.set(a, b);
    claimed.add(b);
  }
  for (const b of claimed) unmatchedAfter.delete(b.id);
  const leftoverBefore = [];
  for (const a of before) {
    const p = partner.get(a);
    if (p) {
      pairs.push([a, p]);
      continue;
    }
    const hit = unmatchedAfter.get(a.id);
    if (hit) {
      pairs.push([a, hit]);
      unmatchedAfter.delete(a.id);
    } else leftoverBefore.push(a);
  }
  for (const a of leftoverBefore) {
    const uniqueBefore = !!a.label && leftoverBefore.filter((r) => r.label === a.label).length === 1;
    const byLabel = uniqueBefore ? [...unmatchedAfter.values()].filter((r) => r.label === a.label) : [];
    if (byLabel.length === 1) {
      const b = byLabel[0];
      pairs.push([a, b]);
      unmatchedAfter.delete(b.id);
    } else pairs.push([a, null]);
  }
  for (const b of unmatchedAfter.values()) pairs.push([null, b]);
  return pairs;
}
var NO_MODEL = { kind: "none" };
function circulationStates(c) {
  if (!c) return null;
  const out = /* @__PURE__ */ new Map();
  for (const r of c.rooms)
    out.set(r.roomId, { kind: "measured", walkMm: r.walkDistanceMm, pinchMm: r.bottleneckClearWidthMm });
  for (const r of c.blocked ?? []) out.set(r.roomId, { kind: "blocked", wayInMm: r.widestWayInMm });
  for (const r of c.unmeasured ?? []) out.set(r.roomId, { kind: "unmeasured", reason: r.reason });
  return out;
}
function sameVerdict(a, b) {
  if (a.kind === "unmeasured" && b.kind === "unmeasured") return a.reason === b.reason;
  if (a.kind === "blocked" && b.kind === "blocked") return Math.abs(b.wayInMm - a.wayInMm) <= PINCH_EPS_MM;
  return a.kind === b.kind;
}
function statePhrase(s, mm2) {
  if (s.kind === "measured") return `${mm2(s.walkMm)} (pinch ${mm2(s.pinchMm)})`;
  if (s.kind === "blocked") return `blocked (widest way in ${mm2(s.wayInMm)})`;
  if (s.kind === "unmeasured") return `unmeasured (${s.reason})`;
  return "no circulation model";
}
function translationOf(a, b) {
  if (a.length === 0 || a.length !== b.length) return null;
  const dx = b[0].x - a[0].x;
  const dy = b[0].y - a[0].y;
  for (let i = 1; i < a.length; i++)
    if (Math.abs(b[i].x - a[i].x - dx) > EDGE_EPS_MM || Math.abs(b[i].y - a[i].y - dy) > EDGE_EPS_MM) return null;
  return { dx, dy };
}
function roomOffset(a, b) {
  if (Math.abs(b.area_m2 - a.area_m2) > AREA_EPS_M2) return null;
  if (a.floor_circle || b.floor_circle) {
    const ca = a.floor_circle;
    const cb = b.floor_circle;
    if (!ca || !cb || Math.abs(cb.r - ca.r) > EDGE_EPS_MM) return null;
    return { dx: cb.cx - ca.cx, dy: cb.cy - ca.cy };
  }
  return ringTranslationOf(a.floor_polygon, b.floor_polygon);
}
function lowestVertex(r) {
  let k = 0;
  for (let i = 1; i < r.length; i++) {
    const p = r[i];
    const q = r[k];
    if (p.x < q.x || p.x === q.x && p.y < q.y) k = i;
  }
  return k;
}
function startAt(r, k, reverse) {
  const n = r.length;
  const out = [];
  for (let i = 0; i < n; i++) out.push(r[(k + (reverse ? n - i : i)) % n]);
  return out;
}
function ringTranslationOf(a, b) {
  if (a.length === 0 || a.length !== b.length) return null;
  const written = translationOf(a, b) ?? translationOf(a, startAt(b, 0, true));
  if (written) return written;
  const ca = startAt(a, lowestVertex(a), false);
  const kb = lowestVertex(b);
  return translationOf(ca, startAt(b, kb, false)) ?? translationOf(ca, startAt(b, kb, true));
}
function wallOffset(a, b) {
  if (a.closed !== b.closed || a.arcs.length !== b.arcs.length) return null;
  for (let i = 0; i < a.arcs.length; i++) {
    const p = a.arcs[i];
    const q = b.arcs[i];
    if (!p !== !q) return null;
    if (p && q && (Math.abs(p.r - q.r) > EDGE_EPS_MM || Math.abs(p.sweep - q.sweep) > 1e-9)) return null;
  }
  return translationOf(a.points, b.points);
}
function wallLength(w2) {
  const n = w2.points.length;
  const last = w2.closed ? n : n - 1;
  let len = 0;
  for (let k = 0; k < last; k++) {
    const arc = w2.arcs[k];
    if (arc) len += Math.abs(arc.sweep) * arc.r;
    else {
      const p = w2.points[k];
      const q = w2.points[(k + 1) % n];
      len += Math.hypot(q.x - p.x, q.y - p.y);
    }
  }
  return Math.round(len);
}
var isMove = (o) => Math.abs(o.dx) > EDGE_EPS_MM || Math.abs(o.dy) > EDGE_EPS_MM;
function offsetPhrase(o) {
  const parts = [];
  if (Math.abs(o.dx) > EDGE_EPS_MM) parts.push(`${Math.round(Math.abs(o.dx))} mm ${o.dx > 0 ? "right" : "left"}`);
  if (Math.abs(o.dy) > EDGE_EPS_MM) parts.push(`${Math.round(Math.abs(o.dy))} mm ${o.dy > 0 ? "down" : "up"}`);
  return parts.join(", ");
}
var capitalise = (s) => s.charAt(0).toUpperCase() + s.slice(1);
var spacesPhrase = (s) => s.length === 0 ? "nothing" : s.join(" and ");
var listPhrase = (s) => s.length <= 2 ? s.join(" and ") : `${s.slice(0, -1).join(", ")} and ${s[s.length - 1]}`;
function diffWalls(before, after, changedRooms, geometricRooms) {
  const out = [];
  const afterByKey = new Map(after.map((w2) => [w2.key, w2]));
  const head = (w2) => ({
    name: w2.name,
    ...w2.id !== void 0 ? { id: w2.id } : { derived: true },
    category: w2.category
  });
  const followsOf = (w2) => {
    if (w2.follows === void 0) return void 0;
    const ids = w2.follows === "rooms" ? [...changedRooms.keys()] : w2.follows.filter((id) => geometricRooms.has(id));
    return ids.length > 0 ? ids : void 0;
  };
  for (const a of before) {
    const b = afterByKey.get(a.key);
    if (!b) {
      out.push({ ...head(a), change: "removed", lengthBeforeMm: wallLength(a), thicknessBeforeMm: a.thickness });
      continue;
    }
    afterByKey.delete(a.key);
    const thick = a.thickness !== b.thickness ? { thicknessBeforeMm: a.thickness, thicknessAfterMm: b.thickness } : void 0;
    const off = wallOffset(a, b);
    const follows = followsOf(b);
    const tail = { ...thick ?? {}, ...follows ? { follows } : {} };
    if (off && !isMove(off)) {
      if (thick) out.push({ ...head(b), change: "rethickened", ...thick });
    } else if (off) out.push({ ...head(b), change: "moved", offset: off, ...tail });
    else
      out.push({ ...head(b), change: "resized", lengthBeforeMm: wallLength(a), lengthAfterMm: wallLength(b), ...tail });
  }
  for (const b of afterByKey.values())
    out.push({ ...head(b), change: "added", lengthAfterMm: wallLength(b), thicknessAfterMm: b.thickness });
  return out;
}
var spacesOf = (o) => o.between ?? (o.room ? [o.room] : []);
var sameSpaces = (a, b) => a.length === b.length && JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
function diffOpenings(kind, before, after, hosts) {
  const out = [];
  const afterById = new Map(after.map((o) => [o.id, o]));
  for (const a of before) {
    const b = afterById.get(a.id);
    if (!b) {
      out.push({ id: a.id, kind, change: "removed", widthBeforeMm: a.width, between: a.between });
      continue;
    }
    afterById.delete(a.id);
    const ha = hosts.before.get(a.id);
    const hb = hosts.after.get(b.id);
    const wallA = ha?.wall ?? null;
    const wallB = hb?.wall ?? null;
    const hostMoved = wallA !== wallB || ha?.relation !== hb?.relation;
    const sa = spacesOf(a);
    const sb = spacesOf(b);
    const spacesMoved = !sameSpaces(
      sa.map((id) => hosts.roomAfter(id)),
      sb
    );
    const extra = {
      ...hostMoved ? {
        hostBefore: hosts.wallName.before(wallA),
        hostAfter: hosts.wallName.after(wallB),
        ...ha?.relation !== void 0 ? { relationBefore: ha.relation } : {},
        ...hb?.relation !== void 0 ? { relationAfter: hb.relation } : {}
      } : {},
      ...spacesMoved ? { betweenBefore: sa } : {}
    };
    if (a.width !== b.width)
      out.push({
        id: a.id,
        kind,
        change: "resized",
        widthBeforeMm: a.width,
        widthAfterMm: b.width,
        between: b.between,
        ...extra
      });
    else if (hostMoved || spacesMoved)
      out.push({
        id: a.id,
        kind,
        change: "rehosted",
        widthBeforeMm: a.width,
        widthAfterMm: b.width,
        between: sb,
        ...extra
      });
  }
  for (const b of afterById.values())
    out.push({ id: b.id, kind, change: "added", widthAfterMm: b.width, between: b.between });
  return out;
}
function diffPlans(sourceA, sourceB, opts = {}) {
  return diffSides(sourceA, sourceB, opts, opts);
}
function diffSides(sourceA, sourceB, optsA, optsB) {
  const { summary: before, autoRoomIds: autoBefore, fabric: fabricBefore } = describeWithAutoIds(sourceA, optsA);
  const { summary: after, autoRoomIds: autoAfter, fabric: fabricAfter } = describeWithAutoIds(sourceB, optsB);
  const base = {
    ok: before.ok && after.ok,
    diagnostics: [...before.diagnostics, ...after.diagnostics].filter((d) => d.severity === "error"),
    rooms: [],
    openings: [],
    furniture: [],
    totals: {
      floorAreaBeforeM2: before.totals?.floor_area_m2 ?? 0,
      floorAreaAfterM2: after.totals?.floor_area_m2 ?? 0,
      roomsBefore: before.totals?.rooms ?? 0,
      roomsAfter: after.totals?.rooms ?? 0
    },
    circulation: [],
    summary: [],
    walls: []
  };
  if (!base.ok) return base;
  const pairs = matchRooms(before.rooms, after.rooms, autoBefore, autoAfter);
  for (const [a, b] of pairs) {
    if (a && !b) base.rooms.push({ id: a.id, label: a.label, change: "removed", areaBeforeM2: a.area_m2 });
    else if (!a && b) base.rooms.push({ id: b.id, label: b.label, change: "added", areaAfterM2: b.area_m2 });
    else if (a && b) {
      const ea = edgesOf(a.bbox);
      const eb = edgesOf(b.bbox);
      const edges = {
        top: eb.top - ea.top,
        bottom: eb.bottom - ea.bottom,
        left: eb.left - ea.left,
        right: eb.right - ea.right
      };
      const geometryChanged = Math.abs(b.area_m2 - a.area_m2) > AREA_EPS_M2 || Object.values(edges).some((v) => Math.abs(v) > EDGE_EPS_MM);
      const offset = geometryChanged ? roomOffset(a, b) : null;
      if (offset && isMove(offset)) base.rooms.push({ id: b.id, label: b.label, change: "moved", offset });
      else if (geometryChanged)
        base.rooms.push({
          id: b.id,
          label: b.label,
          change: "resized",
          areaBeforeM2: a.area_m2,
          areaAfterM2: b.area_m2,
          edges
        });
      else if ((a.label ?? "") !== (b.label ?? "")) base.rooms.push({ id: b.id, label: b.label, change: "relabeled" });
    }
  }
  const wallsByKey = (ws) => new Map(ws.map((w2) => [w2.key, w2.name]));
  const namesBefore = wallsByKey(fabricBefore.walls);
  const namesAfter = wallsByKey(fabricAfter.walls);
  const pairedAfter = /* @__PURE__ */ new Map();
  for (const [a, b] of pairs) if (a) pairedAfter.set(a.id, b ? b.id : `${a.id} (removed)`);
  const hosts = {
    roomAfter: (id) => pairedAfter.get(id) ?? id,
    before: fabricBefore.hosts,
    after: fabricAfter.hosts,
    wallName: {
      before: (k) => k === null ? "no wall" : namesBefore.get(k) ?? `wall "${k}"`,
      after: (k) => k === null ? "no wall" : namesAfter.get(k) ?? `wall "${k}"`
    }
  };
  base.openings = [
    ...diffOpenings("door", before.doors, after.doors, hosts),
    ...diffOpenings("window", before.windows, after.windows, hosts),
    ...diffOpenings("opening", before.openings, after.openings, hosts)
  ];
  const changedRooms = /* @__PURE__ */ new Map();
  const geometricRooms = /* @__PURE__ */ new Set();
  for (const r of base.rooms) {
    if (r.change === "relabeled") continue;
    changedRooms.set(r.id, r.label ?? r.id);
    if (r.change === "moved" || r.change === "resized") geometricRooms.add(r.id);
  }
  base.walls = diffWalls(fabricBefore.walls, fabricAfter.walls, changedRooms, geometricRooms);
  const afterFurn = new Map(after.furniture.map((f) => [f.id, f]));
  for (const f of before.furniture) {
    if (!afterFurn.delete(f.id)) base.furniture.push({ id: f.id, category: f.category, change: "removed" });
  }
  for (const f of afterFurn.values()) base.furniture.push({ id: f.id, category: f.category, change: "added" });
  const name = (id, label) => label ?? id;
  const mm2 = (v) => `${Math.round(v)} mm`;
  const m22 = (v) => `${v.toFixed(1)} m\xB2`;
  const partnerOf = /* @__PURE__ */ new Map();
  for (const [a, b] of pairs) if (a && b) partnerOf.set(a.id, b);
  const stateSentences = [];
  if (before.circulation && after.circulation) {
    const afterByRoom = new Map(after.circulation.rooms.map((r) => [r.roomId, r]));
    for (const a of before.circulation.rooms) {
      const partner = partnerOf.get(a.roomId);
      const b = partner ? afterByRoom.get(partner.id) : void 0;
      if (!partner || !b) continue;
      if (Math.abs(b.walkDistanceMm - a.walkDistanceMm) > WALK_EPS_MM || Math.abs(b.bottleneckClearWidthMm - a.bottleneckClearWidthMm) > PINCH_EPS_MM) {
        base.circulation.push({
          roomId: partner.id,
          walkDistanceBeforeMm: a.walkDistanceMm,
          walkDistanceAfterMm: b.walkDistanceMm,
          bottleneckBeforeMm: a.bottleneckClearWidthMm,
          bottleneckAfterMm: b.bottleneckClearWidthMm
        });
      }
    }
  }
  const beforeState = circulationStates(before.circulation);
  const afterState = circulationStates(after.circulation);
  if (beforeState || afterState) {
    for (const [a, b] of pairs) {
      if (!a || !b) continue;
      const sa = beforeState ? beforeState.get(a.id) : NO_MODEL;
      const sb = afterState ? afterState.get(b.id) : NO_MODEL;
      if (!sa || !sb || sameVerdict(sa, sb)) continue;
      stateSentences.push(`Walk to ${b.id}: ${statePhrase(sa, mm2)} \u2192 ${statePhrase(sb, mm2)}`);
    }
  }
  for (const r of base.rooms) {
    if (r.change === "added") base.summary.push(`Added ${name(r.id, r.label)} (${m22(r.areaAfterM2)})`);
    else if (r.change === "removed") base.summary.push(`Removed ${name(r.id, r.label)} (${m22(r.areaBeforeM2)})`);
    else if (r.change === "relabeled") base.summary.push(`Relabeled ${r.id} to "${r.label ?? ""}"`);
    else if (r.change === "moved") base.summary.push(`Moved ${name(r.id, r.label)} ${offsetPhrase(r.offset)}`);
    else {
      const delta = r.areaAfterM2 - r.areaBeforeM2;
      const edge = Object.entries(r.edges).reduce((m, e2) => Math.abs(e2[1]) > Math.abs(m[1]) ? e2 : m);
      const edgeNote = Math.abs(edge[1]) > EDGE_EPS_MM ? `; ${edge[0]} edge ${edge[1] > 0 ? "+" : ""}${mm2(edge[1])}` : "";
      base.summary.push(`${name(r.id, r.label)} ${delta >= 0 ? "+" : ""}${m22(delta)}${edgeNote}`);
    }
  }
  for (const o of base.openings) {
    const side = o.change === "removed" ? fabricBefore : fabricAfter;
    const who2 = side.hosts.get(o.id)?.name ?? `${o.kind} ${o.id}`;
    if (o.change === "added") base.summary.push(`Added ${who2} (${mm2(o.widthAfterMm)})`);
    else if (o.change === "removed") base.summary.push(`Removed ${who2}`);
    else {
      if (o.change === "resized") base.summary.push(`${who2} width ${mm2(o.widthBeforeMm)} \u2192 ${mm2(o.widthAfterMm)}`);
      if (o.hostBefore !== void 0) {
        const was = o.relationBefore ?? o.hostBefore;
        const now = o.relationAfter ?? o.hostAfter;
        const host = was !== now ? `${was} \u2192 ${now}` : `${o.hostBefore} \u2192 ${o.hostAfter}`;
        base.summary.push(`${who2} re-hosted: ${host}`);
      }
      if (o.betweenBefore !== void 0)
        base.summary.push(`${who2} joins ${spacesPhrase(o.betweenBefore)} \u2192 ${spacesPhrase(o.between ?? [])}`);
    }
  }
  for (const f of base.furniture)
    base.summary.push(`${f.change === "added" ? "Added" : "Removed"} ${f.category} ${f.id}`);
  for (const w2 of base.walls) {
    const following = w2.follows ? `, following ${listPhrase(w2.follows.map((id) => changedRooms.get(id) ?? id))}` : "";
    const thick = w2.thicknessBeforeMm !== void 0 && w2.thicknessAfterMm !== void 0 ? `; thickness ${mm2(w2.thicknessBeforeMm)} \u2192 ${mm2(w2.thicknessAfterMm)}` : "";
    if (w2.change === "added")
      base.summary.push(
        `Added ${w2.name} (${w2.category}, ${mm2(w2.lengthAfterMm)} long, ${mm2(w2.thicknessAfterMm)} thick)`
      );
    else if (w2.change === "removed") base.summary.push(`Removed ${w2.name}`);
    else if (w2.change === "moved") base.summary.push(`Moved ${w2.name} ${offsetPhrase(w2.offset)}${following}${thick}`);
    else if (w2.change === "resized")
      base.summary.push(
        `${capitalise(w2.name)} ${mm2(w2.lengthBeforeMm)} \u2192 ${mm2(w2.lengthAfterMm)} long${following}${thick}`
      );
    else base.summary.push(`${capitalise(w2.name)} thickness ${mm2(w2.thicknessBeforeMm)} \u2192 ${mm2(w2.thicknessAfterMm)}`);
  }
  for (const c of base.circulation) {
    base.summary.push(
      `Walk to ${c.roomId}: ${mm2(c.walkDistanceBeforeMm)} \u2192 ${mm2(c.walkDistanceAfterMm)} (pinch ${mm2(c.bottleneckBeforeMm)} \u2192 ${mm2(c.bottleneckAfterMm)})`
    );
  }
  base.summary.push(...stateSentences);
  return base;
}

// src/unified-diff.ts
function lcs(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  return dp;
}
function opsOf(a, b) {
  const dp = lcs(a, b);
  const ops = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      ops.push({ tag: " ", line: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      ops.push({ tag: "-", line: a[i] });
      i++;
    } else {
      ops.push({ tag: "+", line: b[j] });
      j++;
    }
  }
  while (i < a.length) ops.push({ tag: "-", line: a[i++] });
  while (j < b.length) ops.push({ tag: "+", line: b[j++] });
  return ops;
}
function unifiedDiff(aText, bText, aName = "a/broken.arch", bName = "b/fixed.arch", context = 3) {
  if (aText === bText) return "";
  const split = (t) => {
    const lines = t.split("\n");
    if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
    return lines;
  };
  const a = split(aText);
  const b = split(bText);
  const ops = opsOf(a, b);
  const changed = ops.map((o) => o.tag !== " ");
  const out = [`--- ${aName}`, `+++ ${bName}`];
  let idx = 0;
  while (idx < ops.length) {
    if (!changed[idx]) {
      idx++;
      continue;
    }
    const start = Math.max(0, idx - context);
    let end = idx;
    while (end < ops.length) {
      if (changed[end]) {
        end++;
        continue;
      }
      let next = end;
      while (next < ops.length && !changed[next]) next++;
      if (next < ops.length && next - end <= context * 2) {
        end = next;
      } else {
        break;
      }
    }
    end = Math.min(ops.length, end + context);
    let aLine = 1;
    let bLine = 1;
    for (let k = 0; k < start; k++) {
      if (ops[k].tag !== "+") aLine++;
      if (ops[k].tag !== "-") bLine++;
    }
    let aCount = 0;
    let bCount = 0;
    for (let k = start; k < end; k++) {
      if (ops[k].tag !== "+") aCount++;
      if (ops[k].tag !== "-") bCount++;
    }
    out.push(`@@ -${aLine},${aCount} +${bLine},${bCount} @@`);
    for (let k = start; k < end; k++) out.push(`${ops[k].tag}${ops[k].line}`);
    idx = end;
  }
  return out.join("\n") + "\n";
}

// src/lock.ts
function parseLockList(text) {
  return [...new Set(text.split(",").map((s) => s.trim()))].filter((s) => s !== "");
}
function lockSpanOf(span, file) {
  if (!span) return void 0;
  return { span: [span.start, span.end], ...file !== void 0 ? { file } : {} };
}
var word = (kind) => kind === "walls" ? "wall" : kind;
function checkLocks(ids, before, after, changed) {
  const locked = [...new Set(ids)];
  const out = {
    ok: false,
    checked: before !== null && after !== null,
    locked,
    violations: [],
    refused: []
  };
  if (!before || !after) return out;
  const byId = /* @__PURE__ */ new Map();
  for (const c of changed) if (c.id !== void 0 && c.derived !== true) byId.set(c.id, c);
  for (const id of locked) {
    const a = before.elements.get(id);
    const b = after.elements.get(id);
    const spans = { ...a?.span ? { before: a.span } : {}, ...b?.span ? { after: b.span } : {} };
    if (!a && !b) {
      const upper = before.upper.has(id) || after.upper.has(id);
      out.refused.push({
        code: "E_LOCK_UNNAMED",
        id,
        message: upper ? `The lock "${id}" names an element above the lowest storey, which impact does not compare yet.` : `The lock "${id}" names no element in either version of the plan.`,
        hint: upper ? "Lock elements of the lowest storey." : `A lock names an element by the id= written on it: write id=${id} on the element you mean, or lock an id the plan writes.`
      });
      continue;
    }
    const auto = a && !a.written || b && !b.written;
    if (auto) {
      const kind2 = word((b ?? a).kind);
      out.refused.push({
        code: "E_LOCK_UNNAMED",
        id,
        message: `The lock "${id}" names a ${kind2} whose id was assigned, not written: an assigned id shifts when a statement is inserted ahead of it or the rooms around it change, so the lock could follow another ${kind2}.`,
        hint: `Write an id on the ${kind2} in both versions (e.g. id=entry) and lock that name.`,
        ...spans
      });
      continue;
    }
    const c = byId.get(id);
    if (!c || c.change === "relabeled") continue;
    const kind = word((b ?? a).kind);
    const swung = a?.swing !== void 0 && b?.swing !== void 0 && a.swing !== b.swing;
    const swingPhrase = swung ? `swing ${a.swing} \u2192 ${b.swing}` : "";
    const change = c.change === "added" ? "appeared" : c.change === "removed" ? "vanished" : c.change === "changed" && swung ? "swing" : c.change;
    const detail = change === "vanished" ? "vanished" : change === "appeared" ? "appeared" : change === "swing" ? swingPhrase : swung ? `${c.detail}; ${swingPhrase}` : c.detail;
    out.violations.push({
      code: "E_LOCKED_ELEMENT_CHANGED",
      id,
      kind: c.kind,
      change,
      detail,
      message: `Locked ${kind} "${id}" ${detail}.`,
      ...spans
    });
  }
  out.ok = out.violations.length === 0 && out.refused.length === 0;
  return out;
}

// src/impact.ts
var MAX_WHY_DEPTH = 32;
var letChangePhrase = (l) => l.reads ? `reads ${l.reads.join(", ")}` : l.before === void 0 && l.after === void 0 ? "changed" : `${l.before ?? "(none)"} \u2192 ${l.after ?? "(none)"}`;
var textOf = (l) => l ? l.topText || l.anyText || void 0 : void 0;
var cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
function stripped(v) {
  if (Array.isArray(v)) return v.map(stripped);
  if (v !== null && typeof v === "object") {
    const out = {};
    for (const [k, val] of Object.entries(v)) {
      if (k === "span" || k === "line" || k.endsWith("Span") || k.startsWith("_")) continue;
      out[k] = stripped(val);
    }
    return out;
  }
  return v;
}
var keyOf = (v) => JSON.stringify(stripped(v)) ?? "";
function exprReads(e2, out, bound = /* @__PURE__ */ new Set()) {
  if (e2.t === "ref" && !e2.name.includes(".") && !bound.has(e2.name)) out.add(e2.name);
  else if (e2.t === "call" && !bound.has(e2.callee)) out.add(e2.callee);
  const inner = e2.t === "fnlit" ? /* @__PURE__ */ new Set([...bound, ...e2.params]) : bound;
  for (const c of exprChildren(e2)) exprReads(c, out, inner);
}
function letText(source, s) {
  if (!s.span) return "";
  const text = source.slice(s.span.start, s.span.end);
  const eq = text.indexOf("=");
  return eq < 0 ? text : text.slice(eq + 1).trim();
}
function bindingsOf(source, plan) {
  const lets = /* @__PURE__ */ new Map();
  const places = /* @__PURE__ */ new Map();
  if (!plan) return { lets, places };
  const comps = /* @__PURE__ */ new Map();
  const seen = /* @__PURE__ */ new Set();
  const collect = (m) => {
    for (const [n, c] of m ?? []) {
      if (seen.has(c)) continue;
      seen.add(c);
      if (!comps.has(n)) comps.set(n, c);
      collect(c.scope);
    }
  };
  collect(plan.components);
  const bind = (name, part, value, text, top) => {
    const prev = lets.get(name);
    const reads = prev?.reads ?? /* @__PURE__ */ new Set();
    if (value) exprReads(value, reads);
    reads.delete(name);
    lets.set(name, {
      key: `${prev ? `${prev.key};` : ""}${part}`,
      reads,
      topText: prev?.topText || (top ? text : ""),
      anyText: prev?.anyText || text
    });
  };
  const argsOf = (callee, args) => {
    const def = comps.get(callee);
    if (!def) return;
    def.params.forEach((p, k) => {
      const a = args[k];
      bind(p, `arg:${a ? keyOf(a) : ""}`, a, "", false);
    });
  };
  const walk = (body, top, file) => {
    for (const s of body) {
      if (s.kind === "let" || s.kind === "assign") {
        const text = s.kind === "let" && file === void 0 ? letText(source, s) : "";
        bind(s.name, `${s.kind}:${keyOf(s.value)}`, s.value, text, top);
      } else if (s.kind === "for") bind(s.varName, `for:${keyOf(s.iter)}`, s.iter, "", false);
      else if (s.kind === "place" || s.kind === "instance") argsOf(s.name, s.args);
      for (const b of statementBodies(s)) walk(b, false, file);
    }
  };
  walk(plan.body, true, void 0);
  for (const c of seen) walk(c.body, false, c.file);
  const walkPlaces = (body, prefix, stack) => {
    for (const s of body) {
      if (s.kind === "place") {
        const path = prefix ? `${prefix}.${s.alias}` : s.alias;
        const at = /* @__PURE__ */ new Set();
        exprReads(s.at.x, at);
        exprReads(s.at.y, at);
        const def = comps.get(s.name);
        const args = /* @__PURE__ */ new Map();
        def?.params.forEach((p, k) => {
          const reads = /* @__PURE__ */ new Set();
          const a = s.args[k];
          if (a) exprReads(a, reads);
          args.set(p, reads);
        });
        places.set(path, { at, args });
        if (def && !stack.has(s.name)) walkPlaces(def.body, path, /* @__PURE__ */ new Set([...stack, s.name]));
      }
      for (const b of statementBodies(s)) walkPlaces(b, prefix, stack);
    }
  };
  walkPlaces(plan.body, "", /* @__PURE__ */ new Set());
  return { lets, places };
}
function nameOf(e2) {
  if (e2.kind === "walls")
    return { name: e2._instance ? `walls from rooms in ${e2._instance}` : "walls from rooms", derived: true };
  if (e2.kind === "opening") {
    const d = e2._derived;
    if (d && !d.idAuthored) return { name: `opening between ${d.between[0]} and ${d.between[1]}`, derived: true };
  }
  return { name: e2.id, derived: false };
}
var parentPath = (path) => {
  const k = path.lastIndexOf(".");
  return k < 0 ? "" : path.slice(0, k);
};
function wallName(w2) {
  const run = w2._derived ? /~(\d+)$/.exec(w2.id) : null;
  return `${wallPhraseOf(w2)}${run ? ` (run ${run[1]})` : ""}`;
}
function sideDiagnostics(source, opts) {
  const compiled = compileUncached(source, { world: opts.world, plugins: opts.plugins });
  return [
    ...compiled.diagnostics.map((d) => ({ d, channel: "compile" })),
    ...lint(source, { world: opts.world, plugins: opts.plugins }).map((d) => ({ d, channel: "lint" }))
  ];
}
function readSide(source, opts) {
  const aopts = { world: opts.world, plugins: opts.plugins };
  const { ir, levels, plan } = resolvePlan(source, aopts);
  const bound = bindingsOf(source, plan);
  const keeps = ir ? keepResultsOf(ir, levels) : void 0;
  const side = {
    ok: ir !== null,
    ir,
    allElements: ir ? levels.length > 0 ? levels.flatMap((l) => l.ir.elements) : ir.elements : [],
    diagnostics: sideDiagnostics(source, opts),
    rows: /* @__PURE__ */ new Map(),
    derivedRows: /* @__PURE__ */ new Map(),
    fp: /* @__PURE__ */ new Map(),
    kind: /* @__PURE__ */ new Map(),
    name: /* @__PURE__ */ new Map(),
    derived: /* @__PURE__ */ new Set(),
    stmt: /* @__PURE__ */ new Map(),
    lets: bound.lets,
    places: bound.places,
    instance: /* @__PURE__ */ new Map(),
    axes: /* @__PURE__ */ new Map(),
    rooms: /* @__PURE__ */ new Map(),
    bodies: /* @__PURE__ */ new Map(),
    contactsTruncated: false,
    at: /* @__PURE__ */ new Map(),
    size: /* @__PURE__ */ new Map(),
    ...keeps ? { keeps } : {},
    levels,
    lock: { elements: /* @__PURE__ */ new Map(), upper: /* @__PURE__ */ new Set() }
  };
  if (!ir) return side;
  const index = plan ? indexStatements(plan) : void 0;
  const deps = index ? dependsFacts(ir, index) : void 0;
  for (const r of deps?.elements ?? []) side.rows.set(r.id, r);
  for (const r of deps?.derived_walls ?? []) side.derivedRows.set(r.name, r);
  side.contactsTruncated = deps?.contacts_truncated === true;
  for (const e2 of ir.elements) {
    if (e2.kind === "walls" || e2.kind === "wall" || side.kind.has(e2.id)) continue;
    side.kind.set(e2.id, e2.kind);
    if (e2.kind === "room") side.rooms.set(e2.id, e2);
    if (e2.kind === "furniture") side.bodies.set(e2.id, e2);
    const n = nameOf(e2);
    side.name.set(e2.id, n.name);
    if (n.derived) side.derived.add(e2.id);
    if (e2._instance !== void 0) side.instance.set(e2.id, e2._instance);
    const { host: _host, ...rest } = e2;
    side.fp.set(e2.id, keyOf(e2.kind === "door" || e2.kind === "window" || e2.kind === "opening" ? rest : e2));
    const s = index?.statement(e2.span, e2._file);
    if (s && !n.derived) side.stmt.set(e2.id, keyOf(s));
    const p = e2;
    if (p.at && typeof p.at.x === "number") side.at.set(e2.id, p.at);
    if (p.size && typeof p.size.w === "number") side.size.set(e2.id, p.size);
  }
  for (const w2 of ir.walls) {
    if (side.kind.has(w2.id)) continue;
    side.kind.set(w2.id, "wall");
    if (!w2._derived) side.bodies.set(w2.id, w2);
    side.fp.set(w2.id, keepReads(w2));
    side.name.set(w2.id, w2._derived ? wallName(w2) : w2.id);
    if (w2._instance !== void 0) side.instance.set(w2.id, w2._instance);
    if (w2._derived) side.derived.add(w2.id);
    const s = w2._derived ? void 0 : index?.statement(w2.span, w2._file);
    if (s) side.stmt.set(w2.id, keyOf(s));
  }
  for (const a of ir.axes ?? []) side.axes.set(a.label, `${a.axis}:${a.pos}`);
  side.lock = lockSideOf(ir, levels, index);
  return side;
}
function idWritten(e2, index) {
  const flag = e2._idAuthored;
  if (flag !== void 0) return flag;
  if (e2.kind === "door" || e2.kind === "window" || e2.kind === "furniture" || e2.kind === "walls") return false;
  if (e2.kind === "wall") return false;
  const d = e2.kind === "opening" ? e2._derived : void 0;
  if (d) return d.idAuthored;
  const s = index?.statement(e2.span, e2._file);
  return typeof s?.id === "string" && s.id !== "";
}
function lockSideOf(ir, levels, index) {
  const elements = /* @__PURE__ */ new Map();
  const add = (e2) => {
    if (elements.has(e2.id)) return;
    const span = lockSpanOf(e2.span, e2._file);
    const door = e2.kind === "door" ? e2 : void 0;
    elements.set(e2.id, {
      kind: e2.kind,
      written: idWritten(e2, index),
      ...span ? { span } : {},
      ...door?.hinge !== void 0 && door.swing !== void 0 ? { swing: `${door.hinge} ${door.swing}` } : {}
    });
  };
  for (const e2 of ir.elements) if (e2.kind !== "walls" && e2.kind !== "wall") add(e2);
  for (const w2 of ir.walls) add(w2);
  const upper = /* @__PURE__ */ new Set();
  for (const l of levels) {
    if (l.ir === ir) continue;
    for (const e2 of l.ir.elements) if (!elements.has(e2.id)) upper.add(e2.id);
    for (const w2 of l.ir.walls) if (!elements.has(w2.id)) upper.add(w2.id);
  }
  return { elements, upper };
}
var EDGE_EPS_MM2 = 10;
var mm = (v) => `${Math.round(v)} mm`;
var m2 = (v) => `${v.toFixed(1).replace(/\.0$/, "")} m\xB2`;
function offsetPhrase2(o) {
  const parts = [];
  if (Math.abs(o.dx) >= 0.5) parts.push(`${mm(Math.abs(o.dx))} ${o.dx > 0 ? "right" : "left"}`);
  if (Math.abs(o.dy) >= 0.5) parts.push(`${mm(Math.abs(o.dy))} ${o.dy > 0 ? "down" : "up"}`);
  return parts.length > 0 ? parts.join(", ") : "less than 1 mm";
}
var spaces = (s) => !s || s.length === 0 ? "nothing" : s.join(" and ");
function roomDetail(r) {
  if (r.change === "moved") return `moved ${offsetPhrase2(r.offset)}`;
  if (r.change === "resized") {
    const edges = Object.entries(r.edges).filter(([, v]) => Math.abs(v) > EDGE_EPS_MM2).map(([k, v]) => `${k} edge ${v > 0 ? "+" : ""}${mm(v)}`);
    return `resized (${m2(r.areaBeforeM2)} \u2192 ${m2(r.areaAfterM2)}${edges.length > 0 ? `; ${edges.join(", ")}` : ""})`;
  }
  if (r.change === "relabeled") return `relabeled "${r.label ?? ""}"`;
  return r.change;
}
function openingDetail(o) {
  const parts = [];
  if (o.change === "resized") parts.push(`width ${mm(o.widthBeforeMm)} \u2192 ${mm(o.widthAfterMm)}`);
  if (o.hostBefore !== void 0) {
    const was = o.relationBefore ?? o.hostBefore;
    const now = o.relationAfter ?? o.hostAfter;
    parts.push(`re-hosted ${was !== now ? `${was} \u2192 ${now}` : `${o.hostBefore} \u2192 ${o.hostAfter}`}`);
  }
  if (o.betweenBefore !== void 0) parts.push(`joins ${spaces(o.betweenBefore)} \u2192 ${spaces(o.between)}`);
  if (parts.length === 0) return o.change;
  return o.change === "resized" ? parts.join("; ") : `re-hosted: ${parts.join("; ").replace(/^re-hosted /, "")}`;
}
function wallDetail(w2) {
  const thick = w2.thicknessBeforeMm !== void 0 && w2.thicknessAfterMm !== void 0 ? `thickness ${mm(w2.thicknessBeforeMm)} \u2192 ${mm(w2.thicknessAfterMm)}` : "";
  if (w2.change === "moved") return `moved ${offsetPhrase2(w2.offset)}${thick ? `; ${thick}` : ""}`;
  if (w2.change === "resized")
    return `resized (${mm(w2.lengthBeforeMm)} \u2192 ${mm(w2.lengthAfterMm)} long${thick ? `; ${thick}` : ""})`;
  if (w2.change === "rethickened") return thick;
  return w2.change;
}
function impact(before, after, opts = {}) {
  const beforeOpts = { ...opts, world: opts.beforeWorld ?? opts.world };
  const A = readSide(before, beforeOpts);
  const B = readSide(after, opts);
  const ok = A.ok && B.ok;
  const report = {
    ok,
    lets: [],
    changed: [],
    held: [],
    ...ok && A.contactsTruncated ? { contacts_truncated: true } : {},
    // Both sides resolved: a broken keep is reported once, in `keeps`, never also here.
    diagnostics: diagnosticDelta(A, B, ok),
    // After `diagnostics`, before `summary`, as the JSON prints it; only when there is a keep.
    ...ok && (A.keeps || B.keeps) ? { keeps: keepDelta(A, B) } : {},
    summary: []
  };
  if (ok) {
    const diff = diffSides(
      before,
      after,
      { world: beforeOpts.world, plugins: opts.plugins },
      { world: opts.world, plugins: opts.plugins }
    );
    buildChanges(A, B, diff, report);
  }
  const { summary: _summary, ...head } = report;
  const out = opts.lock ? { ...head, lock: checkLocks(opts.lock, ok ? A.lock : null, ok ? B.lock : null, report.changed), summary: [] } : report;
  out.summary = summaryOf(out);
  return out;
}
function buildChanges(A, B, diff, report) {
  const letNames = [.../* @__PURE__ */ new Set([...A.lets.keys(), ...B.lets.keys()])].sort(cmp);
  const lets = /* @__PURE__ */ new Map();
  const texts = (n) => {
    const a = textOf(A.lets.get(n));
    const b = textOf(B.lets.get(n));
    return { ...a !== void 0 ? { before: a } : {}, ...b !== void 0 ? { after: b } : {} };
  };
  for (const n of letNames) if (A.lets.get(n)?.key !== B.lets.get(n)?.key) lets.set(n, { name: n, ...texts(n) });
  for (let pass = 0; pass < letNames.length; pass++) {
    let grew = false;
    for (const n of letNames) {
      if (lets.has(n)) continue;
      const reads = [...B.lets.get(n)?.reads ?? []].filter((r) => lets.has(r)).sort(cmp);
      if (reads.length === 0) continue;
      lets.set(n, { name: n, ...texts(n), reads });
      grew = true;
    }
    if (!grew) break;
  }
  report.lets = [...lets.values()].sort((x, y) => cmp(x.name, y.name));
  const nodes = /* @__PURE__ */ new Map();
  const detail = /* @__PURE__ */ new Map();
  const roomById = new Map(diff.rooms.map((r) => [r.id, r]));
  const openingById = new Map(diff.openings.map((o) => [`${o.kind}\0${o.id}`, o]));
  const wallByKey = /* @__PURE__ */ new Map();
  for (const w2 of diff.walls) wallByKey.set(w2.id ?? `\0${w2.name}`, w2);
  const ids = [.../* @__PURE__ */ new Set([...A.kind.keys(), ...B.kind.keys()])].sort(cmp);
  for (const id of ids) {
    const kind = B.kind.get(id) ?? A.kind.get(id);
    const inA = A.kind.has(id);
    const inB = B.kind.has(id);
    const set = (change, d, brief2 = d) => {
      nodes.set(id, { change, brief: brief2 });
      detail.set(id, d);
    };
    if (kind === "room" && roomById.has(id)) {
      const r = roomById.get(id);
      set(r.change, roomDetail(r), r.change === "moved" ? roomDetail(r) : r.change);
      continue;
    }
    if (kind === "wall") {
      const derived = (inB ? B : A).derived.has(id);
      const w2 = wallByKey.get(derived ? `\0${B.name.get(id) ?? A.name.get(id)}` : id);
      if (w2) set(w2.change, wallDetail(w2), w2.change === "moved" ? wallDetail(w2) : w2.change);
      continue;
    }
    if (!inA || !inB) {
      set(inB ? "added" : "removed", inB ? "added" : "removed");
      continue;
    }
    const o = openingById.get(`${kind}\0${id}`);
    if (o && (o.change === "resized" || o.change === "rehosted")) {
      set(
        o.change,
        openingDetail(o),
        o.change === "resized" ? `width ${mm(o.widthBeforeMm)} \u2192 ${mm(o.widthAfterMm)}` : "re-hosted"
      );
      continue;
    }
    if (A.fp.get(id) === B.fp.get(id)) continue;
    const pa = A.at.get(id);
    const pb = B.at.get(id);
    const sa = A.size.get(id);
    const sb = B.size.get(id);
    if (kind !== "room" && sa && sb && (sa.w !== sb.w || sa.h !== sb.h))
      set("resized", `resized (${mm(sa.w)} \xD7 ${mm(sa.h)} \u2192 ${mm(sb.w)} \xD7 ${mm(sb.h)})`, "resized");
    else if (kind !== "room" && pa && pb && (pa.x !== pb.x || pa.y !== pb.y)) {
      const d = `moved ${offsetPhrase2({ dx: pb.x - pa.x, dy: pb.y - pa.y })}`;
      set("moved", d);
    } else set("changed", "changed");
  }
  const nameOfId = (id) => B.name.get(id) ?? A.name.get(id) ?? id;
  const isLetNode = (k) => k.startsWith("let\0");
  const letBrief = (n) => {
    return letChangePhrase(lets.get(n));
  };
  const axisChanged = (label) => A.axes.get(label) !== B.axes.get(label);
  const moves = (key) => {
    if (isLetNode(key)) return lets.has(key.slice(4));
    if (key.startsWith("axis\0")) return axisChanged(key.slice(5));
    const n = nodes.get(key);
    return n !== void 0 && n.change !== "relabeled";
  };
  const brief = (key) => {
    if (isLetNode(key)) return letBrief(key.slice(4));
    if (key.startsWith("axis\0")) return "moved";
    return nodes.get(key).brief;
  };
  const display = (key) => {
    if (isLetNode(key)) return key.slice(4);
    if (key.startsWith("axis\0")) return `axis ${key.slice(5)}`;
    return nameOfId(key);
  };
  const placeOf = (path) => B.places.get(path) ?? A.places.get(path);
  const edges = (key) => {
    const out = [];
    if (isLetNode(key)) {
      for (const r of lets.get(key.slice(4))?.reads ?? []) out.push({ via: "param", key: `let\0${r}` });
      return out;
    }
    if (key.startsWith("axis\0")) return out;
    const row = B.rows.get(key) ?? A.rows.get(key);
    const drow = B.derivedRows.get(key) ?? A.derivedRows.get(key);
    for (const id of row?.on ?? drow?.on ?? []) if (id !== row?.hostWallId) out.push({ via: "on", key: id });
    if (row?.hostWallId !== void 0) out.push({ via: "host", key: row.hostWallId });
    for (const a of row?.axes ?? []) out.push({ via: "axis", key: `axis\0${a}` });
    const inst = B.instance.get(key) ?? A.instance.get(key);
    const params = /* @__PURE__ */ new Set();
    const resolve2 = (name, path) => {
      for (let cur = path; cur !== ""; cur = parentPath(cur)) {
        const arg = placeOf(cur)?.args.get(name);
        if (arg) {
          for (const r of arg) resolve2(r, parentPath(cur));
          return;
        }
      }
      params.add(name);
    };
    for (const p of row?.params ?? drow?.params ?? []) resolve2(p, inst ?? "");
    for (let cur = inst ?? ""; cur !== ""; cur = parentPath(cur))
      for (const r of placeOf(cur)?.at ?? []) resolve2(r, parentPath(cur));
    for (const p of [...params].sort(cmp)) if (lets.has(p)) out.push({ via: "param", key: `let\0${p}` });
    const kind = B.kind.get(key) ?? A.kind.get(key);
    const o = kind ? openingById.get(`${kind}\0${key}`) : void 0;
    if (o?.betweenBefore !== void 0)
      for (const r of [.../* @__PURE__ */ new Set([...o.betweenBefore, ...o.between ?? []])].sort(cmp))
        out.push({ via: "joins", key: r });
    return out;
  };
  const edited = (key) => {
    if (isLetNode(key) || key.startsWith("axis\0")) return false;
    const a = A.stmt.get(key);
    const b = B.stmt.get(key);
    if (a === void 0 && b === void 0) return false;
    return a !== b;
  };
  const rootOf = (key) => {
    if (edited(key)) return "edited";
    if (isLetNode(key)) return lets.get(key.slice(4)).reads ? void 0 : "let";
    if (key.startsWith("axis\0")) return "axis";
    return void 0;
  };
  const reaches = /* @__PURE__ */ new Map();
  const nextOf = /* @__PURE__ */ new Map();
  const onPath = /* @__PURE__ */ new Set();
  const reach = (key) => {
    const memo = reaches.get(key);
    if (memo !== void 0) return memo;
    if (rootOf(key) !== void 0) {
      reaches.set(key, true);
      return true;
    }
    onPath.add(key);
    let first;
    let found;
    for (const e2 of edges(key)) {
      if (onPath.has(e2.key) || !moves(e2.key)) continue;
      first ??= e2;
      if (reach(e2.key)) {
        found = e2;
        break;
      }
    }
    onPath.delete(key);
    nextOf.set(key, found ?? first);
    reaches.set(key, found !== void 0);
    return found !== void 0;
  };
  for (const id of ids) {
    const n = nodes.get(id);
    if (!n) continue;
    const why = [];
    const seen = /* @__PURE__ */ new Set([id]);
    let cur = id;
    let root = "unexplained";
    let truncated = false;
    for (; ; ) {
      const r = rootOf(cur);
      if (r !== void 0) {
        root = r;
        break;
      }
      reach(cur);
      const next = nextOf.get(cur);
      if (!next || seen.has(next.key)) break;
      if (why.length >= MAX_WHY_DEPTH) {
        truncated = true;
        break;
      }
      seen.add(next.key);
      why.push({ via: next.via, name: display(next.key), change: brief(next.key) });
      cur = next.key;
    }
    const derived = B.derived.has(id) || !B.kind.has(id) && A.derived.has(id);
    report.changed.push({
      name: nameOfId(id),
      ...derived ? {} : { id },
      kind: B.kind.get(id) ?? A.kind.get(id),
      ...derived ? { derived: true } : {},
      change: n.change,
      detail: detail.get(id),
      why,
      root,
      ...truncated ? { truncated: true } : {}
    });
  }
  const contactSteps = (id) => {
    const out = [];
    for (const c of A.rows.get(id)?.contacts ?? []) {
      const ra = A.rooms.get(c.room);
      const rb = B.rooms.get(c.room);
      const la = ra && roomEdgeLine(ra, c.edge);
      const lb = rb && roomEdgeLine(rb, c.edge);
      const body = B.bodies.get(id);
      if (!la || !lb || !body) continue;
      const d = keepHalfOf(lb.at - la.at);
      if (d === 0 || !liesOnLine(body, la.axis, la.at)) continue;
      const dir = la.axis === "x" ? d > 0 ? "right" : "left" : d > 0 ? "down" : "up";
      out.push({
        via: "contact",
        name: `${nameOfId(c.room)}.${c.edge}`,
        change: `moved ${fmtHalfLattice(Math.abs(d))} mm ${dir}`,
        contact: {
          room: c.room,
          edge: c.edge,
          axis: la.axis,
          stayed_mm: mmNumber(keepHalfOf(la.at)),
          moved_to_mm: mmNumber(keepHalfOf(lb.at)),
          gap_mm: mmNumber(Math.abs(d))
        }
      });
    }
    return out;
  };
  for (const id of ids) {
    if (nodes.has(id) || !A.kind.has(id) || !B.kind.has(id)) continue;
    if (A.fp.get(id) !== B.fp.get(id)) continue;
    const because = [
      ...edges(id).filter((e2) => e2.via !== "joins" && moves(e2.key)).map((e2) => ({ via: e2.via, name: display(e2.key), change: brief(e2.key) })),
      ...contactSteps(id)
    ];
    if (because.length === 0) continue;
    const derived = B.derived.has(id);
    report.held.push({
      name: nameOfId(id),
      ...derived ? {} : { id },
      kind: B.kind.get(id),
      ...derived ? { derived: true } : {},
      because
    });
  }
  report.changed.sort((x, y) => cmp(x.name, y.name) || cmp(x.change, y.change));
  report.held.sort((x, y) => cmp(x.name, y.name));
}
function elementOf(side, d) {
  const s = d.span;
  if (!s || d.file !== void 0) return void 0;
  let best;
  for (const e2 of side.allElements) {
    const es = e2.span;
    if (!es || e2._file !== void 0 || es.start > s.start || es.end < s.end) continue;
    if (!best || es.end - es.start < best.span.end - best.span.start) best = e2;
  }
  if (!best) return void 0;
  return nameOf(best).name;
}
var KEEP_CODE = "W_KEEP_VIOLATED";
function diagnosticDelta(A, B, dropKeeps) {
  const project = (side) => side.diagnostics.filter(({ d, channel }) => !(dropKeeps && channel === "compile" && d.code === KEEP_CODE)).map(({ d, channel }) => {
    const element = elementOf(side, d);
    const out = {
      code: d.code ?? "",
      severity: d.severity,
      ...element !== void 0 ? { element } : {},
      message: d.message,
      ...d.level !== void 0 ? { level: d.level } : {},
      channel
    };
    return { key: `${channel}\0${out.code}\0${element ?? ""}\0${d.level ?? ""}`, out };
  });
  const a = project(A);
  const b = project(B);
  const count = (xs) => {
    const m = /* @__PURE__ */ new Map();
    for (const x of xs) m.set(x.key, (m.get(x.key) ?? 0) + 1);
    return m;
  };
  const ca = count(a);
  const cb = count(b);
  let unchanged = 0;
  for (const [k, n] of ca) unchanged += Math.min(n, cb.get(k) ?? 0);
  const extra = (xs, other) => {
    const seen = /* @__PURE__ */ new Map();
    const out = [];
    for (const x of xs) {
      const n = (seen.get(x.key) ?? 0) + 1;
      seen.set(x.key, n);
      if (n > (other.get(x.key) ?? 0)) out.push(x.out);
    }
    return out.sort(
      (p, q) => cmp(p.element ?? "", q.element ?? "") || cmp(p.code, q.code) || (p.level ?? 0) - (q.level ?? 0) || cmp(p.message, q.message)
    );
  };
  return { broke: extra(b, ca), healed: extra(a, cb), unchanged_count: unchanged };
}
function keepReads(e2) {
  const r = e2;
  const pick = (ks) => {
    const out = {};
    for (const k of ks) if (r[k] !== void 0) out[k] = r[k];
    return out;
  };
  if (r.kind === "wall" || "points" in r) return keyOf(pick(["points", "arcs", "closed", "thickness"]));
  if (r.kind === "room") return keyOf(pick(["at", "size", "poly", "circle"]));
  return keyOf(pick(["at", "size", "width"]));
}
function storeyFacts(ir) {
  const out = /* @__PURE__ */ new Map();
  for (const e2 of ir.elements) {
    if (e2.kind === "walls" || e2.kind === "wall" || out.has(e2.id)) continue;
    out.set(e2.id, keepReads(e2));
  }
  for (const w2 of ir.walls) if (!out.has(w2.id)) out.set(w2.id, keepReads(w2));
  return out;
}
function targetReader(side) {
  const byLevel = /* @__PURE__ */ new Map();
  return (level, id) => {
    const k = level === void 0 ? "" : String(level);
    let m = byLevel.get(k);
    if (!m) {
      const ir = level === void 0 ? side.levels.length === 0 ? side.ir : null : side.levels.find((l) => l.level === level)?.ir;
      m = ir ? storeyFacts(ir) : /* @__PURE__ */ new Map();
      byLevel.set(k, m);
    }
    return m.get(id);
  };
}
function keepDelta(A, B) {
  const keyed = (rs) => {
    const seen = /* @__PURE__ */ new Map();
    return (rs ?? []).map((r) => {
      const base = `${r.level ?? ""}\0${r.keep}`;
      const n = seen.get(base) ?? 0;
      seen.set(base, n + 1);
      return { key: `${base}\0${n}`, base, n, r };
    });
  };
  const a = keyed(A.keeps);
  const b = keyed(B.keeps);
  const before = new Map(a.map((x) => [x.key, x.r]));
  const afterKeys = new Set(b.map((x) => x.key));
  const readA = targetReader(A);
  const readB = targetReader(B);
  const changedOf = (r) => {
    const out2 = [];
    const levels = r.levels ?? [r.level];
    for (const ref of keepRefsOf(r.node)) {
      const name = ref.t === "axis" ? `axis ${ref.label}` : ref.t === "room" ? ref.room : ref.id;
      if (out2.includes(name)) continue;
      const moved = ref.t === "axis" ? A.axes.get(ref.label) !== B.axes.get(ref.label) : levels.some((lv) => readA(lv, name) !== readB(lv, name));
      if (moved) out2.push(name);
    }
    return out2;
  };
  const row = (x, grade, residual) => {
    const { r } = x;
    const span = r.node.span;
    return {
      keep: r.keep,
      grade,
      ...r.level !== void 0 ? { level: r.level } : {},
      occurrence: x.n + 1,
      residual_mm: residual,
      ...r.at ? { at: r.at } : {},
      changed: changedOf(r),
      ...span ? { span: [span.start, span.end] } : {}
    };
  };
  const brokenHard = (r) => r.grade === "hard" && !r.holds;
  const out = { broke: [], held: [], healed: [], added: [], removed: [], unchanged_count: 0 };
  for (const x of b) {
    const { key, r } = x;
    const p = before.get(key);
    if (!p) {
      out.added.push(row(x, r.grade, { after: mmNumber(r.h) }));
      continue;
    }
    const residual = { before: mmNumber(p.h), after: mmNumber(r.h) };
    const moved = p.h !== r.h;
    const flipped = p.grade !== r.grade;
    const grade = flipped ? { before: p.grade, after: r.grade } : r.grade;
    if (flipped && brokenHard(r)) out.broke.push(row(x, grade, residual));
    else if (flipped && brokenHard(p)) out.healed.push(row(x, grade, residual));
    else if (!r.holds && (p.holds || moved)) out.broke.push(row(x, grade, residual));
    else if (r.holds && !p.holds) out.healed.push(row(x, grade, residual));
    else if (r.holds && p.holds) {
      const k = row(x, grade, residual);
      if (k.changed.length > 0 || moved) out.held.push(k);
      else out.unchanged_count++;
    } else out.unchanged_count++;
  }
  for (const x of a) if (!afterKeys.has(x.key)) out.removed.push(row(x, x.r.grade, { before: mmNumber(x.r.h) }));
  return out;
}
function keepLine(k) {
  const mm2 = (v) => fmtHalfLattice(Math.round((v ?? 0) * 2e3));
  const where = k.at ? ` at ${k.at.target}${k.at.level !== void 0 ? `, level ${k.at.level}` : ""}${k.at.edge !== void 0 ? `, ${k.at.edge} edge` : ""}` : "";
  const residual = k.residual_mm.before === void 0 ? `added, residual ${mm2(k.residual_mm.after)} mm` : k.residual_mm.after === void 0 ? `removed, residual was ${mm2(k.residual_mm.before)} mm` : `residual ${mm2(k.residual_mm.before)} \u2192 ${mm2(k.residual_mm.after)} mm`;
  const grade = typeof k.grade === "string" ? k.grade : `${k.grade.before} \u2192 ${k.grade.after}`;
  const level = k.level !== void 0 ? `, level ${k.level}` : "";
  const occurrence = k.occurrence > 1 ? `, occurrence ${k.occurrence}` : "";
  return `  keep ${k.keep} (${grade}${level}${occurrence}): ${residual}${where}`;
}
var VIA_WORD = {
  on: "on",
  host: "host",
  axis: "at",
  param: "reads",
  joins: "joins",
  contact: "on"
};
var stepPhrase = (s) => `${VIA_WORD[s.via]} ${s.name} (${s.change})`;
function heldPhrase(h) {
  const groups = /* @__PURE__ */ new Map();
  const deps = [];
  for (const s of h.because) {
    if (!s.contact) {
      deps.push(s);
      continue;
    }
    const k = `${s.contact.axis} ${s.contact.stayed_mm} ${s.contact.moved_to_mm}`;
    const g = groups.get(k);
    if (g) g.names.push(s.name);
    else groups.set(k, { c: s.contact, names: [s.name] });
  }
  const clauses = [...groups.values()].map(
    ({ c, names }) => `at ${c.axis} ${c.stayed_mm} while ${names.join(" / ")} moved to ${c.axis} ${c.moved_to_mm} (${c.gap_mm} mm)`
  );
  const tail = deps.length > 0 ? `; what it depends on changed: ${deps.map(stepPhrase).join(", ")}` : "";
  return `stayed${clauses.length > 0 ? ` ${clauses.join(" and ")}` : ""}${tail}`;
}
var who = (x) => x.derived ? x.name : `${x.kind} ${x.name}`;
function summaryOf(r) {
  const out = [];
  if (!r.ok)
    out.push(
      "Not compared: a side does not resolve; its errors are under Broke (or unchanged, when both sides have them)"
    );
  const head = (title, n) => {
    out.push(`${title} (${n})${n === 0 ? ": none" : ":"}`);
  };
  if (r.lets.length > 0) {
    head("Lets", r.lets.length);
    for (const l of r.lets) out.push(`  ${l.name}: ${letChangePhrase(l)}`);
  }
  head("Changed", r.changed.length);
  for (const c of r.changed) {
    out.push(`  ${who(c)} ${c.detail}`);
    const chain = c.why.map(stepPhrase).join(" \u2190 ");
    const end = c.root === "edited" ? `${c.why.length === 0 ? "its own statement" : "that statement"} was edited` : c.root === "unexplained" ? "no recorded dependency reaches a change" : "";
    out.push(`    why: ${[chain, end].filter((x) => x !== "").join("; ")}${c.truncated ? " (truncated)" : ""}`);
  }
  head("Held", r.held.length);
  for (const h of r.held) out.push(`  ${who(h)} ${heldPhrase(h)}`);
  if (r.contacts_truncated)
    out.push("  (contacts truncated on the before side: too many room edges; held may be incomplete)");
  const diag = (title, ds) => {
    head(title, ds.length);
    for (const d of ds)
      out.push(
        `  ${d.code}${d.element !== void 0 ? ` on ${d.element}` : ""}${d.level !== void 0 ? ` (level ${d.level})` : ""}: ${d.message}`
      );
  };
  diag("Broke", r.diagnostics.broke);
  diag("Healed", r.diagnostics.healed);
  out.push(`Unchanged diagnostics: ${r.diagnostics.unchanged_count}`);
  if (r.keeps) {
    const keeps = (title, ks, always) => {
      if (!always && ks.length === 0) return;
      head(title, ks.length);
      for (const k of ks) {
        out.push(keepLine(k));
        if (k.changed.length > 0) out.push(`    changed: ${k.changed.join(", ")}`);
      }
    };
    keeps("Keeps broke", r.keeps.broke, true);
    keeps("Keeps held", r.keeps.held, true);
    keeps("Keeps healed", r.keeps.healed, true);
    keeps("Keeps added", r.keeps.added, false);
    keeps("Keeps removed", r.keeps.removed, false);
  }
  if (r.lock) {
    const l = r.lock;
    out.push(
      `Locked (${l.locked.length}): ${!l.checked ? "not checked, a side does not resolve" : l.ok ? "none changed" : `${l.violations.length} changed, ${l.refused.length} refused`}`
    );
    for (const v of l.violations) out.push(`  ${v.code}: ${v.message}`);
    for (const f of l.refused) out.push(`  ${f.code}: ${f.message} ${f.hint}`);
  }
  return out;
}
function applyLetOverride(source, name, value) {
  const refuse = (message, hints = [], span2) => ({
    ok: false,
    diagnostics: [{ severity: "error", code: "E_SET_OVERRIDE", message, ...span2 ? { span: span2 } : {}, hints }]
  });
  const lexed = lex(value.trim());
  const toks = lexed.tokens.filter((t) => t.type !== "eof");
  const literal = lexed.errors.length === 0 && (toks.length === 1 && toks[0].type === "number" || toks.length === 2 && toks[0].type === "minus" && toks[1].type === "number");
  if (!literal)
    return refuse(`\`--set ${name}=${value}\`: the value is not a numeric literal`, [
      "Give one number as the language writes it: 4500, 4.5m, 45cm or -200. A bare number is millimetres (a plan's units are always mm)."
    ]);
  const { plan, diagnostics } = parseForOverride(source);
  if (!plan) return { ok: false, diagnostics: diagnostics.filter((d) => d.severity === "error") };
  const top = plan.body.filter((s2) => s2.kind === "let" && s2.name === name);
  const assigned = plan.body.some((s2) => s2.kind === "assign" && s2.name === name);
  const lets = [...new Set(plan.body.filter((s2) => s2.kind === "let").map((s2) => s2.name))].sort(cmp);
  if (top.length === 0) {
    const hint = closest(name, lets);
    return refuse(`\`--set ${name}=\u2026\`: "${name}" is not a top-level \`let\` of this plan`, [
      ...hint ? [`Did you mean "${hint}"?`] : [],
      lets.length > 0 ? `The top-level lets are: ${lets.join(", ")}.` : "This plan has no top-level `let`; compare two files with `--against old.arch` instead."
    ]);
  }
  const s = top[0];
  if (top.length > 1 || assigned)
    return refuse(
      `\`--set ${name}=\u2026\`: "${name}" is ${assigned ? "reassigned" : "declared more than once"} at the top level, so one value cannot stand for it`,
      ["Bind one `let` per name, or compare two files with `--against old.arch`."],
      s.span
    );
  if (s.value.t === "fnlit")
    return refuse(`\`--set ${name}=\u2026\`: "${name}" is a value-function, not a number`, [], s.span);
  const span = s.span;
  const text = source.slice(span.start, span.end);
  const eq = text.indexOf("=");
  const lead = text.slice(eq + 1).length - text.slice(eq + 1).trimStart().length;
  const start = span.start + eq + 1 + lead;
  const v = value.trim();
  return {
    ok: true,
    source: `${source.slice(0, start)}${v}${source.slice(span.end)}`,
    name,
    before: source.slice(start, span.end),
    after: v
  };
}
function parseForOverride(source) {
  const out = parse(source);
  const failed = out.diagnostics.some((d) => d.severity === "error");
  return { plan: failed ? null : out.plan ?? null, diagnostics: out.diagnostics };
}

// src/error-catalog/entry.ts
var e = /* @__NO_SIDE_EFFECTS__ */ (message, cause, fix, example, fixed) => ({
  severity: "error",
  message,
  cause,
  fix,
  example,
  ...fixed === void 0 ? {} : { fixed }
});
var w = /* @__NO_SIDE_EFFECTS__ */ (message, cause, fix, example, fixed) => ({
  severity: "warning",
  message,
  cause,
  fix,
  example,
  ...fixed === void 0 ? {} : { fixed }
});
var defineEntries = /* @__NO_SIDE_EFFECTS__ */ (bodies) => {
  const out = {};
  for (const [code, body] of Object.entries(bodies)) out[code] = { code, ...body };
  return out;
};

// src/error-catalog/circulation.ts
var CIRCULATION_ENTRIES = defineEntries({
  W_ROOM_UNREACHABLE: w(
    "Room cannot be reached from the entrance.",
    "The building has an entrance, but this room has no door/opening path back to the exterior \u2014 it is sealed off from the circulation.",
    "Add a door or cased `opening` linking it (directly or through a hall) to a space that reaches the entrance.",
    'room at (5000,0) size 3000x3000 label "Store"   # lint: no path from the entrance'
  ),
  W_DOOR_CLEARANCE: w(
    "Door is narrower than the minimum clear width.",
    "A door's width is below the configured minimum passable width (default 700 mm). A `double` door is judged by one leaf, half its width: a person passes through one active leaf (ADA 2010 Standards 404.2.3), so `double width 1000` is judged as a 500 mm door. A `glazed_sliding` door is judged the same way: one panel of two moves.",
    "Widen the door to at least the minimum clear width.",
    "door at (0,0) width 500 wall exterior   # lint: under 700 mm",
    "door at (0,0) width 800 wall exterior   # fixed: 800 mm"
  ),
  W_NO_ENTRANCE: w(
    "The plan has no exterior door.",
    "The plan has rooms and an exterior wall but no door hosted on an exterior wall, so the building cannot be entered. On a multi-storey plan it is judged per storey: a storey with no exterior door of its own is entered by a `stair`/`elevator`/`escalator` shared with a reachable storey, but only when the room the run stands in there is itself reachable \u2014 a stair in a door-less store leads nowhere, and the storey it serves gets this warning \u2014 and it lands on a room's floor on the storey. When another storey has a way in, the message says which storey this is and what is missing there, and the hint gives the shaft's id: no shaft joins it to another storey, its run stops on no other storey, the shaft lands on no room there, or the shaft starts in a room nobody can walk to. A storey the shaft does land on, in a room, does not warn.",
    "Add a `door` on an `exterior` wall.",
    "wall exterior thickness 200 { (0,0) (4000,0) (4000,3000) (0,3000) close }   # lint: no way in"
  ),
  W_EXTERIOR_DOOR_ONTO_ROOF: w(
    "An exterior door opens over a lower storey's footprint while its storey has another way in.",
    "On a multi-storey plan, a door or cased `opening` to the outside opens over a lower storey's footprint when the point just outside it (one wall thickness off the wall at its centre) lies on one of that storey's rooms, or inside its closed exterior wall rings read even-odd (a courtyard is a hole; a curved ring is not read), edges included, and its own storey draws no `outdoor` surface there. Such a door stops being a way in only when its storey still has another arrival: a door from the ground that opens over no footprint, or a stair, lift or escalator from a storey grounded by such a door. This warning names it then: the storey is walked from its other arrivals, so a room reached only through this door is `W_ROOM_UNREACHABLE`. Where the door is the storey's only arrival it keeps the role it always had (a bridge, an upper flat with no stair) and is not reported. The plan states no ground level, so the footprint may be a roof or the part of a lower storey that reaches further into a hill: if that is a roof, nobody arrives through the door. A connector whose outward side cannot be told (a room on both sides, or on neither) is not reported.",
    "Draw a deck or balcony there if it is a roof, or the ground (`outdoor paving`, `lawn`) if the site meets this storey there; or make it a window.",
    'plan "P" {\n  units mm\n  level 1 {\n    wall id=s exterior thickness 200 { (0,0) (6000,0) (6000,5000) (0,5000) close }\n    room id=a at (0,0) size 6000x5000 label "Hall"\n    door id=front on s at 14000 width 900\n    stair id=st at (2000,200) size 2600x900 dir up\n  }\n  level 2 {\n    wall id=s exterior thickness 200 { (0,0) (6000,0) (6000,3000) (0,3000) close }\n    room id=b at (0,0) size 6000x3000 label "Study"\n    door id=d_out on s at 12000 width 900   # lint: a door onto the roof of level 1\n    stair id=st at (2000,200) size 2600x900 dir down\n  }\n}',
    'plan "P" {\n  units mm\n  level 1 {\n    wall id=s exterior thickness 200 { (0,0) (6000,0) (6000,5000) (0,5000) close }\n    room id=a at (0,0) size 6000x5000 label "Hall"\n    door id=front on s at 14000 width 900\n    stair id=st at (2000,200) size 2600x900 dir up\n  }\n  level 2 {\n    wall id=s exterior thickness 200 { (0,0) (6000,0) (6000,3000) (0,3000) close }\n    room id=b at (0,0) size 6000x3000 label "Study"\n    door id=d_out on s at 12000 width 900\n    outdoor deck at (0,3000) size 6000x2000 label "Roof terrace"   # fixed: a terrace on that roof\n    stair id=st at (2000,200) size 2600x900 dir down\n    void id=well at (2000,200) size 2600x900\n  }\n}'
  ),
  W_BATH_VIA_BEDROOM: w(
    "Bathroom is reachable only through a bedroom.",
    "Every door path from the entrance to this bathroom/WC passes through a bedroom, and no other bathroom/WC on the same storey is reachable from the entrance without passing through one. A private en-suite is fine \u2014 and is not flagged \u2014 once another bathroom or WC on the same storey is reached without passing through a bedroom.",
    "Connect it to a hall or living space \u2014 or, if it is an en-suite, add a second bathroom or WC on the same storey that is reached without passing through a bedroom.",
    "door id=d_bath at (5200,4000) width 800 wall partition   # lint: bath only off the bedroom"
  ),
  W_SWING_OBSTRUCTED: w(
    "Door swing is obstructed.",
    "The quarter-circle a door leaf sweeps overlaps a piece of furniture/fixture or another door's swing, so the door cannot open fully. Two swings that meet in a single point are clear: a double door's leaves, meeting only at their shared closed jamb, do not obstruct each other. The warning states the clear radius the swing needs, what it actually has, and the shortfall.",
    "Hang the leaf on the other jamb (`hinge left|right`) \u2014 a machine-applicable fix when the flipped swing is proved clear; or open it the other way (`swing in|out`), move the door along its wall, move the obstruction (`archlang repair`), narrow the leaf to the width the warning quotes (never below the minimum passable width \u2014 that relocates the problem into `W_DOOR_CLEARANCE`), hang no swinging leaf at all (a `sliding`, `pocket` or `barn` door sweeps nothing, so this rule cannot apply to it), or make it a leafless `opening`.",
    "door at (4000,1500) width 900 swing in   # lint: leaf sweeps onto the bed"
  ),
  W_DOORWAY_BLOCKED: w(
    "A doorway's landing is blocked.",
    "A piece of furniture/fixture sits in the clear landing space immediately on either side of a door or a leaf-less (cased) `opening`, so you cannot pass through the doorway even when the leaf is open. The landing runs jamb to jamb and `doorwayLandingMm` deep (300 mm; 450 under `accessibility-advisory`) past each FACE of the wall, where a person standing in the doorway stands (the datum `W_LEAF_ACROSS_DOORWAY` reads too). This is the approach path, distinct from the leaf's swing arc (`W_SWING_OBSTRUCTED`). The warning states the landing depth required, the depth actually left, and the shortfall; a cased opening is named by the rooms it joins. A cased opening up to 1200 mm wide (a doorway's width) is judged as a door is: any piece in its landing blocks it. A wider one, an open-plan join or the full shared edge an `open between` derives, is blocked only when the pieces in its landing leave no 1200 mm stretch of it clear (along the wall, jamb to jamb); its warning states the approach depth and the stretch left. A counter across a cased opening is a servery hatch and is not read, and a `garage` door is a vehicle door, not a pedestrian doorway: the car in front of it is not read.",
    "Move the obstruction clear of the opening by the shortfall the warning quotes (`archlang repair` computes the smallest clearing shift), shrink it by that much on the axis facing the doorway, or move the door or opening along its wall so its landing misses it (an opening `open between` derives has the rooms' shared edge as its span, so there the piece moves). A fix, when one is found (maybe-incorrect), moves a door or an opening written at a literal position along its wall until its landing and swing are clear.",
    "door at (6000,3000) width 800\nfurniture wc at (5800,3050) size 700x400   # lint: WC blocks the doorway"
  ),
  W_POCKET_RUN: w(
    "A pocket door has no wall to slide into.",
    "A `pocket` door's panel disappears into a cavity inside the host wall, so the wall must continue past the slide-side jamb by at least the door's own width plus end clearance. This measures the run from that jamb to the end of the host segment, TRUNCATED at the near edge of any other opening (a window or a second door) that falls inside it \u2014 a panel cannot slide through a window either. The warning states what the run has to be, what is actually there, and the shortfall. **The threshold, and a deliberate divergence from the source it is borrowed from:** the required run is `width + max(50 mm, width \xD7 5%)` (`pocketRunClearanceMm` in the lint ruleset). The rule is modelled on planscript-rust's `pocket_door_wall_run`, which requires a flat `width \xD7 1.05` \u2014 but a pure ratio is wrong on narrow doors: a 700 mm pocket would ask for 35 mm of end clearance, which does not fit a real jamb and pull. We are not publishing a comparison against that project, so matching its constant buys nothing, and architectural correctness outranks reference-comparability. The two extra things this rule does that the reference does not: it subtracts intervening openings, and it carries its remedies as structured fixes rather than printed prose.",
    "Reverse the slide (`slide left` \u2194 `slide right`) \u2014 a machine-applicable fix, emitted only after the reverse run is recomputed and proved to satisfy; move the door along its wall so the pocket lands on solid wall; or lengthen the wall. Narrowing the door is deliberately NOT offered as a fix: rewriting the author's stated width to satisfy a checker is the constraint-laundering pattern this project rules out, and it would also walk into `W_DOOR_CLEARANCE`.",
    "wall w1 thickness 200 { (0,0) (3000,0) }\ndoor pocket on w1 at 80% width 900 slide right   # lint: only ~600 mm of run",
    "wall w1 thickness 200 { (0,0) (3000,0) }\ndoor pocket on w1 at 30% width 900 slide right   # fixed: a run to slide into"
  ),
  W_DOOR_NEAR_CORNER: w(
    "A door leaves less wall between its jamb and a corner than the wall is thick.",
    "The nib of wall between a door's jamb and the corner its host wall turns at is shorter, along the run, than the wall is thick across it. **The drawing is correct** \u2014 the nib IS drawn, and mitred into the neighbouring run \u2014 so this is a fact about the plan, not a rendering fault; it was first mis-diagnosed as one during the v1.30 joinery review before it was measured. At page scale such a sliver stops reading as wall continuing to the corner and reads as a chamfer on the corner, and its returned face has nowhere to carry the frame and architrave a jamb is fixed to. The warning states the nib required, the nib measured, and the shortfall. **The threshold is the wall's own thickness** (\xD7 `minCornerNibRatio` in the lint ruleset, default 1.0): it is the only length in the drawing intrinsic to the wall being measured, so the rule needs no new absolute constant and scales by itself \u2014 a 100 mm partition asks for 100 mm, a 400 mm shell for 400 \u2014 and it is the dimension the defect is about. Unlike `W_POCKET_RUN` the threshold is one-limbed, because both sides of the comparison belong to the same wall and there is no narrow-door pathology to guard against. **What counts as a corner:** the host segment's run must END at that point and the wall must go somewhere else from it, so a wall's free end, a redundant collinear vertex, a partition teeing into a wall that carries straight past it, and a TANGENT arc/straight hand-over are all excluded \u2014 nothing is mitred at any of them. **On a curve the nib is an arc length, not a chord**, measured at the wall's centreline radius from the radial jambs, in closed form (nothing tessellates, so the number cannot move with a facet count). Kind-independent: a jamb is a jamb whether the leaf swings, slides, folds or parks overhead. Scoped to doors deliberately \u2014 a window nib is a different detail with no frame to hang.",
    "Move the door further from the corner by the shortfall the warning quotes (`on <wall> at <pos>` measures along the run, so the position is the one number to change), or lengthen the wall past the door so the corner moves away from the jamb instead. There is no machine-applicable fix: every remedy rewrites a number the author chose. Narrowing the leaf would also close the gap and is deliberately NOT offered \u2014 rewriting the width you asked for to satisfy a checker is the constraint-laundering pattern this project rules out, and it heads toward `W_DOOR_CLEARANCE`.",
    "wall w1 thickness 250 { (0,0) (5000,0) (5000,4000) }\ndoor on w1 at 4400 width 900   # lint: a 150 mm nib on a 250 mm wall",
    "wall w1 thickness 250 { (0,0) (5000,0) (5000,4000) }\ndoor on w1 at 3000 width 900   # fixed: clear of the corner"
  ),
  W_ROOM_NO_CLEAR_PATH: w(
    "A room cannot be entered or crossed.",
    "Furniture, fixtures, door swings and their clearances fill the room so densely that a person stepping through a door/opening has no clear floor path into the usable space \u2014 the room is technically reachable but physically blocked.",
    "Open up the layout: move or shrink the furniture nearest the door so there is a continuous walkable strip from each entrance into the room.",
    "furniture shower at (5000,3000) size 2000x2000   # lint: fills the bathroom against its only door"
  ),
  W_PATH_TOO_NARROW: w(
    "The walk to a room squeezes below a passable width.",
    'The widest route from the entrance into a room (or between a key pair of rooms, e.g. bedroom\u2192bath) has an unavoidable pinch narrower than the minimum passable clear width \u2014 a too-narrow door/opening, or furniture crowding the way. The limit case is reported too: when no route reaches the room at all, the message gives the MEASURED width of the best way in that does exist (found by asking which smaller body does get there) rather than a fabricated zero, and calls the walk blocked only when there is no gap at all. When the storey names a main entrance (`describe().access.mainEntrance`), the walk starts there: another door from outside is a way in only for a room the main entrance cannot reach from inside, or when it is a `garage` door, so a patio or balcony door does not hide a route blocked from the front door, and a hint names the doors left out. A room with its own door from outside is judged by that door; when the walk from the main entrance does not reach it at all, the warning says so in its own words ("From the main entrance the walk to \u2026 is blocked \u2026; the room is reached only through its own door from outside"), naming that door in the hints only. When no main entrance can be named, the walk starts from every exterior door, and the lint coverage report says so (`no-main-entrance`). A coarse fact from the circulation nav grid (ADR 0008); the number is grid-quantised, and it is the width a body passes through, not the room left over after its own clearance.',
    "When doors set the limit, the message names the door or opening the walk squeezes through at that width by the rooms it joins (doors in series, or two tied ways in, are all named) and the hints name each by id with a `width` for it; widening every named one was re-measured to clear the minimum before it is quoted (a door loses a leaf-and-stop allowance from its nominal width, from one leaf of a `double` door, half its width; a leafless `opening` keeps all of it). When no door is named, widening doors alone was not enough or the pinch is furniture or a shaft: move the furniture pinching the route, or add a second way in so the pinch is avoidable. On a storey reached only by stairs, elevators or escalators all narrower than the minimum, no door can clear the walk: the message names the run where it alone sets the width, and the hint quotes the `size` that widens it. One bottleneck is reported once: a room or route whose pinch is a door already named is not reported again. There is no machine-applicable fix: widening a door rewrites a number you chose.",
    "door at (4000,1500) width 600\nfurniture cabinet at (3600,300) size 700x1200   # lint: the way through squeezes below 700 mm"
  ),
  W_CIRCUITOUS_PATH: w(
    "A room is reached by a very roundabout path.",
    "The walking distance to a room from its entrance \u2014 the one nearest it by walk, which the message names by the rooms it joins (the id is in the hint) \u2014 is many times the straight-line distance from that same entrance: the room is reachable but only by a circuitous route (e.g. all the way around the plan). The ratio describes the walk `walkDistanceMm` reports, not the least ratio over every entrance, so a room walked from a door behind its back can trip it even when another door faces it. A coarse circulation fact (ADR 0008); the default ratio is generous so a normal tucked-away room does not trip it.",
    "Add a more direct connection \u2014 a door or a hall \u2014 so the room is not reached the long way round.",
    'room id=bed at (0,0) size 3000x3000 label "Bed"   # only door is on the far side, forcing a long detour'
  ),
  W_LEAF_ACROSS_DOORWAY: w(
    "A door's open leaf parks across another doorway's approach.",
    "A hinged door's leaf, open where it is drawn (from the hinge to the open tip), stands in the approach of another door in the room both open onto: the zone `doorwayLandingMm` deep (300 mm; 450 under `accessibility-advisory`) in front of that door's wall face, jamb to jamb: the landing `W_DOORWAY_BLOCKED` keeps clear of furniture, read from the same face, where a person in the doorway stands. What is left is the longest stretch of that doorway the leaf does not cover; it warns when that is under the narrowest door the ruleset passes (`minDoorWidthMm`, 700 mm), or under the doorway's own width if it is narrower. One door must then be shut to use the other. Two doors whose swings collide are `W_SWING_OBSTRUCTED`'s report, not this one's. Leaf-less openings are not judged as the approached doorway, nor is a door on an angled or curved wall, whether its own leaf or its approach; a `double` door's two leaves are each judged.",
    "Hang the leaf on its other jamb (flip its `hinge`; the hint says when that clears the doorway), open it to the other side of its wall (flip its `swing`), move either door along its wall until the open leaf stands at least the approach depth clear of the doorway's face or beside it, or make it a `sliding` or `pocket` door. There is no machine-applicable fix: which door moves or turns is a design decision.",
    'wall id=shell exterior thickness 200 { (0,0) (6000,0) (6000,5000) (0,5000) close }\nwall id=mid partition thickness 100 { (3000,0) (3000,5000) }\nroom id=bed at (0,0) size 3000x5000 label "Bedroom"\nroom id=hall at (3000,0) size 3000x5000 label "Hall"\ndoor id=front at (3700,0) width 900 wall shell hinge near start swing into hall   # lint: its open leaf stands 200 mm in front of the bedroom door\ndoor id=bed_door at (3000,650) width 800 wall mid swing into bed',
    'wall id=shell exterior thickness 200 { (0,0) (6000,0) (6000,5000) (0,5000) close }\nwall id=mid partition thickness 100 { (3000,0) (3000,5000) }\nroom id=bed at (0,0) size 3000x5000 label "Bedroom"\nroom id=hall at (3000,0) size 3000x5000 label "Hall"\ndoor id=front at (3700,0) width 900 wall shell hinge near start swing into hall\ndoor id=bed_door at (3000,3000) width 800 wall mid swing into bed   # fixed: clear of the open front leaf'
  ),
  W_LEAF_TOO_WIDE: w(
    "A swinging door leaf is wider than a door is made.",
    "A hinged `door` (no kind, or `hinged`) is one leaf its full `width` wide, and a `double` door two, each half the width. A leaf wider than `maxHingedLeafMm` (1219 mm by default: the International Building Code's 48 in nominal maximum for a swinging leaf, in its 2018 and earlier editions) is heavier and wider than a door is hung and swung. A 2400 mm opening written as one hinged leaf is the usual case: it draws a 2.4 m quarter-circle across the room. A `sliding`, `glazed_sliding`, `barn`, `bifold`, `pocket` or `garage` door has no swinging leaf and is never judged. Set `maxHingedLeafMm: null` to turn it off.",
    "Make it a pair of leaves, `door double \u2026 width <mm>` (each leaf half the width; narrow a double door wider than twice the figure too), or narrow it, or make it a `sliding` or `bifold` door, or a cased `opening` if it needs no door. There is no machine-applicable fix: which the doorway becomes is a design decision.",
    "wall id=w exterior thickness 200 { (0,0) (8000,0) }\ndoor at (4000,0) width 2400 wall w   # lint: one 2400 mm leaf; `door double \u2026 width 2400` is two of 1200",
    "wall id=w exterior thickness 200 { (0,0) (8000,0) }\ndoor double at (4000,0) width 2400 wall w   # fixed: two leaves of 1200"
  ),
  W_EXIT_APPROACH_BLOCKED: w(
    "Furniture stands in the clear floor inside an exterior exit.",
    "A door from outside (a way in from the ground: not a `garage` door, not a door onto an `outdoor balcony`) needs clear floor inside it, in front of the doorway and over its full width, so the way out is not narrowed where people leave: `exitApproachMm` deep from the wall's inside face, 914 mm by default (the International Residential Code R311.3's 36 in landing on each side of an exterior door, as wide as the door; recorded from a state's copy of the code text). Under `accessibility-advisory` the depth is the 2010 ADA Standards' front approach (Table 404.2.4.1): 1220 mm where the door swings out (the inside is its push side) and 1525 mm where it swings in (`exitApproachPullMm`); a sliding, folding or pocket door takes the larger. A piece counts when its footprint enters that floor; the warning fires when the longest stretch of the doorway's span left clear is less than the door's width, and names the first piece beyond the door's own landing. A piece inside the landing (`doorwayLandingMm`, 300 mm; 450 under the profile) is `W_DOORWAY_BLOCKED`'s report and is not named here. A door on an angled or curved wall is not measured. Set `exitApproachMm: null` to turn it off.",
    "Move the piece further from the wall than the depth the warning quotes, or slide it along the wall clear of the doorway's span, or move the door. There is no machine-applicable fix: which one moves is the author's choice, and `repair` does not move a piece for it.",
    'wall id=w exterior thickness 200 { (0,0) (6000,0) (6000,4000) (0,4000) close }\nroom id=hall at (0,0) size 6000x4000 label "Hall" uses entry\ndoor at (3000,4000) width 1200 wall w swing outward\nfurniture sofa at (1200,2600) size 1800x900   # lint: 400 mm inside the exit, 600 mm of its 1200 mm clear',
    `wall id=w exterior thickness 200 { (0,0) (6000,0) (6000,4000) (0,4000) close }
room id=hall at (0,0) size 6000x4000 label "Hall" uses entry
door at (3000,4000) width 1200 wall w swing outward
furniture sofa at (1200,500) size 1800x900   # fixed: the exit's approach is clear`
  ),
  W_ROOM_VIA_PRIVATE: w(
    "Every route to a room passes through one particular bedroom, bathroom or WC.",
    "Take one bedroom, bathroom or WC out of the door graph (`describe().access`) and this room has no route left from the entrance: every way to it passes through that private room. The warning names each private room on the route, in order, and the room's access depth. Not reported, because they belong behind a private room: a bath or WC (an en-suite, or a WC behind a bathroom) and a storage room (a wardrobe or dressing room); a wet room `W_BATH_VIA_BEDROOM` already names is not named again. A room that is also a living space, dining room, kitchen, hall, circulation or entry is not private. The ways in are the doors to the ground and the stair or lift landings; a door onto an `outdoor balcony` is not one. When the front door itself opens into the private room, `W_ENTRANCE_INTO_PRIVATE` reports it and the rooms behind it are not reported again. The test removes one room at a time, so a room whose every route crosses SOME private room but no single one (a living room reached through bedroom 1 or bedroom 2) is not reported: a known limit. A room with no classified use (no `uses`, and a label the use vocabulary does not read) is skipped. ResPlan: about 0.03 % of 16,317 real dwellings reach a non-bath room only through a bedroom.",
    "Give the room a route that passes no private room. The hints list each room reached without one that shares a door-wide edge with it, measured as the longest single straight run on centrelines against a door-width floor (900 mm into a bedroom or living space, 800 into a kitchen, 700 into a bath or WC, plus a 100 mm nib each side), with the depth a door there gives, and, for a room that is not private, its run of exterior wall. When no room qualifies, move partitions so a hall or corridor at least 900 mm clear reaches it. Never shrink, delete or relabel a room to silence this. There is no machine fix: a door is a geometric decision (ADR 0005). Accept it when the route is deliberate: a dressing room, nursery or study in a main bedroom's suite, or a railroad flat.",
    'plan "Through a bedroom" {\n  units mm\n  wall exterior thickness 200 { (0,0) (9000,0) (9000,4000) (0,4000) close }\n  wall id=p1 partition thickness 100 { (3000,0) (3000,4000) }\n  wall id=p2 partition thickness 100 { (6000,0) (6000,4000) }\n  room at (0,0) size 3000x4000 label "Hall"\n  room at (3000,0) size 3000x4000 label "Bedroom"\n  room at (6000,0) size 3000x4000 label "Living"\n  door at (1500,4000) width 1000 wall exterior\n  door at (3000,2000) width 900 wall p1\n  door at (6000,2000) width 900 wall p2   # lint: Living is reached only through Bedroom\n}',
    'plan "Living with a door of its own" {\n  units mm\n  wall exterior thickness 200 { (0,0) (9000,0) (9000,4000) (0,4000) close }\n  wall id=p1 partition thickness 100 { (3000,0) (3000,4000) }\n  wall id=p2 partition thickness 100 { (6000,0) (6000,4000) }\n  room at (0,0) size 3000x4000 label "Hall"\n  room at (3000,0) size 3000x4000 label "Bedroom"\n  room at (6000,0) size 3000x4000 label "Living"\n  door at (1500,4000) width 1000 wall exterior\n  door at (3000,2000) width 900 wall p1\n  door at (6000,2000) width 900 wall p2\n  door at (7500,4000) width 1000 wall exterior   # fixed: Living has a way in that passes no bedroom\n}'
  ),
  W_WET_ROOM_DOOR: w(
    "A bathroom or WC has no door, opens onto a kitchen, or is a passage.",
    "Three cases, each with its own message. (1) The wet room's only connector is a leaf-less `opening` onto a habitable room (living, dining, kitchen, bedroom, office), so it cannot be closed. (2) A connector joins it straight to a kitchen or dining room with no lobby between (GB 50096-2011 5.4.3, cited as advice, not compliance; ResPlan: about 0.3 % of bath doors open off a kitchen); a kitchen that is also the living room counts only where the door opens onto its kitchen, a sink, hob, oven, fridge, worktop, island or dishwasher on its floor nearer the doorway's face than `wetDoorKitchenProximityMm` (default 1500 mm, compared in whole mm; a microwave is portable and does not locate the kitchen), and one with no such fixture is declared to the lint coverage report (`no-kitchen-fixtures`) instead; a kitchen that is also the dining room counts like a kitchen alone; a living room or a living/dining room with no kitchen use does not count. (3) Two or more connectors join it to two different rooms outside a private suite (not a bedroom, bath, WC or storage room), so the way between them runs through it; when one of them is reached only through the wet room, `W_ROOM_VIA_PRIVATE` reports that instead. A room with no classified use is skipped. Cases (1), (3) and (2)'s dining room describe a home: on a plan that reads as non-residential (a caf\xE9, restaurant or clinic label; or, with no bedroom or living room, a room whose use is `office` or a shop, lobby, reception, waiting or meeting label) they are not judged, and the lint coverage report says so (`non-dwelling`); a door onto a kitchen is judged on every plan, since a WC opening onto a room where food is handled is a fault in a caf\xE9 too. The `residential-basic` profile judges every plan as a dwelling.",
    "(1) Hang a leaf in it: write `door` in place of `opening`, at least 700 mm wide, or move its way in onto a hall. (2) Re-host the door onto a hall or corridor the wet room shares a door-wide edge with (the hints name each one, measured on centrelines), or put a lobby at least 900 mm clear between them; in an open-plan kitchen/living room, keep the kitchen's fixtures at least `wetDoorKitchenProximityMm` from the doorway. (3) Where one of the two rooms already has its own door to a room reached without the wet room, remove the wet room's door to it; where the two share a door-wide straight edge, re-host the wet room's second door onto it; otherwise run a corridor at least 900 mm clear between them. There is no machine fix: a door is a geometric decision (ADR 0005).",
    'plan "Bath off the kitchen" {\n  units mm\n  wall exterior thickness 200 { (0,0) (6000,0) (6000,3000) (0,3000) close }\n  wall partition thickness 100 { (4000,0) (4000,3000) }\n  room at (0,0) size 4000x3000 label "Kitchen"\n  room at (4000,0) size 2000x3000 label "Bathroom"\n  door at (2000,3000) width 900 wall exterior\n  door at (4000,1500) width 700 wall partition   # lint: the bath opens straight into the kitchen\n}',
    'plan "Bath off the hall" {\n  units mm\n  wall exterior thickness 200 { (0,0) (6000,0) (6000,3000) (0,3000) close }\n  wall partition thickness 100 { (4000,0) (4000,3000) }\n  wall partition thickness 100 { (2800,0) (2800,3000) }\n  room at (0,0) size 2800x3000 label "Kitchen"\n  room at (2800,0) size 1200x3000 label "Hall"\n  room at (4000,0) size 2000x3000 label "Bathroom"\n  door at (2000,3000) width 900 wall exterior\n  door at (2800,1500) width 900 wall partition\n  door at (4000,1500) width 700 wall partition   # fixed: the bath opens off a hall, not the kitchen\n}'
  ),
  W_ENTRANCE_INTO_PRIVATE: w(
    "The way in from outside opens into a bedroom, bathroom or WC.",
    "Every door from outside on this storey opens into a bedroom, bathroom or WC (ResPlan: 0 of 16,317 front doors do). Only real ways in count: a door onto an `outdoor balcony` does not, and a storey reached only by a stair or lift is not checked. When any door from outside opens into another room (a hall, living space, kitchen, or a room with no classified use), that is the front door, and a bedroom's own garden door is not reported. A front door into a kitchen is not reported: whether it is acceptable depends on the culture, so a profile may add it. A room that is also a living space (a bedsit with `uses bedroom living`) is not private, and a storey whose classified rooms are all private (a bedroom drawn by itself, a fragment of a dwelling) is not checked. The rooms behind such a front door are not also reported by `W_ROOM_VIA_PRIVATE`: one fault, one warning. A plan that reads as non-residential (a caf\xE9, restaurant or clinic label; or, with no bedroom or living room, a room whose use is `office` or a shop, lobby, reception, waiting or meeting label) is not checked, and the lint coverage report says so (`non-dwelling`); the `residential-basic` profile checks every plan.",
    "Move the front door onto a hall, living space or kitchen with enough exterior wall for a 1000 mm door and its nibs (the hints name each such room, measured on centrelines, with the depth the private room is then at), or put an entrance hall or lobby at least 1200 mm clear (GB 50096-2011 5.7.1, as advice) between the door and the room. There is no machine fix: a door is a geometric decision (ADR 0005).",
    'plan "Front door into a bedroom" {\n  units mm\n  wall exterior thickness 200 { (0,0) (8000,0) (8000,4000) (0,4000) close }\n  wall partition thickness 100 { (4000,0) (4000,4000) }\n  room at (0,0) size 4000x4000 label "Bedroom"\n  room at (4000,0) size 4000x4000 label "Living"\n  door at (2000,4000) width 1000 wall exterior   # lint: the only way in opens into the bedroom\n  door at (4000,2000) width 900 wall partition\n}',
    'plan "Front door into the living room" {\n  units mm\n  wall exterior thickness 200 { (0,0) (8000,0) (8000,4000) (0,4000) close }\n  wall partition thickness 100 { (4000,0) (4000,4000) }\n  room at (0,0) size 4000x4000 label "Bedroom"\n  room at (4000,0) size 4000x4000 label "Living"\n  door at (6000,4000) width 1000 wall exterior   # fixed: the way in opens into the living room\n  door at (4000,2000) width 900 wall partition\n}'
  ),
  W_CORRIDOR_DRAWN_INSIDE: w(
    "The only way in reads as the balcony: a corridor, hall or entry with no door out opens only into the dwelling.",
    "Every door to the outside on this storey opens onto an `outdoor balcony`, and a room whose every use is entry, hall or circulation (a hall bath or a hall WC is not one), whose label names no store, utility room or place of work (a word of the fallback vocabulary's storage, office and utility rows, such as closet, store, pantry, linen, wardrobe, laundry, utility, study or office, or cupboard or coats: a \"Hall Cupboard\" or an \"Entry Closet\" is not one), that holds no stair, lift or escalator (the room `describe().verticals[].room` names) and has no door to the outside, opens only into one other room, by a door with a hinged leaf. Most often it is the building's common corridor or landing drawn as a room inside the dwelling's exterior walls, and that door is the front door; or it is the dwelling's own entrance and its door to the outside is not drawn. Either way the front door reads as an inside door, `describe().access.entrances` lists only the balcony door, the floor area counts the corridor, and the rules that start from the entrance cannot judge the plan (the lint coverage report says `balcony-only-entrance`). Not checked: a storey a stair or lift arrives on, and a landing that holds a stair, lift or escalator (its way in is from another storey, drawn or not; a run whose boarded flight's centre stands in the next room, overhanging the partition, belongs to that room); a room with a door to the outside or with connectors into two rooms. Where two such rooms open only into each other, the door is reported once. A plan that reads as non-residential (a caf\xE9, restaurant or clinic label; or, with no bedroom or living room, a room whose use is `office` or a shop, lobby, reception, waiting or meeting label) is not checked, and the lint coverage report says so (`non-dwelling`); the `residential-basic` profile checks every plan. No number is read: which doors lead outside and which room holds the front door are facts of the door graph.",
    "If the corridor is the building's, draw it outside the dwelling's exterior walls (for example as an `outdoor paving` surface labelled \"Corridor\") and hang the front door on the exterior wall that faces it, so it is a door from outside. If the room belongs to the dwelling, draw its door to the outside: that door is the way in. The hints lead with the corridor reading for a `circulation` room and with the front door for an entry or hall. Accept it when the plan is a fragment of a larger dwelling whose way in is not drawn. There is no machine fix: which side of a wall the dwelling is on is the author's decision (ADR 0005).",
    'plan "Corridor drawn inside" {\n  units mm\n  wall exterior thickness 200 { (0,0) (6000,0) (6000,6000) (0,6000) close }\n  wall partition thickness 100 { (0,4500) (6000,4500) }\n  room at (0,0) size 6000x4500 label "Living" uses living\n  room at (0,4500) size 6000x1500 label "Corridor" uses circulation\n  outdoor balcony at (1000,-1600) size 3000x1500\n  door sliding at (2500,0) width 1800 wall exterior\n  window at (5000,0) width 1000 wall exterior\n  door at (3000,4500) width 1000 wall partition   # lint: the front door opens off a corridor inside the walls\n}',
    'plan "Corridor outside the flat" {\n  units mm\n  wall exterior thickness 200 { (0,0) (6000,0) (6000,4500) (0,4500) close }\n  room at (0,0) size 6000x4500 label "Living" uses living\n  outdoor balcony at (1000,-1600) size 3000x1500\n  outdoor paving at (0,4600) size 6000x1500 label "Corridor"\n  door sliding at (2500,0) width 1800 wall exterior\n  window at (5000,0) width 1000 wall exterior\n  door at (3000,4500) width 1000 wall exterior   # fixed: the front door is a door from outside\n}'
  )
});

// src/error-catalog/drafting.ts
var DRAFTING_ENTRIES = defineEntries({
  E_DIM_CURVE_REF: e(
    "Invalid `dim radius`/`dim diameter` reference.",
    'A curve call-out references an element that does not exist, is not the right shape (a `diameter` on a rectangular room, a `radius` on a wall with no `arc` edge), matches several walls, or omits `segment <n>` on a wall with more than one arc. The compiler will not guess which curve was meant. A `wall \u2026 between`/`wall \u2026 around` the rooms refused (its own error, ADR 0028 \xA74) has no body, so naming it raises this code too, saying the wall "could not be placed (see its own error)": fix that error first.',
    "Name an existing, unique wall id whose edge is an `arc` (adding `segment <n>` when it has several), or an existing `room circle` id for `diameter`.",
    "dim radius w1   # error if w1 is straight, unknown, or has two arc edges",
    "wall id=w1 exterior thickness 200 { (0,0) arc (6000,0) radius 4000 }\ndim radius w1   # fixed: w1 has one arc edge"
  ),
  E_PNG_DEPENDENCY: e(
    "PNG/PDF export needs an optional dependency that is not installed.",
    "Rendering to PNG needs `@resvg/resvg-js` (PDF needs `pdfkit`); the optional binary is absent in this environment (it is not bundled, to keep the core zero-dependency).",
    "Install the optional dependency (`npm install @resvg/resvg-js`), or re-run with `--install` to fetch it automatically, or render to SVG/DXF (zero-dependency).",
    "archlang preview plan.arch --install   # fetches @resvg/resvg-js, then renders the PNG"
  ),
  E_SECTION_AXIS: e(
    "A section mark's cut line is slanted or has no length.",
    "`section <name> (x,y)->(x,y) look <compass>` marks where a section cuts the plan. The cut line runs horizontally or vertically: its two ends share a `y` or an `x`. A slanted line, or one whose two ends are the same point, is refused rather than straightened, because which end the author meant to move is not something the compiler can know.",
    "Give the two ends the same `x` (a vertical cut) or the same `y` (a horizontal one), at the length the cut should run.",
    "section A (0,0)->(6000,4000) look east   # error: a slanted cut line",
    "section A (0,2000)->(6000,2000) look north   # fixed: a horizontal cut line"
  ),
  E_SECTION_DUP: e(
    "Two section marks share a name.",
    "A section mark's name (`section A \u2026`, `section 1 \u2026`) names the section a drawing set refers to, so a plan marks each section once. The names are the sections' own, like axis labels: a room or a wall may share one.",
    "Rename one of the two marks, or delete the repeated line.",
    "section A (3000,-1000)->(3000,7000) look east\n  section A (0,2000)->(8000,2000) look north   # error: A is marked twice",
    "section A (3000,-1000)->(3000,7000) look east\n  section B (0,2000)->(8000,2000) look north   # fixed: each letter once"
  ),
  E_SECTION_LOOK: e(
    "A section mark looks along its own cut line.",
    "`look <compass>` says which way the section is seen from the cut, so it points across the cut line. The plan's `north` turns the compass word into a page direction, and that direction runs along the line: a vertical cut can look only the two compass ways that point left and right on the page, a horizontal one only the two that point up and down. The message names the two words this plan's north allows.",
    "Write one of the two compass words the message names, or turn the cut line.",
    "section A (3000,-1000)->(3000,7000) look north   # error under north up: a vertical cut looks east or west",
    "section A (3000,-1000)->(3000,7000) look east   # fixed: a vertical cut looks east or west"
  ),
  E_SECTION_SCOPE: e(
    "A section mark sits inside a `level`, `zone`, `component` or block.",
    "A section cuts the whole building, so its mark is a plan-level statement, written once, outside every block. It is drawn on the lowest storey's page. Inside a `component` it would be drawn once per placed copy, and inside a `level` block it would belong to one storey only.",
    "Move the line out to the plan level, beside the `level` blocks.",
    'level 1 "Ground" {\n    section A (3000,-1000)->(3000,7000) look east   # error: inside a level\n  }',
    'section A (3000,-1000)->(3000,7000) look east   # fixed: at plan level\n  level 1 "Ground" { }'
  ),
  W_CJK_FONT_MISSING: w(
    "PDF/PNG text has CJK characters, but the optional CJK font package is not installed.",
    "PDF and PNG draw text with an embedded font so the output does not depend on the host. The bundled Roboto has no Chinese, Japanese or Korean glyphs; those come from the optional `@chanmeng666/archlang-font-cjk` package, which npm installs by default but which is absent here (e.g. `--omit=optional`). The file still renders; the CJK characters come out as empty boxes.",
    "Install the font package (`npm install @chanmeng666/archlang-font-cjk`), or render to SVG, which uses the viewer's fonts.",
    'room at (0,0) size 4000x3000 label "\u53A8\u623F"   # -f pdf / -f png warns when the CJK font package is absent'
  ),
  W_GLYPH_UNSUPPORTED: w(
    "PDF/PNG text has characters no embedded font can draw.",
    "PDF and PNG draw text with embedded fonts only: Roboto (Latin, Greek, Cyrillic) and the optional CJK face (Chinese, Japanese, Korean). A character outside both \u2014 Thai, Arabic, Hebrew, Devanagari, emoji, a rare ideograph \u2014 has no glyph. The file still renders; those characters come out as empty boxes.",
    "Render to SVG, which uses the viewer's fonts, or rewrite the label in a covered script.",
    'room at (0,0) size 4000x3000 label "\u0E2B\u0E49\u0E2D\u0E07\u0E04\u0E23\u0E31\u0E27"   # -f pdf / -f png warns: Thai has no embedded glyphs'
  ),
  W_HATCH_SCALE: w(
    "Hatch scale must be positive; using 1.",
    "A wall material `scale` evaluated to zero or a negative number.",
    "Use a positive `scale`.",
    "wall exterior thickness 200 material brick scale 0 { (0,0) (1,0) }",
    "wall exterior thickness 200 material brick scale 1 { (0,0) (1,0) }   # fixed: a positive scale"
  ),
  W_SANITIZED_CONFIG: w(
    "A disallowed config value was stripped.",
    "A theme/style value contained markup or a `data:` URL and was blanked for safety.",
    "Use a plain colour/string value (no `<`, `>`, or `url(data:\u2026)`).",
    'theme { wall: "<script>" }   # warning: stripped',
    'theme { wall: "#333333" }   # fixed: a colour'
  ),
  W_UNKNOWN_MATERIAL: w(
    "Unknown wall material or room floor; the wall takes the default hatch, the room none.",
    "A wall `material` name, or a room `floor` word, is not one of the known hatches.",
    "Use a known word (for a wall e.g. brick, concrete, insulation, tile; for a floor tile, paving, deck, concrete, timber, carpeting, stone) or omit it.",
    "wall exterior thickness 200 material marble { (0,0) (1,0) }   # warning",
    "wall exterior thickness 200 material brick { (0,0) (1,0) }   # fixed: a known material"
  ),
  W_UNKNOWN_STYLE_KEY: w(
    "Unknown style key.",
    "A `style <kind> { \u2026 }` block uses a key not valid for that element kind.",
    "Use a valid key (e.g. fill / stroke / label, depending on the kind).",
    'style room { nope: "#000" }   # warning',
    'style room { fill: "#eeeeee" }   # fixed: a known key'
  ),
  W_UNKNOWN_THEME_KEY: w(
    "Unknown theme key.",
    "A `theme { \u2026 }` block uses a key that is not a theme property or alias.",
    "Use a known theme key (see the language reference / hover).",
    'theme { nope: "#000" }   # warning',
    'theme { wall: "#000" }   # fixed: a known key'
  ),
  W_UNKNOWN_THEME: w(
    "Unknown theme name; the plan is drawn in the default theme.",
    "`theme <name>` names no built-in theme and none the compile registers, so it selects nothing; names match exactly (`theme Rendered` is not `rendered`). Raised by `compile()` and the CLI's `validate` and `lint`, not by the library's `describe()`/`lint()`.",
    "Write a known theme name, or register the theme in the compile options.",
    'theme Rendered   # warning: did you mean "rendered"?',
    "theme rendered   # fixed: the theme's name"
  ),
  W_ROOM_LABEL_OUTSIDE: w(
    "A room's explicit label anchor falls outside the room.",
    '`label "\u2026" at (x,y)` pins the label and area text at a point that is not inside the room\'s floor, so the text will be drawn over whatever is there instead.',
    "Move the anchor inside the room, or drop the `at (\u2026)` \u2014 automatic placement uses the rectangle's centre, the circle's centre, or a polygon's area centroid (falling back to the interior point furthest from any edge where a concave ring puts that centroid off its own floor), so it lands inside either way.",
    'room polygon (0,0) (6000,0) (6000,6000) (0,6000) label "Hall" at (9000,9000)   # warning',
    'room polygon (0,0) (6000,0) (6000,6000) (0,6000) label "Hall" at (3000,3000)   # fixed: inside'
  ),
  W_DIM_NO_WALL: w(
    "A `dim faces`/`dim clear` endpoint has no wall to measure to.",
    "The endpoint-projection forms push each endpoint onto the FACE of the wall the measurement runs into, found as the nearest wall segment perpendicular to the dimension's own direction. One (or both) endpoints has no such wall within tolerance \u2014 the point is off the wall centerline, the wall is angled, or the plan has no wall there \u2014 so there is no face to project onto and the written point is measured as-is.",
    "Put the endpoint on the centerline of the wall the dimension runs into (the room-rectangle corner coordinate), or drop the `faces`/`clear` keyword and write the face coordinate yourself.",
    "wall exterior thickness 200 { (0,0) (5000,0) (5000,4000) (0,4000) close }\ndim faces (0,9000)->(5000,9000) offset 600   # warning: nothing to project onto at y9000",
    "wall exterior thickness 200 { (0,0) (5000,0) (5000,4000) (0,4000) close }\ndim faces (0,2000)->(5000,2000) offset 600   # fixed: each endpoint on the centreline of a wall it runs into"
  ),
  W_DIM_INSIDE: w(
    "A hand-written dimension line lands inside the building.",
    "A `dim`'s line is drawn at `offset` along the LEFT normal of from\u2192to, so the ENDPOINT ORDER chooses which side it lands on. This dimension's line (not its witness lines) falls inside the room-extents bounding box, where it crosses room labels, furniture and poch\xE9 instead of reading in the page margin. Almost always the endpoints are simply the wrong way round. Advisory: an interior dimension you actually want (a clear width inside a room) is legitimate \u2014 reverse it or leave the warning.",
    "Swap the two endpoints \u2014 the machine-applicable fix does it for you, but only when the swap actually moves the line out. Swapping mirrors the line across the segment being measured (negating the `offset` does the same thing), so it reaches the outside only when that segment is at the building's edge. A dimension whose measured run cuts THROUGH the plan reads inside either way and carries no automatic fix: measure along a facade instead, or raise the `offset` until the line clears the building.",
    'dim (0,6000)->(7000,6000) offset -500 text "7000"   # warning: the -500 offset pulls the line back inside'
  ),
  W_DIM_OVERLAP: w(
    "Two hand-written dimensions are drawn on top of each other.",
    "Two `dim` statements measuring PARALLEL runs land in the same chain tier: their drawn bands \u2014 the dimension line, its station ticks, and the length text riding above the line \u2014 intersect, so on paper one reads through the other. ArchLang never re-staggers a hand-written dimension (the author's `offset` IS the tier control \u2014 ADR 0005, no invisible architect), so the collision is reported rather than silently laid out. Adjacent members of one chain that merely SHARE a station tick are not a collision and never warn, and two dims generated by one `for` are skipped \u2014 they share an `offset` expression, so no bump could separate them.",
    "Move one of them out a tier: raise the magnitude of its `offset` (keeping its sign, which is the side it reads on). The machine-applicable fix computes the smallest whole number of chain tiers that clears the other dimension's line and text.",
    'dim (0,-100)->(7000,-100) offset -300 text "7000"\ndim (0,-100)->(4000,-100) offset -300 text "4000"   # warning: both in the same tier',
    'dim (0,-100)->(7000,-100) offset -600 text "7000"\ndim (0,-100)->(4000,-100) offset -300 text "4000"   # fixed: one tier each'
  ),
  W_DIM_TEXT_MISMATCH: w(
    "A hand-written dimension's number is not the span it measures.",
    'A `dim \u2026 text "\u2026"` whose text reads as a length states a number that its own line contradicts. Read as a length: the whole text is digits with an optional decimal part and an optional unit `mm`, `cm` or `m` (a bare number is millimetres; thousands may be comma-grouped in threes when no unit is written; one to three digits with exactly three decimals and no unit, such as `4.000` or `12.500`, is not read, since it may be a European thousands dot or metres without the `m`, while `4.000 m` is read), so `4000`, `4,000`, `4000mm`, `3.5 m` and `350cm` are read and `VARIES`, `EQ`, `R9000`, `2300 clear` or `~4000` are not checked at all. **The rounding rule:** the text is read at its own written precision, and it agrees with the line when the span, rounded to the last digit written, is that number: `2 \xD7 |span \u2212 written| \u2264 one unit of the last digit`, decided exactly on the 0.001 mm lattice. So `4000` covers 3999.5\u20134000.5 mm, `3.5 m` covers 3450\u20133550 mm and `4 m` covers 3500\u20134500 mm. A text copied from what the drawing prints when no `text` is given (the span to two decimals) therefore never warns, nor does any coarser rounding of it. The span is the one the line draws: after `faces`/`clear` moved its endpoints onto the walls, and the radius or diameter for a curve call-out. A number written finer than the lattice (more than three decimals in mm) is not checked. `dims auto` chains letter their own spans and are never judged.',
    "Decide which side is wrong. If the number is right, the endpoints are not on what it dimensions (a common cause is endpoints rounded to the grid off a jamb on an angled or curved wall): move them so they span the number. If the line is right, letter it with the measured span, or drop the `text` clause and the drawing prints the measured length. A fix rewrites a literal text to the span in the text's own unit and precision; it is `maybe-incorrect` (`archlang fix --unsafe`), because rewriting the text of a line drawn between the wrong points would bake the error in. No fix is offered for an interpolated text or a statement that draws more than one dimension.",
    'dim (0,-100)->(4000,-100) offset -300 text "4500"   # lint: the line spans 4000 mm',
    'dim (0,-100)->(4000,-100) offset -300 text "4000"   # fixed: the text says the span'
  ),
  W_ANNOTATION_OVERLAP: w(
    "A label or a `dims auto` number is printed over a symbol, a wall, a door swing, a section mark or another label, or a label runs off its room.",
    "Read off the drawing itself, after the label placer has moved every room label it could and shrunk what still did not fit: a room's name or area figure lies over a furniture, fixture or stair symbol, over a wall or over the area a door's leaf sweeps, or runs off its own floor; or a number `dims auto` writes (a wall-thickness figure, an `R` or `\u03C6` call-out, a chain figure) lies over such a symbol, over a room's name or area figure, over a section mark (one of its strokes crosses the number's box, or the number is over its name) or over an `outdoor` surface's name or area figure; or a `dims auto` chain's dimension line, or the tick at either end of it, runs through such a symbol, a section mark or an `outdoor` surface's name or area figure (that text boxed at the width it draws; a line that only runs along an edge of one, or touches it at a point, does not run through it), in a report of its own, one per span; or the line of an `R` or `\u03C6` call-out (the `R` leader from an arc's centre to the arc's midpoint, the `\u03C6` line across a circle), or the tick at either end of it, runs through a room's name or area figure (boxed and tested as a chain's line reads a text), in a report of its own, one per call-out; a call-out's line is read against nothing else. A witness line is not read: it starts on the facade point it measures. A `dims auto` chain stands right beside the outer wall faces whatever ground lies there, so a section mark's ends and a ground surface's label can stand where it does. \"Over\" means the text's box (its estimated width at its drawn size, turned with it) shares more than 2 % of its area with one of the symbol's drawn shapes, the same threshold at which the label placer moves a label; a room's name or area figure is boxed there at the wider of that estimate and the width it draws, since a short name of wide letters such as \"WC\" draws past the estimate; against a wall, a swing or the floor's edge the box is taken at the width the text can draw, character by character, the wider of Roboto and Helvetica Bold (an estimate covering those two faces, not a promise for every font), not the generous 0.62 of its size per character, since a label stands right up to them in any small room. The placer never moves a label further off its floor than it started, so a name too wide for its room may slide along the room but not out of it. A room's label that does not fit is drawn smaller, down to the furniture-label size (2 mm on a sheet), and wrapped at a space where that helps; one that still does not fit is placed once more, on a finer lattice of its own floor or, joined to its room by a leader (a line ending in a dot on the room's floor), on the clear floor of a room beside it, never outside the building; one with no such place is reported here (an `outdoor` surface's label is not reported as the text printed over something, since it neither shrinks nor wraps; it is named only as what a `dims auto` number is printed over, when the placer found no clear ground for it). A label at the end of a leader is judged on the floor it stands on, and a text or a `dims auto` number that crosses a leader is printed over it. A label pinned off its room is `W_ROOM_LABEL_OUTSIDE`'s report, and a wall or swing under it is not repeated here; a rug is floor finish and does not count. Drafting only: `describe()`, Plan JSON and the drawing are unchanged by it. A `dims auto` number lettered on a room floor is not itself a fault: the thickness figure is written beside its wall, outside an exterior wall whose facade carries no chain and otherwise on the side with floor, and the `R` and `\u03C6` call-outs inside the curve they measure, by convention. A thickness figure over a room's label is moved off it, or left out and reported by `W_DIM_THICKNESS_UNPLACED`; it stays over a label only on a plan so large that the search for its place ran out of its count, and is reported here then only while this rule's own count lasts (past it, as on a plan this large before, the storey's report is skipped and the lint coverage says so).",
    "For a room label: give it a clear point with `label \"\u2026\" at (x,y)`, move the pinned point if it already has one, or move the piece or the door; a name reported at the smallest height had no clear place on its own floor or, with a leader, on the floor of a room beside it, so it needs a shorter name, a wider room or a clearer floor nearby; a pinned label is never led. A pinned label keeps its size. For a `dims auto` number: move the piece or the pinned label clear of it; a wall-thickness figure is lettered on the longest straight wall of its thickness at a run no crossing wall, opening, piece of furniture or stair stands on, so moving the piece off that wall frees one, or use `dims auto rooms` and state the thickness with a hand `dim`. For a `dims auto` chain's dimension line, or the tick at either end of it: move the piece clear of that line. Over a section mark, for a number or a line alike: lengthen the section so that its ends, where its strokes and name are drawn, stand beyond the chains. Over an `outdoor` surface's name or area figure (which takes no `label \u2026 at`): for a number over its name, alone or with its area figure, shorten the name, or move or resize the surface so that it has clear ground beside the chain for its label (the label placer moves it there when it can); for a number over its area figure alone, move or resize the surface the same way, since a shorter name leaves the area figure as wide; for a line, move or resize the surface so that its label stands clear of that line. There is no machine-applicable fix: where the label, the piece, the section mark or the surface should go is a drafting decision with no unique answer.",
    'paper A4 landscape\nscale 1:100\nroom id=bed at (0,0) size 3250x3000 label "Bedroom 4" at (2400,1900) uses bedroom\nfurniture bed at (1650,900) size 1500x2000   # lint: the pinned name is printed over the bed',
    'paper A4 landscape\nscale 1:100\nroom id=bed at (0,0) size 3250x3000 label "Bedroom 4" at (1600,450) uses bedroom\nfurniture bed at (1650,900) size 1500x2000   # fixed: the pinned point moved clear of the bed'
  ),
  W_DIM_THICKNESS_UNPLACED: w(
    "A wall-thickness figure that `dims auto walls` or `dims auto all` would write is left out of the drawing: it would be printed over a room's label, and no other place for it is clear.",
    "`dims auto all` letters each wall thickness once, and `dims auto walls` each one none of its walls chains already reads, beside the longest straight wall run along x or y of that thickness the drawing shows (a sloped run or an arc is never one, so a thickness drawn only on sloped or curved walls gets no figure; nor is a boundary `open between` opens over its whole clear span), at a stretch no crossing wall, opening, piece of furniture or stair stands on: outside it when it is an exterior wall whose facade carries no dimension chain, and otherwise on the side with floor. After the label placer has put every room's name and area figure where it finally stands, a figure printed over one of them (the `W_ANNOTATION_OVERLAP` test: the label's box covers more than 2 % of the figure's) is taken elsewhere: along the same wall, then beside the next-longest straight run along x or y of that thickness, then on the other side of either where there is floor (never into the band outside an exterior wall whose facade carries a chain). A place counts only when the figure there is clear of everything already drawn, by the same 2 %: the room labels, the opening tags, the axis bubbles, the furniture, fixture and stair symbols, the walls, the door swings and the other dimension figures. None of the places is, so the drawing leaves the figure out rather than print it over something. The warning names the wall and the thickness, and the rooms whose label the figure met. Drafting only: `describe()`, Plan JSON and the rest of the drawing are unchanged by it, and the thickness is still the wall's. The search is counted against what the label placer left of its own count; on a plan so large that it runs out, the figures not yet searched stay where they were first drawn, and `W_ANNOTATION_OVERLAP` reports those over a label only while its own count lasts (past it, the storey's `W_ANNOTATION_OVERLAP` report is skipped and the lint coverage says so, as on a plan this large before).",
    'Move a pinned label\'s `label "\u2026" at (x,y)` point clear of the figure, or give an unpinned one a clear point, or move what stands along the wall, so a run of it reads clear (the hint names the rooms); or draw with `dims auto rooms` and state the thickness with a hand `dim` (`offset 0`, face to face) where it reads clear. There is no machine-applicable fix: where the figure or the label should go is a drafting decision.',
    'paper A4 landscape\nscale 1:100\ndims auto all\nwall id=shell exterior thickness 200 { (0,0) (1200,0) (1200,1200) (0,1200) close }\nroom id=r at (0,0) size 1200x1200 label "WC" at (600,600)\nwindow at (600,0) width 400 wall shell\nwindow at (1200,600) width 400 wall shell   # lint: the 200 figure has no clear place, and every facade carries a chain',
    'paper A4 landscape\nscale 1:100\ndims auto rooms\nwall id=shell exterior thickness 200 { (0,0) (1200,0) (1200,1200) (0,1200) close }\nroom id=r at (0,0) size 1200x1200 label "WC" at (600,600)\nwindow at (600,0) width 400 wall shell\nwindow at (1200,600) width 400 wall shell\ndim (300,-100)->(300,100) offset 0   # fixed: room chains, and the thickness by hand, face to face'
  ),
  W_TITLE_OVERFLOW: w(
    "A title-block value, or a `sheet text` caption with its value, is wider than its row.",
    "The title block is drawn at a fixed fraction of the drawing's size, each row its caption at the left and its value right-aligned at the right, and it neither wraps nor shrinks a value. This value's estimated width at the size it is drawn (characters \xD7 size \xD7 0.62, the one width model the drawing uses) is more than the row holds between its two side pads, so it starts left of its own caption and prints over it, and past the block's frame when it is longer still. Both widths scale with the drawing, so the limit is a character count (about 25) on every sheet and at every scale. Only the authored `title { \u2026 }` rows are judged; on a multi-storey plan it is reported once. A caption the plan writes in `sheet text` is judged with its value, on every row, as it is drawn, and the warning sits on the block.",
    'Shorten the value to the number of characters the warning quotes and move the rest to a `notes "\u2026"` line. When the warning names the caption `sheet text` writes, shorten that caption or the value until the two fit their row. There is no machine-applicable fix: what to cut is the author\'s wording.',
    'title {\n  project "27 Larch Hill Road, Ashworth Green - Ground Floor General Arrangement"   # lint: 69 characters, the row holds about 25\n}',
    'title {\n  project "27 Larch Hill Road"   # fixed: fits the row\n}'
  ),
  W_OPENING_NOT_DIMENSIONED: w(
    "An opening on the outside of the building is on no `dims auto all` chain.",
    "`dims auto all` draws an openings chain on each facade, and this door, window or cased opening is on none of them, so the drawing states its width nowhere and its position nowhere. The auto-dimensioner cannot place three kinds of opening: one on a CURVED wall (a chain measures along x or y, so a curve has no coordinate to tick; the curve gets an `R` call-out instead), one on an ANGLED wall (the facade chains run along x and y only), and one on a face that is not the building's outer outline, such as a courtyard or a recess another wall stands in front of. The warning reads the same facade model the chains are drawn from, so it fires exactly when the drawing leaves the opening out. Only openings on `exterior` walls that open to the outside are considered: a door joining two rooms is not a facade opening, even on a wall categorised `exterior`. A hand-written `dim` with an endpoint on the opening (a jamb, its centre, anywhere across its void) counts as dimensioning it, and the warning stands down. Until issue #109 a STEPPED facade dropped every opening on that side the same way, silently. Those openings are now chained, and this warning exists so the remaining gaps cannot be silent either.",
    "Dimension the opening by hand: a `dim` from the nearest corner to a jamb states the position the auto chains cannot, and one drawn on the opening itself (`offset 0`, jamb to jamb) states its width. Either clears the warning. There is no machine-applicable fix, because where that dimension reads is a drafting decision.",
    "dims auto all\nwall id=w1 exterior thickness 200 { (0,0) (6000,0) (6000,4000) (2000,6000) (0,4000) close }\nwindow on w1 at 12000 width 1200   # lint: on the angled wall, no chain can measure it",
    "dims auto all\nwall id=w1 exterior thickness 200 { (0,0) (6000,0) (6000,3000) (2000,6000) (0,4000) close }\nwindow on w1 at 11500 width 1200\ndim (4360,4230)->(3640,5190) offset 0   # fixed: a hand dim, jamb to jamb, on the angled wall"
  ),
  W_SCALE_OVERFLOW: w(
    "The drawing does not fit the declared paper at the declared scale.",
    "The plan declares a `paper` size, so `scale` is operative: the building's outer-face extent has to fit the sheet minus the margins the page keeps around it: the sheet margin on each side, grown where the `dims auto` chains (on the sides that mode draws them) or the positioning-axis bubbles stand further out, and at the bottom grown to hold the chrome band (scale bar + title block) and the margin-table row that `schedule rooms` / `legend` occupy below it. At the scale in force it does not. Your scale is NEVER silently overridden \u2014 a drawing is issued at the scale printed in its own title block \u2014 so nothing is clipped: the page keeps its margins and grows past the paper where the drawing needs the room. It can grow by less than the overflow quoted, or not at all, where the fit reserves room the page does not draw: a `dims auto` band no chain runs along, or another storey's deeper margin tables. Note that the SHEET FURNITURE counts, not just the building: adding a schedule to a tight sheet can raise this with no change to the plan's geometry. Advisory: an oversize sheet you intend to trim or tile is legitimate.",
    "Pick a coarser scale (a larger denominator draws the building smaller), move up a paper size, drop a margin table you can do without, or drop the `scale` line and let the sheet auto-fit choose the finest scale from 1:50 / 1:100 / 1:200 / 1:500.",
    "paper A4 landscape\nscale 1:50   # warning on a 20 m building: 1:100 or `paper A2` fits, or omit `scale` to auto-fit"
  ),
  W_DRAWING_OVERFLOW: w(
    "The whole drawing does not fit the declared paper, though the building, if the plan has one, does.",
    "Same ruler as `W_SCALE_OVERFLOW`, different subject. That rule measures the BUILDING's outer-face extent against the sheet minus those margins. This one measures **everything the plan draws** against that same area, except that the `dims auto` band is not reserved where the drawing already holds it (the chains stand off the building, so on ground drawn past a facade the band lies inside the drawing) \u2014 and a plan draws more than its building: everything it draws beyond the building's outer faces, such as ground, a fence, a lot line, eaves, a fixture set down outside the shell or a hand-written `dim`'s line and number, which can push the positioning-axis bubbles and the title block out, by as much as it reaches past the `dims auto` band. A positioning axis set left, right, above or below the building is measured too: its line, bubble and label stand at its position, so the drawing reaches there. None of that is in the building's extent, so none of it can make the fit test say no, and `sheet.fits` stays `true` while the sheet cannot hold the drawing. A plan with no building (no room and no wall on any storey, only ground, say) gives the fit test nothing to measure, so all it draws can overrun, and the warning says that the plan draws no building rather than that the building fits. The two are mutually exclusive by design: the drawn extent CONTAINS the building, so when the building itself overflows you get `W_SCALE_OVERFLOW` instead and this would only repeat it. The warning quotes, on each axis, the drawn extent and the drawing area it is measured against (on a multi-storey plan, those of the storey that overruns that axis the most) and the overflow \u2014 a millimetre of eaves and a 40 m yard want different answers. Nothing is clipped: the page grows past the paper as far as the drawing needs, which can be less than the overflow quoted. `describe().sheet.drawing_fits` is this fact; `scene.sheet.page` is the page that actually came out. Advisory: a site plan you intend to issue oversize, trim or tile is legitimate.",
    "Move up a paper size or pick a coarser scale \u2014 both also shrink the building, so check the drawing still reads \u2014 or draw less beyond the building. There is deliberately NO machine fix: every remedy rewrites a decision the author made, and unlike a building overflow there is no defensible default, since re-scaling shrinks a building that was already sized correctly for the sheet (ADR 0005).",
    'paper A4 portrait\nscale 1:100\noutdoor lawn at (0,3500) size 4000x40000 label "Yard"   # warning on a 4 m cottage: the yard is 40 m long',
    'paper A4 portrait\nscale 1:100\noutdoor lawn at (0,3500) size 4000x4000 label "Yard"   # fixed: a 4 m yard fits the sheet'
  )
});

// src/error-catalog/furniture.ts
var FURNITURE_ENTRIES = defineEntries({
  E_FURN_SIZE: e(
    "Furniture needs a positive size: written, or its kind's catalogued footprint.",
    "A furniture item's width or height evaluated to zero or a negative number (a catalogued footprint can snap to zero on a coarse `grid`), or it has no `size` and its kind has no catalogued footprint to default to (a kind with one may leave `size` out under any placement).",
    "Write a positive `size W x H`, for a kind with no footprint too; on a `grid`, keep each side at least half a grid step, or set a finer `grid`.",
    "furniture bed at (0,0) size 0x2000   # error",
    "furniture bed at (0,0) size 900x2000   # fixed: a positive size"
  ),
  E_FURN_ROOM: e(
    "Furniture placed `in` an unknown room.",
    "A furniture item names a room with `in <roomId>`, but no room has that id.",
    "Use the id of an existing `room id=\u2026`, or drop the `in` clause.",
    "furniture bed at (0,0) size 1500x2000 in bedrm   # error: no room id=bedrm",
    "room id=bedrm at (0,0) size 4000x4000\nfurniture bed at (0,0) size 1500x2000 in bedrm   # fixed: the room exists"
  ),
  E_FURN_ROTATE: e(
    "Furniture rotation must be a quarter-turn.",
    "A furniture item's `rotate` is not one of 0, 90, 180, or 270 degrees.",
    "Use a quarter-turn: `rotate 0|90|180|270`.",
    "furniture wc at (0,0) size 400x700 rotate 45   # error: not a quarter-turn",
    "furniture wc at (0,0) size 400x700 rotate 180   # fixed: a quarter-turn"
  ),
  E_FURN_AGAINST: e(
    "Invalid `against wall` or `against <room>.<edge>` fixture placement.",
    'A wall-anchored fixture references an unknown wall, omits `segment` on a multi-segment wall, omits `side`, sits on a non-axis-aligned segment, has an out-of-range offset, or also sets `rotate`. The compiler will not guess which wall/side/segment was meant. A `wall \u2026 between`/`wall \u2026 around` the rooms refused (its own error, ADR 0028 \xA74) has no body, so naming it raises this code too, saying the wall "could not be placed (see its own error)": fix that error first. `against <room>.<edge>` (ADR 0029 \xA72) raises it when the name is not a room edge, the offset is off the edge, `in <room>` names another room, or the wall on the edge is not one body on the line across the piece\'s whole span (a wall beside the line, a part-covered span, two thicknesses, or a run declared `open between`).',
    "Name an existing wall id, add `segment <n>` for multi-segment walls, give `side left|right`, keep the segment axis-aligned, and drop any explicit `rotate`. With `against <room>.<edge>`, keep the offset on the edge and move the piece to a span one wall covers, or place it `at (x,y)`.",
    "furniture wc against wall w1 side left size 400x700   # error if w1 is unknown or multi-segment",
    "wall id=w1 interior thickness 100 { (0,0) (3000,0) }\nfurniture wc against wall w1 side left size 400x700   # fixed: one straight segment"
  ),
  E_FURN_AGAINST_DEMOLISHED_WALL: e(
    "A piece of furniture backs onto a wall marked `status demolish`.",
    "A `wall \u2026 status demolish` (or a `walls from rooms \u2026 status demolish` statement) is a wall the remodel takes out: it is drawn, but it encloses nothing, hosts nothing and counts in no area. A piece placed `against wall <id>` naming it, or `against <room>.<edge>` where it is the only wall on the edge, would back onto a wall that is no longer there, so the plan contradicts itself. `against wall <category>` names only the walls of that category that stay, and raises this code when every one of them is coming out.",
    "Back the piece onto a wall that stays (`against wall <id>` naming it), place it `at (x,y)` or `in <room> anchor <edge>`, or keep the wall: `status existing` (or no `status` at all).",
    "wall id=p partition thickness 100 status demolish { (4000,0) (4000,5000) }\n  furniture wardrobe against wall p side left size 1200x600   # error: the wall is being demolished",
    "wall id=p partition thickness 100 { (4000,0) (4000,5000) }\n  furniture wardrobe against wall p side left size 1200x600   # fixed: the wall stays"
  ),
  E_FURN_FLUSH: e(
    "`flush` on a placement that touches no edge.",
    "`flush` measures `inset` from the inner face of the wall behind an *anchored edge*. A `centered` piece (or the equivalent `anchor center`) is pushed against no edge, so there is no wall face to measure from.",
    "Anchor the piece to the edge you want it flush with (`anchor bottom flush`, `anchor top-left flush`), or drop `flush` and keep it centred.",
    "furniture wc in bath centered flush size 400x700   # error: centred, so nothing to be flush with"
  ),
  E_FURN_CLEAR: e(
    "Invalid `clear` depth.",
    "`clear front <mm>` and `clear sides <mm>` declare a depth the piece needs kept free (ADR 0029 \xA74). The depth must be a positive number of millimetres within the modelling range, and each zone is written at most once on a piece.",
    "Write one positive depth per zone, e.g. `clear front 600`, or drop the clause.",
    "furniture wardrobe at (0,0) size 1800x600 clear front 0   # error: a clear depth must be positive",
    "furniture wardrobe at (0,0) size 1800x600 clear front 600   # fixed: a positive depth"
  ),
  E_FACING_TARGET: e(
    "`facing` names no rectangle to face.",
    "`facing <id>` derives a piece's quarter-turn from a target in its own plan or component (ADR 0029 \xA73): another piece of furniture, a rectangular room, or a door, window or opening on a straight axis-aligned wall. An unknown id, the piece itself, a wall, a polygon or circle room, an element that could not be placed, or an element of another component is refused.",
    "Name a furniture piece, a rectangular room or an opening of the same plan or component, or turn the piece with `rotate`.",
    "furniture chair at (0,0) size 450x450 facing nowhere   # error: no element has that id",
    "furniture id=t table at (0,0) size 800x800\nfurniture chair at (175,850) size 450x450 facing t   # fixed: t exists"
  ),
  E_FACING_MISS: e(
    "No front of the piece points at its `facing` target.",
    "`facing` takes the quarter-turn whose front ray, from the middle of the piece's front edge, first enters the target (ADR 0029 \xA73). When the piece is diagonal to the target, or its front's middle is not in line with it, no turn's ray enters it, and the compiler will not turn the piece toward a target it does not face.",
    "Move the piece so the middle of its front lines up with the target across x or y, or name a target in line with it.",
    "furniture id=t table at (0,0) size 800x800\nfurniture chair at (2000,2000) size 450x450 facing t   # error: the chair is diagonal to the table",
    "furniture id=t table at (0,0) size 800x800\nfurniture chair at (175,850) size 450x450 facing t   # fixed: in line with the table"
  ),
  E_FACING_TIE: e(
    "Two fronts of the piece point at its `facing` target equally near.",
    "Two pieces whose footprints do not overlap can have at most one turn whose front ray enters the other, so a tie means the piece overlaps its target (ADR 0029 \xA73). The compiler will not choose between the turns.",
    "Move the piece off its target so that one side faces it.",
    "furniture id=t table at (0,0) size 800x800\nfurniture chair at (175,175) size 450x450 facing t   # error: the chair stands inside the table",
    "furniture id=t table at (0,0) size 800x800\nfurniture chair at (175,850) size 450x450 facing t   # fixed: the chair stands south of the table"
  ),
  E_FACING_CONFLICT: e(
    "A piece states its turn twice.",
    "`facing <id>` derives the quarter-turn, so it cannot be written beside `rotate`, `against wall \u2026` or `against <room>.<edge>`, which each state or derive the turn too (ADR 0029 \xA73). One source of truth for the turn.",
    "Keep `facing` and drop `rotate` (or place the piece with `at` or `in <room> \u2026`), or keep the other clause and drop `facing`.",
    "furniture id=t table at (0,0) size 800x800\nfurniture chair at (175,850) size 450x450 rotate 180 facing t   # error: two turns",
    "furniture id=t table at (0,0) size 800x800\nfurniture chair at (175,850) size 450x450 facing t   # fixed: facing alone turns it"
  ),
  E_FACING_SYMMETRIC: e(
    "A piece with no front cannot face anything.",
    "The catalogue marks a category `symmetric` when its symbol has no front or back (a table, a stool, a rug), so a derived turn would change nothing anyone could see (ADR 0029 \xA73).",
    "Drop `facing` from the symmetric piece; put `facing` on the pieces that face it instead.",
    "furniture id=c chair at (0,0) size 450x450\nfurniture table at (0,900) size 800x800 facing c   # error: a table has no front",
    "furniture id=c chair at (0,0) size 450x450\nfurniture table at (0,900) size 800x800   # fixed: facing dropped from the piece with no front"
  ),
  E_FACING_TRANSPOSED: e(
    "Facing the target would put the piece's back on its short side.",
    "A catalogued piece with a non-square footprint has a back on a long side (a wardrobe is 1800 along x 600 deep). When the turn that faces the target would put the back on a short side, the `size` was written the wrong way round, and the symbol would be drawn stretched (ADR 0029 \xA73).",
    "Swap the `size` (the message gives it), so that the footprint's long side runs across the direction the piece faces.",
    "furniture id=b bed at (0,0) size 1500x2000\nfurniture tv_unit at (2500,800) size 1500x450 facing b   # error: write size 450x1500",
    "furniture id=b bed at (0,0) size 1500x2000\nfurniture tv_unit at (2500,800) size 450x1500 facing b   # fixed: the long side across the facing"
  ),
  W_UNKNOWN_FURNITURE: w(
    "A furniture word is not a catalogued kind but is close to one.",
    "An unknown furniture word is legal and draws a blank rectangle, so a misspelt kind (`grand_pianno`, `WC`) passed silently. Reported for an unlabelled piece whose word is a catalogued kind in another case or, past four letters, one with a letter added or dropped (two, past six; a changed letter counts as two); a `label` marks a piece of your own.",
    "Write the kind the message names (the warning offers it as a `maybe-incorrect` fix, applied by `archlang fix --unsafe`), or add a `label`.",
    'furniture grand_pianno at (0,0) size 1500x1500   # warning: did you mean "grand_piano"?',
    "furniture grand_piano at (0,0) size 1500x1500   # fixed: the catalogue spelling"
  )
});

// src/error-catalog/furniture-checks.ts
var familiesWith = /* @__NO_SIDE_EFFECTS__ */ (flag) => {
  const words = CANONICAL_FIXTURES.filter((c) => fixtureSpec(c)?.[flag] === true).map((c) => `\`${c}\``);
  return words.length < 2 ? words.join("") : `${words.slice(0, -1).join(", ")} and ${words.at(-1)}`;
};
var FURNITURE_CHECKS_ENTRIES = defineEntries({
  W_FURNITURE_OVERLAP: w(
    "Two pieces of furniture overlap.",
    /* @__PURE__ */ pure(
      () => "Two furniture/fixture rectangles occupy the same floor area, so they would physically collide \u2014 usually a coordinate or size mistake. Only pieces at the same height collide: a piece on a rug (below the plane the plan is cut at) or under a wall cabinet, a hood, a mirror or a picture (above it, drawn dashed) is the arrangement, and so is a unit low enough to stand under a piece hung clear of the floor (" + /* @__PURE__ */ familiesWith("clearOfFloor") + "): " + /* @__PURE__ */ familiesWith("low") + ". Two rugs, two overhead pieces or two hung pieces overlapping each other still collide, and so does a hung piece over anything else (a fireplace's mantel, a wardrobe) or over a unit whose symbol already draws it: a `tv_unit` draws its own television, so a `tv` over it draws two (a console under a wall `tv` is a `sideboard`)."
    ),
    "Move or resize one so they no longer intersect; leave a walkway between them.",
    "furniture sofa at (300,300) size 2000x900\nfurniture bed  at (1000,500) size 1500x2000   # lint: overlaps the sofa",
    "furniture sofa at (300,300) size 2000x900\nfurniture bed  at (2600,500) size 1500x2000   # fixed: beside the sofa"
  ),
  W_FIXTURE_FLOATING: w(
    "A plumbing/kitchen fixture is not against a wall.",
    "A fixture that conventionally needs a wall behind it (WC, basin, shower, sink, counter, stove, fridge\u2026) sits with no wall backing any edge \u2014 it appears to float in the middle of the room.",
    "Move the fixture so one edge is against a wall (supply/waste/venting runs in the wall), or remove it.",
    "furniture wc at (3000,3000) size 400x700   # lint: no wall behind it",
    "wall id=w interior thickness 100 { (2000,3000) (4000,3000) }\nfurniture wc against wall w side left size 400x700   # fixed: a wall behind it"
  ),
  W_FIXTURE_BACK_TO_ROOM: w(
    "A fixture stands against a wall but faces the wrong way.",
    /* @__PURE__ */ pure(
      () => "A fixture whose symbol has a distinct back \u2014 a plumbed one (a WC's cistern, a basin's tap, a counter's nosing) or a piece of furniture that simply has a front (a bed's headboard, a wardrobe's door line, a bookshelf's open face) \u2014 is touching a wall, but its back is turned to the room instead of to that wall: the drawing shows the WC's tank, or the headboard, sticking into the floor space. Position right, quarter-turn wrong: fixture symbols are drawn with their back on the TOP edge, so `rotate` is what aims them (0 = back to the north, 90 = east, 180 = south, 270 = west). A rotation-symmetric symbol (a shower tray, a round stool) never trips this, nor does arranged seating whose back to the room is a legitimate layout. A fixture that touches no wall at all is `W_FIXTURE_FLOATING` instead \u2014 and only where the piece genuinely needs one for services, which furniture does not. A piece that touches a wall only with a side or an end its catalogued footprint rules out as a back, its drawn front off the wall too (a bed lengthwise along a wall, a wardrobe end-on to one), is a layout, not a back to the room, and is not judged; a piece whose front is on a wall is, and so is a plumbed or vented fixture or a wall-mounted one (the catalogue's `wallMounted` families: " + /* @__PURE__ */ familiesWith("wallMounted") + "), because its back must reach any wall it touches."
    ),
    "Get the plan `size` right first, then the `rotate`. `size` is W\xD7H in plan axes, and a fixture's catalogued depth runs AWAY from the wall it backs onto, so the size decides which walls it can back onto: a WC (400 along \xD7 700 deep) is `size 400x700` against a north or south wall and `size 700x400` against an east or west one. With the size right, add the `rotate` that puts the back on the walled edge (0 = back to the north, 90 = east, 180 = south, 270 = west); the machine-applicable fix inserts it when exactly one walled edge fits the size. Or let it be derived: `in <room> anchor <edge>` derives the rotation once the size fits that edge, and `against wall <id>` takes `size` as along\xD7depth and derives both. A `rotate` on a size the wrong way round silences this warning but draws the symbol squashed. A square size, or a family whose catalogued footprint is square (`counter`, `stove`), can back onto any edge.",
    "furniture wc at (5200,5200) size 400x700   # warning: south wall behind it, cistern facing north"
  ),
  W_FURN_CLEARANCE: w(
    "A fixture's use-space is blocked.",
    "The activity clearance directly in front of a fixture (WC, basin, sink, counter, stove\u2026) is intruded by a free-standing piece of furniture, so the fixture can't be used comfortably. Other plumbing/kitchen fixtures are ignored, so a compact bathroom/kitchen run does not trip this. The warning states the catalogued clearance, the depth actually left, and the shortfall.",
    "Move or shrink the obstructing furniture by the shortfall the warning quotes, turn the fixture so its front faces clear floor (its back must stay on a wall), or move the fixture to a wall run with the clearance free in front of it.",
    "furniture stove at (0,0) size 600x600\nfurniture sofa at (0,650) size 2000x900   # lint: sofa blocks the stove front",
    "furniture stove at (0,0) size 600x600\nfurniture sofa at (0,1500) size 2000x900   # fixed: the stove front is clear"
  ),
  W_FURN_CLEAR_FRONT: w(
    "A declared `clear front` is not free.",
    "The piece declares `clear front <mm>` (ADR 0029 \xA74) and something stands inside that depth in front of it: a solid piece of furniture, a wall body, or a hinged door's swing. The warning states the declared depth, the depth measured free and what stands there. Only a piece that declares the zone is judged, never by a catalogue default. An obstacle that only touches the zone at a point or along a line leaves it clear. A catalogued clearance is a floor: a shallower declared `clear front` does not silence `W_FURN_CLEARANCE`, and both are measured.",
    "Move the obstruction or the piece apart by the shortfall the warning quotes, or lower the declared depth if less will do.",
    "furniture wardrobe at (0,0) size 1800x600 clear front 600\nfurniture bed at (0,900) size 1500x2000   # lint: the bed leaves 300 mm",
    "furniture wardrobe at (0,0) size 1800x600 clear front 600\nfurniture bed at (0,1200) size 1500x2000   # fixed: the bed leaves 600 mm"
  ),
  W_FURN_CLEAR_SIDES: w(
    "A declared `clear sides` is not free.",
    "The piece declares `clear sides <mm>` (ADR 0029 \xA74): that depth must be free along both edges beside its back (a bed's long sides). A solid piece, a wall body or a door swing stands inside it on at least one side. The warning names the narrower side's free depth.",
    "Move the obstruction or the piece apart by the shortfall, or declare only the zones the piece needs.",
    "furniture bed at (0,0) size 1500x2000 clear sides 500\nfurniture wardrobe at (1700,0) size 600x1800   # lint: 200 mm on the right side",
    "furniture bed at (0,0) size 1500x2000 clear sides 500\nfurniture wardrobe at (2000,0) size 600x1800   # fixed: 500 mm on the right side"
  ),
  W_SEAT_FACING_AWAY: w(
    "A chair at a table faces away from it.",
    "A chair, office chair or outdoor chair stands within reach of a table or desk in the same room (600 mm on both axes, `seatTableReachMm`), but its front ray, from the middle of its front edge, enters no such table within that reach: it is drawn with its back to the table it is sat at. At `rotate 0` a symbol's back is to the north. A chair that declares `facing` is not judged.",
    "Add `facing <table id>` to the chair (the hint names the nearest table and the turn it derives), or give it the `rotate` that turns its front to the table.",
    "furniture table at (0,0) size 800x800\nfurniture chair at (175,850) size 450x450   # lint: south of the table, facing south",
    "furniture table at (0,0) size 800x800\nfurniture chair at (175,850) size 450x450 rotate 180   # fixed: the rotate that turns its front to the table"
  ),
  W_SEAT_FACING_WALL: w(
    "A sofa or armchair has its front against a wall.",
    "A `sofa`, `sofa_l`, `loveseat` or `armchair` (or an alias) has its drawn front on a wall's face, with no floor between, so nobody can sit on it. The front is read off its turn (at `rotate 0` its back is to the north), and an L-sofa's two fronts are the inner edges of its L. A wall counts when its solid covers half the front or more; a door or cased opening in it is floor. No distance is measured, and a seat with its back to the room is not judged.",
    "Turn the seat so its back is on that wall (the hint gives the `rotate`), or move it into the room. There is no machine fix.",
    "wall id=w partition thickness 100 { (0,0) (3000,0) }\nfurniture loveseat at (750,-900) size 1500x850   # lint: its front on the wall",
    "wall id=w partition thickness 100 { (0,0) (3000,0) }\nfurniture loveseat at (750,-900) size 1500x850 rotate 180   # fixed: its back on the wall"
  ),
  W_SEAT_DRAWN_TWICE: w(
    "A chair or stool stands on a seat another piece already draws.",
    "Some symbols draw their own seats inside their footprint, which is the whole zone, seats included: a `dining_table`'s and a `meeting_table`'s chairs (one at each end, more along the sides), a `workstation`'s desk chairs along its two long sides, a `reception_desk`'s staff chair inside its L, and a `bar_counter`'s stools along its front. A separate `chair`, `office_chair`, `outdoor_chair` or `stool` (`barstool`) whose footprint overlaps one of those drawn seats, or stands within `seatTableReachMm` (600 mm) behind it where a second seat would be pulled up to the same place, is drawn twice. Which pieces draw seats, and where, is read off the seat layout each one's symbol is drawn by, so a seat at a side the symbol leaves free (a desk pod's end, a bar's back, a visitor's side of the reception desk) is never reported. Seat and piece must stand in the same room (or both in none). `seatTableReachMm: null` turns the rule off.",
    "Delete the separate seat (the fix does, when its statement places that one piece and nothing names it: no authored id, no piece `facing` it), or keep the seats and draw the place with a piece that draws none of its own: a `table` for a dining or meeting table, a `desk` for a workstation, a `counter` for a bar counter. The fix is `maybe-incorrect`: which of the two is meant is the author's call.",
    "furniture dining_table at (0,0) size 1800x1000\nfurniture chair at (300,-450) size 450x450   # lint: the table already draws a chair here",
    "furniture table at (0,0) size 1800x1000\nfurniture chair at (300,-450) size 450x450   # fixed: a table that draws no chair of its own"
  ),
  W_WC_SIDE_CLEARANCE: w(
    "A WC's centreline is too close to a wall or fixture at its side.",
    "A `wc` (or `toilet`) has its centreline nearer than the ruleset's `wcSideClearanceMm` to a side obstacle: the face of a straight wall, or a fixture or piece of furniture beside the pan (a mirror or wall cabinet above it, a rug under it and a door's swing do not count, and a doorway or cased opening in the wall beside it is a gap, measured to its jamb). Its sides are the two edges beside its back (its `rotate`), measured square to the centreline over the pan's depth, from the drawn footprint to the drawn shape beside it, never from bounding boxes. A WC beside a curved wall is not judged (a `curved-wc-wall` coverage skip). The figure is 400 mm by default (the low end of the 400\u2013500 mm of Approved Document M4(2) Diagram 2.5), 381 mm under `us-residential-advisory` (IRC P2705.1, 15 in), 400 under `uk-residential-advisory` and 450 under `accessibility-advisory` (Approved Document M Vol 1's 450\u2013500 mm for a wheelchair user's WC), as advice, never compliance (ADR 0005). Set `wcSideClearanceMm: null` to turn it off.",
    "Slide the pan along its back wall away from the obstacle by the shortfall (the hint says whether its other side then still keeps the figure), move the obstacle, or move the pan to a run wide enough for twice the figure. There is no machine fix: the edit depends on how the pan was placed.",
    "furniture wc at (0,0) size 400x700\nfurniture basin at (500,0) size 600x450   # lint: centreline 300 mm from the basin",
    "furniture wc at (0,0) size 400x700\nfurniture basin at (700,0) size 600x450   # fixed: centreline 500 mm from the basin"
  ),
  W_ACCESSIBLE_WC_SIDE_WALL: w(
    "An accessible WC's pan stands too far from every side wall.",
    'A `wc` (or `toilet`) in a room whose label says "accessible", "wheelchair" or "disabled" (as a whole word, not negated: "Non-accessible" and "Inaccessible" are not) has its centreline farther than the ruleset\'s `wcAccessibleSideWallMaxMm` (500 mm) from the face of the straight wall on either side of it, so no grab rail can be fixed within reach of the pan and there is no wall to transfer against. Its sides are the two edges beside its back (its `rotate`), measured as `W_WC_SIDE_CLEARANCE` measures, square to the centreline over the pan\'s depth, from the drawn footprint to the drawn wall body; a fixture beside the pan does not count, and a doorway is a gap measured to its jamb. A WC beside a curved wall is not judged (a `curved-wc-wall` coverage skip), nor is one more than twice the figure wide (`wide-wc-pan`). The figure is the high end of the 400\u2013500 mm WC centreline to the adjacent wall of Approved Document M Vol 1 (2015) M4(2) Diagram 2.5 and of the 450\u2013500 mm of its M4(3) Diagrams 3.11 and 3.16; the ADA 2010 Standards 604.2\'s 16\u201318 in (406\u2013457 mm) lies inside it. Advice, never compliance (ADR 0005). Set `wcAccessibleSideWallMaxMm: null` to turn it off.',
    "Slide the pan along its back wall toward the nearer side wall until its centreline stands 400\u2013500 mm from that wall's face (the hint gives the slide), or move it into a corner. There is no machine fix: the edit depends on how the pan was placed.",
    'wall id=w exterior thickness 200 { (0,0) (3000,0) (3000,2500) (0,2500) close }\nroom id=r at (0,0) size 3000x2500 label "Accessible WC" uses wc\nfurniture wc against wall w segment 0 offset 1500 in r   # lint: centreline 1400 mm from either side wall',
    'wall id=w exterior thickness 200 { (0,0) (3000,0) (3000,2500) (0,2500) close }\nroom id=r at (0,0) size 3000x2500 label "Accessible WC" uses wc\nfurniture wc against wall w segment 0 offset 550 in r   # fixed: centreline 450 mm from the side wall'
  ),
  W_FURNITURE_OVER_WINDOW: w(
    "A tall unit stands in front of a window, or a low piece against a floor-length one.",
    /* @__PURE__ */ pure(
      () => "A tall unit (the catalogue's `tall` families: " + /* @__PURE__ */ familiesWith("tall") + ") has a footprint that overlaps a window's span on its straight host wall, within the ruleset's `fixtureWallTolMm` (300 mm) of the wall's centreline on either side: it stands against the wall, across the glass, blocking the window's light and view. Measured from the drawn footprint and the window's span, never from bounding boxes. A window whose sill is at or above 2100 mm (a door head) is a high window over full-height storage and is not judged; a window on a curved wall is not measured (a `curved-window-host` coverage skip). A window with `sill 0` has no sill to stand a low unit under, so any other piece at the cut plane warns too when it overlaps that span and stands on the wall's face (not a rug or an overhead piece, and not a cooking surface, which is `W_HOB_UNDER_WINDOW`'s; a long `island` is read here by its whole outline, and when its drawn hob plate is under the same window `W_HOB_UNDER_WINDOW` reports the plate as well). A window with no `sill` clause takes the 900 mm default and is not read this way."
    ),
    "Slide the unit along the wall clear of the window's span (the hint gives the shorter slide), move the window, or stand a unit no higher than the sill there instead: a worktop, a chest of drawers or a washer goes under a window, a fridge or a wardrobe beside it.",
    "wall id=w exterior thickness 200 { (0,0) (4000,0) }\nwindow at (2000,0) width 1200 wall w\nfurniture fridge at (1700,100) size 600x650   # lint: in front of 600 mm of the window",
    "wall id=w exterior thickness 200 { (0,0) (4000,0) }\nwindow at (2000,0) width 1200 wall w\nfurniture fridge at (3000,100) size 600x650   # fixed: beside the window"
  ),
  W_FIXTURE_WRONG_ROOM: w(
    "Fixture is not inside its declared room.",
    "A furniture item declared `in <roomId>` has part of its FOOTPRINT off that room's floor, so it is drawn partly (or mostly) in the wrong space. A 100 mm overhang is allowed on every side, because a room's outline runs down wall centrelines and a piece pushed against a room edge legitimately shares that band. Measured against the room's true floor, so a `polygon` or `circle` room is judged by its own shape and not by a bounding box.",
    "Move the fixture inside the named room, or correct the `in <roomId>`.",
    'furniture wc at (100,100) size 400x700 in bath   # lint: not inside "bath"'
  ),
  W_FURNITURE_WALL_COLLISION: w(
    "Furniture penetrates a wall.",
    "A furniture/fixture rectangle intrudes into a wall's solid (it crosses the wall's thickness band rather than sitting flush against its face), so it would physically pass through the wall \u2014 a coordinate or size mistake. A piece merely touching the wall face is fine. Measured in the wall's own frame, so a wall at any angle is checked; a CURVED wall edge (`arc`) is not checked at all.",
    "The message names the wall the piece crosses by its kind and the line it runs on, and how far into its thickness; the hint names it by id. For a piece placed `against wall <id>`, `offset` is the distance along that wall to the piece's CENTRE, not its edge (omitted, it is the segment's midpoint): a 600 mm fridge at `offset 4100` spans 3800\u20134400 along the wall, so it crosses a 100 mm partition standing at 4000; the hint gives the `offset` that clears it. Otherwise move or resize the piece so it sits fully inside the room, against the wall face rather than through it, or place it with `against wall <id>` or `in <room> anchor <edge> flush`.",
    "furniture sofa at (350,2300) size 2000x900   # lint: crosses the partition at y3000"
  ),
  W_FOOTPRINT_TRANSPOSED: w(
    "A piece is drawn turned a quarter: its long side is on the wrong axis.",
    /* @__PURE__ */ pure(
      () => "A piece's symbol is drawn back-on-top in a frame `size` gives (its two sides swapped under `rotate 90` or `270`; along \xD7 depth for `against`), and this frame has its long side where the catalogue footprint has its short one, by at least 5:4 (`4 \xD7 long \u2265 5 \xD7 short`, exact). A `sofa_l` (2600 \xD7 1600, wider than deep) written `size 900x2400` with no `rotate` draws a thin L one seat deep, its long side become its depth; a `bed` (1500 \xD7 2000, deeper than wide) written `size 1900x700` draws a bed lying across its own length, its long side along its back. Judged only for the families that come in one shape, which the catalogue marks `fixedAspect`: " + /* @__PURE__ */ familiesWith("fixedAspect") + ". A chaise longue is not: its back is at a short end or along a long side, by model. A family sold in both shapes (a wardrobe, a filing cabinet, a locker, a shed, a sink, a desk) is never judged, nor is a piece with no catalogued footprint (a plain `sofa`)."
    ),
    "Swap the two sides of `size`, or keep it and turn the symbol a quarter (add 90 to `rotate` or take 90 from it, whichever puts its back where it belongs; an `against` piece takes its turn from the wall, so only the swap applies there, and a piece meant side-on to a wall, a crib or a treadmill with its long side along it, is placed `at (x,y)` or `in <room> anchor <edge> flush` with a `rotate` instead; the hint gives the numbers). When `size` is one literal (`900x2400`) and the swapped size, as drawn on the plan's grid, is exactly the catalogue footprint, a fix swaps it; it is `maybe-incorrect` (`archlang fix --unsafe`), because the swap changes which floor the piece covers.",
    'room id=lounge at (0,0) size 5000x4000 label "Lounge"\nfurniture sofa_l at (500,500) size 900x2400   # lint: a sofa_l is 2600 wide and 1600 deep; this one is drawn 900 wide and 2400 deep',
    'room id=lounge at (0,0) size 5000x4000 label "Lounge"\nfurniture sofa_l at (500,500) size 2600x1600   # fixed: 2600 wide and 1600 deep'
  ),
  W_HOB_UNDER_WINDOW: w(
    "A hob stands under a window.",
    "A cooking surface (`stove`, `hob`, `cooktop`) stands against a window's wall across part of its span, on either side of the wall: its footprint overlaps, with positive area, the window's span within `fixtureWallTolMm` (300 mm) of the wall's centreline, the band `W_FURNITURE_OVER_WINDOW` reads for a tall unit. A long `island` draws a hob plate into itself and is read as one: the span covered is the drawn plate's, where the symbol draws it (turn and mirror included), and the side against the wall is the island's. A curtain or blind then hangs over the flames, and opening the window means reaching across the burners: the NKBA Kitchen Planning Guidelines (guideline 20, cooking surface safety) say not to locate the cooking surface under an operable window. Every window is judged, whatever its kind, because a curtain hangs in front of a pane that does not open too; one whose sill is at or above 2100 mm is out of reach and is not, and one on a curved wall is not measured. Every plan is read, a caf\xE9's kitchen as a dwelling's.",
    "Slide the hob along its wall past the window's nearer end (the hint gives the distance) and stand the sink or a worktop under the window, or move the window. There is no machine-applicable fix: which one moves is the author's choice.",
    "wall id=w exterior thickness 200 { (0,0) (4000,0) }\nwindow at (2000,0) width 1200 wall w\nfurniture stove at (1700,100) size 600x600   # lint: under 600 mm of the window",
    "wall id=w exterior thickness 200 { (0,0) (4000,0) }\nwindow at (2000,0) width 1200 wall w\nfurniture stove at (3000,100) size 600x600   # fixed: beside the window"
  ),
  W_HOB_FRIDGE_GAP: w(
    "A fridge or other tall unit stands too close beside a hob.",
    "A cooking surface (`stove`, `hob`, `cooktop`) has a fridge or other tall unit (a wardrobe, bookcase or locker) beside it nearer than `hobLandingMm` (305 mm by default): measured from the hob's side face, over its depth, to the unit's drawn footprint. The hob's sides are the two edges beside its back (its `rotate`). A long `island`'s hob is the plate its symbol draws, measured where it is drawn, so the worktop the island keeps beyond its plate counts as landing. The NKBA Kitchen Planning Guidelines (guideline 17) ask for 12 in (305 mm) of landing area on one side of a cooking surface and 15 in on the other, so a tall unit inside 12 in leaves either side short. A wall between them ends the measure (a fridge behind a partition is not beside the hob); rooms do not, so a dining room's fridge across an open-plan join counts. A wall beside the hob is not judged by this rule. Every plan is read. Set `hobLandingMm: null` to turn it off.",
    "Move the hob or the tall unit apart by the shortfall the warning quotes and stand a worktop between them, or stand the tall unit at the far end of the run. There is no machine-applicable fix.",
    'room id=k at (0,0) size 4000x2400 label "Kitchen"\nfurniture stove at (1600,100) size 600x600\nfurniture fridge at (2300,100) size 600x650   # lint: 100 mm from the hob, 200 mm short',
    'room id=k at (0,0) size 4000x2400 label "Kitchen"\nfurniture counter at (1200,100) size 400x600\nfurniture stove at (1600,100) size 600x600\nfurniture counter at (2200,100) size 400x600\nfurniture fridge at (2600,100) size 600x650   # fixed: 400 mm from the hob, a worktop between'
  ),
  W_HOB_NO_LANDING: w(
    "A hob has too little worktop beside it to land a pan on.",
    "A cooking surface (`stove`, `hob`, `cooktop`) lands on less worktop than the NKBA Kitchen Planning Guidelines ask (guideline 17: 12 in, 305 mm, on one side and 15 in, 381 mm, on the other): the shorter of its two side landings is under `hobLandingMm` (305 mm) or the longer under `hobLandingLongMm` (381 mm). A side's landing is the run of counters (`counter`, `worktop`) that abuts the hob's side face with no gap, each abutting the one before, measured along the run over the hob's depth; a sink, a dishwasher, an oven, a fridge, a bar counter, an island or bare floor lands nothing. The hob's sides are the two edges beside its back (its `rotate`). Not judged: a hob `W_HOB_FRIDGE_GAP` reports (its tall unit moves first); a hob whose side walls alone leave no room for the pair (the end of a run); a plan that reads as non-residential (a caf\xE9's or an office's kitchen), which the coverage report declares as `non-dwelling` (`residential-basic` judges it). Set both figures to `null` to turn it off.",
    "Stand a counter against each short side, abutting the hob with no gap (the hint quotes them where they fit), or move the hob along its run. There is no machine-applicable fix.",
    'room id=k at (0,0) size 4000x2400 label "Kitchen" uses kitchen\nfurniture stove at (1600,100) size 600x600   # lint: no worktop either side',
    'room id=k at (0,0) size 4000x2400 label "Kitchen" uses kitchen\nfurniture counter at (1200,100) size 400x600\nfurniture stove at (1600,100) size 600x600\nfurniture counter at (2200,100) size 400x600   # fixed: 400 mm of worktop each side'
  ),
  W_FURNITURE_ON_STAIR: w(
    "Furniture stands on a stair or on the landing it owes.",
    "A piece's footprint overlaps the part of a `stair` a person cannot stand under, or the landing beyond the end the flight is entered from on this storey: as wide as the flight, as deep as the flight is wide (at least 1200 mm in a building other than a dwelling), and only as deep as the floor stands clear, as `W_STAIR_NO_LANDING` measures it. Approved Document K (2013) 1.21b keeps a landing clear of permanent obstructions. On a storey the flight rises from, that part is the run with less than 2 m of headroom, read against the storey height (3000 mm when the plan authors none), so a wardrobe under the high end of a flight is not reported. A block stair rises over its flights alone, so a landing with less than 2 m beneath it is read whole. A stairwell, where a flight comes down or arrives from below, is a hole: all of its footprint is read. `finish` keeps off the whole footprint either way. On the landing a rug, which is walked on, and a wall cabinet, which hangs above it, are not. A landing a curved wall stands near is not judged, and an `elevator` or `escalator` is not read here (`W_FURNITURE_ON_VOID` reads them).",
    "Move or resize the piece so it clears the span the hint quotes, or move the stair. There is no machine-applicable fix: where the piece goes instead is a design decision.",
    'room id=liv at (0,0) size 5000x4000 label "Living"\nstair id=s1 at (3000,500) size 1000x3000 dir up\nfurniture sofa at (2500,1000) size 900x2000 rotate 90   # lint: stands on the flight',
    'room id=liv at (0,0) size 5000x4000 label "Living"\nstair id=s1 at (3000,500) size 1000x3000 dir up\nfurniture sofa at (500,1000) size 900x2000 rotate 90   # fixed: moved clear of the flight'
  ),
  W_FURNITURE_ON_VOID: w(
    "Furniture stands on a void, a lift shaft or an escalator.",
    "A piece's footprint covers more than 1 mm both ways of a `void` of its own storey (a hole in that floor: a stairwell, an atrium, a double-height room), an `elevator`'s shaft or an `escalator`'s footprint. There is no floor there to stand on, so whatever stands there is read, a rug as much as a wardrobe. A `void` on the storey above is headroom, not a hole in this floor, and is not read. A `stair` itself is not read here (its flights and landings are `W_FURNITURE_ON_STAIR`'s), but a `void` is read whatever else stands on it, so a stairwell drawn as a `stair` and a `void` on one rectangle can raise both codes for one piece. `finish` keeps every piece off the same rectangles. One warning per piece and void or shaft.",
    "Move or resize the piece so it clears the span the hint quotes, or move the void, lift or escalator. There is no machine-applicable fix: where the piece goes instead is a design decision.",
    'room id=liv at (0,0) size 6000x5000 label "Living"\nvoid id=v at (0,0) size 3000x2500\nfurniture sofa at (1000,500) size 2000x900   # lint: stands on the void',
    'room id=liv at (0,0) size 6000x5000 label "Living"\nvoid id=v at (0,0) size 3000x2500\nfurniture sofa at (3500,3500) size 2000x900   # fixed: on floor'
  ),
  W_BED_UNDERSIZED: w(
    "A bed is drawn smaller than the smallest standard bed.",
    "A `bed`, `double_bed` or `bunk_bed` is drawn shorter than `bedMinLengthMm` along its longer side (1900 mm by default) or narrower than `bedMinWidthMm` across its shorter side (750 mm by default). The defaults are the smallest standard UK bed, the small single of 75 \xD7 190 cm, whose length every standard UK size below a king shares (Which?, *UK mattress sizes: bed and mattress size guide*, 2026: a consumer magazine, not a standard). They are mattress sizes, so a real bed's frame is at least that. The usual case is a bed cut short to clear another piece, or a piece that is not a bed (an examination couch) drawn as one. The longer side is read as the length whichever way `size` is written; a bed lying across its own length is `W_FOOTPRINT_TRANSPOSED`. A `crib` or `cot` is short by design and is never judged. Set either figure to `null` to turn its finding off, or to another value for another market.",
    "Draw the bed at least the length and width the warning quotes, and move whatever it was cut short to clear. There is no machine-applicable fix: lengthening a bed moves it into its neighbours. A piece that is not a bed has no catalogue family yet; the warning stands until it does.",
    'room id=b at (0,0) size 3000x3000 label "Bedroom"\nfurniture bed at (200,200) size 900x1500   # lint: 1500 mm long, 400 mm under the 1900 mm of a UK single',
    'room id=b at (0,0) size 3000x3000 label "Bedroom"\nfurniture bed at (200,200) size 900x1900   # fixed: a UK single'
  )
});

// src/error-catalog/import.ts
var IMPORT_ENTRIES = defineEntries({
  E_IMPORT_BAD_SPEC: e(
    "Malformed import spec.",
    "The string after `import` is not a recognizable module reference.",
    'Use a relative path ("lib/x.arch") or a namespaced spec ("@scope/name:1.0.0").',
    'import "???" : a   # error'
  ),
  E_IMPORT_CONFLICT: e(
    "Imported name conflicts with an existing component.",
    "An imported component has the same name as one already defined or imported.",
    "Rename with `as`, or remove the duplicate.",
    'import "lib.arch": bed as lib_bed'
  ),
  E_IMPORT_CYCLE: e(
    "Cyclic import.",
    "Modules import each other in a cycle, which cannot be resolved.",
    "Break the cycle so module dependencies form a tree.",
    "# a.arch imports b.arch which imports a.arch  \u2192 error"
  ),
  E_IMPORT_FORMAT: e(
    "A file given to `archlang import` is not a valid plan in the format it was read as.",
    "`archlang import --from openplan3d` (`openPlan3dToArch()`) checks the JSON the way OpenPlan3D's own validators do (`readProject` for a web project in centimetres, `validateRoomPlan` for a prepared RoomPlan interchange file in metres) before converting anything, and reports each problem with OpenPlan3D's path and reason: a missing `id`, `floors` or `walls` array, a door on a wall of another floor, a `position` outside 0\u20131, a zero thickness or width, an unknown `type`, a repeated id, a transform that is not 16 finite numbers. A file OpenPlan3D would refuse is refused here too, and nothing is written. It is not raised by `compile()`: the input is JSON, not `.arch` source.",
    "Fix the field the message names (its path is the JSON path in the file), or re-export the plan from OpenPlan3D. A file read as the wrong format can be forced with `--format web` or `--format handoff`.",
    "archlang import --from openplan3d plan.json   # error: Invalid project: floors[0].doors[1].wallId must refer to a wall on the same floor."
  ),
  E_IMPORT_LIMIT: e(
    "A file given to `archlang import` needs more work to convert than any plan does.",
    /* @__PURE__ */ pure(
      () => "Converting an OpenPlan3D plan finds its rooms the way OpenPlan3D does, by comparing every wall with every other wall on a floor, so the work grows with the square of a floor's walls. It is counted, as the evaluator's work is (`E_STEP_LIMIT`), and past the same budget of 5,000,000 steps the import stops with nothing written. A floor of a few thousand walls reaches it; a house has tens. A file of more than " + String(MAX_IMPORT_LEVELS) + " storeys is refused the same way before any storey is built: each storey is a whole drawing."
    ),
    "Split the plan into several files, a floor or a wing each, and import them one by one.",
    "archlang import --from openplan3d huge.json   # error: one floor with 100,000 walls"
  ),
  E_IMPORT_NOT_ARCH: e(
    "An imported module is not a `.arch` file.",
    "The `archlang` CLI reads an `import` only from a file whose name ends in `.arch` (in any case). Any other file is refused before it is opened, so an `import` cannot pull a text, config or system file into a drawing, nor learn what it holds from the parse error it would raise. A symbolic link whose target is not `.arch` is refused the same way. Hosts with no file system (the playground, the hosted MCP server) never read files at all.",
    "Import the `.arch` module itself; rename the file to end in `.arch` if it is one.",
    'import "notes.txt" as n   # error: not an .arch file'
  ),
  E_IMPORT_NOT_EXPORTED: e(
    "Imported name is not exported by the module.",
    "The module has no component with the requested name.",
    "Import a name the module actually defines (check its `component`s).",
    'import "lib.arch": nope   # error if lib.arch has no `component nope`'
  ),
  E_IMPORT_NOT_FOUND: e(
    "Import path could not be resolved.",
    "The World could not read the module at the given path.",
    "Check the path (relative to the importing file) and that the file exists.",
    'import "lib/missing.arch": a   # error'
  ),
  E_IMPORT_OUTSIDE_ROOT: e(
    "An imported module lies outside the import root.",
    "The `archlang` CLI reads an `import` only from inside its import root (the directory it was started in, or the directory `--import-root <dir>` names) or from under the compiled plan's own directory. The path is resolved with symbolic links and junctions followed, so a `..`, an absolute path, a drive letter or a link cannot leave the root. A library beside or below the plan, or in a sibling directory under the root, still imports; one above both does not.",
    "Run `archlang` from a directory that contains both the plan and the library, or pass `--import-root <dir>` naming a directory that contains them.",
    'import "lib.arch" as lib   # error when lib.arch resolves outside the import root (e.g. through a link)'
  ),
  E_IMPORT_PARSE: e(
    "Imported module has a parse error.",
    "The module referenced by `import` does not itself parse. The message gives the module's own error code and its `<path>:<line>:<col>`, never the module's text, so an `import` cannot read a file it reached by quoting it back.",
    "Fix the syntax error in the imported module at the line and column given; `archlang lint <module>.arch` shows it in full.",
    "# error originates in the imported file"
  ),
  E_IMPORT_TOO_LARGE: e(
    "An imported module is larger than the CLI reads.",
    /* @__PURE__ */ pure(
      () => "The `archlang` CLI reads an imported `.arch` module of at most " + String(MODULE_CAP_BYTES) + " bytes (`MODULE_CAP_BYTES`) and refuses a larger file without reading it. No plan library comes near it; the cap stops an `import` from pulling a huge file into memory."
    ),
    "Split the module into several smaller `.arch` files and import each.",
    'import "huge.arch" as h   # error: the module is larger than the cap'
  ),
  W_IMPORT_DROPPED: w(
    "Part of an imported plan has no ArchLang form and was left out.",
    "`archlang import --from openplan3d` writes what ArchLang can say (walls, rooms, doors, windows, openings, straight stairs, square columns, furniture with a matching fixture family, storeys) and leaves out the rest: finishes and textures, notes and prices, text and dimension annotations, round columns, turning or spiral stairs, furniture turned off a quarter turn or with no family, a wall's slope. Each left-out entity is listed in the report's `dropped`, each left-out field in its `fields`, with the reason, and each kind and reason gives one warning. Fields whose loss changes nothing on a plan (project and capture metadata, editor settings, format markers, a room's stored area) are listed in the report only, with no warning. Nothing is left out without a report entry.",
    "Read the report (`--json`). Add what matters by hand in the `.arch` file (a `furniture` piece, a `dim`, a stair), or accept the loss: none of these changes the walls, rooms and openings the checks read.",
    "archlang import --from openplan3d plan.json   # warning: 3 textAnnotations not imported: free text on the plan is not modelled"
  ),
  W_IMPORT_EMPTY_FILE: w(
    "Whole-file import binds an empty component.",
    "`import \"<file>\" as <name>` turns a module's TOP-LEVEL drawable statements into one component, but that module's plan body has none (it may only declare `component`s, or only `level` blocks \u2014 a storey is a page, so levels are dropped).",
    'Draw in the module\'s plan body, or import one of its named components with `import "<file>": <name>`.',
    'import "lib.arch" as lib   # warning when lib.arch only declares components'
  )
});

// src/error-catalog/intent.ts
var INTENT_ENTRIES = defineEntries({
  E_INTENT_GROSS_AREA: e(
    "The plan's gross internal area is outside the brief's band.",
    "An intent `grossInternalAreaM2` band (from a number in the brief, \xB110% for \"about N\") does not contain the plan's gross internal area: the floor inside the exterior walls' inner faces (`describe().totals.gross_internal_area_m2`), the figure a client means. The centreline `floor_area_m2` runs half a wall past it.",
    "Grow or shrink the shell so the enclosed floor lands in the band; partitions inside the shell do not change the figure. Gating tier: this failure fails `validateIntent`'s `ok`. Assert a band only where the brief states a number.",
    '# brief says "about 70 m\xB2" (band 63\u201377); the shell encloses 9600 \xD7 6400 = 61.44 m\xB2 inside its inner faces'
  ),
  E_INTENT_INFEASIBLE: e(
    "The brief's numbers cannot all hold, whatever the plan.",
    "Before any plan is judged, `validateIntent` adds up the intent contract's own numbers: the per-room area floors of concepts no single room can serve together (each times its `count.min`) against the `totalAreaM2` ceiling, or a floor above a ceiling on the same rooms. When the sum provably passes the ceiling, no plan can pass every gating assertion, and the message states the sum term by term. It is reported only with that arithmetic: a contract it cannot prove impossible gets no such error. The band misses it causes are still listed after it.",
    "Relax one of the numbers the message names (ask whoever wrote the brief which one gives); no edit to the plan clears it. Gating tier: listed first, and the plan already fails `validateIntent`'s `ok`.",
    '# intent: 3 bedrooms of at least 12 m\xB2, a living room of at least 10 m\xB2, at most 40 m\xB2 in all\n# 3 "bedroom" \xD7 at least 12 m\xB2 = 36 m\xB2 + 1 "living-room" \xD7 at least 10 m\xB2 = 10 m\xB2 = 46 m\xB2, above 40 m\xB2'
  ),
  E_INTENT_NOT_ADJACENT: e(
    "Two rooms the brief wants adjacent share no interior door.",
    "An intent `adjacency` edge names two concepts (e.g. hall \u2194 bathroom) that are not joined by an interior door or cased opening in the plan's modeled connectivity.",
    "Add a `door` (or `opening`) on the wall the two rooms share so they are directly connected. Advisory tier: this is scored and reported by `validateIntent` but does NOT fail `ok` (gate: false) \u2014 one-shot topology is what the loop tools address.",
    "door on wall_hall_bath width 800   # connect the hall to the bathroom"
  ),
  E_INTENT_NO_DOOR: e(
    "The plan has no modeled entrance, so `reachable` cannot hold.",
    "An intent asserts `reachable: true`, but the plan has no door connecting a room to the exterior \u2014 nothing is enterable, so no room is reachable.",
    "Add an exterior entrance `door` on a perimeter wall. Advisory tier: reported and scored by `validateIntent` but does NOT fail `ok` (gate: false).",
    "door on exterior at 50% width 900   # a front door"
  ),
  E_INTENT_NO_SITE: e(
    "An intent asserts a SYMBOLIC window facing against a plan with no `site`.",
    "An intent `roomsInclude[].windows.facing` names one of the derived directions (`street`, `back`, `equator_side`, `sunrise_side`, `sunset_side`) but the plan declares no `site` block, or one with no `street` (RM-D144), so there is nothing to resolve the name against. The question is unanswerable, not answered no.",
    "Declare `site { street \u2026 }` in the plan, or add the `street` to a site that has none (that is what gives the derived names their letters), or assert a plain compass letter instead. Gating tier: this failure fails `validateIntent`'s `ok` \u2014 it is a refusal, never a silent pass and never a silent miss.",
    'plan "H" {\n  units mm\n  site { street south }   # now `facing: "equator_side"` resolves to "S"\n}'
  ),
  E_INTENT_NO_WINDOW: e(
    "A room the brief wants a window in has too few.",
    'An intent `roomsInclude[].windows` requires at least one window in a concept\'s room(s) (e.g. "give the bedroom a window"), but the plan places fewer than the required count.',
    "Add a `window` on one of that room's walls. Gating tier: this failure DOES fail `validateIntent`'s `ok`.",
    "window on north at 40% width 1200   # light the bedroom"
  ),
  E_INTENT_ROOM_AREA: e(
    "A named room's floor area is outside the brief's band.",
    'An intent `roomsInclude[].areaM2` gives a per-room area band (from a number in the brief, \xB110% for "about N"), but the matched room\'s area falls outside it.',
    "Resize the room so its floor area lands in the band. Gating tier: this failure fails `validateIntent`'s `ok`. Assert a band only where the brief states a number \u2014 qualitative size words license none.",
    'room at (0,0) size 4000x3000 label "Bedroom"   # 12 m\xB2'
  ),
  E_INTENT_ROOM_COUNT: e(
    "The plan's room count does not match the brief.",
    "An intent `rooms` count (asserted only when the brief ENUMERATES its rooms) does not match the plan's room total. A single surplus room passes only when it is pure circulation (a hall/corridor) \u2014 policy B.",
    "Add or remove rooms to reach the enumerated count. Gating tier: this failure fails `validateIntent`'s `ok`.",
    "# brief lists 4 rooms; the plan draws 5 (and the extra is a bedroom, not a hall)"
  ),
  E_INTENT_ROOM_DIMENSION: e(
    "A room's width, depth or exact size is not what the brief states.",
    "An intent `roomDimensions[]` entry binds one room (by id or label) to a size the brief states: a `widthMm`/`depthMm` band on its extent along x/y, or an exact `sizeMm` (`w \xD7 h` in either orientation, within `tolerance`). Measured on wall centrelines from the room's own rectangle; the residual is reported in mm.",
    "Resize that room's `size` to the stated dimension; every number the brief does not state is free to flex. Gating tier: this failure fails `validateIntent`'s `ok`.",
    'room id=bed1 at (0,0) size 2900x3600 label "Bedroom 1"   # brief: "bedroom at least 3 m wide" \u2192 width 2900, residual \u2212100 mm'
  ),
  E_INTENT_ROOM_MISSING: e(
    "A room the brief names is absent from the plan.",
    'An intent `roomsInclude[]` concept (e.g. "bathroom") matched no room by label, `room_type`, or `uses` \u2014 the plan is missing a room the brief asked for.',
    "Add a `room` whose label, `uses`, or type matches the concept. Gating tier: this failure fails `validateIntent`'s `ok`.",
    'room at (0,0) size 2000x2000 label "Bathroom" uses bath   # supply the missing room'
  ),
  E_INTENT_TOTAL_AREA: e(
    "The plan's total floor area is outside the brief's band.",
    'An intent `totalAreaM2` band (from a number in the brief, \xB110% for "about N") does not contain the plan\'s total floor area.',
    "Grow or shrink rooms so the total lands in the band. Gating tier: this failure fails `validateIntent`'s `ok`. Assert a band only where the brief states a number.",
    '# brief says "about 42 m\xB2" (band 37.8\u201346.2); the plan totals 52 m\xB2'
  ),
  E_INTENT_UNMEASURED: e(
    "A brief-bound measure has no value on this plan.",
    "An intent `grossInternalAreaM2` or `roomDimensions[]` assertion cannot be measured: the room selector names no room or more than one, the room is a polygon or a circle (no single width), the plan did not resolve, or the plan has no gross internal area (no closed exterior wall ring, an exterior wall dividing the shell, a ring nested in a courtyard, or a counted cap; `describe().totals.gross_internal_area_omitted` names which). The question is unanswerable, not answered no.",
    "Bind the room by its id or a unique label, give it a rectangular `size`, or close the shell with one `exterior` wall ring (`walls from rooms` derives one). Gating tier: this failure fails `validateIntent`'s `ok` \u2014 a refusal, never a silent pass.",
    "wall id=n exterior thickness 200 { (0,0) (9000,0) (9000,7000) }   # an open run encloses nothing: gross internal area unmeasured"
  ),
  E_INTENT_UNREACHABLE: e(
    "A room cannot be reached from the entrance through modeled doors.",
    "An intent asserts `reachable: true` and the plan HAS an entrance, but one or more rooms are cut off \u2014 no chain of modeled doors reaches them from the exterior \u2014 or, on a multi-storey plan, a whole storey has no way in: no exterior door of its own and no stair, lift or escalator from a room you can reach.",
    "Add interior doors so every room connects back to the entrance. Advisory tier: reported and scored by `validateIntent` but does NOT fail `ok` (gate: false).",
    "door on wall_hall_store width 800   # connect the isolated room"
  ),
  E_KEEP_LIMIT: e(
    "Too many keeps, or too many targets in one keep.",
    "A plan declares more than 1,000 `keep` statements (counted as they expand, every storey and loop iteration included), or one keep names more than 64 targets or levels. The cap bounds the size of what a keep reports; the work is bounded by the evaluation-step budget. It is raised once, at the first keep past the cap, and that keep and every later one past it are not checked (their expansion is still counted, so the cap cannot skip work).",
    "Keep fewer: a keep states an invariant an edit must not break, not every coordinate of the plan. Split a long `keep align` into two.",
    'plan "K" {\n  units mm\n  room id=a at (0,0) size 3000x3000\n  for i in 0..1001 { keep fixed a.left at 0 }   # error: more than 1000 keeps\n}',
    'plan "K" {\n  units mm\n  room id=a at (0,0) size 3000x3000\n  for i in 0..10 { keep fixed a.left at 0 }   # fixed: ten keeps, under the 1000\n}'
  ),
  E_KEEP_MEASURE: e(
    "The keep's measure is not defined for what it names.",
    "A `keep` names something its measure cannot read: an edge, centre, width, depth, clear span or footprint of a `polygon` or `circle` room; datums of two orientations in one `align`, `offset` or `on axis` (a vertical line and a horizontal one); a column anywhere but `on axis`, which reads it at its centre; a wall that is not one straight segment (an arc, an oblique run, or a wall of several segments without `segment <n>`); the depth of an opening; an `offset` measured from something that is not a datum; a bare room where a line is needed. The keep is refused rather than approximated (ADR 0033).",
    "Name what the measure reads: a rectangular room's `left`/`right`/`top`/`bottom`/`cx`/`cy`, `axis <label>`, a straight wall or `<wall> segment <n>`; compare widths of openings with `keep equal width`.",
    'plan "K" {\n  units mm\n  room id=a polygon (0,0) (3000,0) (0,3000)\n  keep fixed a.left at 0   # error: a polygon room has no left edge\n}',
    'plan "K" {\n  units mm\n  room id=a polygon (0,0) (3000,0) (0,3000)\n  wall id=w interior thickness 100 { (0,0) (0,3000) }\n  keep fixed w at 0   # fixed: a straight wall has a line to measure\n}'
  ),
  E_KEEP_PLACEMENT: e(
    "A keep where it cannot be checked.",
    "A `keep` sits inside a `component` (a `place`d instance, a bare call or an imported file), where it would be checked once per instance in the instance's own frame; or a `keep stacked` sits inside a `level` block or in a plan with fewer than two storeys (it compares storeys, so it belongs at the plan's root); or another form sits at the root of a multi-storey plan, where it measures no storey (refused once, with no level).",
    "Move the keep into the plan (or the `level` block) whose geometry it reads; put a `keep stacked` at the root of a multi-storey plan.",
    'plan "K" {\n  units mm\n  component bay() { room id=r at (0,0) size 3000x3000\n    keep min clear r 2800 }\n  place bay() as w at (0,0)   # error: a keep inside a component\n}',
    'plan "K" {\n  units mm\n  component bay() { room id=r at (0,0) size 3000x3000 }\n  place bay() as w at (0,0)\n  keep min clear w.r 2800   # fixed: the keep is at plan level\n}'
  ),
  E_KEEP_SELF: e(
    "A keep compares something with itself.",
    "One target is named twice in one `keep` (`align a.left a.left`, `offset a.left from a.left 0`, `equal width a a`, or the same level twice in a `stacked` keep; a compass word counts as the frame word it aliases). Such a keep can never be broken, so it checks nothing.",
    "Name each target once; compare the target with the other thing it must stay with.",
    'plan "K" {\n  units mm\n  room id=a at (0,0) size 3000x3000\n  keep align a.left a.left   # error: the same edge twice\n}',
    'plan "K" {\n  units mm\n  room id=a at (0,0) size 3000x3000\n  room id=b at (0,3000) size 3000x3000\n  keep align a.left b.left   # fixed: two edges\n}'
  ),
  E_KEEP_TARGET: e(
    "A keep names something that is not there.",
    "A `keep` target is not an authored id on its storey (or, for `stacked`, on every listed level): an unknown name, an auto id (`room_3`, which renumbers when an earlier element is named), an element that could not be placed, an undeclared `axis <label>`, a wall `segment <n>` past the wall's last segment, or a level the plan does not have. A keep is the statement that must survive edits, so it names only what the author named.",
    "Give the element its own `id=` and name that, declare the axis in `axes`, or list only the levels the plan has.",
    'plan "K" {\n  units mm\n  room id=a at (0,0) size 3000x3000\n  keep fixed b.left at 0   # error: no element b\n}',
    `plan "K" {
  units mm
  room id=a at (0,0) size 3000x3000
  room id=b at (4000,0) size 3000x3000
  keep fixed b.left at 4000   # fixed: b is an element's own id
}`
  ),
  E_KEEP_VALUE: e(
    "A keep's value is out of its domain.",
    "A `keep`'s length (`offset \u2026 <mm>`, `min clear \u2026 <mm>`, `fixed \u2026 at <mm>`) is outside the modelling range of \xB133,554,432 mm, a `min clear` length is zero or negative, or a level in `keep stacked \u2026 on levels` is not a whole number.",
    "Give the keep a length within the range (a positive one for `min clear`) and whole storey numbers.",
    'plan "K" {\n  units mm\n  room id=a at (0,0) size 3000x3000\n  keep min clear a 0   # error: a clear span must be positive\n}',
    'plan "K" {\n  units mm\n  room id=a at (0,0) size 3000x3000\n  keep min clear a 2800   # fixed: a positive span\n}'
  ),
  W_KEEP_VIOLATED: w(
    "A hard keep does not hold.",
    "A `keep` (grade `hard`, the default) states an invariant the resolved plan breaks: datums that should lie on one line do not, two extents differ, an offset or a fixed position is off, a room's clear span is short, a wall is off its axis, or an element's footprint moves between storeys. The message names what the keep holds and the signed residual in mm (`+` is right of, below, wider or a margin), and the first hint the ids and the measured values. Compile channel: it fails `validate --strict` and every source-rewriting transform's never-worse law counts it, but it never fails plain `validate`, never caps taste and never reaches `lint()`. A `soft` keep that breaks is named by `validate --json`'s `next` (tier `intent`) instead, and an `advisory` one is only reported (`describe`, `validate --json`). **Why:** a keep is checked, never solved: nothing moves to satisfy it (ADR 0033).",
    "Edit the source so the keep holds (move what it names, or derive it from the rooms so it follows them), or remove the keep if the relation no longer applies. There is no machine fix: which side follows is a design decision.",
    'plan "K" {\n  units mm\n  room id=a at (0,0) size 3000x3000\n  keep fixed a.left at 100   # warning: the left edge is at 0, 100 mm left of where the keep holds it\n}',
    'plan "K" {\n  units mm\n  room id=a at (100,0) size 3000x3000\n  keep fixed a.left at 100   # fixed: the room moves to where the keep holds it\n}'
  )
});

// src/error-catalog/interchange.ts
var INTERCHANGE_ENTRIES = defineEntries({
  E_SET_OVERRIDE: e(
    "`archlang impact --set NAME=value` cannot override that name with that value.",
    "`--set NAME=value` replaces the expression of the root plan's one top-level `let NAME = \u2026` with a numeric literal and compares the plan before and after. It is refused, and nothing is compared, when NAME is not exactly one top-level `let` (absent, bound only inside a block, a component or a `level`, a value-function `let f(x) = \u2026`, declared twice, or reassigned with `NAME = \u2026`), or when the value is not one number as the language writes it (`4500`, `4.5m`, `45cm`, `-200`). Raised by `applyLetOverride()`, never by `compile()`.",
    "Name a top-level `let` the message lists, give a plain number, or compare two whole files with `archlang impact plan.arch --against old.arch`.",
    "let W = 4000\nroom id=a at (0,0) size W x 3000   # archlang impact plan.arch --set D=4500: error, D is not a top-level let"
  ),
  E_JSON_SCHEMA: e(
    "Plan JSON does not match the schema.",
    "A value passed to `planFromJson` has the wrong shape or type for its JSON path (e.g. a room missing a numeric `width`, a non-array `rooms`), or it uses a construct the JSON form cannot represent \u2014 scripting (`let`/`for`/`if`/`component`) and `import` are intentionally not supported.",
    "Fix the value at the reported JSON path (the message names it, e.g. `/rooms/0/width`); express geometry as concrete numbers, and author scripting/imports in `.arch` source instead.",
    '{ "rooms": [ { "x": 0, "y": 0, "width": "big", "height": 3000 } ] }   # error at /rooms/0/width: expected a number'
  ),
  E_JSON_KIND: e(
    "Unknown element kind in plan JSON.",
    "An element in the JSON names a `kind` (or lives in an array) the builder does not recognize \u2014 e.g. an opening whose `kind` is not `door`, `window`, or `opening`.",
    "Use one of the supported kinds: opening `kind` must be `door` | `window` | `opening`.",
    '{ "openings": [ { "kind": "portal", "width": 900 } ] }   # error at /openings/0/kind: unknown kind "portal"'
  ),
  E_JSON_DERIVED_IN_INSTANCE: e(
    "Plan JSON cannot carry a `place`d component that derives its walls in this plan.",
    "Plan JSON carries `walls from rooms` as the statement, never the walls it derives (ADR 0028 \xA73). A placed component's statement goes in the payload's `components` record, one resolved body per component with one level of `instances`. Three plans do not fit that record, and `planToJson` (`compile -f json`) refuses them, naming the instance, rather than drop the walls: (a) the plan nests a `place`; (b) two instances of one component resolve to different bodies (different arguments); (c) the component comes in through an `import`.",
    "Keep the plan in `.arch` source; or flatten the nesting, give each differing instance its own component, or copy the imported component into the file; or write that component's walls by hand.",
    'component inner() { room id=a at (0,0) size 4000x3000\n  walls from rooms exterior 200 partition 100 }\ncomponent outer() { place inner() as i at (0,0) }\nplace outer() as o at (0,0)   # compile -f json: error, instance "o.i" (nested)'
  ),
  E_JSON_MIRROR: e(
    "Plan JSON door, dimension or flattened instance's piece is `mirror: true`, which `.arch` source cannot state.",
    "`planToJson` reports `mirror: true` on EVERY door and dimension inside a reflecting `place` (`mirror x|y`, or a nested composition that reflects): the flag records the FRAME's reflection. A piece of furniture has a `mirror` clause, so its flag is printed back as that clause, unless its dotted id says the document flattened an instance: source cannot declare that id, and only the `place` states the reflection. A door or a dimension has no clause, so a `place` frame is the only thing that can reflect one, and converting that payload back to source would lose the reflection (a sliding door would take the other track, a zero-offset dimension's number would read on the other side). It is refused instead.",
    "Keep the instance in `.arch` source (the `place \u2026 mirror x|y` that produced it), or drop `mirror` from the element if the unreflected drawing is what you want.",
    '{ "openings": [ { "kind": "door", "x": 0, "y": 0, "width": 900, "mirror": true } ] }   # error at /openings/0/mirror'
  ),
  E_LOCKED_ELEMENT_CHANGED: e(
    "An element `archlang impact --lock` names changed between the two versions.",
    "`--lock <id,\u2026>` names elements that must stay as they were. An element is changed when, on the lowest storey, it moved (an opening also when it slid along an unchanged wall), resized, was re-hosted (another wall, relation or joined spaces), was re-thickened, changed its door swing or any other resolved field, vanished or appeared. A relabel is not a change. Each violation carries the element's span on both sides. Raised by `impact()`, never by `compile()`.",
    "Put the locked element back as it was in the older file, or drop it from `--lock` if the change is intended.",
    "window id=w1 on s at 1200 width 1200   # was `at 1100`: archlang impact new.arch --against old.arch --lock w1: error, moved 100 mm"
  ),
  E_LOCK_UNNAMED: e(
    "`archlang impact --lock` names an element whose id was not written, or no element at all.",
    "A lock names an element by the `id=` its author wrote. An assigned id (`room_3`, `window_2`, or the internal name of a wall `walls from rooms` derived) shifts when a statement is inserted ahead of it, so a lock on it could follow another element; it is refused. So is a name no element of either version carries, or one that stands only above the lowest storey, which `impact` does not compare yet. Raised by `impact()`, never by `compile()`.",
    "Write `id=<name>` on the element in both versions and lock that name.",
    "window on s at 1200 width 1200   # assigned window_1: archlang impact new.arch --against old.arch --lock window_1: error, write id= first"
  ),
  E_STALE_SOURCE: e(
    "The file is not the revision `--expected-hash` names.",
    "A command that rewrites a `.arch` file (`fix`, `finish`, `repair`, `fmt --write`, `reroll --write`) was given `--expected-hash <sha256>`, and the SHA-256 of the input file's bytes (a BOM and CRLF line ends are part of them) is another value: someone changed the file after you read it. The command checks the hash before it computes anything and refuses then; it reads the file again just before it writes and refuses if the bytes changed while it ran. Nothing is written either way. The second check narrows the race with another writer; it is not a lock. Raised by the CLI (exit 4), never by `compile()`.",
    "Re-read the file, re-apply your edit to what is there now, and pass the new hash: the `source_hash` a `--json` run of the command reports (or the `written_hash` of your own last write).",
    "archlang fix plan.arch --expected-hash 9f86d081884c\u2026   # error: plan.arch changed since that hash was taken, exit 4"
  )
});

// src/error-catalog/language.ts
var LANGUAGE_ENTRIES = defineEntries({
  E_ACC_PLACEMENT: e(
    "`accTitle`/`accDescr` used outside the plan level.",
    "An `accTitle` or `accDescr` accessibility-metadata statement appeared inside a component or a control-flow block. They describe the whole plan, so they are only legal as direct plan-level statements.",
    "Move the `accTitle`/`accDescr` line up to the plan body, alongside `units`/`north`.",
    'component c() { accDescr "x" }   # error: only allowed at plan level',
    'component c() { }\naccDescr "x"   # fixed: at plan level, beside units'
  ),
  E_ARGCOUNT: e(
    "Component called with the wrong number of arguments.",
    "A component instance supplies more or fewer arguments than the component declares parameters.",
    "Pass exactly one argument per declared parameter.",
    "component bed(x, y) { \u2026 }\nbed(300)        # error: expects 2 arguments",
    "component bed(x, y) { furniture bed at (x, y) size 1500x2000 }\nbed(300, 300)   # fixed: one argument per parameter"
  ),
  E_ARITY: e(
    "Built-in function called with the wrong number of arguments.",
    "A built-in (e.g. abs, sqrt, len) was called with the wrong argument count.",
    "Check the function's arity; most built-ins take one argument.",
    "let x = abs(1, 2)   # error: abs expects 1 argument",
    "let x = abs(-1)   # fixed: one argument"
  ),
  E_ASSIGN_UNDEF: e(
    "Assignment to an undeclared name.",
    "`NAME = value` was used for a name never introduced with `let`.",
    "Declare it first with `let`, or fix a typo in the name.",
    "x = 5           # error: declare with `let x = \u2026` first",
    "let x = 5   # fixed: declared with let"
  ),
  E_CALL_DEPTH: e(
    "Value-function call stack too deep.",
    "A value-function recurses (directly or mutually) beyond the call-depth limit, or the evaluation of one expression nests deeper than the evaluator's own bound (a deep recursion whose body is itself deeply nested).",
    "Make the recursion terminate, or rewrite it iteratively with a bounded `while`.",
    "let f(n) = f(n + 1)   # error: never terminates"
  ),
  E_DIV_ZERO: e(
    "Division or modulo by zero.",
    "An expression divides (or takes a remainder) by a value that evaluates to zero.",
    "Guard the divisor, or use a non-zero value.",
    "let x = 10 / 0   # error",
    "let x = 10 / 2   # fixed: a non-zero divisor"
  ),
  E_DOMAIN: e(
    "Math domain error.",
    "A built-in received an out-of-domain argument (e.g. `sqrt` of a negative number).",
    "Pass a value within the function's domain.",
    "let x = sqrt(-1)   # error",
    "let x = sqrt(4)   # fixed: within the domain"
  ),
  E_DUP_CLAUSE: e(
    "A statement writes the same clause twice.",
    "The clauses after a statement's placement (`size`, `label`, `rotate`, `width`, `hinge`, \u2026) may come in any order, but each at most once, and `id=` once whether it stands before or after the kind word. A second copy would leave one of the two values silently unread, so it is refused; the first is kept and the statement still parses.",
    "Delete one of the two clauses; the related span marks the first.",
    'furniture bed at (500,500) size 1500x2000 label "Bed" size 1600x2000   # error: `size` twice',
    'furniture bed at (500,500) size 1600x2000 label "Bed"   # fixed: one size'
  ),
  E_DUP_ID: e(
    "Duplicate element id.",
    "Two elements declare the same `id=\u2026`; ids must be unique across the plan.",
    "Rename one of them, or drop the explicit id to auto-generate a unique one.",
    'room id=a at (0,0) size 1x1\nroom id=a at (1,0) size 1x1   # error: duplicate id "a"',
    "room id=a at (0,0) size 1x1\nroom id=b at (1,0) size 1x1   # fixed: each id once"
  ),
  E_DUP_INSTANCE: e(
    "Duplicate `place \u2026 as <name>` instance name.",
    "Two `place` statements claim the same instance name. The name is the id NAMESPACE for everything inside the instance, so reusing it would silently merge two instances' ids.",
    "Give each instance its own name (`as west` / `as east`).",
    'place wing() as west at (0,0)\nplace wing() as west at (9000,0)   # error: instance "west" already used'
  ),
  E_DOTTED_DECL: e(
    "A dotted name cannot be declared.",
    "A dotted name like `west.main` addresses an element INSIDE a `place`d instance. The namespace belongs to the `place`, so a dotted name is only ever a reference \u2014 it can never be declared with `id=`, `let`, `as`, or `for`.",
    "Declare the short name and address it from outside as `<instance>.<name>`.",
    "room id=main at (0,0) size 3000x3000   # then, in the plan: furniture bed in west.main centered"
  ),
  E_IMPERIAL_FORM: e(
    "An imperial length is written in a form the language does not read.",
    "Imperial lengths are read in three forms only: `12ft`, `6in` and `12ft6in` (feet before inches, each part a plain decimal such as `0.5in`), converted exactly (1 in = 25.4 mm) and rounded half away from zero to a whole millimetre. The feet-and-inch marks are refused because `\"` opens a string and `'` is no token (`12'6\"`, `12'`, `6\"`); a glued fraction because `/` is division (`1/2in`); and inches before feet or a bare trailing number (`6in12ft`, `12ft6`). The literal is replaced by 0 so the rest of the plan still reads and reports. Output stays in millimetres.",
    'Write `12ft6in` for 12\'6", `0.5in` for 1/2", and put feet before inches.',
    `room id=r at (0,0) size 12'6"x10ft   # error: write 12ft6inx10ft`,
    "room id=r at (0,0) size 12ft6inx10ft   # fixed: feet then inches, in words"
  ),
  E_INDEX: e(
    "Array index out of range.",
    "`arr[i]` used an index outside `0 .. len(arr) - 1`.",
    "Clamp or check the index against `len(arr)`.",
    "let a = [1, 2]\nlet x = a[5]   # error",
    "let a = [1, 2]\nlet x = a[min(5, len(a) - 1)]   # fixed: clamped against len(a)"
  ),
  E_INSTANCE_NO_TRANSFORM: e(
    "A plugin element inside a `place`d component has no `transform()`.",
    "A `place` carries every element of its component from the component's own frame into plan coordinates, and each element kind supplies that action as `ElementDef.transform`. A third-party element kind registered through `compile(src, { plugins })` without one cannot be turned, mirrored or moved, so the instance's copy is dropped from the drawing (never drawn at its local coordinates) and this is reported once per instance and kind, at the `place` statement. A plugin that REPLACES a built-in kind without its own `transform()` inherits the built-in's; when that inherited action cannot read the plugin's resolved shape (its `resolve` returns a different shape from the built-in's), the element is refused the same way.",
    "Give the plugin's `ElementDef` a `transform(el, t)` that maps its geometry with the `TransformCtx` it is handed (`t.point`, `t.rect`, `t.side`, `t.id`, \u2026) \u2014 or write the element at plan level instead of inside the component.",
    "component c() { gazebo at (0,0) }   # `gazebo` is a plugin kind with no transform()\nplace c() as g at (5000,0)   # error: cannot be placed"
  ),
  E_NON_FINITE: e(
    "A number is too large to be finite.",
    "A numeric literal, the result of an arithmetic operation (`+ - * / %`), or a quantity the resolver derives from finite dimensions (an element's extent, a room's area, the plan's total area) is beyond what a floating-point number can hold, so it would be infinite. The check is per operation: an overflowing intermediate is refused even if a later `min()` would have clamped it. A literal or arithmetic result is replaced by 0 so the rest of the plan still resolves and reports; an element whose derived quantity overflows is diagnosed at its element and dropped from the plan, so nothing downstream measures it.",
    "Use a realistic dimension. A plan is measured in millimetres, and a value above about 1e300 is never a building.",
    /* @__PURE__ */ pure(() => `let k = 1${"0".repeat(60)}
let x = k * k * k * k * k * k   # error: 1e360 overflows`),
    "let k = 1000000000000000000000000000000000000000000000000000000000000\nlet x = k * 2   # fixed: stays finite"
  ),
  E_PARSE: e(
    "The source could not be read: its SHAPE is wrong.",
    "The lexer or the parser could not make a statement out of the bytes at this span \u2014 a missing or misspelled keyword, a value where a keyword belongs, an unterminated string, an unbalanced brace, a clause written before the placement it follows, or blocks and expressions nested past the parser's limit (256 levels \u2014 far beyond any real plan; the deeper block is skipped, not read). It is the one code that says nothing about what the plan MEANS: resolution never ran here, so no measurement, no geometry and no soundness rule had a chance to speak.",
    "Read the message: it names what was expected and what was found, at a byte span. Compare the statement against `archlang spec`'s one line for that keyword: the placement comes first, and the clauses after it in any order. A word one slip from the word that belongs there (`dor`, `betwen`, `bedrom`) gets a did-you-mean hint and a fix that rewrites that word alone, machine-applicable only when the word is none the language or the plan already knows and no other word of that position's closed list is as near.",
    "door on w1 at 40% width 900 wall w1   # error: `wall` pairs with the `at (x,y)` form only",
    "wall id=w1 exterior thickness 200 { (0,0) (4000,0) }\ndoor on w1 at 40% width 900   # fixed: the on form names its wall once"
  ),
  E_RECURSION: e(
    "Component recursion too deep.",
    "Component instantiation nested beyond the depth limit (usually unbounded self-instantiation).",
    "Add a base case so the recursion terminates.",
    "component r(n) { r(n) }   # error: never terminates"
  ),
  E_REDEF: e(
    "Name already defined in this scope.",
    "A `let` re-declares a name already bound in the same scope.",
    "Rename one binding, or use `NAME = \u2026` to reassign instead of redeclaring.",
    "let x = 1\nlet x = 2   # error: redefinition",
    "let x = 1\nlet y = 2   # fixed: a new name"
  ),
  E_TYPE: e(
    "Type mismatch.",
    "A value was used where another type was required (e.g. a string where a number is expected, or a non-array in `for`).",
    "Convert or supply the expected type.",
    'room at (0,0) size "big" x 10   # error: size needs numbers',
    "room at (0,0) size 4000 x 3000   # fixed: numbers"
  ),
  E_UNKNOWN_COMPONENT: e(
    "Unknown component.",
    "An instance calls a component name that is not defined or imported.",
    "Define the component, import it, or fix the name (see the suggestion hint).",
    "sofa(0, 0)   # error if no `component sofa` is in scope",
    "component sofa(x, y) { furniture sofa at (x, y) size 2000x900 }\nsofa(0, 0)   # fixed: the component is in scope"
  ),
  E_UNKNOWN_FN: e(
    "Unknown function.",
    "A call uses a name that is neither a built-in nor a value-function in scope.",
    "Define it with `let f(\u2026) = \u2026`, or fix the name.",
    "let x = frobnicate(2)   # error",
    "let frobnicate(n) = n * 2\nlet x = frobnicate(2)   # fixed: defined with let"
  ),
  E_UNKNOWN_REF: e(
    "Unknown reference.",
    "An expression references a name that is not bound in scope, or a room-edge datum (`hall.top`) or an opening's `between` names a room the plan (or, inside a `place`d component, the component) does not have, or `axis.3` names a positioning axis the plan does not declare. A placed component reads no axis: its coordinates are its own frame's.",
    "Declare it with `let`, pass it as a parameter, or fix the typo (for a datum, the room id before the last dot; for an axis, the label the plan's `axes` give it).",
    "let x = y + 1   # error if `y` is undefined",
    "let y = 1\nlet x = y + 1   # fixed: y is defined"
  ),
  W_DUP_ACC_METADATA: w(
    "Duplicate `accTitle`/`accDescr`.",
    "A plan declares `accTitle` (or `accDescr`) more than once. Only one of each applies, so the last value silently wins.",
    "Keep a single `accTitle` and a single `accDescr`; delete the extra line(s).",
    'accTitle "A"\naccTitle "B"   # warning: "A" is discarded',
    'accTitle "A"   # fixed: one title'
  ),
  W_SETTING_REPEATED: w(
    "A setting written twice: the later one silently overrides its value.",
    "A plan-level setting that takes one value (`units`, `grid`, `paper`, `scale`, `height`, `datum level`, `north`, `dims auto`, `title`, `theme`, `theme from`), or a field of one `site { \u2026 }` or `title { \u2026 }` block, is written a second time. Only one value applies, so the later statement overrides the earlier one's value with no other report: a slip a second line can hide (RM-D145). The later value still wins; the warning sits on it, and names the earlier one. A clause of the earlier statement the later one does not write still applies, and the warning names it: a `height`'s `clear`, a `scale` or `north` `hidden`, a `theme <name> { \u2026 }` block's keys the later block does not set (they merge key by key). A refused value (`E_GROUND_RANGE`, a `grid` out of range) overrides nothing and is not reported here. Lists that append (`axes`, `notes`), flags that only turn on (`schedule`, `legend`, `hidden`) and keyed maps that merge (`theme { \u2026 }` keys, `style`) are not repeats; `accTitle`/`accDescr` are `W_DUP_ACC_METADATA`, and a second `site` block is `E_SITE_DUP`.",
    "Keep one statement of the setting. When the earlier one carries a clause the warning names as still applying, move that clause onto the one you keep rather than deleting its line, which would change the plan; otherwise delete the earlier or the later line.",
    "grid 100\ngrid 50   # warning: `grid 100` is ignored",
    "grid 50   # fixed: one grid"
  ),
  W_EMPTY_PLAN: w(
    "Empty plan.",
    "The plan resolved to no drawable elements.",
    "Add at least one element (wall, room, \u2026).",
    'plan "Empty" { units mm }   # warning',
    'plan "Empty" { units mm\n  column at (0,0) size 300x300 }   # fixed: the plan draws something'
  ),
  W_WHILE_DEPRECATED: w(
    "`while` is deprecated and will be removed in a future major version.",
    "`while` plus a reassignment to make it terminate is the one construct in ArchLang's expand-time language that breaks referential transparency: a `let` binding reassigned later is no longer a value that can be substituted, which every equational tool (LSP rename, `archlang fix`'s rewrite-in-your-form, the planned re-roll refactor) relies on. `for x in a..b` covers every counted loop `while` is used for in practice.",
    "Rewrite the loop as `for I in A..B { \u2026 }`. `compile()` never offers this fix \u2014 only `archlang fix` proves it, against THIS file's own expansion: a shape that merely LOOKS canonical, but whose body calls a component that reads or writes `I`, that never actually ran (a library compiled standalone, a dead `if` branch), or that already caps out at `while`'s 10,000-iteration limit, is left as a warning with no fix. A proven fix at plan level is `machine-applicable`; one inside a `component` is `maybe-incorrect` (needs `archlang fix --unsafe`) \u2014 the proof only covers how THIS file instantiates it, and an importer may call it differently. Anything the fix declines needs a hand rewrite.",
    "let i = 0\nwhile i < 5 {\n  room at (0, i * 3000) size 3000x3000\n  i = i + 1\n}   # warning: deprecated; rewrites to `for i in 0..5 { \u2026 }`",
    "for i in 0..5 {\n  room at (0, i * 3000) size 3000x3000\n}   # fixed: a for loop"
  ),
  W_REASSIGN_DEPRECATED: w(
    "Reassignment (`NAME = expr`) is deprecated and will be removed in a future major version.",
    "Reassigning an existing `let` binding exists only to make a `while` loop progress. Outside that role it is the same referential-transparency break `while` is deprecated for: a name bound with `let` can no longer be trusted to keep its first value, which breaks the equational tools (rename, `archlang fix`, the planned re-roll refactor) that treat a `let` as a substitutable value. A reassignment LEXICALLY INSIDE a `while` body (at any depth, including inside a nested `if`/`for`/`zone`) does not also raise this \u2014 every reassignment there is already covered by that loop's own `W_WHILE_DEPRECATED`.",
    "Bind a new name with `let` instead of reassigning it, or express the surrounding loop as `for NAME in A..B { \u2026 }` \u2014 `archlang fix` offers this on `W_WHILE_DEPRECATED` for the canonical shape, once proved against this file's own expansion (component sites need `--unsafe`).",
    "let total = 0\ntotal = total + 100   # warning: deprecated reassignment; bind a new name instead",
    "let total = 0\nlet total2 = total + 100   # fixed: a new name"
  ),
  W_LENGTH_IN_METRES: w(
    "A length reads as metres where millimetres are the unit.",
    "Lengths are millimetres. A rectangle room whose `size` has both sides under 100 mm (`size 4x3`), or a wall thickness under 10 mm (`thickness 0.2`), was almost certainly written in metres. The plan draws the value as written.",
    "Write the length in millimetres; the hint gives the clause times 1000.",
    "room at (0,0) size 4x3   # warning: read as 4 mm x 3 mm; write `size 4000x3000`",
    "room at (0,0) size 4000x3000   # fixed: in millimetres"
  ),
  W_AREA_AS_LENGTH: w(
    "A length is a name times itself: an area, if the name is a length.",
    "A room `size` side, a wall point or thickness (`walls from rooms` too), or a door, window or opening `width` is written as a name times itself (`W*W`), or as a name bound to one (`let A = W*W`, then `size A x 3000`). If the name is a length, its square is an area in square millimetres, and the plan draws it as a length: `let W = 4m` makes `W*W` 16000000 mm, a room 16 km long. No size threshold is read: the square is the whole signal, so it fires however small the value. A square drawn as 0 is not reported: for a room size, a thickness or a width that is the element's own error, and at a wall point it has no size to mislead. Any further arithmetic ends it (`A / W` is a length again, `sqrt(W*W + D*D)` a diagonal). A square whose name reads another value where the length is read is not reported, so the warning never names the wrong binding: a function's parameter (`let sq(x) = x*x`, then `size sq(W)` or `let S = sq(W)`), a component's parameter, a root `let` or a nested `let` of the same name shadowing it, or a reassignment of the name after the square (`W = 3m`). Inside an imported component, a square its body binds from a name of the component's module (`let A = W*W`, `W` the module's) is not reported either, while `size W*W` written there is. Units are never converted. The plan draws the value as written. Like every warning, it fails `validate --strict`.",
    "Write the length itself, or, for a room of that area, a `size` whose two sides are that length; the hint names the element and the binding.",
    "let W = 4m\nlet A = W*W\nroom at (0,0) size A x 3000   # warning: `A` is `W` times itself, read as 16000000 mm",
    "let W = 4m\nroom at (0,0) size W x W   # fixed: a 4 m square room"
  ),
  W_GRID_SNAPPED: w(
    "`grid` moved a written size or door position.",
    "`grid <g>` rounds a written value to a multiple of `g` (under `grid 100`, `size 2750x7000` is drawn 2800 deep). Reported for a rectangle room or furniture `size`, a wall thickness (`walls from rooms` too) and a door's `at (x,y)`, with the value as written and as drawn. The snapping is unchanged. Informational: `validate` ranks it last for `next` (tier `info`).",
    "Write a multiple of the grid, or set a finer `grid`.",
    "grid 100\nroom at (0,0) size 2750x3000   # warning: size 2750 x 3000 was snapped to 2800 x 3000",
    "grid 100\nroom at (0,0) size 2800x3000   # fixed: on the grid"
  ),
  W_SET_VALUE_WORD: w(
    "A bare word in `set <kind>(\u2026)` was taken as text and does nothing.",
    'A bare word in a `set` rule is read as text, never as the value of a name, so `set door(width: W)` sets the text "W" and does nothing; so does a word the key does not read (`set door(swing: inward)`). `set door(\u2026)` reads a word only for `hinge` and `swing`. An error at 2.0.',
    "Write the value on the element, or a word the key reads.",
    'let W = 900\nset door(width: W)   # warning: takes `W` as the text "W"; the rule does nothing',
    "let W = 900\nwall id=w1 interior thickness 100 { (0,0) (4000,0) }\nset door(swing: out)   # fixed: a word the key reads\ndoor on w1 at 50% width W   # fixed: the value written on the element"
  )
});

// src/error-catalog/layout.ts
var LAYOUT_ENTRIES = defineEntries({
  E_SEGMENT_SELECT: e(
    "A segment selector (`segment north`, `segment containing <room>.<edge>`) does not name exactly one segment.",
    "A selector stands for the `segment <n>` it resolves to, so it must pick exactly one segment. `segment north|south|east|west` picks the straight segment of a CLOSED wall whose outward face (the side away from the floor the ring encloses) looks that way; an open wall has no floor side, so it is refused. `segment containing <room>.<edge>` picks the straight segment lying on that room edge's line with a positive overlap; a centre line (`cx`, `cy`) or a name that is not a room edge is refused. No match, or several, is refused rather than guessed. `dim radius` measures an arc, which no selector picks, so a selector there is refused too.",
    "Type one of the `segment <n>` numbers the message lists, or name a different edge or direction.",
    "wall id=w exterior thickness 200 { (0,0) (3000,0) (3000,1000) (6000,1000) (6000,4000) (0,4000) close }\nfurniture wardrobe against wall w segment north side right   # error: segments 0 and 2 both face north",
    "wall id=w exterior thickness 200 { (0,0) (3000,0) (3000,1000) (6000,1000) (6000,4000) (0,4000) close }\nfurniture wardrobe against wall w segment 0 side right   # fixed: one segment, by number"
  ),
  E_ATTACH_WALL_REF: e(
    "Opening attached to an unknown or ambiguous wall.",
    'A `door`/`window`/`opening \u2026 on <wall> at <pos>` names a wall id (or category) that no wall has, or one that matches more than one wall \u2014 so the compiler cannot pick the polyline to walk. A `wall \u2026 between`/`wall \u2026 around` the rooms refused (its own error, ADR 0028 \xA74) has no body, so naming it raises this code too, saying the wall "could not be placed (see its own error)": fix that error first.',
    "Reference an existing, unique wall id (add `id=` to the wall if needed).",
    "door on w1 at 40% width 900   # error if no wall id=w1 (or several match)",
    "wall id=w1 exterior thickness 200 { (0,0) (4000,0) }\ndoor on w1 at 40% width 900   # fixed: one wall has id=w1"
  ),
  E_ATTACH_POS_RANGE: e(
    "Opening attachment position is out of range.",
    "The `at <pos>` of an attached opening is outside the host wall: a percentage outside 0\u2013100%, a millimetre distance outside `0 \u2026 wall length`, or \u2014 since the position may be an expression \u2014 a value that is not a finite number at all.",
    "Use a percentage in 0\u2013100%, a millimetre distance within the wall's run, or `center`. The non-finite case carries no fix: there is no nearest legal value to clamp to, so check the expression that produced it.",
    "door on w1 at 150% width 900   # error: 150% is past the wall end"
  ),
  E_PLACE_REF: e(
    "Furniture placed in an unknown or unplaced room.",
    "A `furniture \u2026 in <room> centered|anchor \u2026` names a room that does not exist, or a relationally placed room (`right-of`/\u2026) that could not be placed (its own `E_LAYOUT_*` error says why). A relational room that IS placed works: rooms are placed before any furniture.",
    "Reference an existing room, and fix the placement error of the room it names.",
    "furniture bed in bedrm centered size 1500x2000   # error: no room id=bedrm",
    "room id=bedrm at (0,0) size 4000x4000\nfurniture bed in bedrm centered size 1500x2000   # fixed: the room exists"
  ),
  E_PLACE_POLY: e(
    "A placement clause aimed at a polygon room that has no one edge or corner to stand on.",
    "Relational room placement (`right-of`/`left-of`/`below`/`above`) and room-relative furniture placement (`in <room> centered|anchor \u2026`) are closed-form arithmetic on a room's edges. A polygon whose every edge is horizontal or vertical has them: a side is the ring's run on its outermost line, a corner anchor is a vertex of the ring on two such lines, and a side anchor centres on the run. The rest is refused, because a bounding box is not a floor and the compiler does not guess (ADR 0005): a circle or a slanted polygon, a side that is several runs (the prongs of a U), a corner in a notch, `centered` or `anchor center` (the middle of the outline may not be floor), and a footprint that would leave the ring.",
    "Name a side with one run or a corner that is a vertex of the ring, or give the room or the fixture explicit `at (x,y)` coordinates (a fixture may add `rotate`).",
    "room id=L polygon (0,0) (6000,0) (6000,4000) (3000,4000) (3000,6000) (0,6000)\nfurniture wc in L anchor bottom-right size 400x700   # error: that corner is in the L's notch",
    "room id=L polygon (0,0) (6000,0) (6000,4000) (3000,4000) (3000,6000) (0,6000)\nfurniture wc in L anchor bottom-left size 400x700   # fixed: a corner the L has"
  ),
  E_DATUM_BEFORE_ROOMS: e(
    "A room-edge datum is read before any room is placed.",
    "A datum (`hall.top`, `hall.cx`, \u2026) reads the frozen table of placed rooms, which exists only once every room of the group is placed (ADR 0028 \xA71). A `let` is evaluated once, when the plan expands, as are loop bounds, conditions, `set`, `place` and component arguments, and the plan settings (`height`, `axes`, the site boundary); a room's own `at`/`size` and relational placement run while the rooms are being placed. None of them can read a datum. A positioning axis (`axis.3`) is known once the plan has expanded, so a room's `at` and `size` can read one; what expands first cannot, because the axes read the plan's `let`s. Nor can the body of a user function (`let f() = hall.top`): it has no room of its own, so the edge is passed as an argument (`f(hall.top)`), which the caller evaluates.",
    "Write the datum in the statement that uses it (a wall point, an opening or furniture position, a dimension), or give the room numbers or a relational placement (`right-of|left-of|above|below`) instead of another room's edge.",
    "room id=hall at (0,0) size 4000x3000\nlet x = hall.right   # error: read when the plan expands",
    "room id=hall at (0,0) size 4000x3000\nwall interior thickness 100 { (hall.right, 0) (hall.right, 3000) }   # fixed: read in a wall point"
  ),
  E_DATUM_COMPASS: e(
    "A compass word is used as a room-edge datum where it would mean two things.",
    "`north|south|east|west` alias `top|bottom|right|left` only in the root of a plan whose `north` is `up` (the default). Inside a `place`d component a datum names the component's own frame, which a turn or a mirror carries anywhere on the page, and with any other `north` (a direction or a bearing) the page's top is not north. One word must not carry both meanings, so the compiler refuses (ADR 0028 \xA72).",
    "Write the frame word the message names (`top`, `bottom`, `left` or `right`).",
    "north right\nroom id=hall at (0,0) size 4000x3000\nwall interior thickness 100 { (0, hall.north) (4000, hall.north) }   # error: write hall.top",
    "north right\nroom id=hall at (0,0) size 4000x3000\nwall interior thickness 100 { (0, hall.top) (4000, hall.top) }   # fixed: the frame word"
  ),
  E_DATUM_NAME: e(
    "A dotted name reads both as a room-edge datum and as an element inside an instance.",
    "The last segment of a dotted name is read as the datum word (`west.main.top` is the `top` edge of room `west.main`). When the whole path is also the id of an element inside a `place`d instance (an instance `west` holding an element `top`), the name could mean either, and the compiler refuses rather than choose (ADR 0028 \xA72).",
    "Rename the element inside the component so its id is no datum word (`top`, `bottom`, `left`, `right`, `cx`, `cy` or a compass word).",
    "component wing() { room id=top at (0,0) size 3000x3000 }\nplace wing() as west at (0,0)\nwall interior thickness 100 { (0, west.top) (3000, west.top) }   # error: `west.top` is also an element",
    "component wing() { room id=main at (0,0) size 3000x3000 }\nplace wing() as west at (0,0)\nwall interior thickness 100 { (0, west.main.top) (3000, west.main.top) }   # fixed: the room is no datum word"
  ),
  E_DATUM_UNPLACED: e(
    "A room-edge datum names a room that has no position or no size.",
    "A datum reads the room's placed rectangle, and so does an opening placed `between` two rooms. A relationally placed room that could not be placed (its own `E_LAYOUT_*` error says why) has no position, and a room of zero or negative size has no edge to read.",
    "Fix the named room's placement or size first; the datum then reads it.",
    "room id=a right-of ghost size 3000x3000\nwall interior thickness 100 { (a.left, 0) (a.left, 3000) }   # error: a could not be placed",
    "room id=ghost at (0,0) size 3000x3000\nroom id=a right-of ghost size 3000x3000\nwall interior thickness 100 { (a.left, 0) (a.left, 3000) }   # fixed: the room a names is placed"
  ),
  E_STRIP_SIZE: e(
    "Room in a `strip` is missing a size.",
    "A room inside a `strip { \u2026 }` gives no main-axis extent, or gives none while the strip supplies no cross-axis `height`/`width` for it to inherit \u2014 so its rectangle is undetermined.",
    "Give the room a `size <main>` (main-axis extent) plus either a strip `height`/`width` or its own `size <main>x<cross>`.",
    "strip right at (0,0) gap 100 { room size }   # error: no extent"
  ),
  E_STRIP_NEST: e(
    "Illegal `strip` nesting.",
    "A `strip` block appears inside a component, a control-flow block, or another `strip`. Strips place rooms and are only legal as direct plan-level statements.",
    "Move the `strip` to the plan body, alongside the other elements.",
    "component c() { strip right at (0,0) gap 0 { \u2026 } }   # error: nested strip",
    "component c() { }\nstrip right at (0,0) gap 0 { room size 3000x3000 room size 3000x3000 }   # fixed: at plan level"
  ),
  E_LAYOUT_CYCLE: e(
    "Relational room placement forms a cycle.",
    "Rooms placed with `right-of`/`below`/\u2026 reference each other in a loop, so no order resolves them.",
    "Break the cycle by giving one of the rooms absolute `at (x,y)` coordinates.",
    "room id=a right-of b size 100x100\nroom id=b left-of a size 100x100   # error: a \u2194 b cycle",
    "room id=a at (0,0) size 100x100\nroom id=b left-of a size 100x100   # fixed: a is anchored"
  ),
  E_LAYOUT_UNPLACED: e(
    "A relational room depends on a room that could not be placed.",
    "The room's reference chain ends at a room that failed (unknown or polygon reference) or runs into a placement cycle, so there is no resolved position to place it against. Only the root cause carries the original error.",
    "Fix the room it names (give it a valid reference or absolute `at (x,y)`), or place this room with `at (x,y)`.",
    "room id=e right-of ghost size 100x100\nroom id=f below e size 100x100   # error: e could not be placed",
    "room id=e at (0,0) size 100x100\nroom id=f below e size 100x100   # fixed: e is placed"
  ),
  E_LAYOUT_REF: e(
    "Relational placement references an unknown room.",
    "A `right-of`/`below`/\u2026 clause names a room id that does not exist in the plan.",
    "Reference an existing room id, or fix the typo: an id one slip from a room's (`hal` for `hall`) gets a hint and a maybe-incorrect fix (`archlang fix --unsafe`) that rewrites it.",
    'room id=k right-of ghost size 100x100   # error: no room "ghost"',
    "room id=ghost at (0,0) size 100x100\nroom id=k right-of ghost size 100x100   # fixed: the room exists"
  ),
  E_ROOM_ALIGN: e(
    "Unknown relational alignment edge.",
    "A relationally-placed room's `align <word>` names something that is not an alignment edge. The set is closed (`top`, `middle`, `bottom` for `right-of`/`left-of`; `left`, `center`, `right` for `below`/`above`), and an unrecognised word used to fall through to the leading edge silently \u2014 drawing the plan as if `align` had never been written.",
    "Use one of the six edges; the diagnostic suggests the nearest one and carries a fix that rewrites just that word.",
    "room id=b right-of a align sideways size 3000x3000   # error: not an edge (did you mean `bottom`?)",
    "room id=a at (0,0) size 3000x3000\nroom id=b right-of a align bottom size 3000x3000   # fixed: an edge word"
  ),
  E_ROOM_ALIGN_AXIS: e(
    "Relational alignment edge belongs to the other axis.",
    "A relationally-placed room's `align <edge>` names a real edge, but not one of the axis that direction aligns on. A horizontal relation (`right-of`/`left-of`) offsets its room vertically, so it takes `top|middle|bottom`; a vertical relation (`below`/`above`) offsets horizontally, so it takes `left|center|right`. (`middle` and `center` are honoured on both \u2014 they are the same instruction spelled twice.) A cross-axis edge used to be ignored in silence, drawing the room against the leading edge exactly as if `align` had never been written \u2014 distinct from `E_ROOM_ALIGN`, where the word is not an edge at all.",
    "Use the edge of the correct axis; the diagnostic names its exact counterpart (leading stays leading, trailing stays trailing) and carries a fix that rewrites just that word.",
    "room id=b right-of a align right size 3000x3000   # error: `right` is horizontal (did you mean `bottom`?)",
    "room id=a at (0,0) size 3000x3000\nroom id=b right-of a align bottom size 3000x3000   # fixed: a vertical edge for right-of"
  )
});

// src/error-catalog/limits.ts
var LIMITS_ENTRIES = defineEntries({
  E_DIAGNOSTIC_LIMIT: e(
    "More than 500 diagnostics; further diagnostics were not collected.",
    "One compile reports at most 500 diagnostics. Past that the lexer and parser stop collecting and every later stage's are dropped, except a budget or cap that stopped the work (`E_STEP_LIMIT`, `E_DRAWING_LIMIT`, `E_ELEMENT_LIMIT` and the other `*_LIMIT` codes), which are always kept, and this one closes the list, at the byte just past the 500th diagnostic kept. A page of stray characters, thousands of repeated declarations or one bad statement inside a long loop would otherwise cost more to report than the plan costs to compile. It is the error form, raised when any diagnostic, kept or dropped, is an error, so the plan draws nothing; when every one is a warning the limit is `W_DIAGNOSTIC_LIMIT` instead.",
    "Fix the first problems reported (they usually share one cause: a pasted binary file, a block that never closes, one bad line inside a loop) and compile again.",
    "for i in 0..600 { let x = 1 / 0 }   # error: 500 E_DIV_ZERO, then E_DIAGNOSTIC_LIMIT",
    "for i in 1..600 { let x = 1 / i }   # fixed: no division by zero, so no flood"
  ),
  E_ELEMENT_LIMIT: e(
    "The plan expands to too many elements.",
    "One resolution (the plan, or one storey) expanded past the element cap (5,000), usually a `for` over a huge range or a `while` whose body creates elements but never changes its condition. Expansion stops at the statement that crossed the cap; the elements before it are kept.",
    "Shrink the range, or make the loop terminate; split a genuinely huge site into storeys or separate plans.",
    "for i in 0..6000 { column at (i,0) size 1x1 }   # error: more than 5,000 elements",
    "for i in 0..50 { column at (i * 600, 0) size 300x300 }   # fixed: well under 5,000 elements"
  ),
  E_DRAWING_LIMIT: e(
    "The drawing is larger than any plan may draw.",
    "Before anything is drawn, `compile()` estimates the drawing primitives every element will emit (an upper bound per kind: a room 3 (4 with a floor finish), plus 2 when it is named and its label is not pinned, a door 5, a run one or two lines per tread, a fixture its own symbol), plus one per point of its outline and what `dims auto`, the axes and the margin tables add, summed over every storey because a multi-storey plan holds all its pages at once. Past 300,000 the drawing would take hundreds of megabytes, so the plan is refused, at the element whose estimate crosses the budget. Usually a loop that repeats long runs or large fixtures far more often than meant. The same code refuses `notes` that wrap to more than 200 lines of 57 characters, the most the NOTES table may draw, reported at the plan header with its own message. `describe` and `lint` draw nothing and are not held by it.",
    "Draw fewer or shorter runs, shrink the loop, or split the building into separate plans. When the message names the `notes`, shorten them, or keep the long text in a separate document and reference it in one note.",
    "for i in 0..200 { escalator at (0, i * 2000) size 300000x1200 dir up }   # error: 429,800 units",
    "for i in 0..20 { escalator at (0, i * 2000) size 30000x1200 dir up }   # fixed: fewer, shorter runs"
  ),
  E_INPUT_TOO_LARGE: e(
    "The source is larger than this host accepts.",
    "A host with a per-request CPU ceiling (the hosted MCP server) refuses a source above its byte cap before compiling it. `compile()` itself has no size cap: its budgets are counts, and every input it is given returns a diagnostic.",
    "Compile it locally, where there is no cap: `npx -y @chanmeng666/archlang compile plan.arch`, or the stdio MCP server `npx -y @chanmeng666/archlang-mcp`. Or send a smaller plan.",
    "tools/call compile { source: <more bytes than the host's cap> }   # error on the hosted MCP server, before any compile work"
  ),
  E_OUT_OF_RANGE: e(
    "A coordinate, length or drawing setting is outside the modelling range.",
    "Each element's bounds (the points it reports for the page: a rectangle's corners, a ring's vertices, a wall's faces) and the coordinates and lengths those do not carry (an opening's centre and width, a wall's thickness and arc radii, a dimension's offset, a room's label anchor), every `axes` position, every `site` boundary vertex and the `grid` must lie within \xB133,554,432 mm (2^25 mm, about 33.5 km), the range inside which the geometry's integer predicates are exact. A finite value past it is not a building. The settings that scale a drawn length are held too: a wall's hatch `scale` and a theme `lineWeight` by what they DRAW on this drawing (the pattern tile and the heaviest pen, which grow with the drawing's size, must stay inside the range, so a coarse `scale 10` on a house is fine), a `north` bearing or hatch `angle` within \xB133,554,432 degrees, and on a `paper` plan a `scale` denominator small enough that the sheet stays inside the range. An element is checked once its `place` frames and relational placement are applied; it is reported once (its other diagnostics are withdrawn, and an opening in a dropped wall goes with it) and dropped from the plan, so nothing downstream draws or measures it.",
    "Use a realistic dimension. A plan is measured in millimetres (a 30 m wall is `30000`, or `30m`), so a value in the millions is usually a unit slip; a site larger than about 33 km is several plans, not one.",
    "stair id=s at (0,0) size 1000000000000x3000 dir up   # error: a 1e12 mm flight",
    "stair id=s at (0,0) size 1000x3000 dir up   # fixed: a 3 m flight"
  ),
  E_RANGE_LIMIT: e(
    "Range too large.",
    "A `lo..hi` range would expand to more elements than the safety cap allows.",
    "Use a smaller range, or restructure to avoid materializing it.",
    "for i in 0..1000000 { \u2026 }   # error: range too large",
    "for i in 0..10 { column at (i * 600, 0) size 300x300 }   # fixed: a small range"
  ),
  E_RATE_LIMITED: e(
    "This address sent more requests than the host answers per minute.",
    "The hosted MCP server pays for every request it computes, so it answers each address at most a fixed number of times a minute and refuses the rest before compiling anything. It is a property of the host, not of the plan: the same source compiles locally with no limit.",
    "Wait a minute and retry, or compile locally, where there is no limit: `npx -y @chanmeng666/archlang compile plan.arch`, or the stdio MCP server `npx -y @chanmeng666/archlang-mcp`.",
    "tools/call compile { \u2026 }   # one call past the per-minute limit from one address: error on the hosted MCP server"
  ),
  E_RULESET_VALUE: e(
    "A lint ruleset value is not a finite number within the modelling range.",
    '`lint(source, { ruleset })` (and `lintWithCoverage`) lays the caller\'s overrides over the defaults and the named profile, then checks every numeric field of the result before the plan is resolved: each must hold a finite number within \xB133,554,432 (2^25, the modelling range `E_OUT_OF_RANGE` holds coordinates to), whatever its unit (mm, m\xB2 or a ratio), and a size a rule fits a shape to (`minStandableMm`) must also be above 0. `NaN`, `Infinity`, a value like `1e300`, or something that is not a number at all (`undefined`, which `{ doorwayLandingMm: undefined }` lays over the default, a string such as `"500"`, an object, a boolean) would otherwise reach the rules and their spatial grids. The per-use tables (`minRoomAreaByUseM2`, `minRoomShortSideByUseMm`, `minPathClearWidthByUseMm`) are checked entry by entry, each named by a dotted key (`minRoomAreaByUseM2.bedroom`); an entry left `undefined` is no entry. `null`, where a field allows it (a rule turned off, a use exempted), passes. One error per bad value, naming the key and what the value is (not a number, not finite, beyond the range, zero or less, `undefined`, a string\u2026) but never the value itself, in the code-unit order of the keys, at byte 0, since the fault is the option and not the source; no rule runs, so the coverage report is `null`. The CLI and the MCP servers pass only named profiles, so only a library caller can raise it.',
    "Pass a finite number within the range (above 0 for `minStandableMm`), or leave the key out to keep its default; `null` turns off a rule whose field allows it.",
    "lint(source, { ruleset: { doorwayLandingMm: Number.NaN } })   # error: `doorwayLandingMm` is not a number, and no rule runs"
  ),
  E_STEP_LIMIT: e(
    "Evaluation did more work than any plan needs.",
    "One counter measures the work the whole resolution does (every storey, component instance and import): an expression evaluated, a statement run, a loop iteration, a value or character produced (charged before it is built), a binding copied, a diagnostic raised, a pair of a polygon ring's edges tested for a crossing, a few edges read when two polygon or round rooms have overlapping boxes. Past 5,000,000 steps evaluation stops at the statement that crossed the budget and the plan draws nothing. Each loop's own caps hold (`E_RANGE_LIMIT`, `E_WHILE_LIMIT`, `E_ELEMENT_LIMIT`), but loops nested in loops, recursion that calls itself twice and a string that doubles multiply inside them. A ring's edge pairs grow with the square of its vertices, so one ring of about 3,000 vertices spends the budget with no loop in the plan, and so do many polygon or round rooms whose boxes overlap and whose outlines run to hundreds of vertices.",
    "Remove the inner loop or the doubling, compute the value directly, draw long outlines with fewer vertices, keep the boxes of polygon rooms apart, or split the plan.",
    "for i in 0..100000 { for j in 0..1000 { let x = i } }   # error: 100 million iterations",
    "for i in 0..100 { for j in 0..100 { let x = i } }   # fixed: ten thousand iterations"
  ),
  E_WHILE_LIMIT: e(
    "`while` exceeded its iteration cap.",
    "A `while` ran more times than the safety cap allows (usually a condition that never becomes false).",
    "Ensure the loop body updates a binding so the condition eventually fails.",
    "let i = 0\nwhile i < 1 { let y = i }   # error: i never changes",
    "let i = 0\nwhile i < 1 { i = i + 1 }   # fixed: the body updates i, so the condition fails"
  ),
  W_DIAGNOSTIC_LIMIT: w(
    "More than 500 diagnostics, all warnings; further diagnostics were not collected.",
    "One compile reports at most 500 diagnostics (`E_DIAGNOSTIC_LIMIT` explains the cap). When none of them is an error, neither those kept nor those dropped, the limit is this warning instead: the plan still draws, lints and describes, and only the report is cut short.",
    "Fix the first warnings reported (a flood of them usually has one cause, such as a line repeated hundreds of times) and compile again.",
    'room at (0,0) size 3000x3000\naccTitle "a"\naccTitle "a"   # \u2026 600 such lines: 500 W_DUP_ACC_METADATA, then W_DIAGNOSTIC_LIMIT; the room still draws'
  )
});

// src/error-catalog/openings.ts
var OPENINGS_ENTRIES = defineEntries({
  E_DOOR_WIDTH: e(
    "Door must have a positive width.",
    "A door's width evaluated to zero or a negative number.",
    "Give the door a positive `width`.",
    "door at (0,0) width 0   # error",
    "door at (0,0) width 900   # fixed: a positive width"
  ),
  E_DOOR_KIND_CLAUSE: e(
    "That clause is not available on this kind of door.",
    "A `door` statement carries a clause its kind has no meaning for: `hinge` on any of the sliding family (`sliding`/`glazed_sliding`/`barn`/`bifold`/`pocket` \u2014 nothing is hinged to a jamb) or on a `double` door (a leaf hangs on each jamb, so there is no side to choose), `swing` on a `sliding`, `glazed_sliding` or `pocket` door (the panel stays in the plane of the wall, or inside it), or `slide`/`open` on a `hinged` or `double` door (nothing travels along the wall). ArchLang refuses rather than draws the statement as if the clause were absent \u2014 silently ignoring a written clause is the silent-error design this project rules out (the v1.23 precedent: rectangle-only clauses REFUSE a polygon room rather than approximate it).",
    "Delete the clause (the machine-applicable fix does exactly that), or change the door's kind to one the clause belongs to. `swing` on a `barn` or `bifold` door is legal and means which FACE of the wall the panel hangs on or folds toward \u2014 it is not a leaf arc.",
    "door pocket on w1 at 50% width 900 hinge left   # error: a pocket door has no hinge",
    "wall id=w1 exterior thickness 200 { (0,0) (4000,0) }\ndoor pocket on w1 at 50% width 900   # fixed: no hinge clause"
  ),
  E_DOOR_KIND_CURVED: e(
    "A sliding-family or garage door cannot sit on a curved wall.",
    "The panel of a `sliding`, `glazed_sliding`, `barn`, `bifold` or `pocket` door is a straight rectangle running along a straight track, and its pocket/track geometry is straight by construction \u2014 none of that survives on a wall whose hosting edge is an `arc`. A hinged leaf does survive (it hangs on a jamb of the curved opening, closing along the chord to the other, and its swing is measured where it is drawn), and so do a `double` door's two (one on each jamb, each measured where it is drawn), so only the sliding family and `garage` are refused. Refusing is deliberate: drawing a straight panel across a curved reveal would be a wrong drawing with no diagnostic.",
    "Use a `hinged` door on the curve (the default \u2014 delete the kind word), or move the door onto one of the wall's straight runs.",
    "wall w1 thickness 200 { (0,0) arc (6000,0) radius 4000 }\ndoor pocket on w1 at 50% width 900   # error: curved host",
    "wall w1 thickness 200 { (0,0) arc (6000,0) radius 4000 }\ndoor on w1 at 50% width 900   # fixed: a hinged door, the default"
  ),
  E_DOOR_OPEN_RANGE: e(
    "`open` must be between 0 and 1.",
    "`open <f>` is the fraction of its travel a sliding-family panel is DRAWN at \u2014 0 is closed, 1 fully open \u2014 so a value outside `[0,1]` names a position the panel cannot reach. It is a drawing fact only: nothing measured (`lint`, `describe`, the intent channel) reads it, so a half-open door can never silence a clearance warning.",
    "Give `open` a fraction in `[0,1]`; `archlang fix` clamps it to the nearer end for you. Omit it entirely for the default 0.5.",
    "door sliding on w1 at 50% width 1200 open 1.5   # error: outside [0,1]",
    "wall id=w1 exterior thickness 200 { (0,0) (4000,0) }\ndoor sliding on w1 at 50% width 1200 open 1   # fixed: within [0,1]"
  ),
  E_HEIGHT_RANGE: e(
    "A height is outside the range a storey can be built at.",
    "A `height`, `slab`, `clear`, `sill` or `head` clause evaluated to a number no building has: zero or negative, not finite, or above 100 m. A wall or a head at zero is not a low one, it is a missing one. A window `sill` of exactly 0 is the one exception and is legal \u2014 it means a floor-length window. **The range guards the ENDS, not the units:** heights are millimetres like every other number in the language, so `height 3` is three millimetres, is inside the range, and is accepted \u2014 the compiler will not guess that three metres was meant, because that would put a number in the datum the author never wrote.",
    "Write the height in millimetres, or drop the clause (the fix does exactly that): a `height`, `sill` or `head` then inherits its default \u2014 3000 for a storey, 2100 for a door or window head, 900 for a window sill \u2014 and a storey without its `slab` or `clear` simply states none.",
    "wall id=w1 exterior thickness 200 height 0 { (0,0) (4000,0) close }   # error: a wall with no height",
    "wall id=w1 exterior thickness 200 height 2700 { (0,0) (4000,0) close }   # fixed: 2700 mm"
  ),
  E_CLEAR_SCOPE: e(
    "A multi-storey plan writes `clear` on the plan's `height` line.",
    "`height <mm> clear <mm>` states a single-storey plan's clear height. In a plan of `level` blocks the plan-level `height` is only every storey's default, and a default clear height is nothing the author said about any one storey, so each storey writes its own in its header.",
    "Move the clause into each `level` header, after the storey's `height` and `slab`.",
    'height 3000 clear 2400   # error: the plan has levels\n  level 1 "Ground" { }',
    'level 1 "Ground" height 3000 clear 2400 { }   # fixed: in the level header'
  ),
  E_DATUM_LEVEL: e(
    "A `datum level` names no storey of the plan.",
    "`datum level <n>` says which storey's finished floor is \xB10, and `describe().heights[].elevation` is then measured from it. It must name a `level` the plan declares; a single-storey plan has no `level` blocks, and its one storey is already its datum. Like any error, it stops the compile until the line is fixed.",
    "Name a declared storey (its number, as its `level` header writes it), or delete the line.",
    'datum level 3   # error: the plan has no level 3\n  level 0 "Ground" { }\n  level 1 "Upper" { }',
    'datum level 1   # fixed: the upper storey is \xB10\n  level 0 "Ground" { }\n  level 1 "Upper" { }'
  ),
  W_CLEAR_HEIGHT_MISMATCH: w(
    "A storey's written clear height disagrees with the one its heights give.",
    "A `level \u2026 clear <mm>` is reported as written. The same storey's `height` less the `slab` the storey above writes gives a second value, and the two differ by 0.001 mm or more (the precision the language prints a number in), so one of the three numbers is likely wrong.",
    "Correct the `clear`, the storey's `height` or the upper storey's `slab`, or drop the `clear` and let `describe()` derive it.",
    "level 1 height 3000 clear 2400 { }\n  level 2 slab 300 { }   # warning: 3000 - 300 = 2700",
    "level 1 height 3000 clear 2700 { }\n  level 2 slab 300 { }   # fixed: 3000 - 300 = 2700"
  ),
  E_SILL_ABOVE_HEAD: e(
    "A window's sill sits at or above its head.",
    "A `window`'s `sill` is the bottom of the glazing and its `head` is the top, both measured from this storey's floor. When the sill is not below the head there is no opening between them \u2014 the statement describes a window with no glass in it. Refused rather than silently swapped: which of the two numbers is wrong is not something the compiler can know.",
    "Lower the `sill` below the `head`, or raise the `head`. Dropping the `sill` clause (the fix) restores the 900 mm default.",
    "window id=w on wall1 at 50% width 1200 sill 2400 head 2100   # error: sill above head",
    "wall id=wall1 exterior thickness 200 { (0,0) (4000,0) }\nwindow id=w on wall1 at 50% width 1200 sill 900 head 2100   # fixed: sill under head"
  ),
  E_OPENING_ABOVE_WALL: e(
    "An opening's head is above the wall it is cut in.",
    "A `door`/`window`/`opening` whose `head` exceeds its host wall's own `height` would run out through the top of the wall. The wall's height is the authored `wall \u2026 height`, else this storey's, else the 3000 mm default \u2014 so this fires on a low parapet or a short storey as readily as on a mistyped head.",
    "Lower the `head` to the wall's height (the fix does exactly that), or raise the wall with `wall \u2026 height`.",
    "wall id=w1 exterior thickness 200 height 2200 { (0,0) (4000,0) close }\n  door id=d on w1 at 50% width 900 head 2400   # error: head above a 2200 wall",
    "wall id=w1 exterior thickness 200 height 2200 { (0,0) (4000,0) close }\n  door id=d on w1 at 50% width 900 head 2100   # fixed: the head is under the wall top"
  ),
  E_OPENING_ON_DEMOLISHED_WALL: e(
    "A door, window or opening stands in a wall marked `status demolish`.",
    "A `wall \u2026 status demolish` (or a `walls from rooms \u2026 status demolish` statement) is a wall the remodel takes out: it is drawn, but it encloses nothing, hosts nothing and counts in no area. A `door`/`window`/`opening` hosted on it would stand in a wall that is no longer there, so the plan contradicts itself.",
    "Remove the opening (it goes with the wall), host it on a wall that stays, or keep the wall: `status existing` (or no `status` at all).",
    "wall id=p partition thickness 100 status demolish { (4000,0) (4000,5000) }\n  door id=d on p at 50% width 800   # error: the wall is being demolished",
    "wall id=p partition thickness 100 { (4000,0) (4000,5000) }\n  door id=d on p at 50% width 800   # fixed: the wall stays"
  ),
  E_WINDOW_CORNER: e(
    "A window placed `at corner` does not stand at a true corner of two walls.",
    "`window on <room>.<edge> at corner <room>.<edge>` runs a window to the corner the two edges make, with a window on each of the two walls, and no wall left at the corner between them. So it is refused where that is not what the plan says: on a door or a cased opening; on `on <wall>`, since a corner is read from a room's edges; on two edges that do not meet at an end, or belong to different rooms; where either edge has no exterior wall that stays and ends exactly on the corner (a wall running on past it, a partition, a demolished wall); where a third wall or a column stands at the corner; on a window no wider than the other wall is thick; with no window at the corner on the other wall, or more than one; on two windows with different `sill` or `head`; and on a `hinge` naming the corner end, since a hinge needs a jamb and no wall is left there. A polygon's side words name its outermost runs, which meet only at convex corners, so a re-entrant corner cannot be named. Refused, never approximated: taking away the wall at a corner is a statement about the corner.",
    "Write the other window (the hint quotes it), name two edges of one room that meet at an end, or stand the window clear of the corner with `at <mm> from <room>.<edge>`.",
    "room id=r at (0,0) size 4000x3000\n  walls from rooms exterior 200 partition 100\n  window id=n on r.top at corner r.right width 1500   # error: no window on r.right",
    "room id=r at (0,0) size 4000x3000\n  walls from rooms exterior 200 partition 100\n  window id=n on r.top at corner r.right width 1500\n  window id=e on r.right at corner r.top width 1500   # fixed: the window on r.right"
  ),
  E_SWING_SIDE: e(
    "`swing inward` or `swing outward` on a wall with no single inside.",
    "`swing inward|outward` is relative to the building: `inward` opens the leaf towards the one face of the host wall that has floor (probed one wall thickness off each face, against every room's own shape), `outward` away from it. A wall between two rooms (or one free-standing inside a room) has floor on both faces, a garden wall has it on neither, and a door with no host wall has no faces at all, so neither word picks a side, and guessing one would put the leaf where the author did not mean it. The door falls back to its default swing. A door whose placement was refused is not told this as well: the refusal is the report.",
    "Name the room the leaf opens into with `swing into <room>`, or write the wall-relative `swing in|out` (`in` is the right-hand side of the wall's drawn direction on the page, `out` the left).",
    "wall id=w1 partition thickness 100 { (3000,0) (3000,3000) }\nroom id=a at (0,0) size 3000x3000\nroom id=b at (3000,0) size 3000x3000\ndoor on w1 at 50% width 800 swing inward   # error: floor on both faces",
    "wall id=w1 partition thickness 100 { (3000,0) (3000,3000) }\nroom id=a at (0,0) size 3000x3000\nroom id=b at (3000,0) size 3000x3000\ndoor on w1 at 50% width 800 swing into a   # fixed: the room the leaf opens into"
  ),
  E_WINDOW_KIND_CLAUSE: e(
    "That clause is not available on this kind of window.",
    "A `window` statement carries `hinge` on a window that hangs on no jamb: a window with no kind, or a `fixed`, `tilt` or `sliding` one. Only `casement` and `tilt_turn` take it. ArchLang refuses rather than draws the statement as if the clause were absent, as it does for a door (`E_DOOR_KIND_CLAUSE`).",
    "Delete the clause (the machine-applicable fix does exactly that), or change the window's kind to `casement` or `tilt_turn`.",
    "window fixed on w1 at 50% width 1500 hinge left   # error: a fixed window has no hinge",
    "wall id=w1 exterior thickness 200 { (0,0) (4000,0) }\nwindow fixed on w1 at 50% width 1500   # fixed: no hinge clause"
  ),
  E_WINDOW_WIDTH: e(
    "Window must have a positive width.",
    "A window's width evaluated to zero or a negative number.",
    "Give the window a positive `width`.",
    "window at (0,0) width 0   # error",
    "window at (0,0) width 1200   # fixed: a positive width"
  ),
  E_OPENING_DATUM: e(
    "An opening's position names no datum that applies to its run.",
    "A relational opening (`door|opening \u2026 between A and B`, `door|window|opening \u2026 on <room>.<edge>`) is placed along the shared edge run or the edge by `center`, `<mm> from start|end`, `<mm> from <room>.<edge>` or `axis <label>` (ADR 0028 \xA75). A door or a cased opening must write one (a door is held to an end or an edge, never centred by default); a plain `at <mm>` or `at <pct>%` names no datum there. `from <room>.<edge>` needs an edge perpendicular to the run through one of its ends (not a parallel edge, a centre line `cx|cy`, or an edge meeting the run elsewhere), and `axis <label>` an axis that crosses the run. On a pair that shares several edges only `from <room>.<edge>` picks one, so the code here means an edge that meets none of them at an end, and any other position is `E_OPENING_HOST_AMBIGUOUS`. On the existing `on <wall> at \u2026` form the same datums are read where the datum line crosses the wall's straight run at exactly one point. Arithmetic on a positioning axis in any of these positions (`at axis.2 + 500`, under `from` or `%` too) is refused here as well: an axis is a plan coordinate and a position along a wall a distance along it, so the result would land on the axis only on a wall that starts at 0. The compiler refuses rather than pick a position (ADR 0005). The span points at the position or the datum.",
    "Write a position the run can read: `at 600 from start`, `at 600 from end`, `at center`, or an edge through one end of the run (`from a.top` on a vertical run). On a pair that shares several edges only the edge will do: write the position the hint quotes. For arithmetic on an axis, write `at axis <label>` to stand on it, or the distance along the wall the hint quotes. A fix, when one is found, swaps a parallel edge for one through an end of the run (maybe-incorrect), or writes a placeholder.",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100\ndoor between a and b width 800   # error: a door needs a position",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100\ndoor between a and b at 1500 from start width 800   # fixed: the door has a position"
  ),
  E_OPENING_HOST_AMBIGUOUS: e(
    "A relational opening's run carries more than one wall and its position does not land it on one, its position does not pick one of the edges two rooms share, or an `open between` clause names a pair that shares more than one edge.",
    "`door|opening \u2026 between A and B` stands in the one wall body on the pair's shared edge run (ADR 0028 \xA75). Two authored halves, or an authored span beside a derived remainder (the `~2` pieces coexistence leaves), give more than one, and the compiler does not choose between them (ADR 0005). `\u2026 on <room>.<edge>` stands in one exterior wall body on that edge. An edge can carry several, part exterior and part partition, or exterior either side of a narrower neighbouring room: the position, measured along the whole room edge, says where the opening lands, and it stands in an exterior body when its whole span lies on that body and on no other wall. With an exterior body on the edge, a span that crosses from one body to the next, stands on a partition, stands on no body, or lies on two walls at once is refused here; with none it is `E_OPENING_NO_SHARED_WALL`. A `status demolish` wall still takes up the span it lies on, but it is no exterior body. A polygon room wrapped round its neighbour shares several edges with it, and only `at <mm> from <room>.<edge>`, with an edge that meets one of them at an end, picks one: `at center`, `from start|end`, `at axis <label>` or no position would be a choice the author did not write. `open between A and B` derives one opening on one edge, so such a pair has no single answer there either (ADR 0028 \xA73). The span points at the clause.",
    "On a room's edge with several walls: write the position the hint quotes for the exterior wall you mean, where it quotes one (a fix, when one is found, writes each; maybe-incorrect). On a run with more than one wall: make it one wall (drop the authored wall lying on the derived line, or join the halves), or place the opening `on <wall> at \u2026` on the wall you mean. On a pair that shares several edges: write the position the hint quotes, `at <mm> from <room>.<edge>`, or `at (x,y)` where no room edge picks the one you mean. On an `open between` clause: write the two rooms as one room if no boundary should stand between them, or remove the clause and write the statement the hint quotes, `opening id=o between A and B at <mm> from B.<edge> width <mm>`, or `opening at (x,y) width <mm>` where no room edge picks it (a derived wall has no id to name).",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwall id=half partition thickness 100 { (4000,0) (4000,1500) }\nwalls from rooms exterior 200 partition 100\ndoor between a and b at 600 from end width 800   # error: the authored half beside the derived remainder",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100\ndoor between a and b at 600 from end width 800   # fixed: one derived wall on the edge"
  ),
  E_OPENING_NIB: e(
    "A relational opening leaves too short a nib of wall at a junction; it is refused, never moved.",
    "A relational opening's jamb must stand at least `max(100 mm, host thickness / 2)` from the face of every wall meeting its host, no meeting wall may stand inside its span, and it must lie on its run and on its host wall (ADR 0028 \xA75). These are the default values and the measure `W_OPENING_AT_JUNCTION` warns with for a hand-placed opening, including its exemption for a cased opening flush (0 mm) with a meeting wall's face; `compile()` reads no lint profile. An `open between` boundary voided over its whole clear span is no meeting wall, unless the host stops at it with nothing carrying on: a jamb there has no wall beside it, and the message names the boundary and, where no wall stands either, the host's free end, because nothing is drawn along it. The author asked for a derived position, so the compiler refuses rather than slide it (ADR 0004, ADR 0005), and names the nearest legal position in the hint. An opening placed `on <wall> at \u2026` is not refused: it warns, as it always did. The span points at the clause.",
    "Use the position the hint names, narrow the opening, or move the wall that meets the run. A fix, when one is found (maybe-incorrect), writes the nearest legal position each side.",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100\ndoor between a and b at 500 from start width 800   # error: the jamb is on the ring's face, with no nib",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100\ndoor between a and b at 1500 from start width 800   # fixed: a nib each side"
  ),
  E_OPENING_NO_SHARED_WALL: e(
    "A relational opening's run carries no wall (or, on a room edge, no exterior wall).",
    "`door|opening \u2026 between A and B` stands in the wall on the pair's shared edge run, derived or authored, and `\u2026 on <room>.<edge>` in the exterior wall on that edge (ADR 0028 \xA75). With no wall on the run, or with no exterior wall standing on an edge (one partition or several, an `open between` boundary, a `status demolish` wall), there is nothing to stand in; the compiler does not invent one. In a plan that writes imperial literals (`12ft`, `6in`; those of the modules it imports count too), a wall lying parallel to the line and overlapping it, off it by no more than half a millimetre per literal and 5 mm at most, is named in the first hint with both coordinates (never a demolished wall, nor a partition where the edge needs an exterior wall). The hint says the gap may be the rounding, not that it is: each literal rounds to a whole millimetre on its own, so `12ft` + `12ft` is 7316 where `24ft` is 7315, and a room edge built from a sum misses a wall drawn to the length written once. The span points at the clause.",
    "Add the wall (`walls from rooms` derives every shared edge; or write it by hand on that line), or place the opening `between` the two rooms that share the edge. On a room's partition a fix, when one is found, moves a door or an opening `between` the rooms, or a window to the room's one exterior edge (maybe-incorrect), else writes a placeholder.",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwall id=shell exterior thickness 200 { (0,0) (7000,0) (7000,3000) (0,3000) close }\ndoor between a and b at 600 from start width 800   # error: no wall on x 4000",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwall id=shell exterior thickness 200 { (0,0) (7000,0) (7000,3000) (0,3000) close }\nwall id=mid partition thickness 100 { (4000,0) (4000,3000) }\ndoor between a and b at 1500 from start width 800   # fixed: a wall on x 4000"
  ),
  E_OPENING_WIDTH: e(
    "Opening must have a positive width.",
    "A cased opening's width evaluated to zero or a negative number.",
    "Give the opening a positive `width`.",
    "opening at (0,0) width 0   # error",
    "opening at (0,0) width 900   # fixed: a positive width"
  ),
  W_SWING_ROOM_NOT_ADJACENT: w(
    "`swing into <room>` names a room the door does not border.",
    "A door's `swing into <room>` points the leaf toward a room, but that room does not share the door's host wall (its box does not touch the wall within tolerance), so which side it means is undefined. A door whose placement was refused is not told this as well: the refusal is the report.",
    "Point `swing into` at a room the door actually opens onto, or use explicit `swing in|out`. The door falls back to its default swing.",
    "wall id=w1 partition thickness 100 { (0,0) (4000,0) }\ndoor on w1 at 50% width 800 swing into faraway   # warning: not on this wall",
    "wall id=w1 partition thickness 100 { (0,0) (4000,0) }\ndoor on w1 at 50% width 800 swing in   # fixed: the wall-relative swing"
  ),
  W_DOOR_OFF_WALL: w(
    "Door does not lie on any wall.",
    "A door's position is not within tolerance of any wall segment, so it has no host.",
    "Move the door onto a wall, or name its host with `wall <id|category>`. The diagnostic points at the nearest wall.",
    "door at (9999,9999) width 900   # warning: not on a wall"
  ),
  W_WINDOW_OFF_WALL: w(
    "Window does not lie on any wall.",
    "A window's position is not within tolerance of any wall segment, so it has no host.",
    "Move the window onto a wall, or name its host with `wall <id|category>`. The diagnostic points at the nearest wall.",
    "window at (9999,9999) width 1200   # warning: not on a wall"
  ),
  W_OPENING_OFF_WALL: w(
    "Opening does not lie on any wall.",
    "A cased opening's position is not within tolerance of any wall segment, so it has no host.",
    "Move the opening onto a wall, or name its host with `wall <id|category>`. The diagnostic points at the nearest wall.",
    "opening at (9999,9999) width 1000   # warning: not on a wall"
  ),
  W_OPENING_AT_JUNCTION: w(
    "An opening runs into a wall junction, or leaves too short a nib of wall beside a jamb.",
    "A door, window or cased opening sits on its host run where another wall meets it \u2014 a tee, a crossing, a host that itself ends on another wall, or a corner \u2014 and either that wall's body stands inside the opening's span, or the nib of wall between a jamb and that wall's FACE is shorter than `max(minJunctionNibMm, host thickness \xD7 junctionNibThicknessRatio)` (100 mm and half the thickness by default). The meeting wall's footprint is where its two face lines cross the host's face line, so an angled wall is measured at the face; on a curved host only the two ends are measured. **Why:** a jamb needs a return of wall to carry its frame and architrave or its lining (100-150 mm in trade practice), and a wall inside an opening is a pier standing in it, which also leaves the rooms it serves a guess. The thickness limb is `W_DOOR_NEAR_CORNER`'s threshold read at the face instead of the centreline: for two walls of one thickness, a nib of one thickness to the corner point is a nib of half the thickness to the meeting face. **A door `W_DOOR_NEAR_CORNER` reports is not measured here at its host's corners** (one defect, one warning), only against tees and crossings, and every plan's `W_DOOR_NEAR_CORNER` output is unchanged. A door that rule passes is measured at corners too: on a thin wall its one thickness to the corner's centreline point is less than this rule's nib at the face (a 100 mm partition: 50 mm at the face, against 100). A cased opening whose jamb lands flush (0 mm) on a meeting wall's face is not reported for that jamb: the face is its jamb, and there is no sliver of wall left to carry anything (a hall that opens its full width into a room). A door or a window there still is. An `open between` boundary voided over its whole clear span meets nothing, unless the host stops at it with nothing carrying on: a jamb there has no wall beside it, and the message names the boundary and, where no wall stands either, the host's free end, because nothing is drawn along it.",
    "Move the opening along its run. The hints quote each direction that has a clear position: the span it lands on, the nib it leaves and the `on <wall> at <pos>` or `at (x,y)` clause. Every quoted position was checked: on the run, the nib kept to every meeting wall, a mullion kept to every other opening, `W_DOOR_NEAR_CORNER`'s nib kept at a corner, and the same rooms served, which the hint names. The two leaves of a double door move together, with a clause for each. When no direction has one, the hint gives the longest clear stretch of wall and says to use another wall the same rooms share, or to move the meeting wall. Accept it where the plan means it: glazing running past a junction onto a mullion, a screen stopping short of a cased opening's head, a frame fixed into the meeting wall. There is no machine-applicable fix: every remedy moves something the author placed, and there are always at least two.",
    "wall id=shell exterior thickness 200 { (0,0) (8000,0) (8000,5000) (0,5000) close }\nwall partition thickness 100 { (4000,0) (4000,5000) }\nwindow on shell at 4500 width 2000   # lint: the partition stands inside the window's span",
    "wall id=shell exterior thickness 200 { (0,0) (8000,0) (8000,5000) (0,5000) close }\nwall partition thickness 100 { (4000,0) (4000,5000) }\nwindow on shell at 6000 width 2000   # fixed: clear of the partition"
  ),
  W_OPENING_OVERLAP: w(
    "Two openings on one wall run overlap, or leave a pier thinner than a mullion.",
    "Two openings (doors, windows or cased openings) sit on one host run (the same segment, or collinear straight segments of one wall), and their along-run spans intersect or the pier of wall between them is thinner than `minMullionMm` (100 mm by default). Two openings cannot share a length of wall: one cuts through the other's frame, and a pier thinner than a mullion has no room for the two frames that meet on it. One warning per pair, on the LATER-declared opening, naming both by the rooms they serve. The two leaves of one double door (two hinged doors closing onto one shared latch jamb) are one opening and are not reported.",
    "Move one of the two along the run. The hints quote, for each opening and each direction, the nearest position that keeps a mullion to every other opening and the junction nib to every meeting wall and still serves the same rooms, with its source clause, or say that none exists. Where the two are deliberately one framed unit (a door with a sidelight, windows meeting on a slim mullion), accept the pier warning. There is no machine-applicable fix.",
    "wall id=shell exterior thickness 200 { (0,0) (8000,0) (8000,5000) (0,5000) close }\ndoor on shell at 4600 width 900\nwindow on shell at 3800 width 1200   # lint: 250 mm of the window's span is the door's",
    "wall id=shell exterior thickness 200 { (0,0) (8000,0) (8000,5000) (0,5000) close }\ndoor on shell at 4600 width 900\nwindow on shell at 2500 width 1200   # fixed: clear of the door"
  ),
  W_CONNECTOR_AMBIGUOUS: w(
    "A door or cased opening does not join two rooms cleanly.",
    "The access graph reads which two spaces a connector joins off the faces of its host wall. This one either cannot be read at all (three or more rooms meet at its point and a face probe lands on a room boundary, or in no room behind an interior wall, so the edge is `ambiguous` and joins nothing), or one face of its clear span covers more than one room (`straddles`, typically a partition meeting the host inside the doorway), so the rooms it opens into are a guess. A straddle counts only when at least two rooms each cover `max(minStraddleCoverMm, host thickness \xD7 junctionNibThicknessRatio)` of that face (100 mm by default), net of the body of the wall meeting the host there: a smaller sliver is a jamb set against the meeting wall, which `W_OPENING_AT_JUNCTION` reports alone. The message names the rooms on each side by label, with how much of the span each covers; the ids are in the hints. **Why:** a doorway joins exactly two spaces; when one side spans two rooms, `describe()`'s `between`, reachability and the circulation walk all rest on a reading the plan does not support. A connector at a wall junction usually also raises `W_OPENING_AT_JUNCTION`: that warning is about the wall in the opening, this one about which rooms it serves.",
    "Move the connector so each side lies in one room. The hints quote each direction with a checked position (each side in one of the rooms it touches now, no straddle, no room left unreachable, the junction nib and mullions kept), the two spaces it then opens between, and its source clause. Accept it only if the rooms it spans are one open space with no wall between them, so the doorway serves both. There is no machine-applicable fix.",
    "wall id=shell exterior thickness 200 { (0,0) (8000,0) (8000,5000) (0,5000) close }\nwall partition thickness 100 { (4000,0) (4000,5000) }\nroom at (0,0) size 4000x5000\nroom at (4000,0) size 4000x5000\ndoor on shell at 4000 width 900   # lint: its inner side spans both rooms",
    "wall id=shell exterior thickness 200 { (0,0) (8000,0) (8000,5000) (0,5000) close }\nwall partition thickness 100 { (4000,0) (4000,5000) }\nroom at (0,0) size 4000x5000\nroom at (4000,0) size 4000x5000\ndoor on shell at 2000 width 900   # fixed: its inner side is in one room\ndoor at (4000,2500) width 800 wall partition"
  )
});

// src/error-catalog/rooms.ts
var ROOMS_ENTRIES = defineEntries({
  E_ARC_RADIUS: e(
    "Arc radius too small for its chord.",
    "An `arc (x,y) radius R` edge asks for a circle of radius R through the previous vertex and this one, but R is less than half the straight-line distance between them (or is not positive) \u2014 no such circle exists.",
    "Raise the radius to at least half the chord (the message states the minimum), or move the endpoints closer together. `archlang fix` applies the minimum for you.",
    "wall exterior thickness 200 { (0,0) arc (10000,0) radius 3000 }   # error: needs R >= 5000",
    "wall exterior thickness 200 { (0,0) arc (10000,0) radius 5000 }   # fixed: R is half the 10000 mm chord"
  ),
  E_ROOM_ARC_RADIUS: e(
    "Room ring arc radius too small for its chord.",
    "An `arc (x,y) radius R` edge in a `room polygon` ring asks for a circle of radius R through the previous vertex and this one, but R is less than half the straight-line distance between them (or is not positive) \u2014 no such circle exists. The edge is kept straight, so the room still has a floor.",
    "Raise the radius to at least half the chord (the message states the minimum), or move the vertices closer together. `archlang fix` applies the minimum for you.",
    "room polygon (0,0) (4000,0) arc (4000,4000) radius 1000 cw (0,4000)   # error: needs R >= 2000",
    "room polygon (0,0) (4000,0) arc (4000,4000) radius 2000 cw (0,4000)   # fixed: R is half the 4000 mm chord"
  ),
  E_ROOM_ARC_SAG: e(
    "Room ring arc too large for the room's tests.",
    "A `room polygon` ring's arc edge is kept exact for its area, extent and drawing, and also as a ring of chords at most 7.5\xB0 apart (the absolute angles of a `room circle`'s 48-gon) that the grids, adjacency and containment tests read. Those tests allow a room 100 mm of slack, so a chord may stand at most 100 mm off its curve: radius 46,705 mm for an arc of 7.5\xB0 or more. This arc's chords stand further off, so the room's tests would read a floor that is not the drawn one. The edge is kept straight.",
    "Write a curve this large as straight edges, or with a smaller radius.",
    "room polygon (0,0) arc (100000,0) radius 60000 cw (100000,50000) (0,50000)   # error: its chords stand 128 mm off the curve",
    "room polygon (0,0) (50000,-26834) (100000,0) (100000,50000) (0,50000)   # fixed: the curve as straight edges"
  ),
  E_ROOM_RADIUS: e(
    "Circular room needs a positive radius.",
    "A `room circle at (cx,cy) radius R` has R of zero or less, so it encloses no floor \u2014 there is no area, no centroid and no containment test to compute.",
    "Give the room a positive radius in millimetres.",
    "room circle at (5000,5000) radius 0   # error: no floor",
    "room circle at (5000,5000) radius 2000   # fixed: a positive radius"
  ),
  E_ROOM_NOT_RECTANGLE: e(
    "A room-edge datum meets a circle, a slanted polygon, a polygon side of several runs or a polygon's centre; a `wall \u2026 between`/`wall \u2026 around` meets a polygon or circle room; or `walls from rooms` or a door or opening placed `between` two rooms meets a circle or a polygon with a slanted edge.",
    "Datums (`top`, `bottom`, `left`, `right`, `cx`, `cy`) are the four edges and the centre of a RECTANGULAR room. A rectilinear polygon (every edge horizontal or vertical) has edges too: `top`, `bottom`, `left` and `right` are the ring's run on its outermost line, one run or a refusal (the prongs of a U do not say which), and `cx`, `cy` are refused, since the middle of the outline may not be floor. The pairwise `wall \u2026 between`/`wall \u2026 around` derive their walls from a rectangle's edges. A circle or a slanted polygon has no such edges, and its bounding box is not its floor, so the compiler refuses instead of guessing (ADR 0028 \xA72, \xA74). `walls from rooms` and `door|opening \u2026 between` read the ring as well, so a rectilinear polygon is legal there; a circle, or a polygon with any other edge, shares no edge run, and is refused the same way (\xA73, \xA75). For a pairwise wall or a `between` the span points at the room's name.",
    "Write the coordinate as a number, or read a side the room has. For `walls from rooms`, leave the room out with `{ except <room> }` and draw its walls by hand, or make its edges horizontal and vertical; for a pairwise wall, type its points; for a door or opening, place it `on <wall> at \u2026` or `at (x,y)`.",
    "room id=T polygon (0,0) (6000,0) (3000,4000)\nwall interior thickness 100 { (T.left, 0) (T.left, 4000) }   # error: T has a slanted edge",
    "room id=T polygon (0,0) (6000,0) (3000,4000)\nwall interior thickness 100 { (3000, 0) (3000, 4000) }   # fixed: a number, not a datum the triangle lacks"
  ),
  E_ROOMS_NOT_TILING: e(
    "`walls from rooms`, or a `wall \u2026 around`, meets rooms that do not tile one connected floor.",
    "`walls from rooms` draws the exterior ring on the outline of the rooms' union and a partition on every shared edge, so the rooms must form one edge-connected floor: two rooms touching only at a corner, a union pinched at a single point, or a gap between rooms (a hole, or a corridor left as 'the leftover') has no single outline to wall. A hole is legal only when `outdoor` surfaces (a courtyard, which gets an inner ring) or a `void` (no wall) of the same plan or component cover it exactly. `wall \u2026 around [<rooms>]` draws the same outline as one wall, so the same rule holds, except that it refuses every hole: one wall is one ring, and a courtyard needs `walls from rooms`. The compiler refuses and names the rooms rather than guess where the missing floor is (ADR 0028 \xA73, \xA74, ADR 0005).",
    "Write the leftover floor as a room of its own (a corridor, a lobby), move the rooms so they meet edge to edge, or cover a courtyard exactly with an `outdoor` surface (under `walls from rooms`; round a hole, type the rings' points).",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (5000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100   # error: a and b do not touch\nwall exterior thickness 200 around [a b]   # error: the same, as one ring",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100   # fixed: a and b meet edge to edge\nwall exterior thickness 200 around [a b]   # fixed: the same, as one ring"
  ),
  E_ROOMS_OVERLAP: e(
    "`walls from rooms`, a `wall \u2026 between`/`wall \u2026 around`, or a door or opening `between` a polygon and a room, meets two rooms that overlap.",
    "Two rooms of the set share floor with positive area, so the edge between them is not one line and no partition (nor a `wall \u2026 between` the pair, nor one outline `around` them, nor a door on a polygon's edge) can be derived on it. A room listed twice in `around [ \u2026 ]` would overlap itself and is refused the same way, on the repeated name. The compiler refuses and names every overlapping pair rather than choose which room owns the shared floor (ADR 0028 \xA73, \xA74).",
    "Move or resize the rooms so they meet edge to edge; the shared edge becomes the partition. Name each room once.",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (3000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100   # error: a and b overlap by 1000 mm\nwall partition thickness 100 between a and b   # error: the same pair",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100   # fixed: a and b meet edge to edge\nwall partition thickness 100 between a and b   # fixed: the same pair"
  ),
  E_ROOM_POLY_DEGENERATE: e(
    "Polygon room has fewer than three effective vertices.",
    "After removing duplicate and straight-through (collinear) points, the ring encloses no area \u2014 so it has no floor, no centroid and no containment test.",
    "Give the room at least three vertices that actually turn a corner.",
    "room polygon (0,0) (4000,0) (8000,0)   # error: all three are collinear",
    "room polygon (0,0) (4000,0) (4000,3000)   # fixed: the third point turns a corner"
  ),
  E_ROOM_POLY_SELF_INTERSECT: e(
    "Polygon room intersects itself.",
    "Two of the ring's edges cross (or run along each other), so the polygon is not simple and which side is 'inside' is undefined \u2014 area, containment and adjacency would all be meaningless.",
    "Reorder the vertices so the ring is traced once around the room without crossing itself (a bow-tie usually means two vertices are swapped).",
    "room polygon (0,0) (4000,4000) (4000,0) (0,4000)   # error: bow-tie",
    "room polygon (0,0) (4000,0) (4000,4000) (0,4000)   # fixed: traced once around"
  ),
  E_ROOM_SIZE: e(
    "Room must have a positive size.",
    "A room's width or height evaluated to zero or a negative number.",
    "Give the room a positive `size W x H`.",
    "room at (0,0) size 0x4000   # error: width is 0",
    "room at (0,0) size 3000x4000   # fixed: a positive width"
  ),
  W_ROOM_OVERLAP: w(
    "Rooms overlap.",
    "Two room rectangles intersect. At most the first 200 overlapping pairs are listed; one final warning counts the rest (`\u2026and N more room pairs overlap`).",
    "Adjust positions/sizes if the overlap is unintended (it is allowed).",
    "room at (0,0) size 2000x2000\nroom at (1000,0) size 2000x2000   # warning",
    "room at (0,0) size 2000x2000\nroom at (3000,0) size 2000x2000   # fixed: apart"
  ),
  W_BEDROOM_NO_WINDOW: w(
    "Bedroom has no window.",
    "A room labelled as a bedroom has no window on its perimeter (natural light / egress).",
    "Add a `window` on an exterior wall of the room.",
    'room at (0,0) size 3000x4000 label "Bedroom"   # lint: no window',
    'wall id=w exterior thickness 200 { (0,0) (3000,0) (3000,4000) (0,4000) close }\nroom at (0,0) size 3000x4000 label "Bedroom"\nwindow on w at 1500 width 1200   # fixed: a window on its wall'
  ),
  W_ROOM_DISCONNECTED: w(
    "Room has no door \u2014 it can't be entered.",
    "No door lies on any of the room's walls, so there is no way into the room.",
    "Add a `door` on one of the room's walls.",
    "room id=r at (0,0) size 3000x3000   # lint: no door on its perimeter",
    "wall id=w exterior thickness 200 { (0,0) (3000,0) (3000,3000) (0,3000) close }\nroom id=r at (0,0) size 3000x3000\ndoor on w at 1500 width 900   # fixed: a door on its perimeter"
  ),
  W_ROOM_TOO_SMALL: w(
    "Room is implausibly small.",
    "A room's floor area is below the minimum for its use. A room is held to the generic minimum (default 4 m\xB2) unless every use it has (its `uses`, or its label when it has none) has a floor of its own: a WC 1.1 m\xB2 and a bathroom 2.0 m\xB2 (GB 50096-2011 5.4.2, read as advice), while a store, utility room, hall, circulation space or entry has no area floor at all (a passage is judged by its width, `W_PATH_TOO_NARROW`). A room with several uses takes the highest floor among them, and a room with no classified use keeps the generic minimum. The per-use floors are the `minRoomAreaByUseM2` ruleset setting, merged per use, so a profile or a caller can change one and keep the rest. A profile or caller that sets the generic minimum itself holds every room to at least it (`accessibility-advisory`: 5 m\xB2), since no researched accessible per-use floors exist yet. Under a residential-advisory profile (`cn-`, `uk-`, `us-residential-advisory`) the per-use floors are read on the room's net floor inside the walls, as their sources measure a room, and a bedroom whose bed makes it a double is held to the profile's double-bedroom floor.",
    "Increase its `size`, or merge it into an adjacent space.",
    'room at (0,0) size 1000x1000 label "Nook"     # lint: 1 m\xB2',
    'room at (0,0) size 2000x2000 label "Nook"     # fixed: 4 m\xB2'
  ),
  W_ROOM_NOT_ENCLOSED: w(
    "Bathroom is not fully enclosed.",
    "A run of this bathroom/WC's perimeter is not backed by a wall, so it is open to the adjacent space \u2014 a privacy problem for a wet room (a partition that stops short is the usual cause).",
    "Extend the partition so the room's perimeter is walled on all sides (a door/window in the wall is fine \u2014 only a missing wall counts).",
    "wall partition thickness 100 { (4000,0) (4000,4000) }   # lint: stops short, bath left open"
  ),
  W_ROOM_NO_FIXTURE: w(
    "Bathroom or kitchen has no fixtures.",
    "A room labelled as a bathroom or kitchen contains no plumbing/kitchen fixture (WC, basin, shower, sink, counter\u2026), so it is drawn as an empty box.",
    "Place a fixture inside the room; the categories are built in, so nothing needs importing. A bathroom or WC takes a `wc`, `basin`, `shower` or `bathtub` (e.g. `furniture wc in bath anchor top flush size 400x700`); a kitchen takes a `kitchen_sink`, `counter`, `stove` or `fridge` (e.g. `furniture kitchen_sink in kitchen anchor top flush size 800x600`). A bare `sink` counts for either. A `circle` or slanted `polygon` room cannot take `anchor`: place the piece `at (x,y)` with `in <roomId>` instead. The hint quotes the pieces that make the room what it is, checked together: a `bathtub` or `shower` for a bathroom, a `wc` for a WC, a sink and a hob for a kitchen, and the defining piece of any other use the room has. One fixture alone would leave a furnished room still missing its defining piece, which `W_ROOM_MISSING_DEFINING` reports.",
    'room at (4000,4000) size 3000x2000 label "Bath"   # lint: no fixtures inside',
    'wall id=w interior thickness 100 { (4000,4000) (7000,4000) }\nroom at (4000,4000) size 3000x2000 label "Bath"\nfurniture bathtub against wall w side left size 1700x700   # fixed: a fixture inside'
  ),
  W_ALIAS_MATCH: w(
    "A room's use was inferred from an indirect alias, not stated.",
    "A room has no authored `uses`, and its function was guessed from its label (or, when it has no label, from its id) via a non-canonical alias (an indirect term like `powder` \u2192 WC, `foyer` \u2192 entry) rather than a direct word (`wc`, `entrance`). A room with no label is named in the message by where it stands, never by its id; the id and the term taken from it are in the hint. The guess is reasonable but the intent is implicit, so a reader (or agent) cannot tell the classification was assumed.",
    "Add an explicit `uses \u2026` to the room stating the inferred function \u2014 the machine-applicable fix inserts it for you. This pins the classification without changing the room's `describe()` type.",
    'room at (0,0) size 2000x1500 label "Powder"   # warning: WC inferred from the alias "powder"; add `uses wc`',
    'room at (0,0) size 2000x1500 label "Powder" uses wc   # fixed: the use stated'
  ),
  W_ROOM_NOT_EQUATOR_FACING: w(
    "A habitable room has windows, but none faces the equator side.",
    "The plan declares `site`, so the equator-facing side is known (`S` in the northern hemisphere, `N` in the southern), and a habitable room \u2014 a bedroom, living or dining space \u2014 has at least one window with none of them on that aspect. **This is a drafting heuristic, not a measured daylight outcome:** it says the room's windows do not face the equator, and nothing more. A south window in Reykjav\xEDk and one in Singapore are not the same daylight, and this rule does not distinguish them (there is no sun model, latitude or date anywhere in ArchLang). The rule cannot fire at all in a plan with no `site`, and a room with NO window is `W_BEDROOM_NO_WINDOW`'s report, not this one.",
    "Move a window onto the room's equator-facing facade, or accept the aspect \u2014 an urban plot often has no equator-facing wall to spare. There is deliberately NO machine fix: the remedy is a geometric decision (which facade, which wall, what else it displaces) and the compiler does not make those (ADR 0005).",
    'site { street north }   # equator side is S\nroom id=liv at (0,0) size 4000x3000 label "Living"\nwindow on north_wall at 50% width 1200   # warning: the only window faces N'
  ),
  W_GARAGE_TOO_NARROW: w(
    "A garage is too narrow, or too shallow, to park in.",
    'A room classified as a garage (an authored `uses garage`, or a label the use vocabulary reads as one \u2014 "Garage", or the aliases "carport" / "parking") measures less across its short side than the cars in it need: 2700 mm of clear width per bay, which is a body plus the room to open a door on each side. A garage with no `car` fixture drawn is measured against ONE bay \u2014 a room you could not park in does not become sound by having no car in it \u2014 and `bicycle`/`motorcycle` do not count toward the bay total. The warning states the width required, the width the room actually has, and the shortfall. **The rule declines a POLYGON room** rather than measuring its bounding box: a box\'s short side is not a concave floor\'s clear width, and a measurement taken from a shape\'s box instead of the shape is a defect class this compiler has shipped before. **A second finding judges its DEPTH** (plan-soundness PS2.70): a rectangular garage measures less, between the inner faces of the walls on the edge holding its vehicle door and the edge opposite, than `garageDepthMm` along the line of its `door garage`: 5000 mm by default, the length of a parking bay or a car port (Buckinghamshire parking guidance 2022, Table 9; Monmouthshire SPG Domestic Garages 2013 \xB621), and 6000 mm under `uk-residential-advisory`, the clear internal length of a garage (Monmouthshire \xB612 and \xB625, citing Manual for Streets; Buckinghamshire Table 11). The depth asked is the same whatever the bay count. A garage with several vehicle doors is measured along the deepest axis; one with no `door garage` is not measured and files a `no-vehicle-door` coverage skip. Set `garageDepthMm: null` to turn the depth finding off. It is advisory and has no machine fix: widening or lengthening a room moves every wall and opening around it, which is a geometric decision the compiler does not make (ADR 0005).',
    "Widen the room, or lengthen it along the line of its vehicle door, to the figure the warning quotes, park fewer cars in it, or drop the `uses garage` tag if the room is not one (a store that happens to be called a garage classifies as one from its label alone \u2014 an explicit `uses storage` overrides that).",
    'room id=g at (0,0) size 2500x6000 label "Garage" uses garage\nfurniture car at (300,300) size 1800x4600 in g   # lint: 2500 mm across, one bay wants 2700',
    'room id=g at (0,0) size 3000x6000 label "Garage" uses garage\nfurniture car at (300,300) size 1800x4600 in g   # fixed: 3000 mm across'
  ),
  W_GARAGE_OPENING_UNDERSIZED: w(
    "A garage's vehicle door is too narrow to drive a car through.",
    "A rectangular room classified as a garage has a `door garage` on its perimeter too narrow for the cars drawn in it. One car, or none drawn (measured as one), wants a vehicle door at least 2400 mm wide; two or more cars want one door at least 4200 mm wide, or two doors each at least 2400 mm (a door per bay). The cars are counted as `W_GARAGE_TOO_NARROW` counts its bays (`car` fixtures only). **The figures are common practice for a sectional or roller door, not a published standard:** no citable code source for them was found, and the rule does not pretend to one. It judges the OPENING only; the room's width, which already budgets the room to open a car door on each side of every bay, stays `W_GARAGE_TOO_NARROW`'s, and this adds no second clearance. A garage with no `door garage` on its perimeter, and a polygon or circle garage, is not judged. It is advisory and has no machine fix: widening a door moves what stands beside it in the wall, a geometric decision the compiler does not make (ADR 0005).",
    "Widen the vehicle door to the figure the warning quotes, add a second vehicle door for a double garage, park fewer cars in the room, or drop the `uses garage` tag if the room is not one.",
    'wall id=shell exterior thickness 200 { (0,0) (6400,0) (6400,3800) (0,3800) close }\nroom id=g at (0,0) size 6400x3800 label "Garage" uses garage\ndoor id=d garage at (0,1900) width 2000 wall shell   # lint: 2000 mm wide, one car wants 2400',
    'wall id=shell exterior thickness 200 { (0,0) (6400,0) (6400,3800) (0,3800) close }\nroom id=g at (0,0) size 6400x3800 label "Garage" uses garage\ndoor id=d garage at (0,1900) width 2400 wall shell   # fixed: 2400 mm for one car'
  ),
  W_ROOM_TOO_NARROW: w(
    "A room is narrower than its profile asks of its use.",
    "Raised only under a residential-advisory lint profile (`cn-`, `uk-`, `us-residential-advisory`); the default ruleset asks no room a width. A rectangular room's short side, measured CLEAR between the inner faces of the walls along it (the drawn edge where no wall backs it), is under the least width the profile gives: for a use (a bedroom 1800 mm under `cn` or 2150 mm under `uk`, a habitable room 2134 mm and a hall 914 mm under `us`), for a double bedroom (2550 mm under `uk`; one double bedroom of a home 2750 mm, held on the widest when none is that wide), or for a passage by the rooms it opens onto (under `cn`: 1200 mm for the entry passage, 1000 mm to a bedroom or living room, 900 mm to a kitchen, bathroom, WC or store). A bedroom is a double from its bed, never its label: a `double_bed`, a `bed` wider than 1200 mm, or two beds; a bedroom with no bed files a `no-bed` coverage skip. A polygon or circle room is not measured (`non-rectangular-room`). The figures are read from the sources each profile cites, as advice, never as compliance (ADR 0005).",
    "Widen the room until the quoted width stands clear between the walls' inner faces; the drawn size runs to the wall centrelines, so add half of each wall's thickness.",
    'room id=b at (0,0) size 2100x4000 label "Bedroom" uses bedroom   # lint --profile uk-residential-advisory: 2100 mm, under the 2150 mm a bedroom is asked',
    'room id=b at (0,0) size 2200x4000 label "Bedroom" uses bedroom   # lint --profile uk-residential-advisory: fixed: 2200 mm'
  ),
  W_HABITABLE_NO_WINDOW: w(
    "A living room, dining room or kitchen has no window.",
    'A room whose use is `living`, `dining` or `kitchen` (its `uses`, or its label when it has none: "Living", "Living Room" and "Kitchen / Living" all classify) has no window on any of its walls. A room people live in needs daylight. The window test is the one `W_BEDROOM_NO_WINDOW` uses, a window centred on the room\'s own perimeter, which is also how `describe().windows[].room` attributes a window, so lint and describe agree. A window on a curved wall edge is on no room\'s straight edge, so it is attributed from the shape instead: to the room whose floor lies one wall thickness behind it, or, for a bay drawn outside a room that stops at the curve\'s chord, to the room the chord bounds when no wall closes the bay off. Where neither finds a room, describe reports its `room` as null, and a room bounded by a curved wall edge that carries such a window is skipped rather than reported, because whether that window lights it is not known. A bedroom is never reported by this code (that is `W_BEDROOM_NO_WINDOW`), and a bath, WC, hall or room with no classified use is never asked. A room whose only such use is `kitchen` is asked only on a plan that reads as a dwelling: on one that reads as non-residential (a caf\xE9, restaurant or clinic label; or, with no bedroom or living room, a room whose use is `office` or a shop, lobby, reception, waiting or meeting label) an office kitchenette has no daylight duty, so it is declared to the lint coverage report (`non-dwelling`) instead; the `residential-basic` profile asks it on every plan. The hint names the `exterior` walls that run along an outside edge of the room (one with no room beyond it), or says that none does.',
    "Add a `window` on an exterior wall of the room; the hint names those walls. Accept the warning if the room is lit in a way the plan cannot draw, such as a roof light or a light well. There is no machine fix: where a window goes on a facade is a design decision.",
    'room id=liv at (0,0) size 4000x4000 label "Living"   # lint: no window on its walls',
    'wall id=w exterior thickness 200 { (0,0) (4000,0) (4000,4000) (0,4000) close }\nroom id=liv at (0,0) size 4000x4000 label "Living"\nwindow on w at 2000 width 1500   # fixed: a window on its wall'
  ),
  W_ROOM_MISSING_DEFINING: w(
    "A furnished room is missing the piece that defines it.",
    "The room holds at least one piece of furniture, so it has been furnished, but not the piece its use is defined by: a bedroom with no bed, a bathroom with no bathtub or shower, a WC with no WC, a kitchen with no sink, no hob or no worktop (a `counter`), a dining room with no dining table. A bathroom that holds a `wc` also needs a `basin` to wash hands at, in the room or in a room a door or opening joins it to directly that is not a kitchen (England's Approved Document G, G4); a WC room is defined by its WC alone. The defining pieces are read from the furnish table `finish` furnishes from (`FURNISH_TABLE`), so `finish` never writes a room this rule reports. A piece counts when its footprint centre is on the room's floor (its polygon when it has one), and a piece does the job of its own family and of the one the catalogue says it serves (a `double_bed` is a bed, a `table` is a dining table, a `hob` is a stove), and an `island` does the job of the fitting its symbol draws: a hob when it is 1.8 times as long as it is deep or more (in the frame its symbol is drawn in), else a sink. An EMPTY room is never reported (an empty bathroom or kitchen is `W_ROOM_NO_FIXTURE`'s report), living rooms and studies are not checked (no single piece defines them), and a room with no classified use is skipped.",
    "Add the missing piece; the hint quotes statements checked together, clear of the room's walls, doors and furniture, when they fit. If the room is not what its use says, change its `uses`. There is no machine fix: where the piece goes is a design decision.",
    'room id=r_bed at (0,0) size 4000x4000 label "Bedroom 2" uses bedroom\nfurniture wardrobe in r_bed anchor top flush size 1800x600   # lint: furnished, but no bed',
    'room id=r_bed at (0,0) size 4000x4000 label "Bedroom 2" uses bedroom\nfurniture wardrobe in r_bed anchor top flush size 1800x600\nfurniture bed in r_bed anchor bottom flush size 1500x2000   # fixed: the bed'
  ),
  W_LABEL_PIECE_MISSING: w(
    "A room's label names a piece the room does not hold.",
    'The label contains the name of a catalogued piece (a family name or an alias, such as "desk" in "Desk Nook" or "piano" in "Piano Room"), and no piece in the room stands for it: one of that family, one that does its job (a `reception_desk` does a desk\'s), or a more specific piece named after it (a `tv_unit` for a TV, a `bike_rack` for a bike, a `dining_table` for a table). Words match whole, never inside another word ("Bedroom" names no bed), in any case, a word of several words ("coffee table") only as consecutive words, and a regular plural counts ("Lockers Area"). Three kinds of word name the room itself, not a piece in it, and are never read. One is a word the use vocabulary reads as the room\'s own name: `wc`, `toilet`, `bath`, `shower`, `bed`, `wardrobe`, `closet`, `plant`, `car`, `boiler`, `pantry` and `larder` ("Bed 2" is a bedroom, "Plant Room" a plant room). Another is a word of a family the catalogue marks a place, the planting, the ground and the garden\'s buildings ("Palm Court", "Rock Garden", "Pool House", "Pavilion"). The third is the label\'s head noun, its last word, numbers aside: "Desk Nook" is a nook that holds a desk, but "Desk 2" and "Serving Counter" name the room as the thing it is. Each name a `/` separates has its own head ("Counter / servery"), unless the last name has words before its head, which the others then share ("Washer / Dryer Closet" reads both). The words after `with` and inside parentheses are pieces, each noun phrase naming the piece its last word ends ("Lounge with Piano", "Utility (Washer)"; "Room with Swing Door" names a door, not a swing). A piece the label negates is not read: after `no`, `without`, `ex` or `future`, or before `free` or `removed` ("Bedroom (no TV)", "Store (ex-Piano Room)", "Bedroom (TV-free)"). A piece counts when its footprint centre is on the room\'s floor, on the room\'s own storey. A room with no label is not read. A piece `W_ROOM_MISSING_DEFINING` reports (none of its words held: a shower stands for a bath, not for a "Tub Bath"\'s tub) is left to it, and so is one `W_ROOM_NO_FIXTURE`\'s hint already places in the room it reports.',
    "Add the piece; the hint quotes statements checked together, clear of the room's walls, doors and furniture, when they fit. If the room is not meant to hold it, change the label. There is no machine fix: where the piece goes is a design decision.",
    'room id=r_nook at (0,0) size 2500x4000 label "Desk Nook"   # lint: no desk in the room',
    'room id=r_nook at (0,0) size 2500x4000 label "Desk Nook"\nfurniture desk in r_nook anchor top flush size 1200x600   # fixed: the desk the name promises'
  ),
  W_TABLE_NO_SEAT: w(
    "A dining table stands in a home's day room with no seat lint counts for it.",
    'A piece that does a dining table\'s job (the catalogue\'s `serves: "dining_table"`: a bare `table`) stands in a room of a home with a day use (living, dining or kitchen; a studio\'s `uses living bedroom` counts, a bedroom-only room never does) whose floor holds no chair, office chair, outdoor chair, stool or bench, so there is nowhere to sit at it. A sofa or an armchair is a lounge seat and does not count. A piece is in a room when its footprint centre is on the room\'s floor, on the room\'s own storey; a table in no room is not read. A label decides only one thing: a table whose label has a dining word (dining, dinner, dine, eat or breakfast, as a whole word) is read whatever else it says; otherwise one whose label names another piece (the whole words desk, island, nightstand, bedside, dressing, console or coffee, or the phrases side table, end table, TV table or TV stand) is not read, and "side" or "TV" alone names nothing. A `dining_table` is never reported: its symbol draws its chairs inside its own footprint. A `coffee_table`, `side_table`, `desk` or `meeting_table` is not a dining table. No distance is measured: a seat anywhere in the room seats the table. Declared, not judged: a table it does not report in a room with no classified use (`no-uses` in the lint coverage), and every table of a plan that reads as non-residential (`non-dwelling`; the `residential-basic` profile judges such a plan as a home).',
    "Add a chair (or a stool or bench) beside the table, its front toward it, or draw the table as a `dining_table`, whose symbol includes its chairs (its size is then the table and the chairs together). There is no machine fix: where a seat goes is a design decision.",
    'room id=r_din at (0,0) size 4000x3500 label "Dining"\nfurniture table in r_din centered size 1400x900   # lint: a table and no seat',
    'room id=r_din at (0,0) size 4000x3500 label "Dining"\nfurniture table in r_din centered size 1400x900\nfurniture chair at (1775,800) size 450x450 in r_din   # fixed: a chair north of the table, facing it'
  )
});

// src/error-catalog/site.ts
var SITE_ENTRIES = defineEntries({
  E_SITE_DUP: e(
    "Two `site` blocks in one plan.",
    "A plan declares `site` more than once. `axes` merges when repeated because two axis lists *append*; two `street` values **contradict**, and silently keeping the last one would hide an authoring mistake in the very statement whose job is to be the single source of orientation.",
    "Delete one of the blocks, or merge their fields into a single `site { \u2026 }`. The first block is the one that takes effect.",
    'plan "H" {\n  units mm\n  site { street south }\n  site { street north }   # error: site already declared\n}',
    'plan "H" {\n  units mm\n  site { street south }   # fixed: one site\n}'
  ),
  E_SITE_NO_STREET: e(
    "A `site` block declares nothing.",
    "A `site` writes at least one of `street`, `hemisphere`, `boundary` and `ground` (RM-D144): an empty block says nothing, and refusing beats defaulting \u2014 there is no direction a building's frontage faces by default. Any one field is enough. Without a `street`, `describe --json` has no `site` (no direction name; a `boundary`'s lot facts are `lot`); a `hemisphere` still orients the plan for `W_ROOM_NOT_EQUATOR_FACING`, and with neither a `street` nor a `hemisphere` no orientation rule runs.",
    "Write the field the site is for inside the block: `street north`, `south`, `east` or `west` (the direction names), a `hemisphere`, a `boundary` or a `ground`; or delete the empty block.",
    'plan "H" {\n  units mm\n  site { }   # error: the block declares nothing\n}',
    'plan "H" {\n  units mm\n  site { street south }   # fixed: the street named\n}'
  ),
  E_GROUND_RANGE: e(
    "A site's `ground` level is more than 100 m from the datum.",
    "`site { \u2026 ground <mm> }` is one constant outdoor ground level, in millimetres relative to the datum storey's finished floor (up is positive). A value beyond \xB1100 m is no ground a floor plan's building stands on, and is almost always a level written in the wrong unit. Like any error, it stops the compile until the clause is fixed.",
    "Write the ground level in millimetres relative to the datum storey's floor (`ground -450` is 450 mm below \xB10).",
    "site { street south ground -450000 }   # error: 450 m below the datum",
    "site { street south ground -450 }   # fixed: 450 mm below the datum"
  ),
  E_OUTDOOR_SIZE: e(
    "An outdoor surface must have a positive size.",
    "An `outdoor \u2026 at (x,y) size WxH` statement's width or height evaluated to zero or a negative number, so there is no ground to draw, hatch or measure.",
    "Give it a positive `size W x H` \u2014 the surface's extent in plan. For a shape that is not a rectangle, use the `polygon` spelling instead.",
    "outdoor lawn at (0,0) size 0x4000   # error: zero width",
    "outdoor lawn at (0,0) size 4000x4000   # fixed: a positive width"
  ),
  E_OUTDOOR_POLY_DEGENERATE: e(
    "An outdoor ring is degenerate, or a balcony was given one.",
    "Either an `outdoor \u2026 polygon \u2026` ring has fewer than 3 effective vertices once duplicate and collinear points are removed (so it encloses no area), or the ring was written on a `balcony`, which is rectangle-only: a balcony's railing is derived per EDGE \u2014 top, bottom, left, right \u2014 and a ring has no such edges.",
    "Give the ring at least 3 corners that are not all on one line. For a balcony, use `at (x,y) size WxH`; a polygonal balcony is deferred by name, not supported.",
    "outdoor paving polygon (0,0) (1000,0) (2000,0)   # error: all three are collinear",
    "outdoor paving polygon (0,0) (1000,0) (2000,1000)   # fixed: the third point turns a corner"
  ),
  E_OUTDOOR_POLY_SELF_INTERSECT: e(
    "An outdoor ring crosses itself.",
    "The vertices of an `outdoor \u2026 polygon \u2026` describe a ring whose edges intersect (a bow-tie), so it encloses no single area \u2014 there is no unambiguous surface to hatch or to measure. Usually two vertices in the wrong order.",
    "Reorder the vertices so the ring is a simple polygon, walking the outline once without crossing back over itself.",
    "outdoor deck polygon (0,0) (4000,4000) (4000,0) (0,4000)   # error: a bow-tie",
    "outdoor deck polygon (0,0) (4000,0) (4000,4000) (0,4000)   # fixed: traced once around"
  ),
  E_OUTDOOR_RAIL: e(
    "A `rail` clause on something that is not a balcony, or an unknown edge word.",
    "`rail` names which edges carry a railing, and only a `balcony` has one. Written on any other ground surface it has no meaning \u2014 and a clause with no meaning is refused rather than silently dropped, so a plan never draws differently from what it says. The same code covers an edge word outside `top|bottom|left|right|all|none`.",
    "Delete the clause, or make the surface an `outdoor balcony`. For an unknown word, use one of the six edge words.",
    "outdoor deck at (0,0) size 3000x2000 rail all   # error: a deck has no railing",
    "outdoor deck at (0,0) size 3000x2000   # fixed: the clause deleted"
  ),
  E_FENCE_CURVED: e(
    "A fence cannot have a curved (`arc`) edge.",
    "An `arc \u2026 radius \u2026` clause appeared inside a `fence { \u2026 }` body. The post pitch, the panel offset and the reported `length_mm` are all measured along a STRAIGHT run, so a faceted curve would silently measure the facets rather than the arc \u2014 this release refuses rather than approximating (the same decision `roof` makes with `E_ROOF_CURVED`).",
    "Approximate the curve with short straight runs, which is what a fence built on a curve actually is.",
    "fence picket { (0,0) arc (3000,3000) radius 3000 }   # error: curved edge",
    "fence picket { (0,0) (1000,300) (2000,1000) (2700,2000) (3000,3000) }   # fixed: short straight runs"
  ),
  E_SITE_BOUNDARY_DEGENERATE: e(
    "The site `boundary` encloses no lot.",
    "A `site { boundary \u2026 }` ring has fewer than 3 effective vertices once duplicate and collinear points are removed, so there is no lot to draw a property line round or to report an area for.",
    "Give the boundary at least 3 corners that are not all on one line.",
    "site { street north\n  boundary (0,0) (10000,0) }   # error: two points is not a lot"
  ),
  E_SITE_BOUNDARY_SELF_INTERSECT: e(
    "The site `boundary` crosses itself.",
    "The vertices of a `site { boundary \u2026 }` describe a ring whose edges intersect, so it encloses no single lot and `describe --json`'s `site.lot_area_m2` would have no honest value. Usually two vertices in the wrong order.",
    "Reorder the vertices so the boundary walks the lot line once without crossing back over itself.",
    "site { street north\n  boundary (0,0) (10000,10000) (10000,0) (0,10000) }   # error: a bow-tie",
    "site { street north\n  boundary (0,0) (10000,0) (10000,10000) (0,10000) }   # fixed: traced once around"
  ),
  W_OUTDOOR_OVERLAPS_ROOM: w(
    "A ground surface is laid over a room's floor.",
    "An `outdoor` surface's extent overlaps the floor of a room by more than a shared edge. Almost always a coordinate slip \u2014 a terrace written from the wrong corner, or a lawn given the building's own extent. It matters because ground and floor are reported in SEPARATE totals (`totals.outdoor_area_m2` and `totals.floor_area_m2`), so the overlapping piece is counted twice by anything that adds them for a plot figure. A surface that merely touches a room along its edge \u2014 a patio flush against the house \u2014 does NOT trip this.",
    "Move or resize the surface so it sits outside the building's rooms. If the overlap is deliberate (a covered terrace drawn under a room), the two are genuinely different things and one of them is the wrong element.",
    'room id=liv at (0,0) size 5000x4000 label "Living"\noutdoor paving at (1000,1000) size 3000x2000   # warning: on the living-room floor',
    'room id=liv at (0,0) size 5000x4000 label "Living"\noutdoor paving at (0,4000) size 5000x2000   # fixed: beside the floor'
  ),
  W_BALCONY_NO_DOOR: w(
    "A balcony with no way onto it.",
    "An `outdoor balcony` has no `door` and no way through a `window` within one wall thickness of any of its edges, so the drawing shows a slab that cannot be reached. A window counts as well as a door, because a full-height window is a normal way onto a balcony: `sill 0` counts, and so does a window with no `sill` clause, whose 900 mm is only the default. A window whose authored `sill` is above 0 stops above the floor and does not count; the message then gives the sill. A `fixed` or `tilt` window does not count whatever its sill: nobody walks through it.",
    "Add a door (or a full-height window) on the wall the balcony hangs off \u2014 the usual fix \u2014 or move the balcony to the facade that already has one.",
    "outdoor balcony at (2000,7200) size 4000x1600   # warning: no opening within reach",
    "wall id=w exterior thickness 200 { (0,0) (8000,0) (8000,7200) (0,7200) close }\ndoor at (4000,7200) width 900 wall w\noutdoor balcony at (2000,7200) size 4000x1600   # fixed: a door opens onto it"
  )
});

// src/error-catalog/vertical.ts
var VERTICAL_ENTRIES = defineEntries({
  E_VERT_SIZE: e(
    "Vertical circulation must have a positive size.",
    "A `stair`, `elevator` or `escalator` footprint's width or height evaluated to zero or a negative number, so there is no run to draw.",
    "Give it a positive `size W x H` \u2014 the footprint the run occupies on this storey.",
    "stair id=s at (0,0) size 900x0 dir up   # error: zero depth",
    "stair id=s at (0,0) size 900x2600 dir up   # fixed: a positive depth"
  ),
  E_STAIR_WIDTH: e(
    "Stair flight `width` is outside the footprint.",
    "A `stair`'s optional `width` is the FLIGHT width measured across the run, so it has to be positive and no wider than the footprint's cross-axis extent (the short side \u2014 the flight always runs along the long one). This value is not.",
    "Drop `width` to fill the footprint, or give a value between 0 and the footprint's short side.",
    "stair id=s at (0,0) size 900x2600 dir up width 1200   # error: cross extent is 900",
    "stair id=s at (0,0) size 900x2600 dir up width 900   # fixed: within the cross extent"
  ),
  E_STAIR_PIECES: e(
    "A stair's flights and landings do not make one stair.",
    "The block form of `stair` is one stair of authored rectangles in climbing order. It alternates `flight` and `landing`, starts and ends on a flight, has at least two flights and needs `width`, the flight width. Each piece touches the next along an edge that holds the whole flight, no two pieces overlap, and a flight between two landings leaves by the edge opposite the one it is entered by, because a flight is straight. A flight's direction comes from what it touches, never from its long side. A landing with `winders` is refused unless the count is a whole number from 2 to 8, the landing is exactly `width` \xD7 `width`, and it turns a quarter (entered and left across two adjacent sides); `winders` on a flight is a parse error.",
    "Check the order of the pieces and that each one ends exactly where the next begins. A landing may be wider or longer than the flights it joins.",
    "stair id=s dir up width 1000 { flight at (0,1000) size 1000x1000 flight at (0,0) size 1000x1000 }   # error: two flights with no landing between",
    "stair id=s dir up width 1000 { flight at (0,2000) size 1000x1000 landing at (0,1000) size 1000x1000 flight at (0,0) size 1000x1000 }   # fixed: a landing between"
  ),
  E_RUN_TOO_LONG: e(
    "A stair or escalator run is longer than any run the plan draws.",
    "A `stair` or `escalator` is drawn with one tread line (or chevron) per 280 mm going along its footprint's long side, and at most 1,100 of them: a run longer than about 308 m \u2014 past the longest built escalator and moving walkway \u2014 would be drawn as tens of thousands of lines, so it is refused instead of drawn thinned. It holds at any size, inside the modelling range or not. Usually a size in the wrong unit (`size 2000x1200` meant, `size 2000000x1200` written).",
    "Check the footprint's long side; a real run is a few metres. Model a long concourse as a `room` with several runs in it.",
    "escalator id=e at (0,0) size 400000x1200 dir up   # error: a 400 m run",
    "escalator id=e at (0,0) size 12000x1200 dir up   # fixed: a 12 m run"
  ),
  E_VOID_SIZE: e(
    "A floor void must have a positive size.",
    "A `void`'s width or height evaluated to zero or a negative number, so there is no opening in the floor plate to draw or to route circulation around.",
    "Give it a positive `size W x H` \u2014 the hole's extent in plan.",
    "void id=well at (2000,1000) size 0x3000   # error: zero width",
    "void id=well at (2000,1000) size 1000x3000   # fixed: a positive width"
  ),
  E_VOID_POLY: e(
    "A `void \u2026 polygon` ring must run only horizontally and vertically, without crossing itself.",
    "A void's ring is cut into the rectangles it is made of, because the walking grid, the stair and furniture checks and `finish` read a hole as rectangles. A ring with a slanted edge, one that crosses itself, or one with fewer than four effective vertices (after duplicate and straight-through points are removed) has no such cut, so it is refused rather than read as its bounding box.",
    "Write the ring with horizontal and vertical edges only (an L, a U, a notch), each corner once, or split a slanted hole into rectangle `void`s.",
    "void id=well polygon (0,0) (3000,0) (2000,2000) (0,2000)   # error: a slanted edge",
    "void id=well polygon (0,0) (3000,0) (3000,2000) (0,2000)   # fixed: horizontal and vertical edges"
  ),
  E_VOID_RAIL: e(
    "A void's `rail` clause names an edge the void does not have.",
    "A rectangle `void` names its railed edges by side (`top|bottom|left|right`, or `all`/`none`); a `polygon` void numbers them, edge n running from point n to point n+1, counted from 0 like a wall's `segment <n>`. A side word on a ring (an L has two edges facing the same way), a number on a rectangle, or a number that is not one of the ring's edges is refused rather than guessed.",
    "On a rectangle write side words; on a ring write `all`, `none` or edge numbers from 0 to one less than its point count.",
    "void id=well polygon (0,0) (3000,0) (3000,1000) (1000,1000) (1000,3000) (0,3000) rail 6   # error: edges are 0 to 5",
    "void id=well polygon (0,0) (3000,0) (3000,1000) (1000,1000) (1000,3000) (0,3000) rail 5   # fixed: edges are 0 to 5"
  ),
  E_LEVEL_DUP: e(
    "Two `level` blocks declare the same storey number.",
    "Level numbers identify the storeys of one building, so each may be declared once; two `level 1` blocks would produce two pages both claiming to be level 1.",
    "Renumber one of them, or merge the two bodies into a single `level` block.",
    "level 1 { room at (0,0) size 3000x3000 }\nlevel 1 { room at (0,0) size 3000x3000 }   # error: level 1 twice",
    "level 1 { room at (0,0) size 3000x3000 }\nlevel 2 { room at (0,0) size 3000x3000 }   # fixed: each level once"
  ),
  E_LEVEL_MIX: e(
    "A drawable statement sits beside `level` blocks.",
    "A plan is either single-storey (no `level` block) or entirely made of them: anything that draws belongs to exactly one storey, so a room/wall/door/`for`/`strip`/component call at plan level next to a `level` block has no storey to belong to.",
    LEVEL_MIX_FIX,
    'plan "H" {\n  room at (0,0) size 3000x3000   # error: move it into a level\n  level 1 { wall exterior thickness 200 { (0,0) (3000,0) close } }\n}',
    'plan "H" {\n  level 1 {\n    room at (0,0) size 3000x3000   # fixed: inside the level\n    wall exterior thickness 200 { (0,0) (3000,0) close }\n  }\n}'
  ),
  E_LEVEL_NEST: e(
    "`level` used inside a block or component.",
    "A `level` block is a plan-level statement: it partitions the whole plan into storeys, so it cannot be nested inside another `level`, a `for`/`if`/`while` body, a `strip`, or a component definition.",
    "Move the `level` block out to the plan body. To draw the same content on several storeys, put it in a `component` and call it from each level.",
    "component c() { level 1 { } }   # error: only allowed at plan level",
    "component c() { }\nlevel 1 { }   # fixed: at plan level"
  ),
  W_SWING_OVER_STAIR: w(
    "A door's swing sweeps a stair or the landing at its end.",
    "A hinged door's quarter-disc (the one the drawing shows) overlaps a `stair`'s footprint, or the landing a flight is stepped off onto at its head, or, at its foot, the 400 mm Approved Document K (2013) 1.24 and Diagram 1.8 ask a dwelling's door to leave clear across the flight's width (in a building other than a dwelling, 1.23b, the whole foot landing). A person stepping off the flight walks into the leaf, or the leaf strikes someone on the treads. The landing is the square beyond the end as wide as the flight and as deep as it is wide (AD K 1.20; at least 1200 mm long outside a dwelling, 1.23a). On a storey where the flight goes `up` its foot is here; where it comes `down`, its head; a storey a flight from below arrives on and continues up from owes both. On a storey the flight rises from, only the part of the footprint lower than the door's head counts (the treads climb the storey height over the run, so a leaf swings under the high end); that height is the storey's `height`, or 3000 mm when the plan authors none, a default that can only quiet the rule. A block stair rises over its flights alone, its landings level, and its pieces are read one by one, so the floor it wraps round is floor. A touch is not an overlap.",
    "Open the door to the other side of its wall (flip its `swing`) or hang it on the other jamb (flip its `hinge`); the hint says when either clears the stair. Otherwise move the door or the stair, or use a `sliding` or `pocket` door, which sweeps nothing. There is no machine-applicable fix: which way a door opens is a design decision.",
    'wall id=w partition thickness 100 { (0,2600) (8000,2600) }\nroom id=land at (0,2600) size 8000x1900 label "Landing"\ndoor id=d at (4900,2600) width 700 wall w hinge near start swing into land   # lint: its leaf sweeps the top of the flight\nstair id=s at (4900,2700) size 2200x1000 dir down',
    'wall id=w partition thickness 100 { (0,2600) (8000,2600) }\nroom id=land at (0,2600) size 8000x1900 label "Landing"\ndoor id=d at (1000,2600) width 700 wall w hinge near start swing into land   # fixed: clear of the flight\nstair id=s at (4900,2700) size 2200x1000 dir down'
  ),
  W_STAIR_NO_LANDING: w(
    "A flight has no landing at its foot or head, or a landing between two flights is too short.",
    "Beyond the end a flight is entered from on this storey (its foot where it goes `up`, its head where it comes `down`, and the head of a flight from below that continues upward), a wall stands, a `void` opens (at a foot), or the floor ends, nearer than the landing the flight needs: as long as the flight is wide (Approved Document K (2013) 1.20, \"At the top and bottom of every flight, provide landings the width and length at least as great as the smallest width of the flight\"; at least 1200 mm in a building other than a dwelling, 1.23a). The floor is a room's, or `outdoor` ground a person can walk on (every kind but `water`; where surfaces overlap, the one drawn last), so an exterior stair steps off onto paving or a balcony. Ground has no walls, so it counts only as deep as it covers the middle half of the flight's width, read on its shape: a strip shallower than the landing reports where the floor ends (\"the floor ends 600 mm past the bottom step\"), and a path narrower than that band, or ground that begins only some way past the step, reports that there is no floor; either hint says to extend the ground or move the stair. The depth is measured across the middle half of the flight's width, from the wall's drawn body (a cased opening is passable and cut out; a door's closed leaf is not), so a wall drawn along the flight's flank is not read as standing across its end. A person stepping off walks into the wall, or must turn on the last step. A curved wall is not measured. On a block stair the foot is the first flight's and the head the last's, and another part of the same stair standing past that end cuts the landing short, as it does for the walking grid. A landing between its flights must run that length along each flight that meets it, from that flight's step, because a flight is stepped off straight ahead: the walking line is read leg by leg, never as its whole length, which a half-turn landing 500 mm deep would pass. Each flight meets its landing along its whole `width` (`E_STAIR_PIECES`), so a landing at a corner is never shorter than that: there only a wall across it, or the 1200 mm of a building other than a dwelling, reports. A wall counts only on a stop the flights rise from, as far up as it stands, because the landing stands above that floor, and one drawn on the landing's edge is half in it. A `dir down` stop with no matching block below reads the landing's own length and no wall, because its walls stand above its floor and the landing below it. A `void` or the lack of a room under a landing does not count. Such a landing is read on the stop its flights climb from, so a shaft reports it once; lengthen it, with the flights moved so they still touch it.",
    "Move the stair, shorten it, or move the wall until the quoted depth stands clear beyond the end. There is no machine-applicable fix: moving a stair moves the rooms around it.",
    "wall id=p partition thickness 100 { (0,3000) (4000,3000) }\nstair id=s at (500,200) size 900x2350 dir up   # lint: the partition stands 400 mm past the bottom step, where 900 mm is needed",
    "wall id=p partition thickness 100 { (0,3600) (4000,3600) }\nstair id=s at (500,200) size 900x2350 dir up   # fixed: 1000 mm past the bottom step"
  ),
  W_STAIR_SIDE_ENTRY: w(
    "A doorway opens onto the side of a flight.",
    "A door or cased opening in a wall along a `stair`'s flight, beside it with less than a doorway's width (`minDoorWidthMm`, or its own width if narrower) past either end, stands nearer to the flight than the ruleset's least clear path width (`minPathClearWidthMm`, 700 mm): stepping through, a person meets the flight's side partway up its rise, with no landing to turn on. A flight is entered at its foot or head, from a landing (Approved Document K (2013) 1.20). Measured from the wall's face to the footprint's side. Only the part of a rising flight under 2 m of rise is beside a person (AD K 1.11's headroom), read against the storey's `height`, or 3000 mm when the plan authors none, a default that can only quiet the rule. A block stair rises over its flights alone, its landings level, each flight read on its own, and a landing has no side to enter by. A doorway past either end of the flight is the landing rules' question, not this one's.",
    "Move the doorway along its wall past the foot or head of the flight, or move the stair so at least the quoted width stands between them. There is no machine-applicable fix.",
    "wall id=w partition thickness 100 { (4000,0) (4000,3000) }\ndoor id=d at (4000,1450) width 800 wall w\nstair id=s at (4200,300) size 1100x2400 dir up   # lint: the doorway is 150 mm from the flight",
    "wall id=w partition thickness 100 { (4000,0) (4000,3000) }\ndoor id=d at (4000,1450) width 800 wall w\nstair id=s at (5200,300) size 1100x2400 dir up   # fixed: clear of the doorway"
  ),
  W_STAIR_HEAD_VOID: w(
    "A void opens on the landing at the head of a flight.",
    "On the storey a flight arrives at (the `dir down` stop of its id, or the head of a flight from below that continues upward), a `void` overlaps the landing a person steps off the flight onto: the square beyond the head as wide as the flight and as deep (Approved Document K (2013) 1.20; 1200 mm deep outside a dwelling, 1.23a). The top step meets a hole. The stairwell itself may be a void; only the floor beyond the head is judged.",
    "Draw the void over the flight itself, ending at its head (the stairwell, which `W_STAIR_NO_VOID` asks for), or move it past the foot end or shrink it, so the landing beyond the head is floor. There is no machine-applicable fix.",
    'level 2 "First" {\n  stair id=s at (100,1500) size 900x2600 dir down\n  void id=g at (100,200) size 900x1100   # lint: the floor ends 200 mm past the top step\n}',
    'level 2 "First" {\n  stair id=s at (100,1500) size 900x2600 dir down\n  void id=g at (100,1500) size 900x2600   # fixed: the stairwell, ending at the head\n}'
  ),
  W_STAIR_NO_VOID: w(
    "The floor of a storey covers the head of a flight that climbs to it from the storey below.",
    "A `stair` going `up` on one storey has its next stop, the same id, on this storey, and the `void` pieces of this storey do not cover the head of the flight that climb ends on (a straight stair's footprint; a block stair's last flight, never the box round its pieces) across the flight's whole width: the line just inside its head edge. Where that line is left open and this storey's footprint stands there (a room's shape, or inside a closed exterior wall ring: the footprint W_EXTERIOR_DOOR_ONTO_ROOF reads), the floor covers the flight, so a person climbing it meets the floor. A sliver at a corner or a strip down one side does not clear it; a floor over the flight's low end is no defect. Reported on this storey's stop. A geometric fact: no figure is read. A void on the landing beyond the head is `W_STAIR_HEAD_VOID`'s.",
    "Draw a `void` on this storey over the flight (its `at` and `size`, or a `polygon` over a block stair's pieces), across its whole width at its head and clear of the landing beyond the head. There is no machine-applicable fix.",
    'level 1 "Ground" {\n  room id=h at (0,0) size 3000x5000\n  stair id=s at (100,1500) size 900x2600 dir up\n}\nlevel 2 "First" {\n  room id=l at (0,0) size 3000x5000\n  stair id=s at (100,1500) size 900x2600 dir down   # lint: the floor covers the head of the flight\n}',
    'level 1 "Ground" {\n  room id=h at (0,0) size 3000x5000\n  stair id=s at (100,1500) size 900x2600 dir up\n}\nlevel 2 "First" {\n  room id=l at (0,0) size 3000x5000\n  stair id=s at (100,1500) size 900x2600 dir down\n  void id=well at (100,1500) size 900x2600   # fixed: the stairwell\n}'
  ),
  W_STAIR_TOO_STEEP: w(
    "A stair is too short to climb its storey.",
    "A `stair` going `up` climbs its storey's floor-to-floor `height`, and its run (a straight flight's long side, or the sum of a block stair's flights) is shorter than the least run that climb needs: the fewest risers no higher than `stairMaxRiseMm`, and one going fewer, each at least `stairMinGoingMm` (and, under a pitch cap, the riser over `stairMaxPitchRatio`). A block stair owes one going fewer again per landing, because a flight ends on its landing as the top flight ends on the floor above, and its flights must hold those goings whole: a flight's remainder is no use to the next, so 1210 + 1210 mm sums to the 2420 mm that 11 goings of 220 mm need and holds 5 + 5. Under a pitch cap each riser count is tried while the going still shrinks. The default, 220 mm risers and 220 mm goings with no pitch cap, is the most generous of the figures read (Approved Document K (2013) Table 1.1, private stair): a flight that fails it fails every code cited. `uk-residential-advisory` adds AD K's 42\xB0 pitch, `us-residential-advisory` IRC R311.7.5's 7\xBE in riser and 10 in tread, `cn-residential-advisory` GB 50096-2011 5.7.4's 0.20 m riser and 0.22 m tread. Judged only where the plan authors a height (`describe().heights`); otherwise the coverage report says the stair checks skipped it. Judged on the storey the flight climbs from.",
    "Lengthen the flight (its `size` along the run, on every storey the shaft is drawn) to the quoted run, correct the storey `height` if it is wrong, or draw one block stair, `stair dir up width 1000 { flight \u2026 landing \u2026 flight \u2026 }`, where a landing replaces one going. A winder landing counts only the whole goings of `stairMinGoingMm` that fit on the quarter arc of radius `width / 2` round its inner corner, never more than it has winders, so adding winders past that does not clear the warning. Splitting the climb into separate stairs does not clear the warning: each is still judged against the whole storey. There is no machine-applicable fix: a longer flight moves the rooms around it.",
    "height 2800\nstair id=s at (200,200) size 1000x2000 dir up   # lint: 13 risers and 12 goings of 220 mm need a 2640 mm run",
    "height 2800\nstair id=s at (200,200) size 1000x3220 dir up   # fixed: 12 treads, 13 risers of about 215 mm"
  ),
  W_STAIR_RISER_TOO_HIGH: w(
    "A stair's drawn treads climb its storey on risers that are too high.",
    "The plan draws each flight with one tread per 280 mm of its run (rounded, at least two), whatever the storey height, and the 3D preview climbs the storey on those treads: one riser per tread, one at the head of each flight, and one per line drawn across a winder landing (`winders n` draws n \u2212 1, splitting it into n steps, which the 3D preview builds as n tapered steps, one riser each). So the drawing states a riser, the storey's floor-to-floor `height` over those risers, and here it is higher than `stairDrawnMaxRiseMm` (default 220 mm, Approved Document K (2013) Table 1.1, a private stair; no profile sets another, because the profiles' own riser figures were read second-hand). `W_STAIR_TOO_STEEP` judges the run against the shortest run that climbs the storey and never counts the treads drawn, so a flight it passes can still draw too few: a 2900 mm flight draws 10 treads, 11 risers of about 245 mm up a 2700 mm storey. A stair `W_STAIR_TOO_STEEP` reports is not reported again here: its hint then quotes one redrawing that answers both, so pasting it never raises this one. Judged only where the plan authors a height (`describe().heights`); otherwise the coverage report says the stair checks skipped it. Judged on the storey the flight climbs from.",
    "Paste the hint: it quotes each flight statement to redraw, as it is and as it becomes, on every storey the shaft is drawn (a straight stair's `size`; a block stair's flight lengthened away from its landing, its `at` moved where it grows toward its foot). Every 280 mm of a flight's run draws one more tread, so one more riser. Or correct the storey `height` if it is wrong. There is no machine-applicable fix: a longer flight moves the rooms around it.",
    "height 2700\nstair id=s at (200,200) size 900x2900 dir up   # lint: 10 treads, so 11 risers of about 245 mm",
    "height 2700\nstair id=s at (200,200) size 900x3220 dir up   # fixed: 12 treads, 13 risers of about 208 mm"
  ),
  W_AXES_DIFFER: w(
    "The plan's one `axes` block comes out as different grids on two storeys.",
    "A multi-storey plan declares `axes` once, outside the levels, and each storey evaluates the block against its own bindings. A `let` written inside a `level` is one of them, so the same label stands at another position on that storey, and `keep on axis` holds there against that storey's own axis. The drawing shows both grids; the storeys just do not share one.",
    "Move the `let` the block reads to the plan, so every storey reads one value. There is no per-storey grid: a storey that really is set out differently is a different plan.",
    'plan "G" {\n  axes { x at 0, BAY }\n  level 1 { let BAY = 6000 }\n  level 2 { let BAY = 7000 }   # warning: axis 2 stands at two positions\n}',
    'plan "G" {\n  let BAY = 6000\n  axes { x at 0, BAY }\n  level 1 { }\n  level 2 { }   # fixed: one BAY for every storey\n}'
  ),
  W_SHAFT_FOOTPRINT_MISMATCH: w(
    "A shaft's runs on two neighbouring storeys do not stand over each other.",
    "The same `id` on two `level` blocks is one shaft. On two neighbouring stops of it, the runs do not line up: a lift car is not in exactly the same footprint (a shaft is plumb), or a stair or escalator runs along the other axis, or its two footprints overlap by less than half of the smaller one, or one stop draws a different kind of run. The flight climbed on one page then arrives somewhere else on the next. Reported on the upper stop. Half is the programme's threshold, not a code's: a footprint redrawn a little longer or shifted by a wall's thickness passes. A block stair is the same block on both stops, with no share of overlap: the same flights and landings in the same climbing order, each at the same `at` and `size`, at the same `width`, and with the same `winders` on each landing: copy the block and change only `dir`. A straight flight over or under a block always mismatches, because those are two stairs, and two stairs take two ids. Only the id joins two stops: nothing is inferred from where they stand.",
    "Draw the run with the same `at` and `size` on both storeys (the hint quotes both), or give two unrelated runs different ids. There is no machine-applicable fix: which storey is right is the author's call.",
    'level 1 "G" { stair id=s at (0,0) size 900x2600 dir up }\nlevel 2 "1" { stair id=s at (3000,0) size 900x2600 dir down }   # lint: the footprints do not overlap',
    'level 1 "G" { stair id=s at (0,0) size 900x2600 dir up }\nlevel 2 "1" { stair id=s at (0,0) size 900x2600 dir down }   # fixed: one footprint'
  ),
  W_STAIR_UNMATCHED: w(
    "A run of vertical circulation appears on only one storey.",
    "In a multi-storey plan the ONLY thing that joins two floors is identity: a `stair`/`elevator`/`escalator` with the same `id` in two `level` blocks is one shaft. This id appears on exactly one storey, so it connects nothing \u2014 usually a typo in the id, or the matching run was never drawn on the floor above or below. **Known limitation:** a top-floor stair that genuinely goes only to a roof hatch, and a lift that stops short of a storey it passes, both trip this rule; it is advisory, so leave it.",
    "Draw the same run with the SAME `id` on the neighbouring storey (each storey declares its own `dir` \u2014 `up` on the lower floor, `down` on the upper one), or fix the id.",
    'level 1 "G" { stair id=s at (0,0) size 900x2600 dir up }\nlevel 2 "1" { }   # warning: "s" is on level 1 only',
    'level 1 "G" { stair id=s at (0,0) size 900x2600 dir up }\nlevel 2 "1" { stair id=s at (0,0) size 900x2600 dir down }   # fixed: "s" on both levels'
  )
});

// src/error-catalog/walls.ts
var WALLS_ENTRIES = defineEntries({
  E_COLUMN_SIZE: e(
    "Column must have a positive size.",
    "A column's width or height evaluated to zero or a negative number.",
    "Give the column a positive `size W x H`.",
    "column at (0,0) size 0x300   # error: width is 0",
    "column at (0,0) size 300x300   # fixed: both sides positive"
  ),
  E_PARTITION_TOO_SHORT: e(
    "`walls from rooms`, or a `wall \u2026 between`, meets a shared edge shorter than the wall's thickness.",
    "Two rooms share a run of edge shorter than the derived partition (or the `wall \u2026 between` written on it) is thick, so the wall would be wider than it is long: almost always two edges that were meant to line up and miss by a few millimetres. The compiler refuses and names the pair and the run rather than draw a sliver of wall (ADR 0028 \xA73, \xA74).",
    "Line the two rooms' edges up so they meet at a corner, or make the shared edge at least as long as the wall is thick.",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,2950) size 3000x3000\nwalls from rooms exterior 200 partition 100   # error: a and b share 50 mm\nwall partition thickness 100 between a and b   # error: the same run",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100   # fixed: a and b share 3000 mm\nwall partition thickness 100 between a and b   # fixed: the same run"
  ),
  E_ROOF_AMBIGUOUS: e(
    "`roof overhang` cannot tell which wall ring to follow.",
    "The `overhang` sugar offsets ONE closed wall ring, and with no `wall <id>` clause it infers that ring as the plan's single closed `exterior` wall. The plan has none (a ring marked `status demolish` is coming out, so it does not count), or has more than one, so there is nothing to infer \u2014 and picking the first would silently draw a roof over part of the building.",
    "Name the ring (`roof overhang 600 wall <id>`), or state the outline yourself with `roof polygon (x,y) (x,y) (x,y) \u2026`.",
    'plan "H" {\n  units mm\n  room id=r1 at (0,0) size 4000x3000\n  roof overhang 600   # error: no closed exterior wall to follow\n}',
    'plan "H" {\n  units mm\n  room id=r1 at (0,0) size 4000x3000\n  roof polygon (0,0) (4000,0) (4000,3000) (0,3000)   # fixed: the outline stated\n}'
  ),
  E_ROOF_CURVED: e(
    "`roof overhang` on a wall with a curved edge.",
    "The named ring has an `arc` edge. Offsetting a curve is a different construction from mitring two straight faces (concentric radii, plus the cases where the offset radius passes through zero), and faceting it would put a tessellation in the one place a reader is entitled to read a true parallel.",
    "State the outline explicitly with `roof polygon \u2026`, or follow a straight-edged wall ring instead.",
    "wall id=drum exterior thickness 200 { (0,0) arc (6000,0) radius 4000 (6000,4000) (0,4000) close }\nroof overhang 600 wall drum   # error: arc edge",
    "wall id=drum exterior thickness 200 { (0,0) arc (6000,0) radius 4000 (6000,4000) (0,4000) close }\nroof polygon (0,0) (6000,0) (6000,4000) (0,4000)   # fixed: the outline stated"
  ),
  E_ROOF_OVERHANG: e(
    "`roof overhang` is zero or negative.",
    "An overhang is a distance the roof projects PAST the wall's outer face, so it must be positive. Zero would draw the outline on the wall face (say nothing instead), and a negative value would draw it inside the building.",
    "Give a positive projection in mm, e.g. `roof overhang 600`.",
    "roof overhang 0   # error: must be positive",
    "wall exterior thickness 200 { (0,0) (4000,0) (4000,3000) (0,3000) close }\nroof overhang 600   # fixed: a positive overhang"
  ),
  E_ROOF_PLACEMENT: e(
    "`roof` used inside a component body.",
    "A roof belongs to a building, not to a reusable part of one: `roof overhang` is offset from the plan's closed exterior wall ring, and a component is authored in its own local frame with no such ring. Two `place`d copies would each derive an outline and the plan would draw two roofs.",
    "Move the `roof` line out to the plan body (or into the `level` block it belongs to).",
    "component wing() { roof overhang 600 }   # error: only allowed at plan level",
    "component wing() { }\nwall exterior thickness 200 { (0,0) (4000,0) (4000,3000) (0,3000) close }\nroof overhang 600   # fixed: at plan level"
  ),
  E_ROOF_POLY_DEGENERATE: e(
    "`roof polygon` outline has fewer than 3 effective vertices.",
    "After removing duplicate and straight-through (collinear) points the ring encloses no area, so it is a line or a point rather than a roof outline.",
    "Give at least three vertices that actually turn a corner.",
    "roof polygon (0,0) (4000,0) (8000,0)   # error: all three are collinear",
    "roof polygon (0,0) (4000,0) (4000,3000)   # fixed: the third point turns a corner"
  ),
  E_ROOF_SELF_INTERSECT: e(
    "The roof outline crosses itself.",
    "Either the `roof polygon` ring was written as a bow-tie, or the derived `overhang` offset is wide enough to swallow a notch in the wall it follows (a 900 mm eave across a 600 mm light well) and the pushed-out faces cross. Neither encloses a single area.",
    "Reorder the vertices, or reduce the overhang \u2014 or state the outline explicitly with `roof polygon \u2026`.",
    "roof polygon (0,0) (4000,4000) (4000,0) (0,4000)   # error: bow-tie",
    "roof polygon (0,0) (4000,0) (4000,4000) (0,4000)   # fixed: traced once around"
  ),
  E_ROOF_WALL: e(
    "`roof overhang \u2026 wall <id>` names a wall that cannot carry a roof.",
    "The named wall is not declared in this plan, it is not a closed ring, or it is marked `status demolish`. An overhang is offset from a loop; an open polyline has no inside to be outside of, and a demolished wall holds no roof.",
    "Check the id, give the wall a `close` so its points form a ring, or name a wall that stays.",
    "wall id=w1 exterior thickness 200 { (0,0) (8000,0) }\nroof overhang 600 wall w1   # error: not a closed ring",
    "wall id=w1 exterior thickness 200 { (0,0) (8000,0) (8000,5000) (0,5000) close }\nroof overhang 600 wall w1   # fixed: a closed ring"
  ),
  E_WALL_THICKNESS: e(
    "Wall must have a positive thickness.",
    "A wall's `thickness` evaluated to zero or a negative number.",
    "Give the wall a positive `thickness`.",
    "wall exterior thickness 0 { (0,0) (1,0) }   # error",
    "wall exterior thickness 200 { (0,0) (1,0) }   # fixed: a positive thickness"
  ),
  E_WALL_BETWEEN_DUP: e(
    "A `walls from rooms` statement names one pair of rooms in two clauses.",
    "Each pair of rooms takes at most one clause: `open between` (the run is voided by an opening) or `between \u2026 thickness` (the partition gets its own thickness). A second clause on the same pair, in either order of the rooms, would either contradict the first or repeat it, and the compiler refuses rather than choose (ADR 0028 \xA73). The span points at the later clause.",
    "Keep one clause per pair.",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100 { open between a and b  between b and a thickness 200 }   # error: the pair twice",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100 { open between a and b }   # fixed: the pair once"
  ),
  E_WALL_BETWEEN_NOT_ADJACENT: e(
    "A `walls from rooms` clause, a `wall \u2026 between`, or a door or opening placed `between` two rooms, names two rooms that share no edge.",
    "`open between A and B` and `between A and B thickness t` act on the partition the statement derives on the edge run two rooms share, `wall \u2026 between A and B` stands on that run, and `door|opening \u2026 between A and B` stands in the wall on that run (ADR 0028 \xA73, \xA74, \xA75). Two rooms that do not meet along an edge (apart, or touching only at a corner), or a room named twice, have no such run, so the clause would act on nothing. The span points at the clause.",
    "Name two rooms that meet along an edge, or remove the clause (place the door `on <wall> at \u2026` or `at (x,y)` instead).",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nroom id=c at (0,3000) size 7000x2000\nroom id=d at (7000,0) size 2000x5000\nwalls from rooms exterior 200 partition 100 { open between a and d }   # error: a and d do not meet\nwall partition thickness 100 between a and d   # error: the same pair",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nroom id=c at (0,3000) size 7000x2000\nroom id=d at (7000,0) size 2000x5000\nwalls from rooms exterior 200 partition 100 { open between a and c }   # fixed: a and c meet\nwall partition thickness 100 between b and d   # fixed: b and d meet"
  ),
  E_WALL_BETWEEN_OPEN: e(
    "A wall, door, window or opening is written on an edge a `walls from rooms` clause declares open.",
    "`open between A and B` voids the pair's edge run with a derived opening: the two rooms are one open-plan space there. An authored wall lying on that run (exactly on its line, overlapping it), or an authored door, window or opening hosted by position across the span the derived opening voids, would close or narrow what the clause opened, so the compiler refuses rather than choose between them (ADR 0028 \xA73); the span points at the clause. A relational `door|opening \u2026 between A and B` on that pair is refused the same way, spanned on its own `between` clause with the `open` clause as a related span (\xA75).",
    "Remove the authored wall or opening on that edge, or remove the `open between` clause and keep the wall (with a door in it).",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100 { open between a and b }\ndoor at (4000,1500) width 800 wall partition   # error: the edge is open",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100\ndoor at (4000,1500) width 800 wall partition   # fixed: the wall is kept, with a door in it"
  ),
  E_WALL_BETWEEN_ROOM: e(
    "A `walls from rooms` clause names a room it cannot act on.",
    "`walls from rooms` derives from the rooms of the plan or component it is written in (ADR 0016: a component sees only its own rooms). Its `except` clause can leave out only one of those rooms; an `open between` or `between \u2026 thickness` clause can name only one of those rooms that the statement derives walls round: a rectangle or a rectilinear polygon, not left out by `except` (a circle room, or a polygon with a slanted edge, has no edge run to share). A name that is not one of them (a typo, a room of another component, a placed instance's room) would act on nothing (ADR 0028 \xA73). The span points at the name.",
    "Name a room written beside the statement (a rectangle or a rectilinear polygon, not excepted, in an `open`/`between` clause), or drop the name.",
    "room id=a at (0,0) size 4000x3000\nwalls from rooms exterior 200 partition 100 { except terrace }   # error: no room `terrace`",
    "room id=a at (0,0) size 4000x3000\nroom id=terrace at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100 { except terrace }   # fixed: the room exists"
  ),
  E_WALL_BETWEEN_WIDTH: e(
    "An `open between` opening does not fit the clear span of its edge.",
    "`open between A and B` derives an opening across the clear span of the pair's edge run: the run less half the thickness of the thickest wall meeting it at each end. With `width`, the opening is centred on that span and must fit in it; without one it spans it whole, which needs a span longer than zero. Narrowing or sliding it to fit would be a choice the author did not make (ADR 0005), so the compiler refuses. The span points at the clause.",
    "Give a `width` no larger than the clear span (the message states it), or leave `width` out.",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100 { open between a and b width 3000 }   # error: the clear span is 2800",
    "room id=a at (0,0) size 4000x3000\nroom id=b at (4000,0) size 3000x3000\nwalls from rooms exterior 200 partition 100 { open between a and b width 2000 }   # fixed: within the clear span"
  ),
  E_WALL_ID_RESERVED: e(
    "An authored wall takes the id the derived exterior ring has in this plan or component.",
    "Beside a `walls from rooms` statement, the exterior ring it derives is named `exterior` internally (the courtyard rings and partitions have names no identifier can spell). An authored wall with that id would make one id name two walls, so a host, a hint and `describe().access` could not tell them apart (ADR 0028 \xA73). The span points at the id.",
    "Rename the authored wall (`wall id=shell \u2026`), or drop it and let the statement derive it.",
    "room id=a at (0,0) size 4000x3000\nwall id=exterior partition thickness 100 { (2000,0) (2000,3000) }   # error: the derived ring's name\nwalls from rooms exterior 200 partition 100",
    "room id=a at (0,0) size 4000x3000\nwall id=spine partition thickness 100 { (2000,0) (2000,3000) }   # fixed: an id of its own\nwalls from rooms exterior 200 partition 100"
  ),
  E_WALLS_FROM_NO_ROOMS: e(
    "A `walls from rooms` statement has no room to derive walls from.",
    "The statement derives walls from the rooms written beside it, in the same plan or component; there is none, or its `except` clause leaves out every one. Deriving nothing silently would leave a plan with no walls where the author asked for them (ADR 0028 \xA73).",
    "Write the rooms beside the statement, or drop the statement (or the `except` that empties it).",
    "room id=a at (0,0) size 4000x3000\nwalls from rooms exterior 200 partition 100 { except a }   # error: every room is excepted",
    "room id=a at (0,0) size 4000x3000\nwalls from rooms exterior 200 partition 100   # fixed: a room is left to wall"
  ),
  E_WALLS_FROM_ROOMS_DUP: e(
    "More than one `walls from rooms` statement in one plan or component.",
    "One `walls from rooms` statement already derives every wall of its group's rooms, so a second one would derive the same walls again, possibly with other thicknesses; the compiler refuses the second rather than choose between them (ADR 0028 \xA73).",
    "Keep one statement per plan, storey or component; put every exclusion in its `except` clause.",
    "room id=a at (0,0) size 4000x3000\nwalls from rooms exterior 200 partition 100\nwalls from rooms exterior 250 partition 100   # error: a second statement",
    "room id=a at (0,0) size 4000x3000\nwalls from rooms exterior 200 partition 100   # fixed: one statement"
  ),
  W_WALL_END_SHORT: w(
    "A wall stops a few millimetres short of the wall it runs toward.",
    "A wall's free end, as drawn (the renderer caps it square, half the wall's thickness past its last point), is not inside any other wall's drawn outline, but carrying the wall straight on for at most `wallGapMm` (100 mm by default, at most 500 whatever the figure) would land inside one: the two were meant to meet and leave a slit. Walls are named by kind and place; a free end further off than the figure is a stub or a doorway's jamb and is never judged. A closed wall has no free end, and a curved end segment is not judged. Two walls ending toward each other on one line are reported once. Set `wallGapMm` to `null` to turn the rule off.",
    "Extend the wall to the face of the wall it runs toward, or into it, so they join. If the slit is meant as an opening, draw a door or an `opening` there instead. There is no machine-applicable fix: which wall moves is a design decision.",
    "grid 10\nwall id=a exterior thickness 200 { (0,0) (8000,0) (8000,5000) (0,5000) close }\nwall id=p partition thickness 100 { (4000,230) (4000,5000) }   # lint: drawn end at y 180, 80 mm from the top wall's inner face",
    "grid 10\nwall id=a exterior thickness 200 { (0,0) (8000,0) (8000,5000) (0,5000) close }\nwall id=p partition thickness 100 { (4000,0) (4000,5000) }   # fixed: it meets the top wall"
  ),
  W_EXTERIOR_RING_OPEN: w(
    "Exterior walls that stand on a room close nothing: the shell has a gap.",
    "The storey's `exterior` walls are read end by end, whatever else closes on the storey. An end is a shell's when nothing meets it, its wall is no lower than a door's head (2100 mm), and the wall's last stretch, up to the first exterior wall that meets it, runs along the edge of a room with floor outside every exterior ring; a closed ring standing inside the room encloses the ring's own floor, not the room. So a closed annex built off the shell (a porch, a garage) or a closed building beside it hides nothing: `describe` gives that ring's gross internal area and lists the rooms the figure leaves out in `gross_internal_area_leaves_out`. Where no ring closes at all it omits the figure (`no-closed-exterior-ring`). The message gives each gap's two ends, in mm between their centrelines; the drawing shows it narrower by the walls' caps and bodies. A wall of any other category that meets an end closes it. A last stretch on no such room is a garden or boundary wall, or a fin; a wall lower than a door's head is a parapet; a room with no `uses` whose label or id ends in a word for a place outdoors (a terrace, a yard, a carport) has no shell; runs that all lie on one straight line are no ring; and a `demolish` wall closes nothing. An open-sided structure with an authored `uses`, such as a carport with `uses garage`, is read as a room and fires: drop the `uses` or give its walls another category. A gap `W_WALL_END_SHORT` reports (up to `wallGapMm`) is left to that rule. A storey with no room or no exterior wall is not judged.",
    "Draw the missing run of exterior wall, or carry one wall on to meet the other. If the gap is a way in, draw the wall across it and put a `door` or an `opening` in that wall. If the run is not the building's shell, give it another category. There is no machine-applicable fix: which wall moves is a design decision.",
    'wall id=w exterior thickness 200 { (0,0) (6000,0) (6000,4000) (0,4000) (0,1000) }   # lint: 1000 mm open on the line x 0\nroom id=a at (0,0) size 6000x4000 label "A" uses living\ndoor on w at 3000 width 900 swing inward',
    'wall id=w exterior thickness 200 { (0,0) (6000,0) (6000,4000) (0,4000) close }   # fixed: the ring closes\nroom id=a at (0,0) size 6000x4000 label "A" uses living\ndoor on w at 3000 width 900 swing inward'
  ),
  W_BOUNDARY_NO_WALL: w(
    "Two rooms meet with no wall between them.",
    "Two rooms share an edge run, and a stretch of it longer than a doorway (`maxBoundaryGapMm`, 900 mm by default) has no wall, door or cased opening on it. The run is read off the two rooms' own shapes: a pair of parallel edges within `tolMm` of each other, with one room's floor on each side just past them; pieces of one line that meet are one run, so a vertex on a ring cannot split a gap. A straight wall stands on the run when its BODY (its centreline \xB1 half its thickness, plus 50 mm) meets the gap between the two room edges, so a partition a room's depth inside one room is not the boundary, and a thick wall with a face on the line is; a wall body crossing the run splits it; a curved wall's chord backs no straight run. A fixed counter (`counter`, `bar_counter`, `island`) counts only where it straddles the line, and closes an open stretch only when what it leaves open there totals no more than a doorway. Counters and wall stubs are judged differently on purpose: a counter is a declared servery, so a partial one (two counters leaving more than a doorway open in all) still warns, while wall stubs are a real boundary and only the longest stretch they leave is compared with the doorway. Two rooms whose uses (their `uses`, else their labels) are each kitchen, dining or living are an open-plan pair and are never reported. **Why:** without a wall the two rooms are one space that anyone walks through, but the plan does not say how they join, so the access graph, the privacy rules and every enclosure check read them as walled apart. A run with no wall at all reads \"have no wall between them\"; a partial one \"the boundary \u2026 is open for N mm\", and the message says no door or opening joins them only when none stands on the run. Rooms are named by label; the ids are in the hints.",
    "Draw the missing partition along the run (the hint quotes a `wall partition` statement over the open stretch) and put a `door` in it if the rooms connect. If they are one space by design, draw that wall with a cased `opening` across the gap so the plan says how they join. Accept it only if something the plan does not draw closes the boundary (a fixed screen, a balustrade, a level change). There is no machine fix.",
    'wall exterior thickness 200 { (0,0) (6000,0) (6000,7000) (0,7000) close }\nroom at (0,0) size 6000x4000 label "Living" uses living\nroom at (0,4000) size 6000x3000 label "Bedroom" uses bedroom   # lint: no wall on y 4000',
    'wall exterior thickness 200 { (0,0) (6000,0) (6000,7000) (0,7000) close }\nwall partition thickness 100 { (0,4000) (6000,4000) }\nroom at (0,0) size 6000x4000 label "Living" uses living\nroom at (0,4000) size 6000x3000 label "Bedroom" uses bedroom   # fixed: a wall on y 4000'
  ),
  W_FLOOR_UNASSIGNED: w(
    "Walled floor is in no room.",
    "A closed region of floor the walls enclose (a walled face: a hole of the union of every wall's body, doors and windows not cut, so a room with a door is still closed) is covered by rooms less than `minFaceCoverRatio` (95 % by default), leaving at least `minUnassignedM2` (0.5 m\xB2) in no room, or, whatever share the rooms cover, when one connected piece of the empty floor is a place a person could stand: it holds a circle `minStandableMm` (600 mm) across and at least `minUnassignedM2` of floor on its own (a bay beyond a room's straight edge, an alcove, a corner left empty; never a strip narrower than that circle, such as rooms drawn a little short of their walls leave). Floor under an `outdoor` surface, a `void` or a stair, lift or escalator counts as assigned. Every area is measured in closed form from the shapes, curved walls and circle rooms included (a partition that stops at the chord of a bowed facade leaves the bow in no room; a round room in a square walled box leaves the corners). A sealed face, with no door, cased opening or window into it and no room on its empty floor, is not reported: it is a duct or a pocket behind a curved wall, not floor anyone forgot (a forgotten room has a window or a door). A storey past any of the face budgets (counts charged before the work: wall contacts, `MAX_ENCLOSURE_FACES` (400) faces, loops per grid cell, and the curves, rooms and point tests its measurements would read) is not measured and gets no warning. **Why:** floor inside the walls that no room claims has no use, no area in the schedule and no route the plan can check. The message gives the area in no room (for a piece a person could stand in, that piece's own area), the face's area and the share covered, and names the rooms that border the empty floor (or those behind its walls), and a curved wall along it.",
    "Extend the bordering rooms over the empty floor, draw a room on it, or move the walls in to the rooms' edges. If the floor is open ground (a courtyard, a light well) draw it as an `outdoor` surface; if it is a shaft, draw its stair or lift. Accept it if the floor is a sealed void, and then draw it as a `void` so the plan says so. There is no machine fix.",
    'wall exterior thickness 200 { (0,0) (3800,0) (3800,2400) (0,2400) close }\nroom circle at (2500,1200) radius 1200 label "Snug" uses living   # lint: the corners are in no room',
    'wall exterior thickness 200 { (0,0) (3800,0) (3800,2400) (0,2400) close }\nroom at (0,0) size 3800x2400 label "Snug" uses living   # fixed: the room fills the shell'
  ),
  W_ROOM_OUTSIDE_SHELL: w(
    "A room lies partly outside the building's walls.",
    "At least `minOutsideShellM2` (0.1 m\xB2 by default) of the room's floor is off every walled face and every wall body: outside the building. A room drawn on the wall centrelines, or to the outer face, has none outside. The rule judges only a room most of whose floor (half or more, an exact area) lies inside walled faces: a room beside a column ring or a closed WC box, or behind a shell left open at its door, has no closed shell to be outside of, and the rule says nothing rather than invent one. The area is measured in closed form from the room's shape and the joined wall bands; the message also gives how far the farthest corner stands past the walls' outer face. **Why:** a room past the outside wall has floor no wall encloses, usually because the room was resized or moved while its walls stayed put.",
    "Bring the room back inside the walls (resize or move it so its edge meets the outside wall), or move the outside wall out to the room's edge. If that part is meant to be outside (a terrace, a balcony, a porch), it is not a room: draw it as an `outdoor` surface instead and keep the room inside the walls. There is no machine fix.",
    'wall exterior thickness 200 { (0,0) (8000,0) (8000,5000) (0,5000) close }\nroom at (4000,0) size 4600x5000 label "Bedroom" uses bedroom   # lint: 600 mm past the east wall',
    'wall exterior thickness 200 { (0,0) (8000,0) (8000,5000) (0,5000) close }\nroom at (4000,0) size 4000x5000 label "Bedroom" uses bedroom   # fixed: inside the east wall'
  )
});

// src/error-catalog.ts
var mergeFamilies = /* @__NO_SIDE_EFFECTS__ */ (...families) => Object.freeze(Object.assign({}, ...families));
var CATALOG = /* @__PURE__ */ mergeFamilies(
  LANGUAGE_ENTRIES,
  WALLS_ENTRIES,
  LIMITS_ENTRIES,
  OPENINGS_ENTRIES,
  FURNITURE_ENTRIES,
  LAYOUT_ENTRIES,
  INTERCHANGE_ENTRIES,
  DRAFTING_ENTRIES,
  ROOMS_ENTRIES,
  SITE_ENTRIES,
  VERTICAL_ENTRIES,
  IMPORT_ENTRIES,
  INTENT_ENTRIES,
  CIRCULATION_ENTRIES,
  FURNITURE_CHECKS_ENTRIES
);
var ERROR_CATALOG = CATALOG;
var ERROR_CODES = /* @__PURE__ */ Object.keys(ERROR_CATALOG).sort((a, b) => {
  const sev = (c) => ERROR_CATALOG[c].severity === "error" ? 0 : 1;
  return sev(a) - sev(b) || (a < b ? -1 : a > b ? 1 : 0);
});
function explain(code) {
  const e2 = ERROR_CATALOG[code];
  if (!e2) return null;
  return [
    `${e2.code}  (${e2.severity})`,
    `  ${e2.message}`,
    "",
    "Cause:",
    `  ${e2.cause}`,
    "",
    "Fix:",
    `  ${e2.fix}`,
    "",
    "Example:",
    ...e2.example.split("\n").map((l) => `  ${l}`),
    ...e2.fixed === void 0 ? [] : ["", "Fixed:", ...e2.fixed.split("\n").map((l) => `  ${l}`)]
  ].join("\n");
}

// src/cli/summary.ts
var plural = (n, word2) => `${n} ${word2}${n === 1 ? "" : "s"}`;
var rank = (code) => {
  const i = ERROR_CODES.indexOf(code);
  return i < 0 ? ERROR_CODES.length : i;
};
function codeList(diags) {
  const counts = /* @__PURE__ */ new Map();
  for (const d of diags) {
    const c = d.code ?? "uncoded";
    counts.set(c, (counts.get(c) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1] || rank(a[0]) - rank(b[0]) || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)).map(([c, n]) => `${c} \xD7${n}`);
}
function diagnosticsSummary(diags) {
  const errors = diags.filter((d) => d.severity === "error");
  const warnings = diags.filter((d) => d.severity !== "error");
  if (!errors.length && !warnings.length) return "no warnings";
  const codes = [...codeList(errors), ...codeList(warnings)];
  const head = [
    ...errors.length ? [plural(errors.length, "error")] : [],
    ...warnings.length ? [plural(warnings.length, "warning")] : []
  ].join(", ");
  return `${head} in ${plural(codes.length, "code")}: ${codes.join(", ")}`;
}
function validateSummary(diags, ok) {
  return !ok && diags.length === 0 ? "no diagnostics; validate failed on a later tier (see next)" : diagnosticsSummary(diags);
}

// src/lint/report.ts
function withThemeWord(source, before, after = []) {
  const { plan } = parse(source);
  const d = plan ? unknownThemeDiagnostic(plan, void 0) : void 0;
  if (!d) return after.length === 0 ? before : [...before, ...after];
  return [...before, d, ...after];
}
function lintFindings(source, opts = {}) {
  const { world, profile } = opts;
  const { diagnostics } = resolvePlan(source, { world });
  const errs = diagnostics.filter((d) => d.severity === "error");
  if (errs.length) return { diagnostics: errs };
  const linted = lintWithCoverage(source, { world, profile });
  const furniture = diagnostics.filter((d) => d.code === "W_UNKNOWN_FURNITURE");
  const coverage = linted.coverage ?? void 0;
  return { diagnostics: withThemeWord(source, furniture, linted.diagnostics), ...coverage ? { coverage } : {} };
}
function lintReport(source, opts = {}) {
  const { diagnostics: diags, coverage } = lintFindings(source, opts);
  const strict = opts.strict ?? false;
  const e2 = diags.filter((d) => d.severity === "error").length;
  const w2 = diags.length - e2;
  return {
    summary: diagnosticsSummary(diags),
    ok: e2 === 0 && (!strict || w2 === 0),
    strict,
    diagnostics: diags.map(
      (d) => diagnosticToJson(source, d, { rule: diagnosticRule, overprint: diagnosticOverprint })
    ),
    ...coverage ? { coverage } : {}
  };
}

// src/stages.ts
var AUTHORING_STAGES = ["brief", "rooms", "walls", "openings", "fixtures", "drafting"];
var RANK = /* @__PURE__ */ pure(
  () => Object.freeze(Object.fromEntries(AUTHORING_STAGES.map((s, i) => [s, i])))
);
var isAuthoringStage = (s) => Object.hasOwn(RANK, s);
var stageAtMost = (s, at) => RANK[s] <= RANK[at];
var later = (a, b) => RANK[a] >= RANK[b] ? a : b;
var COMPILE_WARNING_STAGES = /* @__PURE__ */ Object.freeze({
  // The language itself.
  W_EMPTY_PLAN: "brief",
  W_IMPORT_EMPTY_FILE: "brief",
  // `arch import`'s report of what a foreign plan held that ArchLang has no form for.
  W_IMPORT_DROPPED: "brief",
  W_WHILE_DEPRECATED: "brief",
  W_REASSIGN_DEPRECATED: "brief",
  // The plan's own `axes`, which belong to the brief.
  W_AXES_DIFFER: "brief",
  // What the plan writes and the language reads otherwise (RM1.4): a length in metres, a bare word
  // a `set` rule takes as text. The plan's units and its rules are the brief's.
  W_LENGTH_IN_METRES: "brief",
  // AF10 step 2 (first slice, RM-D81): a length written as a name times itself, read as
  // millimetres; how the plan writes its numbers is the brief's, as its units are.
  W_AREA_AS_LENGTH: "brief",
  W_SET_VALUE_WORD: "brief",
  // A storey's written clear height against its height less the slab above (RM6.1): the storey
  // heights are the brief's, as the plan's `height` is.
  W_CLEAR_HEIGHT_MISMATCH: "brief",
  // A written size or door position the brief's `grid` moved: reported from the first element it
  // can move, a room's `size` (a door's position can only appear later, at `openings`).
  W_GRID_SNAPPED: "rooms",
  // The diagnostic cap (EH-D8) is about the whole report, not an element: a budget, staged as the
  // budget errors are (`E_STEP_LIMIT` falls to `brief`), so it is shown at every stage and a
  // `--stage` view can never hide that the list was cut short.
  W_DIAGNOSTIC_LIMIT: "brief",
  // A setting written twice (RM-D145): the frame the brief fixes, like `site` and `units`.
  W_SETTING_REPEATED: "brief",
  // Rooms laid on top of each other.
  W_ROOM_OVERLAP: "rooms",
  // An opening that did not land on its wall, or a swing naming a room it does not border.
  W_DOOR_OFF_WALL: "openings",
  W_WINDOW_OFF_WALL: "openings",
  W_OPENING_OFF_WALL: "openings",
  W_SWING_ROOM_NOT_ADJACENT: "openings",
  // A furniture word that is close to a catalogued kind (RM1.4, U.3).
  W_UNKNOWN_FURNITURE: "fixtures",
  // The sheet: style, fonts, labels, dimensions, scale, accessibility metadata.
  W_CJK_FONT_MISSING: "drafting",
  W_GLYPH_UNSUPPORTED: "drafting",
  W_DUP_ACC_METADATA: "drafting",
  W_HATCH_SCALE: "drafting",
  W_SANITIZED_CONFIG: "drafting",
  W_UNKNOWN_MATERIAL: "drafting",
  W_UNKNOWN_STYLE_KEY: "drafting",
  W_UNKNOWN_THEME_KEY: "drafting",
  W_UNKNOWN_THEME: "drafting",
  W_ROOM_LABEL_OUTSIDE: "drafting",
  W_DIM_NO_WALL: "drafting",
  W_SCALE_OVERFLOW: "drafting",
  W_DRAWING_OVERFLOW: "drafting",
  // A broken hard keep is the stage of what it measures ({@link keepStage}); this is the
  // fallback when the keep it reports cannot be found.
  W_KEEP_VIOLATED: "brief"
});
var INTENT_CODE_STAGES = /* @__PURE__ */ Object.freeze({
  E_INTENT_INFEASIBLE: "brief",
  E_INTENT_ROOM_COUNT: "rooms",
  E_INTENT_ROOM_MISSING: "rooms",
  E_INTENT_ROOM_AREA: "rooms",
  E_INTENT_TOTAL_AREA: "rooms",
  E_INTENT_ROOM_DIMENSION: "rooms",
  E_INTENT_UNMEASURED: "rooms",
  E_INTENT_GROSS_AREA: "walls",
  E_INTENT_NOT_ADJACENT: "openings",
  E_INTENT_NO_DOOR: "openings",
  E_INTENT_UNREACHABLE: "openings",
  E_INTENT_NO_WINDOW: "openings",
  E_INTENT_NO_SITE: "openings"
});
var ERROR_FAMILIES = [
  [/^E_(ROOMS?|DATUM|LAYOUT|STRIP|OUTDOOR|VERT|STAIR|RUN|VOID)_/, "rooms"],
  [/^E_(WALLS?|PARTITION|ARC|COLUMN|ROOF|FENCE|HEIGHT)_/, "walls"],
  [/^E_(DOOR|WINDOW|OPENING|ATTACH|SWING|SILL)_/, "openings"],
  [/^E_(FURN|FACING)_/, "fixtures"],
  [/^E_(DIM|ACC|PNG|DRAWING|SECTION)_/, "drafting"]
];
function codeStage(code) {
  if (code === void 0) return "brief";
  const lint2 = LINT_CODE_STAGES[code];
  if (lint2 !== void 0) return lint2;
  const named2 = COMPILE_WARNING_STAGES[code] ?? INTENT_CODE_STAGES[code];
  if (named2 !== void 0) return named2;
  for (const [re, s] of ERROR_FAMILIES) if (re.test(code)) return s;
  return "brief";
}
function predicateStage(p) {
  switch (p.kind) {
    case "room-count":
    case "room-exists":
    case "room-area":
    case "total-area":
    case "room-dimension":
    case "room-size":
      return "rooms";
    case "gross-area":
      return "walls";
    case "adjacent":
    case "reachable":
    case "room-windows":
      return "openings";
  }
}
function violationStage(v) {
  return v.code === "E_INTENT_INFEASIBLE" ? "brief" : predicateStage(v.predicate);
}
var GRAPH_STAGE = "openings";
var ELEMENT_KIND_STAGES = /* @__PURE__ */ Object.freeze({
  room: "rooms",
  stair: "rooms",
  elevator: "rooms",
  escalator: "rooms",
  void: "rooms",
  outdoor: "rooms",
  wall: "walls",
  walls: "walls",
  column: "walls",
  roof: "walls",
  fence: "walls",
  door: "openings",
  window: "openings",
  opening: "openings",
  furniture: "fixtures",
  dim: "drafting",
  section: "drafting"
});
function keepStage(node, kindOf) {
  const refStage = (r) => {
    if (r.t === "room" || r.t === "axis") return "rooms";
    if (r.segment !== void 0) return "walls";
    const k = kindOf(r.id);
    return k === void 0 ? "rooms" : ELEMENT_KIND_STAGES[k];
  };
  const refs = node.form === "align" || node.form === "equal" ? node.refs : node.form === "offset" ? [node.x, node.from] : node.form === "min-clear" ? [node.room] : node.form === "on-axis" ? [node.axis, node.wall] : node.form === "stacked" ? [node.target] : [node.datum];
  const floor = node.form === "min-clear" || node.form === "on-axis" ? "walls" : "rooms";
  return refs.reduce((s, r) => later(s, refStage(r)), floor);
}
function kindsOf(plans) {
  const m = /* @__PURE__ */ new Map();
  for (const p of plans) for (const e2 of p.elements) if (!m.has(e2.id)) m.set(e2.id, e2.kind);
  return (id) => m.get(id);
}
function diagnosticStage(d, keeps, kindOf) {
  if (d.code === "W_KEEP_VIOLATED" && d.file === void 0 && keeps && kindOf) {
    const k = keeps.find(
      (r) => r.node.span !== void 0 && d.span !== void 0 && r.node.span.start === d.span.start && r.node.span.end === d.span.end && (d.level === void 0 || r.level === void 0 || r.level === d.level)
    );
    if (k) return keepStage(k.node, kindOf);
  }
  return codeStage(d.code);
}
function atStage(stage, diagnostics, input, kindOf) {
  const keeps = input.keeps;
  const shown = (d) => d.severity === "error" || stageAtMost(diagnosticStage(d, keeps, kindOf), stage);
  const report = diagnostics.filter(shown);
  let held = diagnostics.length - report.length;
  let intent;
  let intentCounts;
  if (input.intent) {
    const shownP = (p) => stageAtMost(predicateStage(p), stage);
    const violations = input.intent.violations.filter((v) => stageAtMost(violationStage(v), stage));
    held += input.intent.violations.length - violations.length;
    const compiled = !input.diagnostics.some((d) => d.severity === "error");
    const measuring = input.intent.assertions.filter((a) => a.measure !== void 0);
    const measures = input.intent.measures?.filter((_, i) => {
      const a = measuring[i];
      return a === void 0 || shownP(a.predicate);
    });
    const shownAssertions = input.intent.assertions.filter((a) => shownP(a.predicate));
    intentCounts = { satisfied: shownAssertions.filter((a) => a.pass).length, total: shownAssertions.length };
    intent = {
      ...input.intent,
      violations,
      ok: compiled && !violations.some((v) => v.gate),
      ...measures ? { measures } : {}
    };
  }
  const graphShown = stageAtMost(GRAPH_STAGE, stage);
  if (input.graph && !graphShown && !input.graph.ok) held += 1;
  const keepsShown = keeps?.filter((k) => stageAtMost(keepStage(k.node, kindOf), stage));
  const softBroken = (ks) => ks ? ks.filter((k) => k.grade === "soft" && !k.holds).length : 0;
  held += softBroken(keeps) - softBroken(keepsShown);
  const out = {
    diagnostics: input.diagnostics.filter(shown),
    ...input.lint ? { lint: input.lint.filter(shown) } : {},
    ...input.layers ? { layers: input.layers } : {},
    ...intent ? { intent } : {},
    ...input.graph && graphShown ? { graph: input.graph } : {},
    ...input.profileLint ? { profileLint: input.profileLint.filter(shown) } : {},
    ...input.taste && stage === "drafting" ? { taste: input.taste } : {},
    ...keepsShown ? { keeps: keepsShown } : {}
  };
  return { stage, input: out, diagnostics: report, held, ...intentCounts ? { intent: intentCounts } : {} };
}

// src/taste/advice.ts
var TASTE_ADVICE = [
  {
    id: "R3",
    name: "intimacy-gradient",
    subscore: "zoning",
    code: "A_INTIMACY_INVERSION",
    source: "Alexander, A Pattern Language, 127 (intimacy gradient)",
    verified: "V",
    asks: "no living, dining or kitchen room deeper from the entrance than a bedroom"
  },
  {
    id: "R6",
    name: "furniture-use-match",
    subscore: "furnishing",
    code: "A_FURNITURE_USE_MISMATCH",
    source: "ArchLang fixture catalogue: the wet and kitchen zones and a bedroom's defining piece (catalogue semantics; no external threshold)",
    verified: "V",
    asks: "every plumbing fixture, kitchen fitting and bed in a room of its use"
  },
  {
    id: "R7",
    name: "daylight-ratio",
    subscore: "light",
    code: "A_DAYLIGHT_LOW",
    source: "IRC R303.1 (glazing at least 8 % of the floor area of a habitable room)",
    verified: "S",
    asks: "glazing of at least 8 % of the floor area in every habitable room"
  },
  {
    id: "R9",
    name: "proportion",
    subscore: "geometry",
    code: "A_ROOM_ELONGATED",
    source: "Palladio, I Quattro Libri I.xxi (preferred room shapes, the longest 2:1), as read in Mitrovi\u0107, Nexus Network Journal 6(2), 2004; ResPlan aspect priors (design-taste.md \xA74)",
    verified: "S",
    asks: "rooms no longer than 2:1 (2.5:1 for a bathroom or WC) by their minimum enclosing rectangle"
  },
  {
    id: "R11",
    name: "kitchen-dining-link",
    subscore: "zoning",
    code: "A_KITCHEN_APART",
    source: "Alexander, A Pattern Language, 139 (farmhouse kitchen); ResPlan: kitchen and living touch in 99 % of plans",
    verified: "V",
    asks: "every kitchen opening onto a living or dining room, or sharing one"
  },
  {
    id: "R12",
    name: "dwelling-aspect",
    subscore: "light",
    code: "A_SINGLE_ASPECT",
    source: "London Plan Policy D6 and London Plan Guidance, housing design C4.1 (dual aspect; no single-aspect home facing north)",
    verified: "S",
    asks: "habitable windows on at least two sides of the dwelling"
  },
  {
    id: "R14",
    name: "common-area-at-heart",
    subscore: "circulation",
    code: "A_COMMON_AREA_PERIPHERAL",
    source: "Alexander, A Pattern Language, 129 (common areas at the heart); Hanson 1998 (integration)",
    verified: "V",
    asks: "a living or dining room among the best-integrated third of the rooms"
  },
  {
    id: "R15",
    name: "night-zone-contiguity",
    subscore: "zoning",
    code: "A_NIGHT_ZONE_SPLIT",
    source: "\u52A8\u9759\u5206\u533A (day/night zoning, residential practice); Alexander, A Pattern Language, 136 (couple's realm)",
    verified: "V",
    asks: "bedrooms that open off a common hall or corridor"
  },
  {
    id: "R16",
    name: "corner-doors",
    subscore: "circulation",
    code: "A_DOOR_OFF_CORNER",
    source: "Alexander, A Pattern Language, 196 (corner doors); ResPlan jamb-to-corner priors (design-taste.md \xA74)",
    verified: "V",
    asks: "doors into rooms under 15 m\xB2 within max(wall thickness, 600 mm) of a corner"
  },
  {
    id: "R17",
    name: "axis-economy",
    subscore: "geometry",
    code: "A_AXES_SCATTERED",
    source: "Brand\xE3o 2008 (wall segments)",
    verified: "S",
    asks: "room and wall edges on at most 1.5 shared axes per room"
  },
  {
    id: "R18",
    name: "shape-regularity",
    subscore: "geometry",
    code: "A_ROOM_IRREGULAR",
    source: "Alexander, A Pattern Language, 191 (the shape of indoor space); ResPlan rectangularity priors (design-taste.md \xA74)",
    verified: "V",
    asks: "bedrooms, bathrooms and kitchens that fill at least 90 % of their enclosing rectangle"
  },
  {
    id: "R20",
    name: "wet-stacking",
    subscore: "zoning",
    code: "A_WET_UNSTACKED",
    source: "Scottish Government, Conversion of traditional buildings: guidance, 3.12.4 (in multi-storey projects, sanitary facilities stacked one above the other where possible)",
    verified: "V",
    asks: "every bath and WC over or under one on the next storey that has one"
  },
  {
    id: "R38",
    name: "entrance-room",
    subscore: "circulation",
    code: "A_NO_ENTRANCE_ROOM",
    source: "Alexander, A Pattern Language, 130 (entrance room: the inside like a hall or sitting room, so that from the open door no room is seen but the entrance room)",
    verified: "V",
    asks: "a main entrance that opens into a hall, foyer or entry, not straight into a living, dining or kitchen room"
  },
  {
    id: "R39",
    name: "bedroom-hierarchy",
    subscore: "geometry",
    code: "A_BEDROOMS_EQUAL_SIZE",
    source: "Technical housing standards \u2013 nationally described space standard (2015), 10(e) (one double bedroom at least 2.75 m wide, every other double at least 2.55 m); ArchLang's own reading: the standard recognises a principal bedroom, so the plan should draw one bedroom larger than the rest",
    verified: "V",
    asks: "a home's largest bedroom larger than each of its other bedrooms"
  }
];
function adviceOf(id) {
  const row = TASTE_ADVICE.find((r) => r.id === id);
  if (!row) throw new Error(`taste: no advice row for ${id}`);
  return row;
}

// src/taste/arith.ts
var ONE = 1e4;
function lattice(mm2) {
  return BigInt(Math.round(mm2 * 1e3));
}
function floorDiv(n, d) {
  const q = n / d;
  return n % d !== 0n && n < 0n ? q - 1n : q;
}
function roundHalfUp(n, d) {
  return floorDiv(2n * n + d, 2n * d);
}
var clampP = (p) => Number(p < 0n ? 0n : p > BigInt(ONE) ? BigInt(ONE) : p);
function ramp(v, zero, one) {
  let n = (v.num * zero.den - zero.num * v.den) * one.den;
  let d = (one.num * zero.den - zero.num * one.den) * v.den;
  if (d === 0n) throw new RangeError("ramp: zero and one coincide");
  if (d < 0n) {
    n = -n;
    d = -d;
  }
  return clampP(roundHalfUp(10000n * n, d));
}
function meanPermyriad(items) {
  let s = 0n;
  let w2 = 0n;
  for (const it of items) {
    s += BigInt(it.p) * BigInt(it.w);
    w2 += BigInt(it.w);
  }
  return w2 === 0n ? null : clampP(roundHalfUp(s, w2));
}
function fmtRatio(n, d, places) {
  const scale = 10n ** BigInt(places);
  const q = roundHalfUp(n * scale, d);
  const neg = q < 0n;
  const a = neg ? -q : q;
  const int = a / scale;
  const frac2 = (a % scale).toString().padStart(places, "0").replace(/0+$/, "");
  return `${neg ? "-" : ""}${int}${frac2 ? `.${frac2}` : ""}`;
}

// src/geometry/min-rect.ts
var cross2 = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
var log2Ceil = (n) => {
  let k = 0;
  while (2 ** k < n + 1) k++;
  return k;
};
function minRectCost(n) {
  return n * (log2Ceil(n) + 1) + 4 * n + 7 * n + 2;
}
function convexHull(points, work = { n: 0 }) {
  const pts = [...points].sort((a, b) => {
    work.n++;
    return a.x < b.x ? -1 : a.x > b.x ? 1 : a.y < b.y ? -1 : a.y > b.y ? 1 : 0;
  });
  const lower = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross2(lower[lower.length - 2], lower[lower.length - 1], p) <= 0n) {
      work.n++;
      lower.pop();
    }
    work.n++;
    lower.push(p);
  }
  const upper = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross2(upper[upper.length - 2], upper[upper.length - 1], p) <= 0n) {
      work.n++;
      upper.pop();
    }
    work.n++;
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  const hull = [...lower, ...upper];
  if (hull.length === 2 && hull[0].x === hull[1].x && hull[0].y === hull[1].y) hull.pop();
  return hull;
}
function minAreaRect(points, work = { n: 0 }) {
  const h = convexHull(points, work);
  const m = h.length;
  if (m < 3) return null;
  const at = (i) => h[i % m];
  let k = 1;
  let j = 1;
  let l = 1;
  let best = null;
  for (let i = 0; i < m; i++) {
    work.n++;
    const p = h[i];
    const q = at(i + 1);
    const ex = q.x - p.x;
    const ey = q.y - p.y;
    const dot = (t) => t.x * ex + t.y * ey;
    const crs = (t) => ex * (t.y - p.y) - ey * (t.x - p.x);
    if (i === 0) k = 1;
    while (dot(at(k + 1)) >= dot(at(k)) && k < i + m) {
      work.n++;
      k++;
    }
    if (i === 0) j = k;
    while (crs(at(j + 1)) >= crs(at(j)) && j < i + m) {
      work.n++;
      j++;
    }
    if (i === 0) l = j;
    while (dot(at(l + 1)) <= dot(at(l)) && l < i + m) {
      work.n++;
      l++;
    }
    const along = dot(at(k)) - dot(at(l));
    const across = crs(at(j));
    const long = along >= across ? along : across;
    const short = along >= across ? across : along;
    const norm2 = ex * ex + ey * ey;
    if (best === null) {
      best = { long, short, norm2 };
      continue;
    }
    const a = long * short * best.norm2;
    const b = best.long * best.short * norm2;
    if (a < b || a === b && long * best.short < best.long * short) best = { long, short, norm2 };
  }
  return { ...best, hull: m };
}
function latticeArea2(ring) {
  let s = 0n;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % ring.length];
    s += a.x * b.y - b.x * a.y;
  }
  return s < 0n ? -s : s;
}

// src/taste/report.ts
var TASTE_SUBSCORES = ["circulation", "zoning", "light", "geometry", "furnishing", "facade"];
var MAX_EVIDENCE = 8;

// src/taste/criteria.ts
var PUBLIC_USES = /* @__PURE__ */ new Set(["living", "dining", "kitchen"]);
var HABITABLE_USES = /* @__PURE__ */ new Set(["living", "dining", "kitchen", "bedroom", "office"]);
var COMMON_USES = /* @__PURE__ */ new Set(["living", "dining"]);
var isPublic = (uses) => uses.some((u) => PUBLIC_USES.has(u));
var isBedroomOnly = (uses) => uses.includes("bedroom") && !isPublic(uses);
var isHabitable = (uses) => uses.some((u) => HABITABLE_USES.has(u));
var isCommon = (uses) => uses.some((u) => COMMON_USES.has(u));
function namesOf(s, work, multi) {
  const rooms = s.summary.rooms;
  const list = rooms.map((r) => {
    const rect = !r.floor_circle && !r.floor_arcs && r.floor_polygon.length === 4 && Math.abs(r.bbox.w * r.bbox.h / 1e6 - r.area_m2) < 0.01;
    return {
      id: r.id,
      ...r.label !== void 0 ? { label: r.label } : {},
      uses: r.uses,
      point: summaryPoint(r),
      bounds: { x0: r.bbox.x, y0: r.bbox.y, x1: r.bbox.x + r.bbox.w, y1: r.bbox.y + r.bbox.h },
      size: sizeWords(rect ? { w: r.bbox.w, h: r.bbox.h } : null, r.area_m2 * 1e6)
    };
  });
  const naming = makeNaming(list, multi ? s.level : void 0);
  const out = /* @__PURE__ */ new Map();
  for (const [i, r] of rooms.entries()) {
    work.n++;
    out.set(r.id, r.label !== void 0 ? `"${r.label}"` : naming.phrase(list[i]));
  }
  return out;
}
function summaryPoint(r) {
  if (r.floor_circle) return { x: r.floor_circle.cx, y: r.floor_circle.cy };
  if (r.floor_arcs) return polygonLabelPoint(ringWithArcs(r.floor_polygon, r.floor_arcs));
  if (r.floor_polygon.length >= 3) return polygonLabelPoint(r.floor_polygon);
  return { x: r.bbox.x + r.bbox.w / 2, y: r.bbox.y + r.bbox.h / 2 };
}
var EvidenceList = class {
  items = [];
  more = 0;
  add(s, ids, fact) {
    if (this.items.length >= MAX_EVIDENCE) {
      this.more++;
      return;
    }
    this.items.push({ ids, fact, ...s.level !== void 0 ? { level: s.level } : {} });
  }
};
var TASTE_SKIP_WHY = {
  "no-entrance": "the plan has no way in",
  "too-few-items": "there is not enough to compare",
  "too-small": "the room's floor area rounds to 0 m\xB2",
  "upper-storey": "upper storeys are not judged until their entrance depths are reliable",
  "taste-budget": "the call's counted taste budget is spent",
  "non-dwelling": "the plan reads as a non-residential building",
  "non-rectangular-room": "the room is not rectilinear",
  "curved-room": "the room is curved",
  "door-off-ring": "the door stands on no edge of the room's floor",
  "no-main-entrance": "no main entrance can be named",
  "no-uses": "the room the main entrance opens into has no classified use",
  "no-dwelling": "bedrooms on more than one storey cannot be told apart into homes until dwellings are declared",
  "kept-equal": "the plan keeps its largest bedrooms the same size",
  "home-unclear": "a bedroom's home is not known, as its rooms include no living, dining or kitchen room, or two kitchens",
  "mixed-bedroom": "a room that is a bedroom and a living, dining or kitchen room at once is as large as the largest bedroom, so the main bedroom is not known"
};
function notJudged(id, reason) {
  return `Not judged: ${TASTE_SKIP_WHY[reason]}. The criterion asks for ${adviceOf(id).asks}.`;
}
function skipped(id, reason, skips = []) {
  return { reason, measured: null, p: null, message: notJudged(id, reason), evidence: [], evidenceMore: 0, skips };
}
function groundStoreys(id, storeys) {
  const judged = storeys.filter((s) => !s.upper);
  const skips = storeys.filter((s) => s.upper).map((s) => ({ criterion: id, reason: "upper-storey", ...s.level !== void 0 ? { level: s.level } : {} }));
  return { judged, skips };
}
function depthsOf(s, work) {
  const out = /* @__PURE__ */ new Map();
  for (const node of s.summary.access.rooms) {
    work.n++;
    out.set(node.id, "depthFromMainEntrance" in node ? node.depthFromMainEntrance ?? null : node.depthFromEntrance);
  }
  return out;
}
var R3 = {
  id: "R3",
  weight: 1,
  // names (V) + depths (access nodes) + the use scan (V) + the pairs (P·B), per judged storey.
  cost: (storeys) => storeys.filter((s) => !s.upper).reduce((n, s) => {
    const rooms = s.summary.rooms;
    const pub = rooms.filter((r) => isPublic(r.uses)).length;
    const bed = rooms.filter((r) => isBedroomOnly(r.uses)).length;
    return n + 2 * rooms.length + s.summary.access.rooms.length + pub * bed;
  }, 1),
  judge(storeys, _profile, work) {
    const { judged, skips } = groundStoreys("R3", storeys);
    let pairs = 0;
    let inversions = 0;
    let anyEntrance = false;
    const evidence = new EvidenceList();
    let first = null;
    for (const s of judged) {
      if (!s.summary.access.hasEntrance) continue;
      anyEntrance = true;
      const names = namesOf(s, work, storeys.length > 1);
      const depth = depthsOf(s, work);
      const pubs = [];
      const beds = [];
      for (const r of s.summary.rooms) {
        work.n++;
        const d = depth.get(r.id) ?? null;
        if (d === null) continue;
        if (isPublic(r.uses)) pubs.push({ id: r.id, d });
        else if (isBedroomOnly(r.uses)) beds.push({ id: r.id, d });
      }
      for (const p2 of pubs) {
        for (const b of beds) {
          work.n++;
          pairs++;
          if (p2.d > b.d) {
            inversions++;
            evidence.add(s, [p2.id, b.id], `depth ${p2.d} > depth ${b.d}`);
            first ??= { names, p: p2.id, dp: p2.d, b: b.id, db: b.d };
          }
        }
      }
    }
    if (!anyEntrance) return skipped("R3", judged.length === 0 ? "upper-storey" : "no-entrance", skips);
    if (pairs === 0) return skipped("R3", "too-few-items", skips);
    const good = pairs - inversions;
    const p = ramp({ num: BigInt(good), den: BigInt(pairs) }, { num: 0n, den: 1n }, { num: 1n, den: 1n });
    const message = first ? `${capFirst(first.names.get(first.p))} is ${first.dp} doors in from the entrance and ${first.names.get(first.b)} ${first.db}: ${inversions} of ${pairs} living-to-bedroom pair${pairs === 1 ? "" : "s"} ${inversions === 1 ? "puts" : "put"} the public room deeper than the bedroom.` : `No living, dining or kitchen room is deeper from the entrance than a bedroom (${pairs} pair${pairs === 1 ? "" : "s"}).`;
    return {
      measured: { num: good, den: pairs },
      p,
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips
    };
  }
};
function windowsByRoom(s, work) {
  const irWindows = [];
  for (const e2 of s.ir.elements) {
    work.n++;
    if (e2.kind === "window") irWindows.push(e2);
  }
  const out = /* @__PURE__ */ new Map();
  s.summary.windows.forEach((w2, i) => {
    work.n++;
    const el = irWindows[i];
    if (w2.room === null || el === void 0 || el.id !== w2.id) return;
    const list = out.get(w2.room) ?? [];
    list.push({ id: w2.id, el });
    out.set(w2.room, list);
  });
  return out;
}
var R7 = {
  id: "R7",
  weight: 1,
  // names (V) + the IR elements (E) + the window index (W) + the rooms (V) + each room's own
  // windows (at most W in all), per storey.
  cost: (storeys) => storeys.reduce((n, s) => n + 2 * s.summary.rooms.length + s.ir.elements.length + 2 * s.summary.windows.length, 1),
  judge(storeys, profile, work) {
    const target = profile.daylightTarget;
    const pct = `${fmtRatio(target.num * 100n, target.den, 2)} %`;
    const items = [];
    const skips = [];
    let meeting = 0;
    let worst = null;
    const evidence = new EvidenceList();
    for (const s of storeys) {
      const names = namesOf(s, work, storeys.length > 1);
      const byRoom = windowsByRoom(s, work);
      for (const r of s.summary.rooms) {
        work.n++;
        if (!isHabitable(r.uses)) continue;
        const net = r.net_area_m2 !== void 0;
        const aC = BigInt(Math.round((net ? r.net_area_m2 : r.area_m2) * 100));
        if (aC <= 0n) {
          skips.push({
            criterion: "R7",
            reason: "too-small",
            room: r.id,
            ...s.level !== void 0 ? { level: s.level } : {}
          });
          continue;
        }
        const own2 = byRoom.get(r.id) ?? [];
        let g = 0n;
        let defaults = own2.length > 0;
        for (const { el } of own2) {
          work.n++;
          g += lattice(el.width) * (lattice(el.head) - lattice(el.sill));
          if (el.sill !== WINDOW_SILL || el.head !== WINDOW_HEAD) defaults = false;
        }
        const v = { num: g, den: aC * 10n ** 10n };
        const p2 = ramp(v, { num: 0n, den: 1n }, target);
        items.push(p2);
        if (p2 === ONE) meeting++;
        if (worst === null || v.num * worst.v.den < worst.v.num * v.den) worst = { names, id: r.id, v };
        evidence.add(
          s,
          [r.id, ...own2.map((w2) => w2.id)],
          `glazing ${fmtRatio(g, 10n ** 12n, 2)} m\xB2 / ${net ? "net" : "centreline"} floor ${fmtRatio(aC, 100n, 2)} m\xB2 = ${fmtRatio(v.num, v.den, 4)} (target ${fmtRatio(target.num, target.den, 4)})${defaults ? "; heights default" : ""}`
        );
      }
    }
    if (items.length === 0) return skipped("R7", "too-few-items", skips);
    const p = meanPermyriad(items.map((x) => ({ p: x, w: 1 })));
    const n = items.length;
    const message = meeting === n ? `${n === 1 ? "The habitable room has" : `All ${n} habitable rooms have`} glazing of at least ${pct} of the floor area.` : `${meeting} of ${n} habitable room${n === 1 ? "" : "s"} ${meeting === 1 || n === 1 ? "reaches" : "reach"} glazing of ${pct} of the floor area; ${worst.names.get(worst.id)} has ${fmtRatio(worst.v.num * 100n, worst.v.den, 2)} %.`;
    return {
      measured: { num: meeting, den: n },
      p,
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips
    };
  }
};
function totalDepths(s, work) {
  const access = s.summary.access;
  work.n += access.edges.length;
  const g = accessDigraph(
    access.rooms.map((r) => r.id),
    access.edges
  );
  const nbrs = /* @__PURE__ */ new Map();
  for (const n of g.nodes) {
    const out2 = g.out(n);
    work.n += 1 + out2.length;
    nbrs.set(n, [...new Set(out2.map((e2) => e2.to))]);
  }
  const system = [];
  for (const r of access.rooms) {
    work.n++;
    if (r.depthFromEntrance !== null) system.push(r.id);
  }
  const out = /* @__PURE__ */ new Map();
  for (const id of system) {
    const dist2 = /* @__PURE__ */ new Map([[id, 0]]);
    const queue = [id];
    for (let i = 0; i < queue.length; i++) {
      const n = queue[i];
      const next = nbrs.get(n) ?? [];
      work.n += 1 + next.length;
      for (const m of next) {
        if (dist2.has(m)) continue;
        dist2.set(m, dist2.get(n) + 1);
        queue.push(m);
      }
    }
    let t = 0;
    for (const d of dist2.values()) t += d;
    out.set(id, t);
  }
  return out;
}
var R14 = {
  id: "R14",
  weight: 1,
  // names (V) + the graph and walks ((V + 2)·(V + 1 + 2E) bounds E + (V + 1 + 2E) + V + V·(V + 1
  // + 2E)) + the ranks (V²) + the common-room scan (V), on the one judged storey.
  cost: (storeys) => {
    const s = storeys.find((x) => !x.upper);
    if (!s) return 1;
    const v = s.summary.access.rooms.length;
    const e2 = s.summary.access.edges.length;
    return 1 + 2 * s.summary.rooms.length + (v + 2) * (v + 1 + 2 * e2) + v * v;
  },
  judge(storeys, _profile, work) {
    const { judged, skips } = groundStoreys("R14", storeys);
    if (judged.length === 0) return skipped("R14", "upper-storey", skips);
    const s = judged[0];
    if (!s.summary.access.hasEntrance) return skipped("R14", "no-entrance", skips);
    const t = totalDepths(s, work);
    const n = t.size;
    if (n < 3) return skipped("R14", "too-few-items", skips);
    const rank2 = /* @__PURE__ */ new Map();
    for (const [id, ti] of t) {
      let r = 1;
      for (const v of t.values()) {
        work.n++;
        if (v < ti) r++;
      }
      rank2.set(id, r);
    }
    const names = namesOf(s, work, storeys.length > 1);
    let best = null;
    for (const room of s.summary.rooms) {
      work.n++;
      const r = rank2.get(room.id);
      if (!isCommon(room.uses) || r === void 0) continue;
      if (best === null || r < best.r) best = { id: room.id, r };
    }
    if (best === null) return skipped("R14", "too-few-items", skips);
    const c = Math.ceil(n / 3);
    const p = best.r <= c ? ONE : ramp({ num: BigInt(best.r), den: 1n }, { num: BigInt(n), den: 1n }, { num: BigInt(c), den: 1n });
    const evidence = new EvidenceList();
    evidence.add(s, [best.id], `total depth ${t.get(best.id)}, rank ${best.r} of ${n}`);
    const heart = [...rank2].filter(([, r]) => r === 1).map(([id]) => id);
    if (best.r > 1) evidence.add(s, heart, `total depth ${t.get(heart[0])}, rank 1 of ${n}`);
    const named2 = heart.slice(0, 3).map((id) => names.get(id));
    const others = heart.length > 3 ? ` and ${heart.length - 3} more` : "";
    const message = best.r <= c ? `${capFirst(names.get(best.id))} ranks ${best.r} of ${n} rooms by total depth to every other space: at the heart of the plan.` : `${capFirst(names.get(best.id))} ranks ${best.r} of ${n} rooms by total depth to every other space; ${named2.join(" and ")}${others} ${heart.length === 1 ? "ranks" : "rank"} 1.`;
    return {
      measured: { num: best.r, den: n },
      p,
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips
    };
  }
};
var WET_USES = /* @__PURE__ */ new Set(["bath", "wc", "utility"]);
var CIRCULATION_USES = /* @__PURE__ */ new Set(["hall", "circulation", "entry"]);
var isWetUse = (uses) => uses.some((u) => WET_USES.has(u));
var isCirculationRoom2 = (uses) => uses.some((u) => CIRCULATION_USES.has(u)) && !isPublic(uses) && !uses.includes("bedroom");
var irRoomsOf = (s) => s.ir.elements.filter((e2) => e2.kind === "room");
var ringSize = (r) => r.poly?.length ?? 4;
function latticeRing(r, work) {
  const pts = r.poly ?? rectRing({ x: r.at.x, y: r.at.y, w: r.size.w, h: r.size.h });
  const out = [];
  for (const p of pts) {
    work.n++;
    const q = { x: lattice(p.x), y: lattice(p.y) };
    const last = out[out.length - 1];
    if (last === void 0 || last.x !== q.x || last.y !== q.y) out.push(q);
  }
  while (out.length > 1 && out[0].x === out[out.length - 1].x && out[0].y === out[out.length - 1].y) out.pop();
  return out;
}
function cornersOf(ring, work) {
  const out = [];
  const n = ring.length;
  for (let i = 0; i < n; i++) {
    work.n++;
    const a = ring[(i + n - 1) % n];
    const b = ring[i];
    const c = ring[(i + 1) % n];
    const cr = (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x);
    if (cr !== 0n) out.push(b);
  }
  return out;
}
function usesOf(s, work) {
  const out = /* @__PURE__ */ new Map();
  for (const r of s.summary.rooms) {
    work.n++;
    out.set(r.id, r.uses);
  }
  return out;
}
function nonDwelling(storeys, work) {
  const all = storeys.flatMap((s) => s.summary.rooms);
  work.n += all.length;
  return dwellingReading(all.map((r) => ({ id: r.id, label: r.label, uses: r.uses }))) === "non-residential";
}
var plural2 = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
var levelOf2 = (s) => s.level !== void 0 ? { level: s.level } : {};
var BED_WORDS = /* @__PURE__ */ pure(
  () => new Set(definingItems("bedroom").flatMap((i) => [i.category, ...i.or ?? []]))
);
var R6_SURFACES = /* @__PURE__ */ new Set(["counter", "worktop"]);
var r6Zones = (category) => R6_SURFACES.has(category) ? [] : fixtureSpec(category)?.zones ?? [];
var r6Judges = (category) => r6Zones(category).length > 0 || BED_WORDS.has(category);
function strictlyInside(p, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i];
    const b = ring[j];
    const cr = (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
    if (cr === 0n && (a.x < b.x ? a.x : b.x) <= p.x && p.x <= (a.x < b.x ? b.x : a.x) && (a.y < b.y ? a.y : b.y) <= p.y && p.y <= (a.y < b.y ? b.y : a.y))
      return false;
    if (a.y > p.y !== b.y > p.y) {
      const lhs = (p.x - a.x) * (b.y - a.y);
      const rhs = (b.x - a.x) * (p.y - a.y);
      if (b.y > a.y ? lhs < rhs : lhs > rhs) inside = !inside;
    }
  }
  return inside;
}
var R6 = {
  id: "R6",
  weight: 1,
  // the dwelling reading (V) + names (V) + uses (V) + the elements (E) + the rings (Σ ring
  // vertices) + per piece: one unit, plus a containment test over every ring when the piece names
  // no room.
  cost: (storeys) => storeys.reduce((n, s) => {
    const rooms = irRoomsOf(s);
    const verts = rooms.reduce((k, r) => k + ringSize(r), 0);
    const pieces = s.ir.elements.filter((e2) => e2.kind === "furniture");
    const lookups = pieces.filter((f) => f.room === void 0 && r6Judges(f.category)).length;
    return n + 3 * s.summary.rooms.length + s.ir.elements.length + verts + pieces.length + lookups * (rooms.length + verts);
  }, 1),
  judge(storeys, _profile, work) {
    if (nonDwelling(storeys, work)) return skipped("R6", "non-dwelling");
    let pieces = 0;
    let mismatches = 0;
    const evidence = new EvidenceList();
    let first = null;
    for (const s of storeys) {
      const names = namesOf(s, work, storeys.length > 1);
      const uses = usesOf(s, work);
      const rings = [];
      const furniture = [];
      for (const e2 of s.ir.elements) {
        work.n++;
        if (e2.kind === "room") rings.push({ id: e2.id, ring: latticeRing(e2, work) });
        else if (e2.kind === "furniture") furniture.push(e2);
      }
      for (const f of furniture) {
        work.n++;
        if (!r6Judges(f.category)) continue;
        const zones = r6Zones(f.category);
        let room = f.room;
        if (room === void 0) {
          const c = { x: 2n * lattice(f.at.x) + lattice(f.size.w), y: 2n * lattice(f.at.y) + lattice(f.size.h) };
          for (const r of rings) {
            work.n += 1 + r.ring.length;
            if (strictlyInside(
              c,
              r.ring.map((p2) => ({ x: 2n * p2.x, y: 2n * p2.y }))
            )) {
              room = r.id;
              break;
            }
          }
        }
        const u = room === void 0 ? void 0 : uses.get(room);
        if (room === void 0 || u === void 0 || u.length === 0) continue;
        pieces++;
        const ok = zones.length > 0 ? zones.includes("wet") && isWetUse(u) || zones.includes("kitchen") && u.includes("kitchen") : u.includes("bedroom") || !(isPublic(u) || isWetUse(u));
        if (ok) continue;
        mismatches++;
        const want = zones.length > 0 ? zones.map((z) => z === "wet" ? "a bath, WC or utility" : "a kitchen").join(" or ") : "a bedroom";
        evidence.add(s, [f.id, room], `${f.category} in a room with uses ${u.join(" ")}: wants ${want} use`);
        first ??= { names, room, category: f.category };
      }
    }
    if (pieces === 0) return skipped("R6", "too-few-items");
    const good = pieces - mismatches;
    const p = ramp({ num: BigInt(good), den: BigInt(pieces) }, { num: 0n, den: 1n }, { num: 1n, den: 1n });
    const message = first ? `A ${first.category} stands in ${first.names.get(first.room)}, whose uses do not fit it: ${mismatches} of ${plural2(pieces, "judged piece")} ${mismatches === 1 ? "is" : "are"} in a room of the wrong use.` : `Every judged piece (${plural2(pieces, "piece")}: plumbing, kitchen fittings, beds) stands in a room of its use.`;
    return {
      measured: { num: good, den: pieces },
      p,
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips: []
    };
  }
};
var r9Judges = (uses) => isHabitable(uses) || uses.includes("bath") || uses.includes("wc");
var r18Judges = (uses) => uses.includes("bedroom") || uses.includes("bath") || uses.includes("kitchen");
var r9Ramp = (habitable) => habitable ? { zero: { num: 3n, den: 1n }, one: { num: 2n, den: 1n } } : { zero: { num: 7n, den: 2n }, one: { num: 5n, den: 2n } };
var minRectCriterionCost = (pick) => (storeys) => storeys.reduce((n, s) => {
  const uses = new Map(s.summary.rooms.map((r) => [r.id, r.uses]));
  let k = n + 2 * s.summary.rooms.length + s.ir.elements.length;
  for (const r of irRoomsOf(s)) {
    if (!pick(uses.get(r.id) ?? [])) continue;
    k += 1 + ringSize(r) + minRectCost(ringSize(r));
  }
  return k;
}, 1);
var R9 = {
  id: "R9",
  weight: 1,
  cost: minRectCriterionCost(r9Judges),
  judge(storeys, _profile, work) {
    const items = [];
    const skips = [];
    let meeting = 0;
    let worst = null;
    const evidence = new EvidenceList();
    for (const s of storeys) {
      const names = namesOf(s, work, storeys.length > 1);
      const uses = usesOf(s, work);
      for (const r of s.ir.elements) {
        work.n++;
        if (r.kind !== "room") continue;
        const room = r;
        const u = uses.get(room.id) ?? [];
        if (!r9Judges(u)) continue;
        const { zero, one } = r9Ramp(isHabitable(u));
        let long = 1n;
        let short = 1n;
        if (!room.circle) {
          const mr = minAreaRect(latticeRing(room, work), work);
          if (mr === null) {
            skips.push({ criterion: "R9", reason: "too-small", room: room.id, ...levelOf2(s) });
            continue;
          }
          long = mr.long;
          short = mr.short;
        }
        const p2 = ramp({ num: long, den: short }, zero, one);
        items.push(p2);
        if (p2 === ONE) meeting++;
        if (worst === null || long * worst.short > worst.long * short) worst = { names, id: room.id, long, short };
        evidence.add(
          s,
          [room.id],
          `aspect ${fmtRatio(long, short, 2)} of the ${room.circle ? "circle" : "minimum enclosing rectangle"} (score 1 at ${fmtRatio(one.num, one.den, 1)}, 0 at ${fmtRatio(zero.num, zero.den, 1)})`
        );
      }
    }
    if (items.length === 0) return skipped("R9", "too-few-items", skips);
    const p = meanPermyriad(items.map((x) => ({ p: x, w: 1 })));
    const n = items.length;
    const message = meeting === n ? `${n === 1 ? "The judged room is" : `All ${n} judged rooms are`} no longer than 2:1 (2.5:1 for a bathroom or WC).` : `${meeting} of ${plural2(n, "room")} ${meeting === 1 || n === 1 ? "keeps" : "keep"} to 2:1 (2.5:1 for a bathroom or WC); ${worst.names.get(worst.id)} is ${fmtRatio(worst.long, worst.short, 2)}:1.`;
    return {
      measured: { num: meeting, den: n },
      p,
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips
    };
  }
};
var R18 = {
  id: "R18",
  weight: 1,
  cost: minRectCriterionCost(r18Judges),
  judge(storeys, _profile, work) {
    const items = [];
    const skips = [];
    let meeting = 0;
    let worst = null;
    const evidence = new EvidenceList();
    for (const s of storeys) {
      const names = namesOf(s, work, storeys.length > 1);
      const uses = usesOf(s, work);
      for (const r of s.ir.elements) {
        work.n++;
        if (r.kind !== "room") continue;
        const room = r;
        if (!r18Judges(uses.get(room.id) ?? [])) continue;
        if (room.circle) {
          skips.push({ criterion: "R18", reason: "curved-room", room: room.id, ...levelOf2(s) });
          continue;
        }
        const ring = latticeRing(room, work);
        const mr = minAreaRect(ring, work);
        if (mr === null) {
          skips.push({ criterion: "R18", reason: "too-small", room: room.id, ...levelOf2(s) });
          continue;
        }
        const v = { num: latticeArea2(ring) * mr.norm2, den: 2n * mr.long * mr.short };
        const p2 = ramp(v, { num: 3n, den: 4n }, { num: 9n, den: 10n });
        items.push(p2);
        if (p2 === ONE) meeting++;
        if (worst === null || v.num * worst.v.den < worst.v.num * v.den) worst = { names, id: room.id, v };
        evidence.add(
          s,
          [room.id],
          `floor / minimum enclosing rectangle = ${fmtRatio(v.num, v.den, 4)} (score 1 at 0.9, 0 at 0.75)`
        );
      }
    }
    if (items.length === 0) return skipped("R18", "too-few-items", skips);
    const p = meanPermyriad(items.map((x) => ({ p: x, w: 1 })));
    const n = items.length;
    const message = meeting === n ? `${n === 1 ? "The judged room fills" : `All ${n} judged rooms fill`} at least 90 % of ${n === 1 ? "its" : "their"} enclosing rectangle.` : `${meeting} of ${plural2(n, "bedroom, bathroom or kitchen", "bedrooms, bathrooms or kitchens")} ${meeting === 1 || n === 1 ? "fills" : "fill"} 90 % of the enclosing rectangle; ${worst.names.get(worst.id)} fills ${fmtRatio(worst.v.num * 100n, worst.v.den, 1)} %.`;
    return {
      measured: { num: meeting, den: n },
      p,
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips
    };
  }
};
var R11 = {
  id: "R11",
  weight: 1,
  // the dwelling reading (V) + names (V) + uses (V) + the room scan (V) + each kitchen's edge
  // scan (K·E).
  cost: (storeys) => storeys.reduce((n, s) => {
    const k = s.summary.rooms.filter((r) => r.uses.includes("kitchen")).length;
    return n + 4 * s.summary.rooms.length + k * s.summary.access.edges.length;
  }, 1),
  judge(storeys, _profile, work) {
    if (nonDwelling(storeys, work)) return skipped("R11", "non-dwelling");
    let kitchens = 0;
    let linked = 0;
    const evidence = new EvidenceList();
    let first = null;
    for (const s of storeys) {
      const names = namesOf(s, work, storeys.length > 1);
      const uses = usesOf(s, work);
      for (const r of s.summary.rooms) {
        work.n++;
        if (!r.uses.includes("kitchen")) continue;
        kitchens++;
        if (isCommon(r.uses)) {
          linked++;
          evidence.add(s, [r.id], "open plan: the kitchen has a living or dining use");
          continue;
        }
        let via = null;
        for (const e2 of s.summary.access.edges) {
          work.n++;
          if (via || e2.ambiguous) continue;
          const [a, b] = e2.between;
          const other = a === r.id ? b : b === r.id ? a : null;
          if (other !== null && isCommon(uses.get(other) ?? [])) via = { edge: e2.doorId, room: other };
        }
        if (via) {
          linked++;
          evidence.add(s, [r.id, via.edge, via.room], "a door or opening joins the kitchen to a living or dining room");
        } else {
          evidence.add(s, [r.id], "no door or opening to a living or dining room");
          first ??= { names, id: r.id };
        }
      }
    }
    if (kitchens === 0) return skipped("R11", "too-few-items");
    const p = ramp({ num: BigInt(linked), den: BigInt(kitchens) }, { num: 0n, den: 1n }, { num: 1n, den: 1n });
    const message = first ? `${capFirst(first.names.get(first.id))} has no door or opening to a living or dining room: ${linked} of ${plural2(kitchens, "kitchen")} ${linked === 1 || kitchens === 1 ? "is" : "are"} linked to where people eat.` : kitchens === 1 ? "The kitchen opens onto a living or dining room, or shares one." : `All ${kitchens} kitchens open onto a living or dining room, or share one.`;
    return {
      measured: { num: linked, den: kitchens },
      p,
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips: []
    };
  }
};
var R12 = {
  id: "R12",
  weight: 1,
  // the dwelling reading (V) + uses (V) + the room scan (V) + the windows (W), per storey.
  cost: (storeys) => storeys.reduce((n, s) => n + 3 * s.summary.rooms.length + s.summary.windows.length, 1),
  judge(storeys, _profile, work) {
    if (nonDwelling(storeys, work)) return skipped("R12", "non-dwelling");
    const facings = [];
    const ids = [];
    let habitable = 0;
    let site;
    for (const s of storeys) {
      site ??= siteOrientation(siteBlock(s.ir));
      const uses = usesOf(s, work);
      for (const r of s.summary.rooms) {
        work.n++;
        if (isHabitable(r.uses)) habitable++;
      }
      for (const w2 of s.summary.windows) {
        work.n++;
        if (w2.room === null || !isHabitable(uses.get(w2.room) ?? [])) continue;
        if (ids.length < MAX_EVIDENCE) ids.push(w2.id);
        if (!facings.includes(w2.facing)) facings.push(w2.facing);
      }
    }
    if (habitable === 0) return skipped("R12", "too-few-items");
    const sorted = FACINGS.filter((f) => facings.includes(f));
    const pole = site ? oppositeLetter(site.equator_side) : null;
    const p = sorted.length === 0 ? 0 : sorted.length >= 2 ? ONE : sorted[0] === pole ? 0 : ONE / 2;
    const evidence = new EvidenceList();
    evidence.add(
      storeys[0],
      ids,
      `habitable windows face ${sorted.length === 0 ? "nothing" : sorted.join(", ")}` + (pole ? `; the pole side is ${pole}` : "")
    );
    const message = sorted.length === 0 ? "No habitable room has a window: the dwelling has no aspect." : sorted.length >= 2 ? `The habitable rooms look out on ${sorted.length} sides (${sorted.join(", ")}): a dual-aspect dwelling.` : sorted[0] === pole ? `Every habitable window faces ${sorted[0]}, the pole side: a single-aspect dwelling turned away from the sun.` : `Every habitable window faces ${sorted[0]}: a single-aspect dwelling.`;
    return {
      measured: { num: sorted.length, den: 1 },
      p,
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips: []
    };
  }
};
function componentsOf(nodes, nbrs, keep, work) {
  const label = /* @__PURE__ */ new Map();
  for (const start of nodes) {
    work.n++;
    if (label.has(start) || !keep(start)) continue;
    label.set(start, start);
    const queue = [start];
    for (let q = 0; q < queue.length; q++) {
      for (const m of nbrs.get(queue[q]) ?? []) {
        work.n++;
        if (label.has(m) || !keep(m)) continue;
        label.set(m, start);
        queue.push(m);
      }
    }
  }
  return label;
}
var R15 = {
  id: "R15",
  weight: 1,
  // names (V) + uses (V) + the edge filter (E) + the neighbour lists (2E) + two component
  // passes (each ≤ V + 2E) + the bedroom scan (V) + the touch sets (2E) + the pairs (B², and
  // each pair's touch scan, ≤ B·2E in all), with V counting the rooms and the access nodes.
  cost: (storeys) => storeys.filter((s) => !s.upper).reduce((n, s) => {
    const v = s.summary.rooms.length + s.summary.access.rooms.length;
    const e2 = s.summary.access.edges.length;
    const b = s.summary.rooms.filter((r) => isBedroomOnly(r.uses)).length;
    return n + 5 * v + 9 * e2 + b * b + 2 * b * e2;
  }, 1),
  judge(storeys, _profile, work) {
    const { judged, skips } = groundStoreys("R15", storeys);
    if (judged.length === 0) return skipped("R15", "upper-storey", skips);
    let bedroomsSeen = 0;
    let pairs = 0;
    let zoned = 0;
    const evidence = new EvidenceList();
    let first = null;
    for (const s of judged) {
      const names = namesOf(s, work, storeys.length > 1);
      const uses = usesOf(s, work);
      const isCirc = (id) => isCirculationRoom2(uses.get(id) ?? []);
      work.n += s.summary.access.edges.length;
      const nbrs = /* @__PURE__ */ new Map();
      for (const e2 of s.summary.access.edges) {
        if (e2.ambiguous || e2.between.includes("exterior")) continue;
        const [a, b] = e2.between;
        work.n += 2;
        for (const [x, y] of [
          [a, b],
          [b, a]
        ]) {
          const list = nbrs.get(x);
          if (list) list.push(y);
          else nbrs.set(x, [y]);
        }
      }
      const ids = [...s.summary.rooms.map((r) => r.id), ...s.summary.access.rooms.map((r) => r.id)];
      const joined = componentsOf(ids, nbrs, () => true, work);
      const circ = componentsOf(ids, nbrs, isCirc, work);
      const beds = [];
      for (const r of s.summary.rooms) {
        work.n++;
        if (isBedroomOnly(r.uses)) beds.push(r.id);
      }
      bedroomsSeen += beds.length;
      const touches = /* @__PURE__ */ new Map();
      for (const bed of beds) {
        const t = [];
        for (const m of nbrs.get(bed) ?? []) {
          work.n++;
          const c = circ.get(m);
          if (c !== void 0 && !t.includes(c)) t.push(c);
        }
        touches.set(bed, t);
      }
      for (let i = 0; i < beds.length; i++) {
        for (let j = i + 1; j < beds.length; j++) {
          work.n++;
          const a = beds[i];
          const b = beds[j];
          const ja = joined.get(a);
          if (ja === void 0 || ja !== joined.get(b)) continue;
          pairs++;
          const ta = touches.get(a);
          const tb = touches.get(b);
          work.n += ta.length;
          if (ta.some((c) => tb.includes(c))) {
            zoned++;
            evidence.add(s, [a, b], "joined through circulation rooms only");
          } else {
            evidence.add(s, [a, b], "every path between them passes a room that is not circulation");
            first ??= { names, a, b };
          }
        }
      }
    }
    if (bedroomsSeen < 2 || pairs === 0) return skipped("R15", "too-few-items", skips);
    const p = ramp({ num: BigInt(zoned), den: BigInt(pairs) }, { num: 0n, den: 1n }, { num: 1n, den: 1n });
    const message = first ? `${capFirst(first.names.get(first.a))} and ${first.names.get(first.b)} are not joined through a hall or corridor alone: ${zoned} of ${plural2(pairs, "bedroom pair")} ${zoned === 1 || pairs === 1 ? "shares" : "share"} a night zone.` : `Every bedroom pair (${plural2(pairs, "pair")}) opens off a common hall or corridor: one night zone.`;
    return {
      measured: { num: zoned, den: pairs },
      p,
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips
    };
  }
};
var R16_SMALL_ROOM_CM2 = 1500n;
var R16_CORNER = /* @__PURE__ */ lattice(600);
var R16 = {
  id: "R16",
  weight: 1,
  // names (V) + the IR elements (E) + the corner rings (2 · Σ ring vertices) + the door index
  // (D) + per door, two sides each scanning its room's corners.
  cost: (storeys) => storeys.reduce((n, s) => {
    const rooms = irRoomsOf(s);
    const verts = rooms.reduce((k, r) => k + ringSize(r), 0);
    const maxRing = rooms.reduce((k, r) => Math.max(k, ringSize(r)), 0);
    const d = s.summary.doors.length;
    return n + s.summary.rooms.length + s.ir.elements.length + 2 * verts + d * (3 + 2 * maxRing);
  }, 1),
  judge(storeys, _profile, work) {
    let items = 0;
    let passes = 0;
    const skips = [];
    const evidence = new EvidenceList();
    let first = null;
    for (const s of storeys) {
      const names = namesOf(s, work, storeys.length > 1);
      const skippedRooms = /* @__PURE__ */ new Set();
      const rooms = /* @__PURE__ */ new Map();
      const irDoors = [];
      for (const e2 of s.ir.elements) {
        work.n++;
        if (e2.kind === "door") irDoors.push(e2);
        if (e2.kind !== "room") continue;
        const room = e2;
        if (room.circle) {
          rooms.set(room.id, null);
          continue;
        }
        const corners = cornersOf(latticeRing(room, work), work);
        const rectilinear = corners.every((c, i) => {
          const d = corners[(i + 1) % corners.length];
          return c.x === d.x || c.y === d.y;
        });
        rooms.set(room.id, rectilinear && corners.length >= 4 ? corners : null);
      }
      const area = new Map(
        s.summary.rooms.map((r) => [
          r.id,
          isCirculationRoom2(r.uses) ? R16_SMALL_ROOM_CM2 : BigInt(Math.round(r.area_m2 * 100))
        ])
      );
      for (let i = 0; i < s.summary.doors.length; i++) {
        work.n++;
        const sd = s.summary.doors[i];
        const d = irDoors[i];
        if (d === void 0 || d.id !== sd.id || sd.between.length !== 2 || sd.between.includes("exterior")) continue;
        const t = d.host ? lattice(d.host.thickness) : 0n;
        const limit = t > R16_CORNER ? t : R16_CORNER;
        const half2 = t / 2n;
        const at = { x: lattice(d.at.x), y: lattice(d.at.y) };
        const w2 = lattice(d.width);
        const horizontal = d.host ? Math.abs(d.host.b.x - d.host.a.x) >= Math.abs(d.host.b.y - d.host.a.y) : null;
        for (const side of sd.between) {
          work.n++;
          const a = area.get(side);
          const c = rooms.get(side);
          if (a === void 0 || c === void 0 || a >= R16_SMALL_ROOM_CM2) continue;
          if (c === null) {
            if (!skippedRooms.has(side)) {
              skippedRooms.add(side);
              skips.push({ criterion: "R16", reason: "non-rectangular-room", room: side, ...levelOf2(s) });
            }
            continue;
          }
          let best = null;
          for (let k = 0; k < c.length; k++) {
            work.n++;
            const p2 = c[k];
            const q = c[(k + 1) % c.length];
            const hz = p2.y === q.y;
            if (horizontal !== null && hz !== horizontal) continue;
            const lo = hz ? p2.x < q.x ? p2.x : q.x : p2.y < q.y ? p2.y : q.y;
            const hi = hz ? p2.x < q.x ? q.x : p2.x : p2.y < q.y ? q.y : p2.y;
            const u = hz ? at.x : at.y;
            const offRaw = hz ? at.y - p2.y : at.x - p2.x;
            const off = offRaw < 0n ? -offRaw : offRaw;
            if (u < lo || u > hi || off > half2) continue;
            const toLo = 2n * (u - lo) - w2;
            const toHi = 2n * (hi - u) - w2;
            let nib2 = toLo < toHi ? toLo : toHi;
            if (nib2 < 0n) nib2 = 0n;
            const nib = nib2 / 2n;
            if (best === null || off < best.off) best = { off, nib };
          }
          if (best === null) {
            skips.push({ criterion: "R16", reason: "door-off-ring", room: side, ...levelOf2(s) });
            continue;
          }
          items++;
          if (best.nib <= limit) passes++;
          else first ??= { names, room: side, nib: best.nib };
          evidence.add(
            s,
            [d.id, side],
            `jamb ${fmtRatio(best.nib, 1000n, 0)} mm from the room's nearest corner (a corner door at most ${fmtRatio(limit, 1000n, 0)} mm)`
          );
        }
      }
    }
    if (items === 0) return skipped("R16", "too-few-items", skips);
    const p = ramp({ num: BigInt(passes), den: BigInt(items) }, { num: 0n, den: 1n }, { num: 1n, den: 1n });
    const message = first ? `A door into ${first.names.get(first.room)} stands ${fmtRatio(first.nib, 1000n, 0)} mm from the room's nearest corner: ${passes} of ${plural2(items, "door")} into a room under 15 m\xB2 ${passes === 1 || items === 1 ? "sits" : "sit"} at a corner.` : `Every door into a room under 15 m\xB2 (${plural2(items, "door")}) sits at a corner, leaving the walls whole.`;
    return {
      measured: { num: passes, den: items },
      p,
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips
    };
  }
};
var R17_GAP = /* @__PURE__ */ lattice(100);
var R17_MIN_ROOMS = 4;
var R17 = {
  id: "R17",
  weight: 1,
  // uses (V) + the elements (E) + the walls + the lines (L ≤ ring vertices + wall segments),
  // added (L), sorted (L·(⌈log₂(L+1)⌉ + 1)) and walked (L).
  cost: (storeys) => storeys.reduce((n, s) => {
    const verts = irRoomsOf(s).reduce((k, r) => k + ringSize(r), 0);
    const segs = s.ir.walls.reduce((k, w2) => k + w2.points.length, 0);
    const l = verts + segs;
    let lg = 0;
    while (2 ** lg < l + 1) lg++;
    return n + s.summary.rooms.length + s.ir.elements.length + s.ir.walls.length + 3 * l + l * (lg + 1);
  }, 1),
  judge(storeys, _profile, work) {
    const items = [];
    let clustersAll = 0;
    let roomsAll = 0;
    const evidence = new EvidenceList();
    let worst = null;
    for (const s of storeys) {
      const uses = usesOf(s, work);
      const xs = [];
      const ys = [];
      let oblique = 0;
      const ids = [];
      const addEdge = (p2, q) => {
        work.n++;
        if (p2.x === q.x && p2.y === q.y) return;
        if (p2.x === q.x) xs.push(p2.x);
        else if (p2.y === q.y) ys.push(p2.y);
        else oblique++;
      };
      let rooms = 0;
      let nonCirc = 0;
      for (const e2 of s.ir.elements) {
        work.n++;
        if (e2.kind !== "room") continue;
        const room = e2;
        const u = uses.get(room.id) ?? [];
        if (u.length > 0) {
          rooms++;
          if (!isCirculationRoom2(u)) nonCirc++;
        }
        if (room.circle) continue;
        if (ids.length < MAX_EVIDENCE) ids.push(room.id);
        const ring = latticeRing(room, work);
        for (let i = 0; i < ring.length; i++) addEdge(ring[i], ring[(i + 1) % ring.length]);
      }
      for (const w2 of s.ir.walls) {
        work.n++;
        for (const seg of segmentsOfWall(w2)) {
          if (seg.arc) {
            work.n++;
            continue;
          }
          addEdge({ x: lattice(seg.a.x), y: lattice(seg.a.y) }, { x: lattice(seg.b.x), y: lattice(seg.b.y) });
        }
      }
      const denom = nonCirc > 0 ? nonCirc : rooms;
      if (denom < R17_MIN_ROOMS) continue;
      const clusters = (vals) => {
        vals.sort((a, b) => {
          work.n++;
          return a < b ? -1 : a > b ? 1 : 0;
        });
        let c = 0;
        for (let i = 0; i < vals.length; i++) {
          work.n++;
          if (i === 0 || vals[i] - vals[i - 1] > R17_GAP) c++;
        }
        return c;
      };
      const cx = clusters(xs);
      const cy = clusters(ys);
      const v2 = { num: BigInt(cx + cy), den: BigInt(denom) };
      items.push(ramp(v2, { num: 5n, den: 2n }, { num: 3n, den: 2n }));
      clustersAll += cx + cy;
      roomsAll += denom;
      if (worst === null || v2.num * worst.v.den > worst.v.num * v2.den) worst = { s, v: v2 };
      evidence.add(
        s,
        ids,
        // The two directions' counts, smaller first: a quarter turn swaps x and y, never the pair.
        `${Math.min(cx, cy)} + ${Math.max(cx, cy)} axes in the two directions over ${plural2(denom, "room")} = ${fmtRatio(v2.num, v2.den, 2)} (score 1 at 1.5, 0 at 2.5)` + (oblique > 0 ? `; ${plural2(oblique, "oblique edge")} not counted` : "")
      );
    }
    if (items.length === 0) return skipped("R17", "too-few-items");
    const p = meanPermyriad(items.map((x) => ({ p: x, w: 1 })));
    const v = worst.v;
    const at = worst.s.level !== void 0 && storeys.length > 1 ? ` on level ${worst.s.level}` : "";
    const message = p === ONE ? `The edges fall on ${fmtRatio(v.num, v.den, 2)} axes per room${at} at most: a few shared datums.` : `The edges fall on ${fmtRatio(v.num, v.den, 2)} distinct axes per room${at}; walls lined up within 100 mm on fewer axes read as one ordered plan.`;
    return {
      measured: { num: clustersAll, den: roomsAll },
      p,
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips: []
    };
  }
};
var isSanitary = (uses) => uses.includes("bath") || uses.includes("wc");
var R20_OVERLAP = /* @__PURE__ */ lattice(1);
var cross3 = (a, b, p) => (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
function convexPieces(ring, work, convexKnown = false) {
  const n = ring.length;
  if (n < 3) return [];
  let area2 = 0n;
  for (let i = 0; i < n; i++) {
    work.n++;
    const a = ring[i];
    const b = ring[(i + 1) % n];
    area2 += a.x * b.y - b.x * a.y;
  }
  if (area2 === 0n) return [];
  const turned = area2 > 0n ? [...ring] : [...ring].reverse();
  if (convexKnown) return [turned];
  let least = 0;
  for (let i = 1; i < n; i++) {
    work.n++;
    const p = turned[i];
    const q = turned[least];
    if (p.x < q.x || p.x === q.x && p.y < q.y) least = i;
  }
  const wound = [...turned.slice(least), ...turned.slice(0, least)];
  let convex = true;
  for (let i = 0; i < n && convex; i++) {
    work.n++;
    if (cross3(wound[i], wound[(i + 1) % n], wound[(i + 2) % n]) < 0n) convex = false;
  }
  if (convex) return [wound];
  const pts = wound;
  const out = [];
  while (pts.length > 3) {
    let cut = false;
    const m = pts.length;
    for (let i = 0; i < m && !cut; i++) {
      work.n++;
      const a = pts[(i + m - 1) % m];
      const b = pts[i];
      const c = pts[(i + 1) % m];
      const turn = cross3(a, b, c);
      if (turn === 0n) {
        pts.splice(i, 1);
        cut = true;
        continue;
      }
      if (turn < 0n) continue;
      let empty = true;
      for (const p of pts) {
        work.n++;
        if (p === a || p === b || p === c) continue;
        if (cross3(a, b, p) >= 0n && cross3(b, c, p) >= 0n && cross3(c, a, p) >= 0n) {
          empty = false;
          break;
        }
      }
      if (!empty) continue;
      out.push([a, b, c]);
      pts.splice(i, 1);
      cut = true;
    }
    if (!cut) return [];
  }
  if (cross3(pts[0], pts[1], pts[2]) > 0n) out.push(pts);
  return out;
}
function edgeSeparates(p, q, work) {
  const s2 = R20_OVERLAP * R20_OVERLAP;
  for (let i = 0; i < p.length; i++) {
    const a = p[i];
    const b = p[(i + 1) % p.length];
    const len2 = (b.x - a.x) * (b.x - a.x) + (b.y - a.y) * (b.y - a.y);
    let all = true;
    for (const v of q) {
      work.n++;
      const c = cross3(a, b, v);
      if (c > 0n && c * c > s2 * len2) {
        all = false;
        break;
      }
    }
    if (all) return true;
  }
  return false;
}
var floorReads = (n, kind) => kind === "rect" ? n : kind === "circle" ? 3 * n : n * n * n + n * n + 5 * n;
var piecePairReads = (a, b) => 18 * a * b;
var R20 = {
  id: "R20",
  weight: 1,
  // One storey: nothing. Else 3V + E per storey, S² for the sort, each wet room's floor, and per
  // pair of neighbouring wet storeys X, Y in closed form: 2 units a pair, plus piecePairReads for
  // every pair but the rectangle pairs.
  cost: (storeys) => {
    if (storeys.length < 2) return 1;
    let n = 1 + storeys.length * storeys.length;
    const wet = [];
    for (const s of storeys) {
      n += 3 * s.summary.rooms.length + s.ir.elements.length;
      const ids = new Set(s.summary.rooms.filter((r) => isSanitary(r.uses)).map((r) => r.id));
      const rooms = irRoomsOf(s).filter((r) => ids.has(r.id));
      if (rooms.length === 0) continue;
      for (const r of rooms) n += floorReads(ringSize(r), r.circle ? "circle" : r.poly ? "polygon" : "rect");
      wet.push({
        level: s.level ?? 0,
        rooms: rooms.length,
        rects: rooms.filter((r) => !r.poly).length,
        vertices: rooms.reduce((v, r) => v + ringSize(r), 0)
      });
    }
    wet.sort((a, b) => a.level - b.level);
    for (let k = 0; k + 1 < wet.length; k++) {
      const x = wet[k];
      const y = wet[k + 1];
      const pieces = piecePairReads(x.vertices, y.vertices) - x.rects * y.rects * piecePairReads(4, 4);
      n += 2 * x.rooms * y.rooms + pieces;
    }
    return n;
  },
  judge(storeys, _profile, work) {
    if (storeys.length < 2) return skipped("R20", "too-few-items");
    const wet = [];
    for (const s of storeys) {
      const uses = usesOf(s, work);
      const floors = [];
      for (const r of s.ir.elements) {
        work.n++;
        if (r.kind !== "room" || !isSanitary(uses.get(r.id) ?? [])) continue;
        let ring = null;
        let x0;
        let y0;
        let x1;
        let y1;
        if (r.poly) {
          ring = cornersOf(latticeRing(r, work), work);
          x0 = y0 = x1 = y1 = 0n;
          for (const [i, p2] of ring.entries()) {
            if (i === 0 || p2.x < x0) x0 = p2.x;
            if (i === 0 || p2.y < y0) y0 = p2.y;
            if (i === 0 || p2.x > x1) x1 = p2.x;
            if (i === 0 || p2.y > y1) y1 = p2.y;
          }
        } else {
          work.n += ringSize(r);
          x0 = lattice(r.at.x);
          y0 = lattice(r.at.y);
          x1 = x0 + lattice(r.size.w);
          y1 = y0 + lattice(r.size.h);
        }
        floors.push({ room: r, x0, y0, x1, y1, pieces: null, ring, circle: r.circle !== void 0 });
      }
      if (floors.length === 0) continue;
      let at = wet.length;
      while (at > 0 && (wet[at - 1].s.level ?? 0) > (s.level ?? 0)) {
        work.n++;
        at--;
      }
      wet.splice(at, 0, { s, floors });
    }
    if (wet.length < 2) return skipped("R20", "too-few-items");
    const piecesOf = (f) => {
      if (f.pieces === null) {
        f.pieces = f.ring ? convexPieces(f.ring, work, f.circle) : [
          [
            { x: f.x0, y: f.y0 },
            { x: f.x1, y: f.y0 },
            { x: f.x1, y: f.y1 },
            { x: f.x0, y: f.y1 }
          ]
        ];
      }
      return f.pieces;
    };
    const floorsOverlap = (a, b) => {
      const ox = (a.x1 < b.x1 ? a.x1 : b.x1) - (a.x0 > b.x0 ? a.x0 : b.x0);
      const oy = (a.y1 < b.y1 ? a.y1 : b.y1) - (a.y0 > b.y0 ? a.y0 : b.y0);
      if (ox <= R20_OVERLAP || oy <= R20_OVERLAP) return false;
      if (!a.ring && !b.ring) return true;
      for (const p2 of piecesOf(a))
        for (const q of piecesOf(b)) if (!edgeSeparates(p2, q, work) && !edgeSeparates(q, p2, work)) return true;
      return false;
    };
    const partner = /* @__PURE__ */ new Map();
    for (let k = 0; k + 1 < wet.length; k++) {
      const lo = wet[k];
      const hi = wet[k + 1];
      for (const a of lo.floors)
        for (const b of hi.floors) {
          work.n++;
          if (partner.has(a.room) && partner.has(b.room)) continue;
          work.n++;
          if (!floorsOverlap(a, b)) continue;
          if (!partner.has(a.room)) partner.set(a.room, { room: b.room, ...levelOf2(hi.s) });
          if (!partner.has(b.room)) partner.set(b.room, { room: a.room, ...levelOf2(lo.s) });
        }
    }
    let total = 0;
    let stacked = 0;
    const evidence = new EvidenceList();
    let first = null;
    for (const [k, w2] of wet.entries()) {
      for (const { room: r } of w2.floors) {
        work.n++;
        total++;
        const p2 = partner.get(r);
        if (p2) {
          stacked++;
          evidence.add(
            w2.s,
            [r.id, p2.room.id],
            `its floor overlaps a bath's or WC's on level ${p2.level} (${(p2.level ?? 0) > (w2.s.level ?? 0) ? "above" : "below"})`
          );
        } else {
          evidence.add(w2.s, [r.id], `no bath's or WC's floor overlaps it on ${neighbourLevels(wet, k)}`);
          first ??= { w: w2, room: r, k };
        }
      }
    }
    const p = ramp({ num: BigInt(stacked), den: BigInt(total) }, { num: 0n, den: 1n }, { num: 1n, den: 1n });
    let message;
    if (first) {
      const { w: w2, room, k } = first;
      const where = room.label !== void 0 && w2.s.level !== void 0 ? ` on level ${w2.s.level}` : "";
      message = `${capFirst(namesOf(w2.s, work, true).get(room.id))}${where} stands over or under no bath or WC on ${neighbourLevels(wet, k)}: ${stacked} of ${total} ${total === 1 ? "bath or WC is" : "baths and WCs are"} stacked.`;
    } else
      message = total === 2 ? "The two baths or WCs stand one over the other." : `All ${total} baths and WCs stand over or under one on the next storey that has one.`;
    return {
      measured: { num: stacked, den: total },
      p,
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips: []
    };
  }
};
function neighbourLevels(wet, k) {
  const ls = [wet[k - 1], wet[k + 1]].filter((w2) => w2 !== void 0).map((w2) => w2.s.level);
  return ls.length === 1 ? `level ${ls[0]}` : `level ${ls[0]} or ${ls[1]}`;
}
var isEntranceSpace = (uses) => uses.length > 0 && isCirculation({ id: "", uses });
function nameList(names) {
  if (names.length <= 3)
    return names.length <= 1 ? names[0] ?? "" : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  return `${names.slice(0, 3).join(", ")} and ${names.length - 3} more`;
}
var r38NoWay = (s, id) => s.notWayIn?.has(id) ?? false;
var balconiesOf = (s) => s.ir.elements.filter((e2) => e2.kind === "outdoor" && e2.surface === "balcony").length;
var exteriorOpenings = (s) => s.summary.access.edges.filter((e2) => e2.exterior && !e2.ambiguous && e2.kind === "opening" && !r38NoWay(s, e2.doorId));
var r38AsksCandidates = (s) => {
  const access = s.summary.access;
  const fact = access.mainEntrance;
  if (!access.hasEntrance || fact?.basis === "upper-storey" || fact?.basis === "no-candidate" || fact?.basis === "tie")
    return false;
  return !fact?.door || r38NoWay(s, fact.door);
};
var r38CandidateCost = (s) => {
  const v = s.summary.rooms.length;
  return 4 * s.ir.elements.length + v + s.summary.access.edges.length + s.summary.access.entrances.length * (2 * v + balconiesOf(s));
};
var r38OpeningCost = (s) => exteriorOpenings(s).length * (2 * s.summary.rooms.length + balconiesOf(s));
function r38Candidates(s, work) {
  work.n += r38CandidateCost(s);
  const rects = new Map(irRoomsOf(s).map((r) => [r.id, roomBox(r)]));
  return entranceCandidates(s.summary.access, entranceInputs(s.ir, rects)).map((c) => c.door.id);
}
function r38Pick(storeys, work) {
  for (const s of storeys) {
    const door = s.summary.access.mainEntrance?.door;
    if (door && !r38NoWay(s, door)) return [{ s, doors: [door] }];
  }
  const out = [];
  for (const s of storeys) {
    const access = s.summary.access;
    const fact = access.mainEntrance;
    if (!access.hasEntrance || fact?.basis === "upper-storey" || fact?.basis === "no-candidate") continue;
    work.n += access.edges.length;
    const openings = exteriorOpenings(s);
    if (openings.length > 0) {
      work.n += r38OpeningCost(s);
      const rooms = irRoomsOf(s);
      const balconies = s.ir.elements.filter((e2) => e2.kind === "outdoor" && e2.surface === "balcony");
      const byId = new Map(s.ir.elements.filter((e2) => e2.kind === "opening").map((o) => [o.id, o]));
      if (openings.some((e2) => {
        const o = byId.get(e2.doorId);
        return o === void 0 || !doorFacesBalcony(o, rooms, balconies);
      }))
        return null;
    }
    const doors = (fact?.basis === "tie" ? [...fact.candidates] : r38Candidates(s, work)).filter(
      (d) => !r38NoWay(s, d)
    );
    if (doors.length > 0) out.push({ s, doors });
  }
  return out.length > 0 ? out : null;
}
var R38 = {
  id: "R38",
  weight: 1,
  // Per storey: the rooms twice (the dwelling reading, the plan-wide counts); with a way in, the
  // rooms twice more (the names, the use map), the edges three times (the opening scan, the door
  // set, the edge scan), the opening probes, and the candidate path where it is asked.
  cost: (storeys) => storeys.reduce(
    (n, s) => n + 2 * s.summary.rooms.length + (s.summary.access.hasEntrance ? 2 * s.summary.rooms.length + 3 * s.summary.access.edges.length + r38OpeningCost(s) : 0) + (r38AsksCandidates(s) ? r38CandidateCost(s) : 0),
    1
  ),
  judge(storeys, _profile, work) {
    if (nonDwelling(storeys, work)) return skipped("R38", "non-dwelling");
    if (!storeys.some((s) => s.summary.access.hasEntrance)) return skipped("R38", "no-entrance");
    let habitable = 0;
    let dayRooms = 0;
    for (const s of storeys)
      for (const r of s.summary.rooms) {
        work.n++;
        if (isHabitable(r.uses)) habitable++;
        if (isPublic(r.uses)) dayRooms++;
      }
    if (dayRooms === 0) return skipped("R38", "too-few-items");
    const picked = r38Pick(storeys, work);
    if (picked === null) return skipped("R38", "no-main-entrance");
    const multi = storeys.length > 1;
    const landings = [];
    let doorCount = 0;
    for (const { s, doors } of picked) {
      doorCount += doors.length;
      work.n += doors.length;
      const want = new Set(doors);
      const names = namesOf(s, work, multi);
      work.n += s.summary.rooms.length;
      const uses = new Map(s.summary.rooms.map((r) => [r.id, r.uses]));
      for (const e2 of s.summary.access.edges) {
        work.n++;
        if (e2.ambiguous || !e2.exterior || !want.has(e2.doorId)) continue;
        const room = e2.between[0] === "exterior" ? e2.between[1] : e2.between[0];
        const u = uses.get(room);
        if (u === void 0) continue;
        const day = isPublic(u);
        const entry = isEntranceSpace(u);
        const reads = u.length === 0 ? "no-uses" : day && entry ? "entry-day-room" : day ? "day-room" : entry ? "entry" : "other";
        landings.push({ s, name: names.get(room), door: e2.doorId, room, reads });
      }
    }
    if (landings.length === 0) return skipped("R38", "no-main-entrance");
    if (landings.some((l) => l.reads === "no-uses")) return skipped("R38", "no-uses");
    const fails = landings.filter((l) => l.reads === "day-room");
    if (fails.length > 0 && fails.length < landings.length) return skipped("R38", "no-main-entrance");
    if (fails.length > 0 && habitable <= 1) return skipped("R38", "too-few-items");
    const evidence = new EvidenceList();
    const FACT = {
      "day-room": "opens straight into a living, dining or kitchen room with no entry, hall or circulation use",
      "entry-day-room": "opens into a living, dining or kitchen room that also has an entry, hall or circulation use",
      entry: "opens into a room with an entry, hall or circulation use",
      other: "opens into a room with no living, dining or kitchen use"
    };
    for (const l of landings) evidence.add(l.s, [l.door, l.room], FACT[l.reads]);
    const ok = fails.length === 0;
    const several = doorCount > 1 && landings.length > 1;
    const door = several ? `Each of the ${landings.length} doors that could be the front door opens` : "The main entrance opens";
    const levels = new Set(landings.map((l) => l.s.level));
    const label = (l) => levels.size > 1 && l.s.level !== void 0 ? `${l.name} on level ${l.s.level}` : l.name;
    const named2 = [...new Set(landings.map(label))];
    const message = !ok ? `${door} straight into ${nameList(named2)}, with no hall, foyer or entry between the door and the living space.` : landings.every((l) => l.reads === "entry-day-room") ? `${door} into ${nameList(named2)}, which also ${named2.length === 1 ? "serves" : "serve"} as an entry.` : landings.some((l) => l.reads === "entry-day-room") ? `${door} into ${nameList(named2)}: an entrance space, or a day room that also serves as an entry.` : `${door} into ${nameList(named2)}, not straight into a living, dining or kitchen room.`;
    return {
      measured: { num: ok ? 1 : 0, den: 1 },
      p: ok ? ONE : 0,
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips: []
    };
  }
};
var centiM2 = (m22) => BigInt(Math.round(m22 * 100));
var rectOf3 = (r) => !r.floor_circle && !r.floor_arcs && r.floor_polygon.length === 4 && Math.abs(r.bbox.w * r.bbox.h / 1e6 - r.area_m2) < 0.01 ? { w: r.bbox.w, h: r.bbox.h } : null;
var rectWords = (r) => `${fmtMessage(Math.min(r.w, r.h))} x ${fmtMessage(Math.max(r.w, r.h))}`;
var sameSize = (a, b) => a.net === b.net || a.rect !== null && b.rect !== null && (a.rect.w === b.rect.w && a.rect.h === b.rect.h || a.rect.w === b.rect.h && a.rect.h === b.rect.w);
var keepsOf = (s) => keepStateOfIr.get(s.ir)?.results ?? [];
var keepCost = (s) => keepsOf(s).reduce((n, k) => n + 1 + 4 * k.targets.length, 0);
function r39Kept(s, work) {
  const keeps = keepsOf(s);
  const named2 = { width: /* @__PURE__ */ new Map(), depth: /* @__PURE__ */ new Map() };
  keeps.forEach((k, i) => {
    work.n++;
    if (k.node.form !== "equal" || !k.holds) return;
    const byRoom = named2[k.node.measure];
    for (const t of k.targets) {
      work.n++;
      const list = byRoom.get(t);
      if (list === void 0) byRoom.set(t, [i]);
      else list.push(i);
    }
  });
  const out = { width: /* @__PURE__ */ new Map(), depth: /* @__PURE__ */ new Map() };
  for (const m of ["width", "depth"]) {
    const byRoom = named2[m];
    const cls = out[m];
    const walked = /* @__PURE__ */ new Set();
    let next = 0;
    for (const room of byRoom.keys()) {
      work.n++;
      if (cls.has(room)) continue;
      const c = next++;
      cls.set(room, c);
      const queue = [room];
      for (let q = 0; q < queue.length; q++) {
        for (const i of byRoom.get(queue[q])) {
          work.n++;
          if (walked.has(i)) continue;
          walked.add(i);
          for (const t of keeps[i].targets) {
            work.n++;
            if (cls.has(t)) continue;
            cls.set(t, c);
            queue.push(t);
          }
        }
      }
    }
  }
  return out;
}
var keptTogether = (cls, a, b) => cls.has(a) && cls.get(a) === cls.get(b);
var isInsideEdge = (e2) => !e2.ambiguous && !e2.exterior && e2.between[0] !== "exterior" && e2.between[1] !== "exterior" && e2.between[0] !== e2.between[1];
function r39Homes(s, beds, uses, mixed, work) {
  const nbrs = /* @__PURE__ */ new Map();
  for (const e2 of s.summary.access.edges) {
    work.n++;
    if (!isInsideEdge(e2)) continue;
    const [a, b] = e2.between;
    for (const [x, y] of [
      [a, b],
      [b, a]
    ]) {
      const list = nbrs.get(x);
      if (list === void 0) nbrs.set(x, [y]);
      else list.push(y);
    }
  }
  const home = /* @__PURE__ */ new Map();
  const out = [];
  for (const bed of beds) {
    if (home.has(bed.id)) continue;
    const k = out.length;
    const h = { beds: [], dayRooms: 0, kitchens: 0, stair: false, mixed: null };
    out.push(h);
    work.n++;
    home.set(bed.id, k);
    const queue = [bed.id];
    for (let q = 0; q < queue.length; q++) {
      work.n++;
      const u = uses.get(queue[q]) ?? [];
      if (isPublic(u)) h.dayRooms++;
      if (u.includes("kitchen")) h.kitchens++;
      const m = mixed.get(queue[q]);
      if (m !== void 0 && (h.mixed === null || m > h.mixed.net)) h.mixed = { id: queue[q], net: m };
      for (const nb of nbrs.get(queue[q]) ?? []) {
        work.n++;
        if (home.has(nb) || !uses.has(nb)) continue;
        home.set(nb, k);
        queue.push(nb);
      }
    }
  }
  for (const bed of beds) {
    work.n++;
    out[home.get(bed.id)].beds.push(bed);
  }
  for (const v of s.summary.verticals ?? []) {
    work.n++;
    const k = v.room === null ? void 0 : home.get(v.room);
    if (k !== void 0) out[k].stair = true;
  }
  return out;
}
var R39 = {
  id: "R39",
  weight: 1,
  // Every storey's rooms twice (the dwelling reading, the bedroom scan). When the bedrooms stand on
  // one storey, two or more of them, that storey's homes (E + min(V, B + 2I) + 2I + 2B + S, with I its
  // inside edges and S its stair and lift stops), their scan (B), the names (V), the keeps, the two scans of each home (2B), and per
  // bedroom the same size as its home's largest one unit, its evidence and its name in the message (3B).
  cost: (storeys) => {
    let n = 1;
    const withBeds = [];
    for (const s2 of storeys) {
      n += 2 * s2.summary.rooms.length;
      const b2 = s2.summary.rooms.filter((r) => isBedroomOnly(r.uses)).length;
      if (b2 > 0) withBeds.push({ s: s2, b: b2 });
    }
    const one = withBeds.length === 1 ? withBeds[0] : null;
    if (one === null || one.b < 2) return n;
    const { s, b } = one;
    const v = s.summary.rooms.length;
    const inside = s.summary.access.edges.filter(isInsideEdge).length;
    const stops = s.summary.verticals?.length ?? 0;
    return n + v + s.summary.access.edges.length + Math.min(v, b + 2 * inside) + 2 * inside + stops + 8 * b + keepCost(s);
  },
  judge(storeys, _profile, work) {
    if (nonDwelling(storeys, work)) return skipped("R39", "non-dwelling");
    const withBeds = [];
    let otherDayRooms = 0;
    let otherKitchens = 0;
    for (const s2 of storeys) {
      const beds2 = [];
      let dayRooms = 0;
      let kitchens = 0;
      const uses = /* @__PURE__ */ new Map();
      const mixed = /* @__PURE__ */ new Map();
      for (const r of s2.summary.rooms) {
        work.n++;
        uses.set(r.id, r.uses);
        if (isPublic(r.uses)) dayRooms++;
        if (r.uses.includes("kitchen")) kitchens++;
        if (!r.uses.includes("bedroom")) continue;
        const net = centiM2(r.net_area_m2 ?? r.area_m2);
        if (!isBedroomOnly(r.uses)) mixed.set(r.id, net);
        else beds2.push({ id: r.id, net, rect: rectOf3(r) });
      }
      if (beds2.length > 0) withBeds.push({ s: s2, beds: beds2, dayRooms, uses, mixed });
      else {
        otherDayRooms += dayRooms;
        otherKitchens += kitchens;
      }
    }
    if (withBeds.length > 1) return skipped("R39", "no-dwelling");
    const one = withBeds[0];
    if (one === void 0 || one.beds.length < 2) return skipped("R39", "too-few-items");
    const { s, beds } = one;
    const all = r39Homes(s, beds, one.uses, one.mixed, work);
    const sleepingFloor = one.dayRooms === 0 && all.length === 1 && all[0].stair && otherDayRooms > 0 && otherKitchens <= 1;
    const homes = [];
    for (const h of all) {
      work.n++;
      if (!sleepingFloor && (h.dayRooms === 0 || h.kitchens > 1)) return skipped("R39", "home-unclear");
      if (h.beds.length > 1) homes.push(h);
    }
    if (homes.length === 0) return skipped("R39", "too-few-items");
    const names = namesOf(s, work, storeys.length > 1);
    const kept = r39Kept(s, work);
    const m22 = (c) => fmtRatio(c, 100n, 2);
    const evidence = new EvidenceList();
    const skips = [];
    let good = 0;
    let bad = 0;
    let firstBad = null;
    let firstGood = null;
    for (const { beds: home, mixed: suite } of homes) {
      let main = home[0];
      for (const b of home) {
        work.n++;
        if (b.net > main.net) main = b;
      }
      if (suite !== null && suite.net >= main.net) {
        skips.push({ criterion: "R39", reason: "mixed-bedroom", room: suite.id, ...levelOf2(s) });
        continue;
      }
      const twins = [];
      let next = null;
      for (const b of home) {
        work.n++;
        if (b === main) continue;
        if (sameSize(b, main)) twins.push(b);
        if (next === null || b.net > next.net) next = b;
      }
      if (twins.length === 0) {
        good++;
        firstGood ??= { main, next, others: home.length - 1 };
        evidence.add(
          s,
          [main.id, next.id],
          `largest bedroom net ${m22(main.net)} m\xB2; next largest net ${m22(next.net)} m\xB2`
        );
        continue;
      }
      let declared = true;
      for (const t of twins) {
        work.n++;
        if (!keptTogether(kept.width, main.id, t.id) || !keptTogether(kept.depth, main.id, t.id)) {
          declared = false;
          break;
        }
      }
      if (declared) {
        skips.push({ criterion: "R39", reason: "kept-equal", room: main.id, ...levelOf2(s) });
        continue;
      }
      bad++;
      firstBad ??= { main, twins, beds: home.length };
      for (const t of twins) {
        work.n++;
        evidence.add(
          s,
          [main.id, t.id],
          t.net === main.net ? `same net floor area, ${m22(main.net)} m\xB2` : `drawn alike, ${rectWords(main.rect)} mm to the wall centrelines (net ${m22(main.net)} and ${m22(t.net)} m\xB2)`
        );
      }
    }
    const judged = good + bad;
    if (judged === 0) return skipped("R39", skips[0].reason, skips);
    let message;
    if (firstBad !== null) {
      const { main, twins, beds: inHome } = firstBad;
      const t = twins[0];
      const size = t.net === main.net ? `net ${m22(main.net)} m\xB2` : `drawn alike, ${rectWords(main.rect)} mm`;
      const named2 = [names.get(main.id)];
      for (const b of twins) {
        work.n++;
        named2.push(names.get(b.id));
      }
      const what = `${nameList(named2)} ${named2.length === 2 ? "are" : "are all"} the same size (${size})`;
      message = judged === 1 ? `${capFirst(what)}: the home has no bedroom larger than the ${inHome === 2 ? "other" : "others"}.` : `${bad} of ${judged} homes have no bedroom larger than the others; in the first, ${what}.`;
    } else {
      const { main, next, others } = firstGood;
      const rest = others === 1 ? "the other bedroom" : `the ${others} other bedrooms`;
      message = judged === 1 ? `The largest bedroom, ${names.get(main.id)}, is larger than ${rest} of its home (net ${m22(main.net)} m\xB2 against ${m22(next.net)} m\xB2 for the next largest).` : `In each of the ${judged} homes the largest bedroom is larger than every other bedroom.`;
    }
    return {
      measured: { num: good, den: judged },
      p: ramp({ num: BigInt(good), den: BigInt(judged) }, { num: 0n, den: 1n }, { num: 1n, den: 1n }),
      message,
      evidence: evidence.items,
      evidenceMore: evidence.more,
      skips
    };
  }
};
var TASTE_CRITERIA = [
  R3,
  R6,
  R7,
  R9,
  R11,
  R12,
  R14,
  R15,
  R16,
  R17,
  R18,
  R20,
  R38,
  R39
];

// src/taste/profiles.ts
var IRC_R303_1 = { num: 8n, den: 100n };
var TASTE_PROFILES = Object.freeze({
  generic: {
    daylightTarget: IRC_R303_1
  },
  "cn-residential-advisory": {
    // GB 50096-2011 §7.1.5 [V] gives bedrooms, living rooms and kitchens a window-to-floor
    // area ratio of at least 1/7. Verified in the ministry text published by the Jinan housing authority.
    daylightTarget: { num: 1n, den: 7n }
  },
  "uk-residential-advisory": {
    // No English figure was read for a glazing ratio, so the generic 8 % (IRC R303.1 [S]) stands:
    // a remembered value would not ship (README §3 D3).
    daylightTarget: IRC_R303_1
  },
  "us-residential-advisory": {
    // IRC R303.1: glazing at least 8 % of a habitable room's floor area [S, prior-art survey §3.2].
    daylightTarget: IRC_R303_1
  }
});
var TASTE_PROFILE_SOURCES = /* @__PURE__ */ Object.freeze({
  "cn-residential-advisory": /* @__PURE__ */ Object.freeze({
    R7: { source: "GB 50096-2011 7.1.5 (window-to-floor area ratio at least 1/7)", verified: "V" }
  })
});
var TASTE_PROFILE_NAMES = /* @__PURE__ */ Object.keys(TASTE_PROFILES);

// src/taste/index.ts
var TASTE_BUDGET = 65e5;
var num2 = (p) => Number(fmtPermyriad(p));
function taste(source, opts = {}) {
  return tasteWithBudget(source, opts, TASTE_BUDGET);
}
function tasteWithBudget(source, opts, budget) {
  const profileName = opts.profile ?? "generic";
  const profile = TASTE_PROFILES[profileName];
  if (!profile)
    throw new RangeError(`unknown taste profile "${profileName}" (available: ${TASTE_PROFILE_NAMES.join(", ")})`);
  const world = opts.world ? { world: opts.world } : {};
  const { ir, levels } = resolvePlan(source, world);
  if (!ir) return emptyReport(profileName);
  const summary = describe(source, world);
  const linted = lintWithCoverage(source, world);
  const storeys = storeysOf2(summary, ir, levels);
  const validityCodes = [];
  const draftingCodes = [];
  let validityWarnings = 0;
  let draftingWarnings = 0;
  for (const d of linted.diagnostics) {
    if (d.severity !== "warning" || d.code === void 0) continue;
    if (linted.layers[d.code] === "drafting") {
      draftingWarnings++;
      if (!draftingCodes.includes(d.code)) draftingCodes.push(d.code);
    } else {
      validityWarnings++;
      if (!validityCodes.includes(d.code)) validityCodes.push(d.code);
    }
  }
  const pass = validityWarnings === 0;
  let left = budget;
  const skipped2 = [];
  const criteria = [];
  const perSubscore = /* @__PURE__ */ new Map();
  let assessableWeight = 0;
  let totalWeight = 0;
  for (const def of TASTE_CRITERIA) {
    const row = adviceOf(def.id);
    totalWeight += def.weight;
    const cost = Math.max(1, def.cost(storeys));
    let result;
    if (cost > left) {
      result = {
        reason: "taste-budget",
        measured: null,
        p: null,
        message: notJudged(def.id, "taste-budget"),
        evidence: [],
        evidenceMore: 0,
        skips: []
      };
    } else {
      left -= cost;
      result = def.judge(storeys, profile, { n: 0 });
    }
    skipped2.push(...result.skips);
    if (result.reason) skipped2.push({ criterion: def.id, reason: result.reason });
    const assessable = result.p !== null;
    if (assessable) {
      assessableWeight += def.weight;
      const list = perSubscore.get(row.subscore) ?? [];
      list.push({ p: result.p, w: def.weight });
      perSubscore.set(row.subscore, list);
    }
    criteria.push({
      id: def.id,
      name: row.name,
      subscore: row.subscore,
      kind: "taste",
      weight: def.weight,
      assessable,
      ...result.reason ? { reason: result.reason } : {},
      measured: result.measured,
      score: result.p === null ? null : num2(result.p),
      source: TASTE_PROFILE_SOURCES[profileName]?.[def.id]?.source ?? row.source,
      verified: TASTE_PROFILE_SOURCES[profileName]?.[def.id]?.verified ?? row.verified,
      advice: result.p !== null && result.p < ONE ? row.code : null,
      message: result.message,
      evidence: result.evidence,
      ...result.evidenceMore > 0 ? { evidence_more: result.evidenceMore } : {}
    });
  }
  const subP = /* @__PURE__ */ new Map();
  for (const k of TASTE_SUBSCORES) {
    const m = meanPermyriad(perSubscore.get(k) ?? []);
    if (m !== null) subP.set(k, m);
  }
  const uncappedP = meanPermyriad([...subP.values()].map((p) => ({ p, w: 1 })));
  const scoreP = uncappedP === null ? null : pass ? uncappedP : Math.min(uncappedP, ONE / 2);
  const roomCount = storeys.reduce((n, s) => n + s.summary.rooms.length, 0);
  const unclassified = linted.coverage?.unclassifiedRooms ?? [];
  return {
    profile: profileName,
    ok: true,
    score: scoreP === null ? null : num2(scoreP),
    uncapped: uncappedP === null ? null : num2(uncappedP),
    capped: scoreP !== null && !pass,
    validity: {
      pass,
      warnings: validityWarnings,
      codes: validityCodes,
      drafting: { warnings: draftingWarnings, codes: draftingCodes }
    },
    advisory: advisoryOf(source, world, profileName, linted.diagnostics),
    coverage: {
      rooms: roomCount,
      classified: roomCount - unclassified.length,
      unclassified,
      weight: { assessable: assessableWeight, total: totalWeight },
      skipped: skipped2
    },
    subscores: Object.fromEntries(TASTE_SUBSCORES.map((k) => [k, subP.has(k) ? num2(subP.get(k)) : null])),
    criteria
  };
}
function advisoryOf(source, world, profile, base) {
  if (!Object.hasOwn(LINT_PROFILES, profile)) return [];
  const samePlace2 = (a, b) => a.code === b.code && a.file === b.file && a.level === b.level && a.span?.start === b.span?.start && a.span?.end === b.span?.end;
  const out = [];
  for (const d of lint(source, { ...world, profile })) {
    if (d.severity !== "warning" || d.code === void 0 || base.some((b) => samePlace2(b, d))) continue;
    const row = out.find((a) => a.code === d.code);
    if (row) row.warnings++;
    else out.push({ code: d.code, warnings: 1 });
  }
  return out;
}
function storeysOf2(summary, ir, levels) {
  if (!(levels.length > 0 && summary.levels)) return [{ summary, ir, upper: false }];
  const ground = levels.length > 1 ? buildingGround(
    levels.map((l) => ({ level: l.level, ir: l.ir })),
    DEFAULT_TOL
  ) : void 0;
  return summary.levels.map((l, i) => ({
    level: l.level,
    summary: l,
    ir: levels[i].ir,
    upper: i > 0,
    ...ground ? { notWayIn: new Set(ground.notWayIn(levels[i].level).keys()) } : {}
  }));
}
function emptyReport(profile) {
  return {
    profile,
    ok: false,
    score: null,
    uncapped: null,
    capped: false,
    validity: { pass: false, warnings: 0, codes: [], drafting: { warnings: 0, codes: [] } },
    advisory: [],
    coverage: {
      rooms: 0,
      classified: 0,
      unclassified: [],
      weight: { assessable: 0, total: TASTE_CRITERIA.reduce((n, c) => n + c.weight, 0) },
      skipped: []
    },
    subscores: Object.fromEntries(TASTE_SUBSCORES.map((k) => [k, null])),
    criteria: []
  };
}

// src/next.ts
var NEXT_TIERS = ["error", "warning", "validity", "drafting", "intent", "profile", "taste", "info"];
var INFO_CODES = /* @__PURE__ */ new Set(["W_GRID_SNAPPED"]);
var SWING_SHORTFALL_CODES = /* @__PURE__ */ new Set(["W_SWING_OBSTRUCTED"]);
var STAIR_SAFETY_CODES = /* @__PURE__ */ pure(
  () => new Set(LINT_RULES.filter((r) => r.family === "stairs").flatMap((r) => r.codes))
);
var stageRank = (code) => {
  const s = code === void 0 ? void 0 : LINT_CODE_STAGES[code];
  return s === void 0 ? void 0 : AUTHORING_STAGES.indexOf(s);
};
function yieldsTo(d) {
  const code = d.code;
  if (code === void 0) return void 0;
  const stair = (o) => o.code !== void 0 && STAIR_SAFETY_CODES.has(o.code);
  if (SWING_SHORTFALL_CODES.has(code)) {
    const rank2 = stageRank(code);
    return (o) => {
      if (stair(o)) return true;
      const r = stageRank(o.code);
      return r !== void 0 && r < rank2;
    };
  }
  if (LINT_CODE_STAGES[code] === "fixtures") {
    return (o) => stair(o) || o.code !== void 0 && SWING_SHORTFALL_CODES.has(o.code);
  }
  return void 0;
}
function firstValidity(validity) {
  let item = validity[0];
  const seen = /* @__PURE__ */ new Set();
  for (let to = item && yieldsTo(item); item !== void 0 && to !== void 0; to = yieldsTo(item)) {
    seen.add(item);
    const by = validity.find(to);
    if (by === void 0 || seen.has(by)) break;
    item = by;
  }
  return item;
}
function fromDiagnostic(tier, d) {
  const out = { tier, code: d.code ?? null, message: d.message };
  if (d.span) out.span = [d.span.start, d.span.end];
  if (d.file !== void 0) out.file = d.file;
  if (d.level !== void 0) out.level = d.level;
  const hint = d.hints?.[0] ?? (d.code ? ERROR_CATALOG[d.code]?.fix : void 0);
  if (hint) out.hint = hint;
  return out;
}
var samePlace = (a, b) => a.code === b.code && a.file === b.file && a.level === b.level && a.span?.start === b.span?.start && a.span?.end === b.span?.end;
function nextDiagnostic(input) {
  const err = input.diagnostics.find((d) => d.severity === "error");
  if (err) return fromDiagnostic("error", err);
  const isInfo = (d) => d.code !== void 0 && INFO_CODES.has(d.code);
  const compileWarning = input.diagnostics.find((d) => d.severity === "warning" && !isInfo(d));
  if (compileWarning) return fromDiagnostic("warning", compileWarning);
  const layers = input.layers ?? LINT_CODE_LAYERS;
  const lintWarnings = (input.lint ?? []).filter((d) => d.severity === "warning");
  const isDrafting = (d) => d.code !== void 0 && layers[d.code] === "drafting";
  const asShown = (d) => input.profileLint?.find((p) => samePlace(p, d)) ?? d;
  const validity = firstValidity(lintWarnings.filter((d) => !isDrafting(d)));
  if (validity) return fromDiagnostic("validity", asShown(validity));
  const drafting = lintWarnings.find(isDrafting);
  if (drafting) return fromDiagnostic("drafting", asShown(drafting));
  const intent = input.intent;
  if (intent) {
    const i = intent.violations.findIndex((v) => v.gate);
    if (i >= 0) return fromViolation(intent, i);
  }
  const graph = input.graph;
  const graphItem = graph && !graph.ok ? fromGraph(graph) : null;
  if (graphItem) return graphItem;
  const soft = input.keeps?.find((k) => k.grade === "soft" && !k.holds);
  if (soft) {
    const out = { tier: "intent", code: "W_KEEP_VIOLATED", message: soft.message };
    if (soft.node.span) out.span = [soft.node.span.start, soft.node.span.end];
    if (soft.level !== void 0) out.level = soft.level;
    if (soft.hints?.[0]) out.hint = soft.hints[0];
    return out;
  }
  if (intent && intent.violations.length > 0) return fromViolation(intent, 0);
  const profile = input.profileLint?.find((d) => d.severity === "warning");
  if (profile) return fromDiagnostic("profile", profile);
  const t = input.taste;
  if (t?.ok) {
    let worst;
    for (const c of t.criteria) {
      if (!c.assessable || c.score === null || c.score >= 1) continue;
      if (worst === void 0 || c.score < worst.score) worst = c;
    }
    if (worst) {
      const score = fmtPermyriad(Math.round(worst.score * 1e4));
      return {
        tier: "taste",
        code: worst.advice ?? worst.id,
        message: worst.message,
        hint: `${worst.id} ${worst.name} scored ${score} under ${t.profile} (source: ${worst.source})`
      };
    }
  }
  const info = input.diagnostics.find((d) => d.severity === "warning" && isInfo(d));
  if (info) return fromDiagnostic("info", info);
  return null;
}
function fromViolation(intent, i) {
  const v = intent.violations[i];
  const out = { tier: "intent", code: v.code, message: v.message };
  const hint = feedbackForResult(intent)[i];
  if (hint) out.hint = hint;
  return out;
}
function fromGraph(g) {
  const room = g.missing_rooms[0];
  const missing = g.missing_connections[0];
  const extra = g.extra_connections[0];
  const message = room !== void 0 ? `graph: room "${room}" not found in plan` : missing !== void 0 ? `graph: missing connection ${missing[0]} \u2014 ${missing[1]}` : extra !== void 0 ? `graph: unexpected connection ${extra[0]} \u2014 ${extra[1]}` : null;
  return message === null ? null : { tier: "intent", code: null, message };
}

// src/backends/png-defaults.ts
var PNG_PREVIEW_WIDTH = 1600;

// src/context-size.ts
var CONTEXT_BUNDLE_KB = { total: 186, spec: 30, workflow: 36, cli: 38, errors: 81 };

// src/context-levels.ts
var STARTER_MAX_UNITS = 4e3;
var CONTEXT_LEVELS = ["starter", "full"];

// src/manifest.ts
var EXPORT_FORMATS = [
  { id: "svg", zeroDep: true },
  { id: "dxf", zeroDep: true },
  { id: "txt", zeroDep: true },
  { id: "json", zeroDep: true },
  { id: "pdf", zeroDep: false, optionalDep: "pdfkit" },
  { id: "png", zeroDep: false, optionalDep: "@resvg/resvg-js" }
];
var JSON_FLAG = { flag: "--json", description: "structured result on stdout, messages on stderr" };
var QUIET_FLAG = { flag: "--quiet", alias: "-q", description: "suppress human messages on stderr" };
var EXPECTED_HASH_FLAG = {
  flag: "--expected-hash",
  arg: "<sha256>",
  description: "refuse with E_STALE_SOURCE (exit 4) unless the input file's bytes hash to this SHA-256 (`source_hash` in a --json result); checked first, under --dry-run and -o too, and again just before writing: a narrower race, not a lock"
};
var IMPORT_ROOT_FLAG = {
  flag: "--import-root",
  arg: "<dir>",
  description: "read `import`ed modules from under this directory (default: the working directory); a module outside it, a non-.arch file or one over 1 MiB is refused with a diagnostic, never read"
};
var OUT_FLAG = {
  flag: "--out",
  alias: "-o",
  arg: "<file|->",
  description: "output file, or '-' for stdout; a missing directory is created (default: the input path with the format's extension)"
};
var FMT_FLAG = /* @__PURE__ */ pure(() => ({
  flag: "--format",
  alias: "-f",
  arg: `<${EXPORT_FORMATS.map((f) => f.id).join("|")}>`,
  description: "output format (default: the -o extension, else svg); json writes the Plan JSON that --from-json reads"
}));
var SCALE_FLAG = {
  flag: "--scale",
  alias: "-s",
  arg: "<n>",
  description: "raster scale for the PNG backend (ignored by the non-raster formats)"
};
var COLS_FLAG = {
  flag: "--cols",
  arg: "<n>",
  description: "text renderer (-f txt / preview --ascii) grid width in characters (default 80)"
};
var CHARSET_FLAG = {
  flag: "--charset",
  arg: "<unicode|ascii>",
  description: "text renderer glyph set (default unicode)"
};
var WIDTH_FLAG = {
  flag: "--width",
  alias: "-w",
  arg: "<px>",
  description: "page width hint in pixels"
};
var OVERLAY_FLAG = {
  flag: "--overlay",
  arg: "<circulation>",
  description: "draw an opt-in diagnostic overlay (circulation walks + bottleneck markers); default output is unchanged"
};
var ERROR_SVG_FLAG = {
  flag: "--error-svg",
  description: "on a broken plan, still emit a self-describing error-card image listing the diagnostics (exit code stays 2)"
};
var ERROR_SVG_FLAG_COMPILE = {
  flag: "--error-svg",
  description: "on a broken plan, still emit a self-describing error-card image listing the diagnostics (exit code stays 2); it is an output like any other, so with --json and no -o nothing is written and the card is not in the payload \u2014 pass -o <file> to get the image"
};
var ACCESSIBLE_FLAG = {
  flag: "--accessible",
  description: "emit <title>/<desc>/role/aria accessibility metadata (the describe() caption) into the SVG; default output is unchanged"
};
var ACC_ID_PREFIX_FLAG = {
  flag: "--acc-id-prefix",
  arg: "<prefix>",
  description: "with --accessible, prefix the <title>/<desc> element ids (default arch, giving arch-title/arch-desc) so several plans inlined in one HTML page do not share them; ignored without --accessible"
};
var FROM_JSON_FLAG = {
  flag: "--from-json",
  description: "read the input as Plan JSON (RPLAN shape) instead of .arch, convert it, then compile"
};
var GRAPH_FLAG = {
  flag: "--graph",
  arg: "<graph.json>",
  description: "also check the plan's interior-door adjacency against an intended graph (bare dict or {input_graph:{\u2026}}); mismatch \u2192 exit 2"
};
var AT_FLAG = {
  flag: "--at",
  arg: "<byteOffset>",
  description: "source byte offset to list completions at (required)"
};
var INTENT_FLAG = {
  flag: "--intent",
  arg: "<intent.json>",
  description: "gate the plan against a brief's intent JSON; a failing gating assertion (room count/existence/area/windows) \u2192 exit 2. Adjacency/reachability score but never gate. Composes with --graph."
};
var FEEDBACK_FLAG = {
  flag: "--feedback",
  description: "with --intent, append a deterministic per-violation correction prompt (advisory data, never applied)"
};
var BRIEF_FLAG = {
  flag: "--brief",
  arg: "<intent.json>",
  description: "the intent JSON to measure satisfaction against (this or --taste)"
};
var TASTE_FLAG = /* @__PURE__ */ pure(() => ({
  flag: "--taste",
  arg: `<${TASTE_PROFILE_NAMES.join("|")}>`,
  description: "score taste instead (ADR 0032): sourced criteria in [0,1], capped at 0.5 while a validity lint warning stands; never gates (not with --brief)"
}));
var LEVEL_FLAG = {
  flag: "--level",
  arg: "<n>",
  description: "render only this storey of a multi-storey plan (level blocks) to the plain -o target, instead of one <stem>.L<level>.<ext> file per level; {level} in -o names each storey's file (no `level` blocks: exit 3)"
};
var INSTALL_FLAG = {
  flag: "--install",
  description: "auto-install the optional dep for the chosen format if missing (PNG/PDF)"
};
var ROOM_FLAG = {
  flag: "--room",
  arg: "<id[,id\u2026]>",
  description: "keep only these rooms; doors/windows/openings/furniture narrow to the ones touching them (plan-level facts \u2014 bbox, totals, caption \u2014 stay whole-plan)"
};
var ZONE_FLAG = {
  flag: "--zone",
  arg: "<path[,path\u2026]>",
  description: "keep only the rooms declared in these `zone` blocks (nested zones roll up; paths are dotted, e.g. west.galleries) \u2014 a DISPLAY filter: `ok` and the exit code still weigh the whole plan"
};
var FACTS_FLAG = /* @__PURE__ */ pure(() => ({
  flag: "--facts",
  arg: `<${DESCRIBE_FACTS.join("|")}[,\u2026]>`,
  description: "also compute these opt-in facts: `symmetry` (the plan's symmetry group per layer \u2014 shell, rooms, full \u2014 and its repeated rooms), `syntax` (space-syntax depth, mean depth, RA, integration and control on the access graph), `depends` (per element, the ids it derives from and the `let`/parameter names it reads) and `clearances` (what each clearance rule measured, per storey under the default ruleset: a WC's sides, a tall unit's and a hob's cover of a window, a hob's nearest tall unit, a doorway's clear width and approach, a stair's run and landings) and `quantities` (per storey, geometry only: wall length per category on the centreline and on the faces, room perimeters on the centreline and net, the net floor area, door and window counts by kind and width, wall face areas when the plan authors heights) and `stairs` (per storey, each stair's drawn treads and risers per flight, the risers across each landing and a winder's going on the walking line, and the riser on the storey height when the plan authors heights); absent by default"
}));
var WASTE_FLAG = /* @__PURE__ */ pure(() => ({
  flag: "--waste",
  arg: "<pct>",
  description: `with the \`quantities\` fact, also report \`floor_area_with_waste_m2\` = the net floor area \xD7 (1 + pct/100), pct from 0 to ${MAX_WASTE_PCT}; absent unless given`
}));
var SELECT_FLAG = {
  flag: "--select",
  arg: "<key[,key\u2026]>",
  description: "emit only these top-level keys of the --json object (rooms, doors, totals, access, circulation, freedom, \u2026); the ok/plan/units/diagnostics envelope is always kept"
};
var CODE_FLAG = {
  flag: "--code",
  arg: "<CODE[,CODE\u2026]>",
  description: "show only diagnostics with these codes \u2014 a DISPLAY filter: the exit code and `ok` still come from the unfiltered set"
};
var SEVERITY_FLAG = {
  flag: "--severity",
  arg: "<error|warning>",
  description: "show only diagnostics of this severity \u2014 a DISPLAY filter, like --code (never changes the exit code)"
};
var SECTION_FLAG = /* @__PURE__ */ pure(() => ({
  flag: "--section",
  arg: "<spec|workflow|cli|errors>",
  description: `print only one section of the bundle instead of all ${CONTEXT_BUNDLE_KB.total} KB of it (spec = the language, ${CONTEXT_BUNDLE_KB.spec} KB; workflow = the agent loop, ${CONTEXT_BUNDLE_KB.workflow} KB; cli = every command, ${CONTEXT_BUNDLE_KB.cli} KB; errors = the diagnostic catalog, ${CONTEXT_BUNDLE_KB.errors} KB)`
}));
var CONTEXT_LEVEL_FLAG = /* @__PURE__ */ pure(() => ({
  flag: "--level",
  arg: `<${CONTEXT_LEVELS.join("|")}>`,
  description: `starter = one screen (at most ${STARTER_MAX_UNITS} characters) for a small model: the lead example, the statements a plan needs, the loop and five errors with their fixes; full = the whole ${CONTEXT_BUNDLE_KB.total} KB bundle (default, unchanged)`
}));
var VIEW_FLAG = {
  flag: "--view",
  arg: "<iso|axon>",
  description: "DEPRECATED (removed in 2.0; ArchLang draws plans) \u2014 render an illustrative axonometric of the building instead of the plan (iso = true isometric, axon = the 30/60 plan oblique) \u2014 a picture, never a measured drawing: no scale, no title block, no dimensions, and `describe`/`lint` are unaffected"
};
var THEME_FLAG = /* @__PURE__ */ pure(() => ({
  flag: "--theme",
  arg: `<${Object.keys(THEMES).join("|")}>`,
  description: "draw with this named colour theme instead of the plan's own: it wins over the source's `theme` statement, `theme from`, `style` blocks and a single `furniture` colour (which `rendered` replaces with its material tints) for every key it sets, and a key it leaves unset (a `lineWeight`, a `font`) keeps the source's value; default: the plan's theme, else the built-in one. Refused (exit 3) with -f json, -f txt and -f dxf, which carry no theme colours"
}));
var COMPILE_FLAGS = [
  OUT_FLAG,
  FMT_FLAG,
  LEVEL_FLAG,
  WIDTH_FLAG,
  SCALE_FLAG,
  COLS_FLAG,
  CHARSET_FLAG,
  OVERLAY_FLAG,
  THEME_FLAG,
  ERROR_SVG_FLAG_COMPILE,
  ACCESSIBLE_FLAG,
  ACC_ID_PREFIX_FLAG,
  FROM_JSON_FLAG,
  INSTALL_FLAG,
  IMPORT_ROOT_FLAG,
  JSON_FLAG,
  QUIET_FLAG
];
var COMPILE_ONLY_FLAGS = /* @__PURE__ */ pure(() => [...COMPILE_FLAGS, VIEW_FLAG]);
var COMMANDS = /* @__PURE__ */ pure(() => [
  {
    name: "compile",
    summary: "render a plan to SVG/DXF/TXT/PDF/PNG, or to Plan JSON",
    flags: COMPILE_ONLY_FLAGS,
    input: "<file.arch|-> (Plan JSON with --from-json)",
    output: "file (or stdout with -o -) \u2014 with --json and no -o nothing is written",
    examples: [
      {
        cmd: "archlang compile plan.arch -o plan.svg --json",
        note: "render to the named file; structured result on stdout"
      },
      {
        cmd: "archlang compile plan.arch --json",
        note: "check it compiles and WRITE NOTHING (no -o names a file) \u2014 reports written:false, bytes, diagnostics, summary"
      },
      { cmd: "archlang compile plan.arch", note: "render SVG next to the input (plan.svg)" },
      { cmd: "archlang compile - -o - < plan.arch", note: "compile source from stdin straight to SVG on stdout" },
      {
        cmd: "archlang compile plan.arch -f json -o plan.json",
        note: "export the Plan JSON; `archlang compile plan.json --from-json` renders it back"
      },
      {
        cmd: "archlang compile plan.arch -f png -o plan.png --install --json",
        note: "rasterize to PNG, fetching the optional renderer if it is missing"
      },
      {
        cmd: "archlang compile house.arch -o house.svg --json",
        note: "a multi-storey plan writes one sheet per level (house.L1.svg, house.L2.svg \u2026) and reports outputs[]"
      },
      {
        cmd: 'archlang compile house.arch -o "storey-{level}.svg"',
        note: "name each storey's file yourself: storey-1.svg, storey-2.svg \u2026"
      },
      {
        cmd: "archlang compile house.arch --level 2 -o upper.svg",
        note: "render just the upper storey of a multi-storey plan to one file"
      },
      {
        cmd: "archlang compile plan.arch --theme rendered -o plan.svg",
        note: "draw with the `rendered` colour theme without writing `theme rendered` into the source; the flag wins over the source's own `theme` and `style` blocks"
      },
      {
        cmd: "archlang compile house.arch --view iso -o house-iso.svg",
        note: "an illustrative isometric of the whole building (every storey in ONE drawing, so no per-level fan-out)"
      }
    ]
  },
  {
    name: "batch",
    summary: "render many .arch files in one call, concurrently",
    flags: [
      {
        flag: "--out",
        alias: "-o",
        arg: "<dir>",
        description: "output DIRECTORY for every rendered file, created if missing; two inputs that would write one file (same name) are refused (default: alongside each input)"
      },
      FMT_FLAG,
      { flag: "--jobs", alias: "-j", arg: "<n>", description: "max concurrent renders (default: CPU count)" },
      WIDTH_FLAG,
      SCALE_FLAG,
      COLS_FLAG,
      CHARSET_FLAG,
      OVERLAY_FLAG,
      THEME_FLAG,
      ERROR_SVG_FLAG,
      ACCESSIBLE_FLAG,
      ACC_ID_PREFIX_FLAG,
      INSTALL_FLAG,
      IMPORT_ROOT_FLAG,
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "<a.arch> <b.arch> \u2026",
    output: "one file per input; --json gives a results[] array",
    examples: [
      {
        cmd: "archlang batch a.arch b.arch c.arch -o out/ --json",
        note: "render design variants concurrently; one result row per input"
      },
      {
        cmd: "archlang batch plans/*.arch -f dxf -j 4 --json",
        note: "export a whole directory to DXF, 4 renders at a time"
      }
    ]
  },
  {
    name: "md",
    aliases: ["markdown"],
    summary: "render every ```arch block in a Markdown file and rewrite to image links",
    flags: [
      {
        flag: "--out",
        alias: "-o",
        arg: "<out.md|->",
        description: "rewritten Markdown file, or '-' for stdout (default: <name>.out.md)"
      },
      { flag: "--format", alias: "-f", arg: "<svg|png>", description: "image format for the blocks (default svg)" },
      WIDTH_FLAG,
      SCALE_FLAG,
      OVERLAY_FLAG,
      THEME_FLAG,
      ERROR_SVG_FLAG,
      ACCESSIBLE_FLAG,
      ACC_ID_PREFIX_FLAG,
      INSTALL_FLAG,
      IMPORT_ROOT_FLAG,
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "<doc.md>",
    output: "out.md + one image per block",
    examples: [
      {
        cmd: "archlang md README.md -o README.out.md --json",
        note: "render the fenced arch blocks to SVGs and rewrite them to image links"
      },
      {
        cmd: "archlang md doc.md -f png --error-svg --json",
        note: "PNG images; a broken block still yields an error card"
      }
    ]
  },
  {
    name: "preview",
    summary: "render a PNG you can look at (zero-install where the optional binary is present)",
    flags: [
      {
        flag: "--out",
        alias: "-o",
        arg: "<out.png|->",
        description: "output PNG file, or '-' for stdout (default: <name>.png)"
      },
      {
        ...SCALE_FLAG,
        description: `raster scale (default 1; without -w/-s the page auto-targets ~${PNG_PREVIEW_WIDTH}px wide for legibility)`
      },
      WIDTH_FLAG,
      { flag: "--ascii", description: "print a zero-dependency ASCII text plan to stdout instead of a PNG" },
      {
        flag: "--review",
        description: "render the REVIEW SHEET instead of the plain plan: the access graph over the plan, every element a compile or default-lint warning names ringed with its number and code, a legend (number \u2192 code \u2192 message) and fixed-scale close-ups of the flagged openings and furniture pieces, the first 24 in mark order (default output <name>.review.png; --json adds marks[] with each warning's span and ringed elements, crops[] and cropsOmitted[], boxes in plan mm). One mark per warning; a warning from a repeated statement that does not say which copy it means is listed, not ringed. One storey per sheet (--level); not with --ascii, --view or --overlay"
      },
      {
        ...LEVEL_FLAG,
        description: "preview this storey of a multi-storey plan (default: the lowest level, i.e. page 1)"
      },
      COLS_FLAG,
      CHARSET_FLAG,
      OVERLAY_FLAG,
      { ...THEME_FLAG, description: `${THEME_FLAG.description}; also with --ascii and --review` },
      ERROR_SVG_FLAG,
      { ...INSTALL_FLAG, description: "auto-install @resvg/resvg-js if missing, then render" },
      VIEW_FLAG,
      IMPORT_ROOT_FLAG,
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "<file.arch|->",
    output: "PNG file (or ASCII text on stdout with --ascii)",
    examples: [
      {
        cmd: "archlang preview plan.arch --ascii --json",
        note: "a zero-dependency text plan an agent can read on stdout"
      },
      {
        cmd: "archlang preview plan.arch -o plan.png --json",
        note: "raster the plan so a vision model can look at it"
      },
      {
        cmd: "archlang preview house.arch --level 2 -o upper.png --json",
        note: "look at one storey of a multi-storey plan"
      },
      {
        cmd: "archlang preview plan.arch --review -o review.png --json",
        note: "the reviewer's sheet: every warning ringed and numbered on the plan, with close-ups of each flagged opening and piece"
      },
      {
        cmd: "archlang preview house.arch --view axon -o house-axon.png --json",
        note: "raster an illustrative plan-oblique of the building so a vision model can look at it"
      }
    ]
  },
  {
    name: "link",
    summary: "print a playground URL that opens the plan, rendered, with nothing to install",
    flags: [JSON_FLAG, QUIET_FLAG],
    input: "<file.arch|->",
    output: "the playground URL; --json gives { ok, playground, embed, bytes } (embed: the plan alone, for an iframe; bytes: the compressed plan). A plan that does not compile still gets a link: ok false with an errors count, one warning on stderr; exits 0 on a plan that does not parse, and `errors` is the diagnostic count (`archlang validate --json` lists them)",
    examples: [
      { cmd: "archlang link plan.arch", note: "a URL to give the user: it opens the plan in the hosted playground" },
      {
        cmd: "archlang link plan.arch --json",
        note: "the playground and embed URLs as data, and whether the plan compiles"
      }
    ]
  },
  {
    name: "watch",
    summary: "recompile on save (interactive)",
    flags: COMPILE_FLAGS,
    input: "<file.arch>",
    output: "file, rewritten on each save",
    examples: [
      {
        cmd: "archlang watch plan.arch -o plan.svg",
        note: "recompile on every save (interactive; agents should use compile)"
      }
    ]
  },
  {
    name: "validate",
    summary: "parse + resolve + lint, no render (is it valid & sound?)",
    flags: [
      { flag: "--strict", alias: "--fail-on-warning", description: "advisory warnings fail too (exit 2)" },
      GRAPH_FLAG,
      INTENT_FLAG,
      FEEDBACK_FLAG,
      {
        flag: "--profile",
        arg: `<${LINT_PROFILE_NAMES.join("|")}>`,
        description: "lint under this advisory ruleset too (as `lint --profile`); its own warnings rank as `next` tier profile"
      },
      {
        flag: "--taste",
        arg: `<${TASTE_PROFILE_NAMES.join("|")}>`,
        description: "let `next` fall back to the lowest-scoring taste criterion (ADR 0032); never gates"
      },
      {
        flag: "--stage",
        arg: `<${AUTHORING_STAGES.join("|")}>`,
        description: "only the findings meaningful up to this authoring stage (errors always); `next`, `ok` and --strict read that set, `summary` says how many later-stage findings are held back; taste only at drafting"
      },
      CODE_FLAG,
      SEVERITY_FLAG,
      IMPORT_ROOT_FLAG,
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "<file.arch|->",
    output: "diagnostics (plus a graph{} report with --graph and an intent{ ok, satisfied, total, subscores, violations, measures? } block with --intent; `measures` lists each brief-bound size with its measured value and signed residual), then `keeps` when the plan declares one (each { keep, grade, level?, holds, residual_mm, at?, measured_mm?, span }), then `next`: the one item to fix first { tier, code, message, span?, hint? } or null (tiers: error, warning, validity, drafting, intent, profile, taste, info; at --stage drafting, a plan that writes no `north` gets an info item with code null, ranked above taste and info). Each diagnostic and intent violation carries its authoring `stage`; with --stage, an `at_stage` { stage, held_back, clean } block precedes `keeps`",
    examples: [
      {
        cmd: "archlang validate plan.arch --strict --json",
        note: "the ship gate: errors and advisory warnings both fail"
      },
      {
        cmd: "archlang validate plan.arch --intent brief.json --feedback --json",
        note: "gate on a brief's intent contract and get per-violation correction prompts"
      },
      {
        cmd: "archlang validate plan.arch --graph rooms.json --json",
        note: "check interior-door adjacency against an intended room graph"
      },
      {
        cmd: "archlang validate plan.arch --json --taste generic",
        note: "read `next` first: the one diagnostic to fix before anything else, by fixed precedence"
      },
      {
        cmd: "archlang validate plan.arch --stage rooms --json",
        note: "author in stages: fix what the rooms alone decide, advance to walls once `at_stage.clean`"
      },
      {
        cmd: "archlang validate plan.arch --severity error --json",
        note: "read only the blocking errors; `ok` and the exit code still weigh every diagnostic"
      }
    ]
  },
  {
    name: "describe",
    summary: "semantic facts: rooms, areas, adjacency, what doors connect",
    flags: [
      ROOM_FLAG,
      ZONE_FLAG,
      SELECT_FLAG,
      {
        ...LEVEL_FLAG,
        description: "report this storey of a multi-storey plan as the top-level facts (a DISPLAY filter \u2014 `ok` and the exit code still weigh the whole plan)"
      },
      FACTS_FLAG,
      WASTE_FLAG,
      IMPORT_ROOT_FLAG,
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "<file.arch|->",
    output: "facts (JSON or a summary), narrowed by --room/--zone/--select/--level",
    examples: [
      {
        cmd: "archlang describe plan.arch --json",
        note: "rooms, areas, adjacency, door connections, caption, freedom \u2014 confirm the plan means what you intended"
      },
      { cmd: "archlang describe - --json < plan.arch", note: "describe source piped on stdin, no temp file" },
      {
        cmd: "archlang describe plan.arch --select rooms,totals --json",
        note: "just the rooms and the totals \u2014 keep a big plan's facts inside a bounded context"
      },
      {
        cmd: "archlang describe plan.arch --room kitchen,bath --json",
        note: "only those two rooms and the doors/windows/furniture that touch them"
      },
      {
        cmd: "archlang describe museum.arch --zone west --json",
        note: "only the west wing's rooms and what touches them; `zones[]` reports every declared wing, its rooms and its area"
      },
      {
        cmd: "archlang describe house.arch --level 2 --json",
        note: "the upper storey's rooms/areas/access as the top-level facts (`levels[]` carries every storey)"
      },
      {
        cmd: "archlang describe plan.arch --facts symmetry,syntax --json",
        note: "add the symmetry group per layer, repeated rooms, and space-syntax integration on the access graph"
      },
      {
        cmd: "archlang describe plan.arch --facts depends --json --select depends",
        note: "per element, the ids it derives from (`on`) and the `let`/parameter names it reads (`params`) \u2014 what follows a change"
      },
      {
        cmd: "archlang describe plan.arch --facts quantities --waste 10 --json --select quantities",
        note: "wall lengths, room perimeters, net floor area (and with 10% waste), door and window counts \u2014 geometry only"
      },
      {
        cmd: "archlang describe house.arch --facts stairs --json --select stairs",
        note: "each stair's drawn treads and risers per flight, a winder's going on the walking line, and the riser when the plan authors heights"
      }
    ]
  },
  {
    name: "takeoff",
    summary: "quantities as csv or md",
    flags: [
      {
        flag: "--format",
        alias: "-f",
        arg: "<csv|md>",
        description: "csv: one row per figure (`level,section,item,width_mm,field,value`, the field named as in `describe`); md: one table per section and storey (default md)"
      },
      WASTE_FLAG,
      IMPORT_ROOT_FLAG,
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "<file.arch|->",
    output: "the table on stdout, or with --json { ok, plan, units, quantities, levels?: [{ level, name?, quantities }], diagnostics } (exit 2 when the plan does not resolve)",
    examples: [
      {
        cmd: "archlang takeoff plan.arch --format csv > takeoff.csv",
        note: "wall lengths (centreline and face), room perimeters, net floor area, door and window counts, one figure per row"
      },
      {
        cmd: "archlang takeoff plan.arch --waste 10",
        note: "the same as Markdown tables, with the net floor area plus a 10% waste allowance you chose"
      }
    ]
  },
  {
    name: "score",
    summary: "continuous intent satisfaction (satisfied/total) as data \u2014 the refine-loop reward \u2014 or, with --taste, the plan's taste score. Measures, never gates (validate --intent is the gate).",
    flags: [BRIEF_FLAG, TASTE_FLAG, IMPORT_ROOT_FLAG, JSON_FLAG, QUIET_FLAG],
    input: "<file.arch|->",
    output: "--brief: { ok, satisfied, total, score, subscores, violations, measures? }; --taste: { profile, ok, score, uncapped, capped, validity, advisory, coverage, subscores, criteria } (exit 0 on a successful measurement, whatever the score)",
    examples: [
      {
        cmd: "archlang score plan.arch --brief brief.json --json",
        note: "continuous intent satisfaction as the refine-loop reward; always exits 0 on a measurement"
      },
      {
        cmd: "archlang score plan.arch --taste generic --json",
        note: "taste advice per criterion with its source and an A_* code; read after lint is clean, never a gate"
      }
    ]
  },
  {
    name: "lint",
    summary: "architectural soundness warnings",
    flags: [
      { flag: "--profile", arg: `<${LINT_PROFILE_NAMES.join("|")}>`, description: "advisory ruleset" },
      { flag: "--strict", alias: "--fail-on-warning", description: "warnings fail (exit 2)" },
      {
        flag: "--rules",
        description: "print the ruleset in force and each number's source; takes no plan"
      },
      CODE_FLAG,
      SEVERITY_FLAG,
      IMPORT_ROOT_FLAG,
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "<file.arch|->",
    output: "W_* warnings (narrowed by --code/--severity; `filtered`/`total_diagnostics` mark a filtered result), then a `coverage` block naming the rule families skipped and why",
    examples: [
      { cmd: "archlang lint plan.arch --json", note: "architectural soundness warnings as data, each with a fix" },
      {
        cmd: "archlang lint plan.arch --profile accessibility-advisory --strict",
        note: "gate on the accessibility ruleset (any warning exits 2)"
      },
      {
        cmd: "archlang lint plan.arch --code W_ROOM_UNREACHABLE,W_NO_ENTRANCE --json",
        note: "read only the reachability warnings; the exit code still reflects every diagnostic"
      },
      {
        cmd: "archlang lint --rules --profile uk-residential-advisory --json",
        note: "that ruleset's numbers with their sources (advisory)"
      }
    ]
  },
  {
    name: "ast",
    summary: "parse only (no resolve/render) and print the span-bearing AST as JSON",
    flags: [JSON_FLAG, QUIET_FLAG],
    input: "<file.arch|->",
    output: "AST JSON (scripting nodes unexpanded)",
    examples: [
      {
        cmd: "archlang ast plan.arch --json",
        note: "span-bearing parse tree with no resolve or render \u2014 locate a statement by byte offset"
      }
    ]
  },
  {
    name: "complete",
    summary: "completion items in scope at a source byte offset (the LSP completion() core)",
    flags: [AT_FLAG, JSON_FLAG, QUIET_FLAG],
    input: "<file.arch|->",
    output: "{ items: [...] } completion items; exits 0 on a plan that does not parse (items are still offered; run `archlang validate --json` for the diagnostics)",
    examples: [
      { cmd: "archlang complete plan.arch --at 120 --json", note: "what may legally be written at byte offset 120" },
      { cmd: "archlang complete - --at 0 --json < plan.arch", note: "completions for source on stdin" }
    ]
  },
  {
    name: "fmt",
    summary: "canonical formatting",
    flags: [{ flag: "--write", description: "format the file in place" }, EXPECTED_HASH_FLAG, JSON_FLAG, QUIET_FLAG],
    input: "<file.arch|->",
    output: "formatted source (or in place with --write), number literals kept exact; refuses a plan that does not parse: exit 2, source returned verbatim, file untouched, --json ok false, parsed false and the diagnostics",
    examples: [
      { cmd: "archlang fmt plan.arch --json", note: "canonical source plus a `changed` flag, nothing written" },
      { cmd: "archlang fmt plan.arch --write", note: "rewrite the file in canonical form" }
    ]
  },
  {
    name: "repair",
    summary: "explicit source-to-source corrector (furniture out of walls) + change log",
    flags: [
      {
        ...OUT_FLAG,
        description: "output file for the corrected source, or '-' for stdout (default: stdout)"
      },
      EXPECTED_HASH_FLAG,
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "<file.arch|->",
    output: "corrected source + change log on stderr; exits 0 on a plan that does not parse (nothing is changed; the reason is in `unresolved[]` of --json)",
    examples: [
      {
        cmd: "archlang repair plan.arch --json",
        note: "the geometric corrector: `source` + a `changes[]` log of every furniture move"
      },
      { cmd: "archlang repair plan.arch -o repaired.arch", note: "write the corrected source to a new file" }
    ]
  },
  {
    name: "fix",
    summary: "apply the machine-applicable fix suggestions on a plan's diagnostics (bounded fixpoint)",
    flags: [
      {
        ...OUT_FLAG,
        description: "output file for the fixed source, or '-' for stdout (default: rewrite the input file in place)"
      },
      { flag: "--unsafe", description: "also apply `maybe-incorrect` fixes (default: machine-applicable only)" },
      { flag: "--dry-run", description: "compute the result but do not write it (the diff preview still prints)" },
      {
        flag: "--backup",
        description: "before rewriting a file in place, save the original bytes to <file>.bak"
      },
      { flag: "--force", description: "keep a pass even if it raises the error count" },
      EXPECTED_HASH_FLAG,
      IMPORT_ROOT_FLAG,
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "<file.arch|->",
    output: "fixed source (to the input file or -o) + a unified diff and change log on stderr",
    examples: [
      {
        cmd: "archlang fix plan.arch --dry-run",
        note: "preview the exact unified diff `fix` would write, changing nothing on disk"
      },
      {
        cmd: "archlang fix plan.arch --dry-run --json",
        note: "the same preview as data: which fixes would be applied, plus the `diff` they produce"
      },
      {
        cmd: "archlang fix plan.arch --backup --json",
        note: "apply the machine-applicable fixes in place, keeping the original as plan.arch.bak"
      },
      {
        cmd: "archlang fix plan.arch -o fixed.arch --unsafe --json",
        note: "also apply the maybe-incorrect fixes, leaving the input untouched"
      },
      {
        cmd: "archlang fix plan.arch --expected-hash <source_hash> --json",
        note: "rewrite in place only if plan.arch is still the bytes an earlier --json run reported as `source_hash`; else exit 4, E_STALE_SOURCE, nothing written"
      }
    ]
  },
  {
    name: "finish",
    summary: "furnish the rooms that hold no furniture, then add the sheet statements a plan lacks (paper, scale, dims auto, title, schedule rooms, legend); deletes nothing",
    flags: [
      {
        ...OUT_FLAG,
        description: "output file for the finished source, or '-' for stdout (default: rewrite the input file in place)"
      },
      {
        flag: "--only",
        arg: `<${FINISH_STAGES.join("|")}>`,
        description: `run only this stage (available: ${FINISH_STAGES_AVAILABLE.join(", ")}; default: ${FINISH_STAGE_ORDER.join(", then ")})`
      },
      {
        flag: "--reissue",
        description: "allow `paper` and `scale` (nothing else) to be replaced when the drawing does not fit the authored sheet"
      },
      { flag: "--dry-run", description: "compute the result but do not write it (the diff preview still prints)" },
      {
        flag: "--backup",
        description: "before rewriting a file in place, save the original bytes to <file>.bak"
      },
      EXPECTED_HASH_FLAG,
      IMPORT_ROOT_FLAG,
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "<file.arch|->",
    output: "finished source (to the input file or -o) + a unified diff and change log on stderr",
    examples: [
      {
        cmd: "archlang finish plan.arch --dry-run --json",
        note: "preview the furniture and sheet statements `finish` would add: `changes[]`, `unresolved[]` and the `diff`"
      },
      {
        cmd: "archlang finish plan.arch --backup",
        note: "complete the drawing in place once lint is clean, keeping the original as plan.arch.bak"
      },
      {
        cmd: "archlang finish plan.arch --only furnish --dry-run --json",
        note: "preview only the furniture: one `furniture` statement per piece, and each room left empty with the reason"
      },
      {
        cmd: "archlang finish plan.arch --reissue -o issued.arch",
        note: "also replace a paper/scale the drawing does not fit, leaving the input untouched"
      }
    ]
  },
  {
    name: "reroll",
    summary: "offer a proven-equivalent `for` loop for a repeated statement run",
    flags: [
      {
        flag: "--write",
        description: "apply every non-overlapping suggestion and re-verify the combined result's compiled SVG is byte-identical to the original before writing (no --dry-run/--backup: a failed re-verify writes nothing, and every suggestion is already proven byte-for-byte before it is offered)"
      },
      EXPECTED_HASH_FLAG,
      IMPORT_ROOT_FLAG,
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "<file.arch|->",
    output: "suggestions (JSON or a summary), or the rewritten file with --write; exits 0 on a plan that does not parse, with `suggestions: []` (run `archlang validate --json` for the diagnostics)",
    examples: [
      {
        cmd: "archlang reroll plan.arch --json",
        note: "each candidate run as { span, replacement, count, loopVar, tokensBefore, tokensAfter }"
      },
      {
        cmd: "archlang reroll plan.arch --write --json",
        note: "splice in every proven loop; { ok, wrote, target, applied, skipped } (wrote/target as in `archlang fix`)"
      }
    ]
  },
  {
    name: "impact",
    summary: "change one number: what moved and why, what held, what broke",
    flags: [
      {
        flag: "--set",
        arg: "<NAME=value>",
        description: "override the root plan's top-level `let NAME` with a numeric literal (`4500` is mm, `4.5m`) and compare the plan before and after; refused with E_SET_OVERRIDE when NAME is not exactly one top-level let"
      },
      {
        flag: "--against",
        arg: "<old.arch>",
        description: "compare the input (the new version) against this older file instead; exactly one of --set and --against"
      },
      {
        flag: "--lock",
        arg: "<id[,id\u2026]>",
        description: "elements that must not change: exit 2 with E_LOCKED_ELEMENT_CHANGED for each that moved, resized, was re-hosted, re-thickened, changed swing or kind, vanished or appeared (a relabel is not a change), with its span on both sides; a lock on an id not written as `id=` (an assigned `room_3` shifts) is refused with E_LOCK_UNNAMED. Lowest storey only, as `changed[]`. A side that does not parse is exit 2 with `{ ok: false, diagnostics }` and no `lock` key: nothing is checked"
      },
      IMPORT_ROOT_FLAG,
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "<file.arch|->",
    output: "{ ok, set?, lets, changed[] (each with its `why` dependency chain and `root`), held[], diagnostics: { broke, healed, unchanged_count }, keeps? (when either side declares a keep: { broke, held, healed, added, removed, unchanged_count }, each { keep, grade (or { before, after } when an edit changed it), level?, occurrence, residual_mm: { before, after }, at?, changed, span }; a broken hard keep is reported here, never also under diagnostics), lock? (with --lock: { ok, checked, locked, violations[] { code, id, kind, change, detail, message, before?, after? (each { span, file? }) }, refused[] { code, id, message, hint, before?, after? } }), summary } (exit 0 on a report, 2 on a plan that does not parse (`{ ok: false, diagnostics }`), a refused --set, or a lock that changed, was refused or could not be checked)",
    examples: [
      {
        cmd: "archlang impact plan.arch --set W=4500 --json",
        note: "widen by one number: every moved/resized/re-hosted element with the chain that moved it, what held, what broke"
      },
      {
        cmd: "archlang impact plan.arch --against old.arch",
        note: "the same report between two versions of a plan (old.arch before, plan.arch after)"
      },
      {
        cmd: "archlang impact plan.arch --against old.arch --lock shell,entry,w1,w2 --json",
        note: "these written ids must not move, resize, re-host, swing or vanish: exit 2 with E_LOCKED_ELEMENT_CHANGED and both spans when one did"
      }
    ]
  },
  {
    name: "suggest",
    summary: "advisory door/window statements for unreachable or windowless rooms",
    flags: [IMPORT_ROOT_FLAG, JSON_FLAG, QUIET_FLAG],
    input: "<file.arch|->",
    output: "suggestions (JSON or a summary); exits 0 on a plan that does not parse, with `suggestions: []` (run `archlang validate --json` for the diagnostics)",
    examples: [
      {
        cmd: "archlang suggest plan.arch --json",
        note: "ready-to-paste door/window statements for unreachable rooms, no entrance, or a windowless bedroom"
      }
    ]
  },
  {
    name: "manifest",
    aliases: ["capabilities"],
    summary: "this document: the whole CLI API as structured data",
    flags: [JSON_FLAG],
    input: "none",
    output: "the manifest (JSON or a summary)",
    examples: [
      { cmd: "archlang manifest --json", note: "discover every command, flag, format, and error code in one call" }
    ]
  },
  {
    name: "spec",
    summary: "print the one-prompt language spec (spec.llm.md)",
    flags: [JSON_FLAG],
    input: "none",
    output: "the spec",
    examples: [{ cmd: "archlang spec", note: "the whole language on one page \u2014 read this before authoring" }]
  },
  {
    name: "context",
    summary: "print the full bundled agent context (spec + workflow + CLI + errors)",
    flags: [CONTEXT_LEVEL_FLAG, SECTION_FLAG, JSON_FLAG],
    input: "none",
    output: "the full agent context (llms-full.txt), one --section of it, or the one-screen --level starter",
    examples: [
      { cmd: "archlang context", note: "the cold-start bundle: spec + workflow + CLI reference + every diagnostic" },
      {
        cmd: "archlang context --level starter",
        note: "one screen for a small model: the lead example, the statements a plan needs, the loop and five errors with their fixes"
      },
      {
        cmd: "archlang context --section errors",
        note: `just the diagnostic catalog (${CONTEXT_BUNDLE_KB.errors} KB) \u2014 read one section instead of paying for the whole ${CONTEXT_BUNDLE_KB.total} KB bundle`
      }
    ]
  },
  {
    name: "new",
    aliases: ["init"],
    summary: "scaffold a starter .arch",
    flags: [
      {
        flag: "--out",
        alias: "-o",
        arg: "<file|->",
        description: "output file \u2014 refuses to overwrite an existing one without --force (default: stdout)"
      },
      { flag: "--force", description: "overwrite an existing file" },
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "none",
    output: "starter source",
    examples: [
      { cmd: "archlang new --json", note: "get the starter plan as a `template` string, writing nothing" },
      { cmd: "archlang new -o plan.arch", note: "scaffold a starter file to edit" }
    ]
  },
  {
    name: "import",
    summary: "convert an OpenPlan3D plan (JSON) to .arch source, reporting what it left out",
    flags: [
      {
        flag: "--from",
        arg: "<openplan3d>",
        description: "the format of the input file (required); openplan3d is the one there is"
      },
      {
        flag: "--format",
        arg: "<web|handoff>",
        description: "read the file as an OpenPlan3D web project (centimetres) or prepared RoomPlan interchange file (metres) instead of detecting which, as OpenPlan3D does"
      },
      {
        ...OUT_FLAG,
        description: "output file for the .arch source, or '-' for stdout (default: stdout)"
      },
      JSON_FLAG,
      QUIET_FLAG
    ],
    input: "<file.json|->",
    output: "the .arch source (stdout or -o); warnings on stderr. With --json: { ok, format, counts, rooms, dropped, fields, notes, ids, diagnostics }, plus `source` when there is no -o",
    examples: [
      {
        cmd: "archlang import --from openplan3d plan.openplan.json -o plan.arch",
        note: "convert an OpenPlan3D export, then `archlang lint plan.arch` checks it"
      },
      {
        cmd: "archlang import --from openplan3d scan-openplan3d.json --json",
        note: "the source plus a report: per-kind counts, every dropped entity and field with its reason"
      }
    ]
  },
  {
    name: "explain",
    summary: "look up an error code (cause / fix / example / fixed)",
    flags: [JSON_FLAG],
    input: "<CODE>",
    output: "catalog entry",
    examples: [
      {
        cmd: "archlang explain E_ROOM_SIZE --json",
        note: "the catalog entry for a diagnostic code: cause, fix, example and the example fixed"
      }
    ]
  }
]);
function buildManifest(version) {
  return {
    name: "arch",
    invoke: CLI_NAME,
    version,
    description: "ArchLang compiler \u2014 agent-native CLI. Compile .arch floor-plan source to SVG/PNG/PDF/DXF.",
    exitCodes: {
      "0": "ok",
      "2": "user-source error (deterministic \u2014 fix it, don't blindly retry)",
      "1": "internal / IO error",
      "3": "bad usage",
      "4": "stale source: the file is not the revision --expected-hash names (re-read it, redo the edit)"
    },
    globalFlags: [JSON_FLAG, QUIET_FLAG],
    commands: COMMANDS,
    formats: EXPORT_FORMATS.map((f) => ({ ...f })),
    elements: KEYWORDS.element,
    keywords: KEYWORDS,
    fixtureCategories: FIXTURE_CATEGORIES,
    lint: {
      profiles: LINT_PROFILE_NAMES,
      defaultRuleset: DEFAULT_RULESET,
      profileOverrides: Object.fromEntries(LINT_PROFILE_NAMES.map((name) => [name, LINT_PROFILES[name] ?? {}]))
    },
    errorCodes: ERROR_CODES.map((code) => ({ code, severity: ERROR_CATALOG[code].severity })),
    // Interpolated from `src/datum.ts`, never retyped — the drift `check:drift` cannot
    // see is a language fact typed a second time into something that describes it.
    datum: {
      storeyHeight: STOREY_HEIGHT,
      doorHead: DOOR_HEAD,
      windowSill: WINDOW_SILL,
      windowHead: WINDOW_HEAD,
      casedOpeningHead: CASED_OPENING_HEAD,
      maxHeight: MAX_HEIGHT
    }
  };
}
var MANIFEST_COMMAND_NAMES = /* @__PURE__ */ COMMANDS.flatMap((c) => [
  c.name,
  ...c.aliases ?? []
]);

// src/markdown.ts
function extractArchBlocks(md) {
  const blocks = [];
  const lines = md.split("\n");
  let offset = 0;
  let index = 0;
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const open = /^(\s*)(`{3,}|~{3,})\s*([^\s`~]*)/.exec(line);
    if (open) {
      const fence = open[2];
      const lang = open[3].toLowerCase();
      const blockStart = offset;
      const closeRe = new RegExp(`^\\s*${fence[0] === "`" ? "`" : "~"}{${fence.length},}\\s*$`);
      let contentOffset = offset + line.length + 1;
      const content = [];
      let j = i + 1;
      let closeEnd = -1;
      while (j < lines.length) {
        const l = lines[j];
        if (closeRe.test(l)) {
          closeEnd = contentOffset + l.length;
          break;
        }
        content.push(l);
        contentOffset += l.length + 1;
        j++;
      }
      if (closeEnd !== -1) {
        if (lang === "arch") {
          blocks.push({
            index: index++,
            source: content.join("\n"),
            info: open[3],
            range: [blockStart, Math.min(closeEnd, md.length)]
          });
        }
        offset = contentOffset + (lines[j]?.length ?? 0) + 1;
        i = j + 1;
        continue;
      }
    }
    offset += line.length + 1;
    i++;
  }
  return blocks;
}
function rewriteMarkdown(md, blocks, replacements) {
  let out = md;
  const ordered = [...blocks].sort((a, b) => b.range[0] - a.range[0]);
  for (const b of ordered) {
    const rep = replacements[b.index];
    if (rep === void 0) continue;
    out = out.slice(0, b.range[0]) + rep + out.slice(b.range[1]);
  }
  return out;
}

// src/lsp.ts
var SETTING_KW = {
  units: "Drawing units (only `mm`).",
  grid: "Snap module in mm; 0 disables snapping.",
  scale: "Drawing scale, e.g. `scale 1:50`.",
  north: "North orientation: up | down | left | right | <degrees>.",
  title: `Title block (${TITLE_FIELDS.join(" / ")}).`,
  axes: "Positioning axes (\u5B9A\u4F4D\u8F74\u7EBF): `axes { x at 0, 6000  y at 0, 8000 }`. Labels \u2460/\u24B6 are derived from position.",
  accTitle: "Accessible title for the `--accessible` SVG `<title>` (overrides the plan name).",
  accDescr: "Accessible description for the `--accessible` SVG `<desc>` (overrides the derived caption).",
  sheet: 'The sheet\'s fixed words, by key, and its decimal mark: `sheet text { decimal "," total "SUMME" }`.',
  theme: 'Theme: a named base, `{ key: value }` overrides, or `from "#color"`.',
  style: "Per-element-kind style overrides (`style room { fill \u2026 }`).",
  let: "Bind a value or define a value-function: `let NAME = \u2026` / `let f(a) = \u2026`.",
  component: "Define a reusable parameterised sub-plan.",
  import: 'Import components from a module: `import "lib.arch": a, b`.'
};
var CONTROL_KW = {
  for: "Expand a body once per item: `for x in <array|range> { \u2026 }`.",
  if: "Conditionally expand a body: `if <cond> { \u2026 } else { \u2026 }`.",
  while: "Expand a body while a condition holds (bounded).",
  set: "Scoped default overrides for an element kind: `set door(swing: out)`.",
  place: "Instantiate a component as an addressable instance: `place wing() as west at (0,0) [rotate 90] [mirror x]`. The body is authored in LOCAL coordinates from (0,0); ids inside become `west.<id>`.",
  else: "The alternative branch of an `if`.",
  in: "Separates the loop variable from its iterable in a `for`."
};
var ENUM_KW = /* @__PURE__ */ new Set(["up", "down", "left", "right", "out", "mm", "true", "false", "from", "as", "close", "id"]);
var BUILTIN_SIGS = {
  min: "min(a, b, \u2026) \u2192 number",
  max: "max(a, b, \u2026) \u2192 number",
  abs: "abs(x) \u2192 number",
  sqrt: "sqrt(x) \u2192 number",
  floor: "floor(x) \u2192 number",
  ceil: "ceil(x) \u2192 number",
  round: "round(x) \u2192 number",
  len: "len(array) \u2192 number",
  str: "str(x) \u2192 string"
};
var COMPLETION_KINDS = ["keyword", "element", "variable", "function", "component", "enum"];
var inTok = (t, off) => off >= t.start && off <= t.end;
function identAt(tokens, offset) {
  return tokens.find((t) => t.type === "ident" && inTok(t, offset));
}
function findNameSpan(tokens, from, name) {
  const t = tokens.find((tk) => tk.start >= from && tk.type === "ident" && tk.value === name);
  return t ? { start: t.start, end: t.end } : void 0;
}
var fnSig = (name, params) => `${name}(${params.join(", ")})`;
function collectBindings(plan, tokens) {
  const out = [];
  const letDetail = (s) => s.value.t === "fnlit" ? `let ${fnSig(s.name, s.value.params)} = \u2026` : `let ${s.name} = \u2026`;
  const visit = (stmts, scope) => {
    for (const s of stmts) {
      if (s.kind === "let") {
        const nameSpan = findNameSpan(tokens, s.span.start, s.name);
        if (nameSpan)
          out.push({ name: s.name, nameSpan, kind: s.value.t === "fnlit" ? "fn" : "let", detail: letDetail(s), scope });
      } else if (s.kind === "for") {
        const nameSpan = findNameSpan(tokens, s.span.start, s.varName);
        if (nameSpan)
          out.push({ name: s.varName, nameSpan, kind: "loopvar", detail: `for ${s.varName} in \u2026`, scope: s.span });
      }
      const childScope = s.kind === "zone" ? void 0 : s.span;
      for (const body of statementBodies(s)) visit(body, childScope);
    }
  };
  visit(plan.body, void 0);
  for (const comp of plan.components.values()) {
    const cstart = comp.span?.start ?? 0;
    const nameSpan = findNameSpan(tokens, cstart, comp.name);
    if (nameSpan)
      out.push({
        name: comp.name,
        nameSpan,
        kind: "component",
        detail: `component ${fnSig(comp.name, comp.params)}`,
        scope: void 0
      });
    for (const p of comp.params) {
      const ps = findNameSpan(tokens, nameSpan ? nameSpan.end : cstart, p);
      if (ps)
        out.push({ name: p, nameSpan: ps, kind: "param", detail: `parameter ${p} of ${comp.name}`, scope: comp.span });
    }
    visit(comp.body, comp.span);
  }
  return out;
}
var inSpan = (s, off) => s !== void 0 && off >= s.start && off <= s.end;
function resolveBinding(bindings, name, offset) {
  let best;
  for (const b of bindings) {
    if (b.name !== name) continue;
    if (b.scope === void 0) {
      if (!best) best = b;
    } else if (inSpan(b.scope, offset)) {
      if (!best || best.scope === void 0 || spanLen(b.scope) < spanLen(best.scope)) best = b;
    }
  }
  const local = bindings.find((b) => b.name === name && b.scope !== void 0 && inSpan(b.scope, offset));
  return local ?? best;
}
var spanLen = (s) => s.end - s.start;
function collectRefs(plan, tokens) {
  const refs = [];
  eachExpr(plan, (e2) => {
    if (e2.t === "ref" && e2.span) refs.push({ name: e2.name, span: e2.span });
    if (e2.t === "call" && e2.span) {
      const s = findNameSpan(tokens, e2.span.start, e2.callee);
      if (s) refs.push({ name: e2.callee, span: s });
    }
  });
  eachStatement(plan, (s) => {
    if (s.kind === "instance") {
      const sp = findNameSpan(tokens, s.span.start, s.name);
      if (sp) refs.push({ name: s.name, span: sp });
    } else if (s.kind === "assign" && s.span) {
      const sp = findNameSpan(tokens, s.span.start, s.name);
      if (sp) refs.push({ name: s.name, span: sp });
    }
  });
  return refs;
}
function analyze(source, registry) {
  const { plan } = parse(source, registry);
  if (!plan) return void 0;
  const tokens = lex(source).tokens;
  return { plan, tokens, bindings: collectBindings(plan, tokens), refs: collectRefs(plan, tokens) };
}
function elementSignature(keyword, params) {
  if (!params) return keyword;
  const parts = params.map((p) => {
    const core = p.type === "point" ? `${p.name} (x, y)` : p.type === "WxH" ? `${p.name} WxH` : `${p.name} <${p.type}>`;
    return p.optional ? `[${core}]` : core;
  });
  return `${keyword} ${parts.join(" ")}`;
}
function hover(source, offset, registry = BUILTIN_REGISTRY) {
  const a = analyze(source, registry);
  if (!a) return null;
  const tok = identAt(a.tokens, offset);
  if (!tok) return null;
  const span = { start: tok.start, end: tok.end };
  const word2 = tok.value;
  const def = registry.byKeyword.get(word2);
  if (def) {
    const lines = [`\`\`\`arch
${elementSignature(def.keyword, def.params)}
\`\`\``];
    if (def.doc) lines.push(def.doc);
    for (const p of def.params ?? [])
      lines.push(`- \`${p.name}\` \u2014 ${p.doc}${p.default ? ` (default ${p.default})` : ""}`);
    return { contents: lines.join("\n\n"), span };
  }
  if (word2 in SETTING_KW) return { contents: `**${word2}** \u2014 ${SETTING_KW[word2]}`, span };
  if (word2 in CONTROL_KW) return { contents: `**${word2}** \u2014 ${CONTROL_KW[word2]}`, span };
  if (word2 in BUILTIN_SIGS)
    return { contents: `\`\`\`arch
${BUILTIN_SIGS[word2]}
\`\`\`

Built-in function.`, span };
  const b = resolveBinding(a.bindings, word2, offset);
  if (b) return { contents: `\`\`\`arch
${b.detail}
\`\`\``, span };
  if (ENUM_KW.has(word2)) return { contents: `**${word2}** \u2014 a keyword value.`, span };
  return null;
}
var isIdentTok = (t, value) => t !== void 0 && t.type === "ident" && (value === void 0 || t.value === value);
function closesFurniturePrefix(tokens, j) {
  if (j < 0) return false;
  if (isIdentTok(tokens[j], "furniture")) return !isIdentTok(tokens[j - 1], "set");
  return isIdentTok(tokens[j]) && tokens[j - 1]?.type === "equals" && isIdentTok(tokens[j - 2], "id") && isIdentTok(tokens[j - 3], "furniture") && !isIdentTok(tokens[j - 4], "set");
}
function inFixtureCategorySlot(tokens, offset) {
  let anchor = -1;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.type === "eof" || t.start > offset) break;
    if (inTok(t, offset)) break;
    anchor = i;
  }
  return closesFurniturePrefix(tokens, anchor);
}
function footprintText(category) {
  const fp = defaultFootprint(category);
  return fp ? `${fp.along} \xD7 ${fp.depth} mm` : null;
}
function fixtureCategoryItems() {
  return FIXTURE_CATEGORIES.map((word2) => {
    const canon = canonicalFixture(word2);
    const alias = canon !== void 0 && canon !== word2 ? canon : null;
    const spec = fixtureSpec(word2);
    const fp = footprintText(word2);
    const facts = [];
    if (alias) facts.push(`another name for \`${alias}\` \u2014 one family, one symbol`);
    if (fp) facts.push(`default footprint ${fp}, so any placement may omit \`size\``);
    if (spec?.requiresWall) facts.push("needs a wall behind it (supply / waste / venting)");
    if (spec?.directional) facts.push("has a back worth turning to a wall");
    if (spec?.underlay) facts.push("lies flat and is walked over rather than round");
    if (spec?.overhead) facts.push("hangs above the plan's cut plane, and draws dashed");
    if (spec?.clearanceMm) facts.push(`wants ${spec.clearanceMm} mm of clear floor in front`);
    for (const zone of spec?.zones ?? []) facts.push(`counts as the ${zone} fixture such a room needs`);
    if (hasFixtureGlyph(word2)) facts.push("drawn as a plan symbol, so a `label` on it is not drawn");
    const detail = [alias ? `= ${alias}` : null, fp].filter((x) => x !== null).join(" \xB7 ");
    return {
      label: word2,
      kind: "enum",
      detail: detail === "" ? void 0 : detail,
      doc: [
        `**${word2}** \u2014 a catalogued fixture category.`,
        facts.map((f) => `- ${f}`).join("\n"),
        "Any word is legal here; an uncatalogued one draws as a labelled rectangle."
      ].join("\n\n")
    };
  });
}
var STAIR_PIECE_ITEMS = [
  {
    label: "flight",
    kind: "keyword",
    detail: "flight at (x, y) size WxH",
    doc: "A flight of a block stair: treads along its run. The first and the last piece of the block are flights."
  },
  {
    label: "landing",
    kind: "keyword",
    detail: "landing at (x, y) size WxH",
    doc: "A landing between two flights of a block stair: its footprint, no treads. It replaces one going."
  }
];
function opensStairBlock(tokens, i) {
  for (let j = i - 1; j >= 0; j--) {
    const t = tokens[j];
    if (t.type === "lcurly" || t.type === "rcurly") return false;
    if (!isIdentTok(t, "stair") || isIdentTok(tokens[j - 1], "set")) continue;
    if (isIdentTok(tokens[j + 1], "dir")) return true;
    return isIdentTok(tokens[j + 1], "id") && tokens[j + 2]?.type === "equals" && isIdentTok(tokens[j + 4], "dir");
  }
  return false;
}
function stairBlockPlace(tokens, offset) {
  const stack = [];
  let open = -1;
  let anchor = -1;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.type === "eof" || t.end > offset || t.type === "ident" && t.end === offset) break;
    anchor = i;
    if (t.type === "lcurly") {
      stack.push(opensStairBlock(tokens, i));
      open = i;
    } else if (t.type === "rcurly") stack.pop();
  }
  if (stack[stack.length - 1] !== true) return null;
  let piece = -1;
  let size = -1;
  let parens = 0;
  for (let i = open + 1; i <= anchor; i++) {
    const t = tokens[i];
    if (isIdentTok(t, "flight") || isIdentTok(t, "landing")) [piece, size, parens] = [i, -1, 0];
    else if (isIdentTok(t, "size")) size = i;
    else if (size >= 0 && t.type === "lparen") parens++;
    else if (size >= 0 && t.type === "rparen") parens--;
  }
  if (piece < 0) return anchor === open ? "piece" : "clause";
  if (size < 0 || parens !== 0 || anchor === size) return "clause";
  if (tokens[size + 1].type === "dimension") return "piece";
  for (let i = size + 1; i < anchor; i++) if (isIdentTok(tokens[i], "x")) return "piece";
  return "clause";
}
function completion(source, offset, registry = BUILTIN_REGISTRY) {
  const { tokens } = lex(source);
  if (inFixtureCategorySlot(tokens, offset)) return fixtureCategoryItems();
  const place = stairBlockPlace(tokens, offset);
  if (place === "piece") return [...STAIR_PIECE_ITEMS];
  const items = [];
  for (const kw of Object.keys(SETTING_KW)) items.push({ label: kw, kind: "keyword", doc: SETTING_KW[kw] });
  for (const kw of Object.keys(CONTROL_KW)) items.push({ label: kw, kind: "keyword", doc: CONTROL_KW[kw] });
  for (const def of registry.order)
    items.push({
      label: def.keyword,
      kind: "element",
      detail: elementSignature(def.keyword, def.params),
      doc: def.doc
    });
  for (const [name, sig] of Object.entries(BUILTIN_SIGS)) items.push({ label: name, kind: "function", detail: sig });
  const a = analyze(source, registry);
  if (a) {
    for (const b of a.bindings) {
      if (b.scope === void 0 || inSpan(b.scope, offset)) {
        const kind = b.kind === "component" ? "component" : b.kind === "fn" ? "function" : "variable";
        items.push({ label: b.name, kind, detail: b.detail });
      }
    }
  }
  const seen = /* @__PURE__ */ new Set();
  return items.filter((i) => {
    if (seen.has(i.label)) return false;
    seen.add(i.label);
    return place !== "clause" || i.kind === "variable" || i.kind === "function";
  });
}
function definition(source, offset, registry = BUILTIN_REGISTRY) {
  const a = analyze(source, registry);
  if (!a) return null;
  const tok = identAt(a.tokens, offset);
  if (!tok) return null;
  const b = resolveBinding(a.bindings, tok.value, offset);
  return b ? b.nameSpan : null;
}
function rename(source, offset, newName, registry = BUILTIN_REGISTRY) {
  const a = analyze(source, registry);
  if (!a) return null;
  const tok = identAt(a.tokens, offset);
  if (!tok) return null;
  const target = resolveBinding(a.bindings, tok.value, offset);
  if (!target) return null;
  const spans = [target.nameSpan];
  for (const r of a.refs) {
    if (r.name !== target.name) continue;
    const b = resolveBinding(a.bindings, r.name, r.span.start);
    if (b && b.nameSpan.start === target.nameSpan.start && b.nameSpan.end === target.nameSpan.end) spans.push(r.span);
  }
  const seen = /* @__PURE__ */ new Set();
  const edits = [];
  for (const s of spans) {
    const key = `${s.start}:${s.end}`;
    if (seen.has(key)) continue;
    seen.add(key);
    edits.push({ span: s, newText: newName });
  }
  return edits;
}
var spansTouch2 = (a, b) => a.start <= b.end && a.end >= b.start;
function codeActions(source, range) {
  const { diagnostics } = resolvePlan(source);
  const built = [];
  for (const d of diagnostics) {
    if (!d.span || !d.fixes?.length || !spansTouch2(d.span, range)) continue;
    const dj = diagnosticToJson(source, d);
    for (const fix of rankFixes(d.fixes)) {
      built.push({
        machine: fix.applicability === "machine-applicable",
        action: {
          title: fix.title,
          kind: "quickfix",
          diagnostic: dj,
          edits: fix.edits.map((e2) => ({ span: e2.span, newText: e2.newText })),
          isPreferred: false
        }
      });
    }
  }
  const machine = built.filter((b) => b.machine);
  if (machine.length === 1) machine[0].action.isPreferred = true;
  return built.map((b) => b.action);
}
function refactorActions(source, range, opts = {}) {
  return rerollInRange(source, range, opts).map((s) => ({
    title: `Re-roll ${s.count} statements into a \`for\` loop`,
    kind: "refactor.rewrite",
    edits: [{ span: s.span, newText: s.replacement }]
  }));
}
function signatureHelp(source, offset, registry = BUILTIN_REGISTRY) {
  const a = analyze(source, registry);
  if (!a) return null;
  const stack = [];
  let prev;
  for (const t of a.tokens) {
    if (t.start >= offset) break;
    if (t.type === "lparen") stack.push({ callee: prev && prev.type === "ident" ? prev.value : void 0, commas: 0 });
    else if (t.type === "rparen") stack.pop();
    else if (t.type === "comma" && stack.length) stack[stack.length - 1].commas++;
    if (t.type !== "eof") prev = t;
  }
  const top = stack[stack.length - 1];
  if (!top?.callee) return null;
  const comp = a.plan.components.get(top.callee);
  if (comp)
    return { label: `component ${fnSig(comp.name, comp.params)}`, params: comp.params, activeParameter: top.commas };
  const fn = a.bindings.find((b) => b.name === top.callee && b.kind === "fn");
  if (fn) {
    const m = /\(([^)]*)\)/.exec(fn.detail);
    const params = m?.[1] ? m[1].split(",").map((s) => s.trim()) : [];
    return { label: fn.detail.replace(/ = …$/, ""), params, activeParameter: top.commas };
  }
  if (top.callee in BUILTIN_SIGS) {
    const sig = BUILTIN_SIGS[top.callee];
    const m = /\(([^)]*)\)/.exec(sig);
    const params = m?.[1] ? m[1].split(",").map((s) => s.trim()) : [];
    return { label: sig, params, activeParameter: Math.min(top.commas, Math.max(0, params.length - 1)) };
  }
  return null;
}

// src/suggest.ts
var DOOR_WIDTH = 900;
var WINDOW_WIDTH = 1200;
var OPENING_CLEARANCE = 100;
var APPROACH_DEPTH = 900;
function edgesOf2(r) {
  return [
    { axis: "h", fixed: r.y, lo: r.x, hi: r.x + r.w },
    { axis: "h", fixed: r.y + r.h, lo: r.x, hi: r.x + r.w },
    { axis: "v", fixed: r.x, lo: r.y, hi: r.y + r.h },
    { axis: "v", fixed: r.x + r.w, lo: r.y, hi: r.y + r.h }
  ];
}
function segOnEdge(s, e2, tol) {
  const isH = Math.abs(s.a.y - s.b.y) < 1e-6;
  const isV = Math.abs(s.a.x - s.b.x) < 1e-6;
  if (e2.axis === "h") {
    if (!isH || Math.abs((s.a.y + s.b.y) / 2 - e2.fixed) > tol) return null;
    const lo2 = Math.max(Math.min(s.a.x, s.b.x), e2.lo);
    const hi2 = Math.min(Math.max(s.a.x, s.b.x), e2.hi);
    return hi2 - lo2 > 0 ? { lo: lo2, hi: hi2 } : null;
  }
  if (!isV || Math.abs((s.a.x + s.b.x) / 2 - e2.fixed) > tol) return null;
  const lo = Math.max(Math.min(s.a.y, s.b.y), e2.lo);
  const hi = Math.min(Math.max(s.a.y, s.b.y), e2.hi);
  return hi - lo > 0 ? { lo, hi } : null;
}
function hostWallForEdge(e2, walls, tol) {
  let best = null;
  for (const w2 of walls) {
    let covered = 0;
    for (const s of segmentsOfWall(w2)) {
      const on = segOnEdge(s, e2, tol);
      if (on) covered += on.hi - on.lo;
    }
    if (covered <= 0) continue;
    if (!best || covered > best.covered + 1e-6 || Math.abs(covered - best.covered) <= 1e-6 && w2.id < best.wall.id) {
      best = { wall: w2, covered };
    }
  }
  return best;
}
function neighboursOnEdge(e2, rooms, selfId, tol) {
  const out = [];
  const ea = e2.axis === "h" ? { x: e2.lo, y: e2.fixed } : { x: e2.fixed, y: e2.lo };
  const eb = e2.axis === "h" ? { x: e2.hi, y: e2.fixed } : { x: e2.fixed, y: e2.hi };
  for (const r of rooms) {
    if (r.id === selfId) continue;
    if (r.poly) {
      const shares = polygonEdges(r.poly).some(([a, b]) => collinearOverlapLength(ea, eb, a, b, tol) > 0);
      if (shares) out.push(r.id);
      continue;
    }
    const rect = rectOf(r);
    const edges = e2.axis === "h" ? [rect.y, rect.y + rect.h] : [rect.x, rect.x + rect.w];
    const onLine = edges.some((f) => Math.abs(f - e2.fixed) <= tol);
    if (!onLine) continue;
    const [lo, hi] = e2.axis === "h" ? [rect.x, rect.x + rect.w] : [rect.y, rect.y + rect.h];
    if (Math.min(hi, e2.hi) - Math.max(lo, e2.lo) > 0) out.push(r.id);
  }
  return out;
}
function neighbourRunsOnEdge(e2, rooms, selfId, tol, outward) {
  const ids = new Set(neighboursOnEdge(e2, rooms, selfId, tol));
  const out = [];
  const ea = e2.axis === "h" ? { x: e2.lo, y: e2.fixed } : { x: e2.fixed, y: e2.lo };
  const eb = e2.axis === "h" ? { x: e2.hi, y: e2.fixed } : { x: e2.fixed, y: e2.hi };
  const along = (p) => e2.axis === "h" ? p.x : p.y;
  for (const r of rooms) {
    if (!ids.has(r.id)) continue;
    const spans = r.poly ? polygonEdges(r.poly).filter(([a, b]) => collinearOverlapLength(ea, eb, a, b, tol) > 0).map(([a, b]) => [Math.min(along(a), along(b)), Math.max(along(a), along(b))]) : [e2.axis === "h" ? [rectOf(r).x, rectOf(r).x + rectOf(r).w] : [rectOf(r).y, rectOf(r).y + rectOf(r).h]];
    const box = roomBox(r);
    for (const [lo, hi] of spans) {
      const a = Math.max(lo, e2.lo);
      const b = Math.min(hi, e2.hi);
      if (!(b > a)) continue;
      const mid = (a + b) / 2;
      const off = e2.fixed + outward * tol;
      if (pointInRoomBox(e2.axis === "h" ? { x: mid, y: off } : { x: off, y: mid }, box))
        out.push({ id: r.id, lo: a, hi: b });
    }
  }
  return out;
}
function wayInTier(r) {
  if (isCirculation(r)) return 0;
  if (isBedroom(r)) return 4;
  if (isWetRoom(r)) return 3;
  if (isLivingOrDining(r) || isKitchen(r)) return 1;
  return 2;
}
function longestFreeRun(lo, hi, blocked) {
  const clips = blocked.map(([a, b]) => [Math.max(a, lo), Math.min(b, hi)]).filter(([a, b]) => b > a).sort((x, y) => x[0] - y[0]);
  let cursor = lo;
  let best = null;
  const consider = (a, b) => {
    const len = b - a;
    if (len > 0 && (!best || len > best.len)) best = { mid: (a + b) / 2, len };
  };
  for (const [a, b] of clips) {
    if (a > cursor) consider(cursor, a);
    cursor = Math.max(cursor, b);
  }
  if (cursor < hi) consider(cursor, hi);
  return best;
}
function blockedRuns(e2, connectors, tol) {
  const out = [];
  for (const c of connectors) {
    const onLine = e2.axis === "h" ? Math.abs(c.at.y - e2.fixed) <= tol : Math.abs(c.at.x - e2.fixed) <= tol;
    if (!onLine) continue;
    const pos = e2.axis === "h" ? c.at.x : c.at.y;
    const half2 = c.width / 2 + OPENING_CLEARANCE;
    out.push([pos - half2, pos + half2]);
  }
  return out;
}
function furnitureBlockedRuns(e2, rect, furniture) {
  const centre = e2.axis === "h" ? rect.y + rect.h / 2 : rect.x + rect.w / 2;
  const [depthLo, depthHi] = e2.fixed < centre ? [e2.fixed, e2.fixed + APPROACH_DEPTH] : [e2.fixed - APPROACH_DEPTH, e2.fixed];
  const out = [];
  for (const f of furniture) {
    const [pLo, pHi] = e2.axis === "h" ? [f.y, f.y + f.h] : [f.x, f.x + f.w];
    if (Math.min(pHi, depthHi) - Math.max(pLo, depthLo) <= 0) continue;
    const [aLo, aHi] = e2.axis === "h" ? [f.x, f.x + f.w] : [f.y, f.y + f.h];
    const lo = Math.max(aLo, e2.lo);
    const hi = Math.min(aHi, e2.hi);
    if (hi > lo) out.push([lo, hi]);
  }
  return out;
}
function sortRaw(raw) {
  return raw.sort((a, b) => b.len - a.len || (a.wallId < b.wallId ? -1 : a.wallId > b.wallId ? 1 : a.pct - b.pct));
}
var toCandidates = (raw) => raw.slice(0, 3).map(({ insertText, rationale }) => ({ insertText, rationale }));
function orderCandidates(raw) {
  return toCandidates(sortRaw(raw));
}
var edgePoint = (e2, along) => e2.axis === "h" ? { x: along, y: e2.fixed } : { x: e2.fixed, y: along };
function composeOpening(kind, wall, pct, point, width, categoryCount) {
  if (wall._idAuthored) return `${kind} on ${wall.id} at ${fmt3(pct)}% width ${width}`;
  if (categoryCount.get(wall.category) === 1) return `${kind} on ${wall.category} at ${fmt3(pct)}% width ${width}`;
  return `${kind} at (${fmt3(point.x)}, ${fmt3(point.y)}) width ${width}`;
}
var named = (w2, exterior) => w2._derived ? wallPhraseOf(w2) : `${exterior ? "exterior " : ""}wall "${w2.id}"`;
function suggestTopology(source, opts = {}) {
  const { ir, levels, plan } = resolvePlan(source, opts);
  if (!ir) return [];
  if (levels.length === 0) return suggestStorey(ir, OUTSIDE);
  const contexts = levels.length > 1 ? buildingContexts(levels, DEFAULT_TOL) : void 0;
  const ground = levels.length > 1 ? buildingGround(levels, DEFAULT_TOL) : void 0;
  const anyGrounded = levels.some((l) => contexts?.get(l.level)?.grounded === true);
  const closes = /* @__PURE__ */ new Map();
  for (const st of plan?.body ?? []) {
    if (st.kind !== "level" || !st.span) continue;
    const at = source.lastIndexOf("}", st.span.end - 1);
    if (at >= st.span.start) closes.set(st.level, at);
  }
  return levels.flatMap((l) => {
    const b = contexts?.get(l.level);
    const arrivals = b?.arrivalRooms ?? [];
    const ontoRoof = (c) => ground?.roofUnder(l.level, c) != null;
    const view = b === void 0 ? OUTSIDE : b.grounded ? { ...OUTSIDE, ontoRoof, notWayIn: ground?.notWayIn(l.level) } : {
      from: arrivals.length > 0 ? "arrivals" : "nowhere",
      arrivals,
      exteriorOk: !anyGrounded && l === levels[0],
      ontoRoof
    };
    const insertAt = closes.get(l.level);
    return suggestStorey(l.ir, view).map((x) => ({
      ...x,
      level: l.level,
      ...insertAt !== void 0 ? { insertAt } : {}
    }));
  });
}
var OUTSIDE = { from: "outside", arrivals: [], exteriorOk: true };
function suggestStorey(ir, view) {
  const rooms = ir.elements.filter((e2) => e2.kind === "room");
  const rectRooms = rooms.filter((r) => !r.poly);
  const doors = ir.elements.filter((e2) => e2.kind === "door");
  const windows = ir.elements.filter((e2) => e2.kind === "window");
  const openings = ir.elements.filter((e2) => e2.kind === "opening");
  const furniture = ir.elements.filter((e2) => e2.kind === "furniture").map(rectOf);
  const walls = ir.walls;
  if (rooms.length === 0 || walls.length === 0) return [];
  const tol = DEFAULT_TOL;
  const categoryCount = /* @__PURE__ */ new Map();
  for (const w2 of walls) categoryCount.set(w2.category, (categoryCount.get(w2.category) ?? 0) + 1);
  const access = buildDoorAccessGraph(rooms, doors, tol, void 0, openings, openRunsOf(ir, tol), outdoorsOf(ir));
  const fromArrivals = view.from === "arrivals";
  const seeds = fromArrivals ? { extraSources: view.arrivals, exterior: false } : {};
  const notWayIn = view.notWayIn ?? /* @__PURE__ */ new Set();
  const graph = fromArrivals || notWayIn.size > 0 ? storeyWalkDigraph(
    rooms.map((r) => r.id),
    access.edges,
    ir,
    !fromArrivals,
    notWayIn
  ) : accessDigraph(
    rooms.map((r) => r.id),
    access.edges
  );
  const reachable = fromArrivals || notWayIn.size > 0 ? reachFrom(graph, seeds) : new Set(access.rooms.filter((r) => r.reachable).map((r) => r.id));
  const byId = new Map(rooms.map((r) => [r.id, r]));
  const avoiding = (test) => reachFrom(graph, { ...seeds, avoid: (id) => byId.has(id) ? test(byId.get(id)) : false });
  const noBedroom = avoiding(isBedroom);
  const noWetRoom = avoiding(isWetRoom);
  const throughTier = (n) => !noBedroom.has(n.id) ? 4 : !noWetRoom.has(n.id) ? Math.max(3, wayInTier(n)) : wayInTier(n);
  const onRoof = (wall, e2, point) => {
    if (!view.ontoRoof) return false;
    const t = e2.axis === "h" ? point.x : point.y;
    const seg = segmentsOfWall(wall).find((x) => {
      const on = segOnEdge(x, e2, tol);
      return on !== null && t >= on.lo && t <= on.hi;
    });
    return seg !== void 0 && view.ontoRoof({ host: seg, at: point });
  };
  const connectors = [...doors, ...openings, ...windows].map((c) => ({ at: c.at, width: c.width }));
  const suggestions = [];
  const hasExteriorWall = walls.some((w2) => w2.category === "exterior");
  if (!access.hasEntrance && hasExteriorWall && view.exteriorOk && view.from !== "arrivals") {
    const suitable = [];
    const rest = [];
    for (const room of rectRooms) {
      const rect = rectOf(room);
      const label = room.label ?? room.id;
      const bucket = !isBedroom(room) && !isWetRoom(room) ? suitable : rest;
      for (const e2 of edgesOf2(rect)) {
        const host = hostWallForEdge(e2, walls, tol);
        if (host?.wall.category !== "exterior") continue;
        if (neighboursOnEdge(e2, rooms, room.id, tol).length > 0) continue;
        const blocked = [...blockedRuns(e2, connectors, tol), ...furnitureBlockedRuns(e2, rect, furniture)];
        const free = longestFreeRun(e2.lo, e2.hi, blocked);
        if (!free || free.len < DOOR_WIDTH) continue;
        const point = edgePoint(e2, free.mid);
        if (onRoof(host.wall, e2, point)) continue;
        const { pct } = projectPointOntoWall(host.wall, point);
        bucket.push({
          insertText: composeOpening("door", host.wall, pct, point, DOOR_WIDTH, categoryCount),
          rationale: `A door on ${named(host.wall, true)} opens "${label}" to the outside as the building's entrance.`,
          len: free.len,
          wallId: host.wall.id,
          pct,
          roomId: room.id
        });
      }
    }
    const raw = suitable.length > 0 ? suitable : rest;
    if (raw.length > 0) {
      const sorted = sortRaw(raw);
      suggestions.push({
        // Doors that open onto water exist and lead nowhere (backlog 4.5): say so rather than deny them.
        problem: access.edges.some((e2) => e2.onto !== void 0) ? "The building has no entrance \u2014 its only doors to the outside open onto water." : "The building has no entrance \u2014 no exterior door or opening lets anyone in.",
        code: "W_NO_ENTRANCE",
        roomId: sorted[0].roomId,
        candidates: toCandidates(sorted)
      });
    }
  }
  for (const room of rectRooms) {
    const rect = rectOf(room);
    const label = room.label ?? room.id;
    const node = access.rooms.find((r) => r.id === room.id);
    const sealed = fromArrivals ? !reachable.has(room.id) : view.from === "outside" && access.hasEntrance && node && !reachable.has(room.id);
    if (sealed) {
      const interior = [];
      const exterior = [];
      for (const e2 of edgesOf2(rect)) {
        const host = hostWallForEdge(e2, walls, tol);
        if (!host) continue;
        const outward = e2.fixed === (e2.axis === "h" ? rect.y : rect.x) ? -1 : 1;
        const across = neighbourRunsOnEdge(e2, rooms, room.id, tol, outward);
        const isExteriorEdge = across.length === 0 && host.wall.category === "exterior" && view.exteriorOk;
        const blocked = [...blockedRuns(e2, connectors, tol), ...furnitureBlockedRuns(e2, rect, furniture)];
        const runs = isExteriorEdge ? [{ to: null, lo: e2.lo, hi: e2.hi }] : across.filter((n) => reachable.has(n.id)).map((n) => ({ to: n.id, lo: n.lo, hi: n.hi }));
        const best = /* @__PURE__ */ new Map();
        for (const run of runs) {
          const free = longestFreeRun(run.lo, run.hi, blocked);
          if (!free || free.len < DOOR_WIDTH) continue;
          const at = run.to === null ? host : hostWallForEdge({ ...e2, lo: run.lo, hi: run.hi }, walls, tol);
          if (!at) continue;
          const had = best.get(run.to);
          if (!had || free.len > had.len) best.set(run.to, { ...free, host: at });
        }
        for (const [to, { host: host2, ...free }] of best) {
          const point = edgePoint(e2, free.mid);
          if (to === null && onRoof(host2.wall, e2, point)) continue;
          const { pct } = projectPointOntoWall(host2.wall, point);
          const via = to ? `connects "${label}" to "${to}" (which reaches the entrance)` : `opens "${label}" directly to the exterior (a new entrance)`;
          const c = {
            insertText: composeOpening("door", host2.wall, pct, point, DOOR_WIDTH, categoryCount),
            rationale: `A door on ${named(host2.wall, false)} ${via}.`,
            len: free.len,
            wallId: host2.wall.id,
            pct
          };
          const neighbour = to ? rooms.find((r) => r.id === to) : void 0;
          if (neighbour) interior.push({ ...c, tier: throughTier(neighbour) });
          else exterior.push(c);
        }
      }
      const byTier = (xs) => {
        const tiers = [...new Set(xs.map((x) => x.tier))].sort((a, b) => a - b);
        return tiers.flatMap((t) => sortRaw(xs.filter((x) => x.tier === t)));
      };
      const isPrivate = isBedroom(room) || isWetRoom(room);
      const hall = interior.filter((c) => c.tier === 0);
      const good = interior.filter((c) => c.tier > 0 && c.tier < 3);
      const poor = interior.filter((c) => c.tier >= 3);
      const candidates = isPrivate ? toCandidates([...sortRaw(hall), ...byTier(good), ...sortRaw(exterior), ...byTier(poor)]) : toCandidates([...sortRaw(hall), ...sortRaw([...good, ...exterior]), ...byTier(poor)]);
      if (interior.length + exterior.length > 0) {
        suggestions.push({
          problem: `Room "${label}" can't be reached from the entrance.`,
          code: "W_ROOM_UNREACHABLE",
          roomId: room.id,
          candidates
        });
      }
    }
    const hasWindow = windows.some((w2) => {
      for (const e2 of edgesOf2(rect)) {
        const onLine = e2.axis === "h" ? Math.abs(w2.at.y - e2.fixed) <= tol : Math.abs(w2.at.x - e2.fixed) <= tol;
        const pos = e2.axis === "h" ? w2.at.x : w2.at.y;
        if (onLine && pos >= e2.lo - tol && pos <= e2.hi + tol) return true;
      }
      return false;
    });
    if (isBedroom(room) && !hasWindow) {
      const raw = [];
      for (const e2 of edgesOf2(rect)) {
        const host = hostWallForEdge(e2, walls, tol);
        if (host?.wall.category !== "exterior") continue;
        if (neighboursOnEdge(e2, rooms, room.id, tol).length > 0) continue;
        const free = longestFreeRun(e2.lo, e2.hi, blockedRuns(e2, connectors, tol));
        if (!free || free.len < WINDOW_WIDTH) continue;
        const point = edgePoint(e2, free.mid);
        const { pct } = projectPointOntoWall(host.wall, point);
        raw.push({
          insertText: composeOpening("window", host.wall, pct, point, WINDOW_WIDTH, categoryCount),
          rationale: `A window on ${named(host.wall, true)} gives "${label}" natural light and egress.`,
          len: free.len,
          wallId: host.wall.id,
          pct
        });
      }
      if (raw.length > 0) {
        suggestions.push({
          problem: `Bedroom "${label}" has no window.`,
          code: "W_BEDROOM_NO_WINDOW",
          roomId: room.id,
          candidates: orderCandidates(raw)
        });
      }
    }
  }
  const g = graph;
  const isBedroomId = (id) => {
    const r = rooms.find((x) => x.id === id);
    return r ? isBedroom(r) : false;
  };
  if (fromArrivals || view.from === "outside" && g.out(EXTERIOR_NODE).length > 0) {
    const reachAll = reachFrom(g, seeds);
    const reachNoBed = reachFrom(g, { ...seeds, avoid: isBedroomId });
    const viaBedroom = wetRoomsOnlyViaBedroom(rooms, reachAll, reachNoBed);
    for (const room of rectRooms) {
      if (!viaBedroom.has(room.id)) continue;
      const rect = rectOf(room);
      const label = room.label ?? room.id;
      const preferred = [];
      const fallback = [];
      for (const e2 of edgesOf2(rect)) {
        const host = hostWallForEdge(e2, walls, tol);
        if (!host) continue;
        const neighbours = neighboursOnEdge(e2, rooms, room.id, tol);
        const goodNeighbour = neighbours.find((id) => reachNoBed.has(id) && !isBedroomId(id));
        const isExteriorEdge = neighbours.length === 0 && host.wall.category === "exterior" && view.exteriorOk;
        if (!goodNeighbour && !isExteriorEdge) continue;
        const blocked = [...blockedRuns(e2, connectors, tol), ...furnitureBlockedRuns(e2, rect, furniture)];
        const free = longestFreeRun(e2.lo, e2.hi, blocked);
        if (!free || free.len < DOOR_WIDTH) continue;
        const point = edgePoint(e2, free.mid);
        if (!goodNeighbour && onRoof(host.wall, e2, point)) continue;
        const { pct } = projectPointOntoWall(host.wall, point);
        const rationale = goodNeighbour ? `A door on ${named(host.wall, false)} links "${label}" to "${goodNeighbour}", giving it a route that avoids the bedroom.` : `A door on ${named(host.wall, true)} opens "${label}" directly to the outside, off the bedroom.`;
        (goodNeighbour ? preferred : fallback).push({
          insertText: composeOpening("door", host.wall, pct, point, DOOR_WIDTH, categoryCount),
          rationale,
          len: free.len,
          wallId: host.wall.id,
          pct
        });
      }
      const ordered = [...sortRaw(preferred), ...sortRaw(fallback)];
      if (ordered.length > 0) {
        suggestions.push({
          problem: `Bathroom "${label}" is reachable only through a bedroom.`,
          code: "W_BATH_VIA_BEDROOM",
          roomId: room.id,
          candidates: toCandidates(ordered)
        });
      }
    }
  }
  return suggestions;
}

// src/backends/font.ts
var BUNDLED_FONT_FAMILY = "Roboto";
var CJK_FONT_PACKAGE = "@chanmeng666/archlang-font-cjk";
var fontPathCache = null;
async function bundledFontPath() {
  if (fontPathCache) return fontPathCache;
  const fs = await import(
    /* webpackIgnore: true */
    /* @vite-ignore */
    "fs"
  );
  const url = await import(
    /* webpackIgnore: true */
    /* @vite-ignore */
    "url"
  );
  const file = "Roboto-Regular.ttf";
  for (const dir of ["./assets/", "../../assets/fonts/"]) {
    const p = url.fileURLToPath(new url.URL(dir + file, import.meta.url));
    if (fs.existsSync(p)) {
      fontPathCache = p;
      return p;
    }
  }
  throw new Error(`bundled font '${file}' could not be located`);
}
async function bundledFont() {
  return { path: await bundledFontPath(), family: BUNDLED_FONT_FAMILY };
}
var cjkCache = null;
var cjkOverride;
function cjkFont() {
  if (cjkOverride !== void 0) return Promise.resolve(cjkOverride);
  if (!cjkCache) {
    cjkCache = (async () => {
      try {
        const mod = await import(
          /* webpackIgnore: true */
          /* @vite-ignore */
          CJK_FONT_PACKAGE
        );
        if (typeof mod.fontPath !== "string" || typeof mod.fontFamily !== "string") return null;
        const fs = await import(
          /* webpackIgnore: true */
          /* @vite-ignore */
          "fs"
        );
        if (!fs.existsSync(mod.fontPath)) return null;
        return { path: mod.fontPath, family: mod.fontFamily };
      } catch {
        return null;
      }
    })();
  }
  return cjkCache;
}
function covers(cov, cp) {
  let lo = 0;
  let hi = cov.length - 1;
  while (lo <= hi) {
    const mid = lo + hi >> 1;
    const r = cov[mid];
    if (cp < r[0]) hi = mid - 1;
    else if (cp > r[1]) lo = mid + 1;
    else return true;
  }
  return false;
}
function toRanges(cps) {
  cps.sort((a, b) => a - b);
  const out = [];
  for (const cp of cps) {
    const last = out[out.length - 1];
    if (last && cp <= last[1] + 1) last[1] = Math.max(last[1], cp);
    else out.push([cp, cp]);
  }
  return out;
}
function parseCmap(table) {
  const dv = new DataView(table.buffer, table.byteOffset, table.byteLength);
  const n = dv.getUint16(2);
  let f12 = -1;
  let f4 = -1;
  for (let i = 0; i < n; i++) {
    const rec = 4 + i * 8;
    const platform = dv.getUint16(rec);
    const encoding = dv.getUint16(rec + 2);
    const offset = dv.getUint32(rec + 4);
    const format2 = dv.getUint16(offset);
    const unicode = platform === 0 || platform === 3 && (encoding === 1 || encoding === 10);
    if (!unicode) continue;
    if (format2 === 12 && f12 < 0) f12 = offset;
    else if (format2 === 4 && f4 < 0) f4 = offset;
  }
  const cps = [];
  if (f12 >= 0) {
    const groups = dv.getUint32(f12 + 12);
    for (let g = 0; g < groups; g++) {
      const at = f12 + 16 + g * 12;
      const start = dv.getUint32(at);
      const end = dv.getUint32(at + 4);
      const glyph = dv.getUint32(at + 8);
      for (let cp = glyph === 0 ? start + 1 : start; cp <= end; cp++) cps.push(cp);
    }
    return toRanges(cps);
  }
  if (f4 >= 0) {
    const segX2 = dv.getUint16(f4 + 6);
    const ends = f4 + 14;
    const starts = ends + segX2 + 2;
    const deltas = starts + segX2;
    const rangeOffsets = deltas + segX2;
    for (let s = 0; s < segX2 / 2; s++) {
      const end = dv.getUint16(ends + s * 2);
      const start = dv.getUint16(starts + s * 2);
      const delta = dv.getInt16(deltas + s * 2);
      const roAt = rangeOffsets + s * 2;
      const ro = dv.getUint16(roAt);
      for (let cp = start; cp <= end && cp !== 65535; cp++) {
        let glyph;
        if (ro === 0) glyph = cp + delta & 65535;
        else {
          const gAt = roAt + ro + (cp - start) * 2;
          const raw = gAt + 1 < table.byteLength ? dv.getUint16(gAt) : 0;
          glyph = raw === 0 ? 0 : raw + delta & 65535;
        }
        if (glyph !== 0) cps.push(cp);
      }
    }
    return toRanges(cps);
  }
  return [];
}
var coverageCache = /* @__PURE__ */ new Map();
function fontCoverage(path) {
  let hit = coverageCache.get(path);
  if (!hit) {
    hit = (async () => {
      const fs = await import(
        /* webpackIgnore: true */
        /* @vite-ignore */
        "fs"
      );
      const fd = fs.openSync(path, "r");
      try {
        const read = (pos, len) => {
          const buf = new Uint8Array(len);
          let got = 0;
          while (got < len) {
            const n = fs.readSync(fd, buf, got, len - got, pos + got);
            if (n <= 0) throw new Error(`font '${path}' is truncated`);
            got += n;
          }
          return buf;
        };
        const head = read(0, 12);
        const numTables = new DataView(head.buffer).getUint16(4);
        const dir = read(12, numTables * 16);
        const dv = new DataView(dir.buffer);
        for (let i = 0; i < numTables; i++) {
          const rec = i * 16;
          const tag = String.fromCharCode(dir[rec], dir[rec + 1], dir[rec + 2], dir[rec + 3]);
          if (tag === "cmap") return parseCmap(read(dv.getUint32(rec + 8), dv.getUint32(rec + 12)));
        }
        throw new Error(`font '${path}' has no cmap table`);
      } finally {
        fs.closeSync(fd);
      }
    })();
    coverageCache.set(path, hit);
  }
  return hit;
}
async function planFonts(texts) {
  const roboto = await bundledFont();
  const robotoCov = await fontCoverage(roboto.path);
  const uncovered = /* @__PURE__ */ new Set();
  for (const t of texts) {
    for (const ch of t) {
      if (!covers(robotoCov, ch.codePointAt(0))) {
        uncovered.add(t);
        break;
      }
    }
  }
  if (uncovered.size === 0) return { cjk: null, faceFor: () => roboto, missing: null };
  const cjk = await cjkFont();
  const cjkCov = cjk ? await fontCoverage(cjk.path) : null;
  const choice = /* @__PURE__ */ new Map();
  const missing = [];
  const seen = /* @__PURE__ */ new Set();
  for (const t of uncovered) {
    let inRoboto = 0;
    let inCjk = 0;
    for (const ch of t) {
      const cp = ch.codePointAt(0);
      const r = covers(robotoCov, cp);
      const c = cjkCov ? covers(cjkCov, cp) : false;
      if (r) inRoboto++;
      if (c) inCjk++;
      if (!r && !c && !seen.has(cp)) {
        seen.add(cp);
        missing.push(cp);
      }
    }
    if (cjk && inCjk > inRoboto) choice.set(t, cjk);
  }
  const usesCjk = choice.size > 0;
  return {
    cjk: usesCjk ? cjk : null,
    faceFor: (text) => choice.get(text) ?? roboto,
    missing: missing.length > 0 ? { codePoints: missing, cjkInstalled: cjk !== null } : null
  };
}
function describeCp(cp) {
  return `"${String.fromCodePoint(cp)}" (U+${cp.toString(16).toUpperCase().padStart(4, "0")})`;
}
var NAMED_LIMIT = 8;
function glyphDiagnostics(missing, format2) {
  if (!missing) return [];
  const cjkNeeded = missing.cjkInstalled ? [] : missing.codePoints.filter(isCjkCodePoint);
  const unsupported = missing.cjkInstalled ? missing.codePoints : missing.codePoints.filter((cp) => !isCjkCodePoint(cp));
  const list = (cps) => cps.slice(0, NAMED_LIMIT).map(describeCp).join(", ") + (cps.length > NAMED_LIMIT ? ", \u2026" : "");
  const out = [];
  if (cjkNeeded.length > 0) {
    out.push({
      severity: "warning",
      code: "W_CJK_FONT_MISSING",
      message: `${format2} text has ${cjkNeeded.length} CJK character${cjkNeeded.length === 1 ? "" : "s"} (${list(cjkNeeded)}) but the optional CJK font package '${CJK_FONT_PACKAGE}' is not installed, so ${cjkNeeded.length === 1 ? "it renders" : "they render"} as empty boxes.`,
      hints: [`npm i ${CJK_FONT_PACKAGE}`]
    });
  }
  if (unsupported.length > 0) {
    out.push({
      severity: "warning",
      code: "W_GLYPH_UNSUPPORTED",
      message: `${format2} text has ${unsupported.length} character${unsupported.length === 1 ? "" : "s"} (${list(unsupported)}) that no font ArchLang embeds can draw, so ${unsupported.length === 1 ? "it renders" : "they render"} as empty boxes.`
    });
  }
  return out;
}

// src/export/pdf.ts
var PT_PER_MM = 72 / 25.4;
var PDF_EPOCH_MS = 0;
function fillColor(paint, theme) {
  const f = paint.fill;
  if (!f || f === "none") return null;
  if (f.startsWith("url(")) return theme.pocheBase;
  return f;
}
function regionPath(loops) {
  return loops.map((loop) => "M " + loop.map((p) => `${p.x} ${p.y}`).join(" L ") + " Z").join(" ");
}
function loopsPath(loops) {
  return loops.map(
    (l) => `M ${l.start.x} ${l.start.y}` + l.edges.map(
      (e2) => e2.t === "line" ? ` L ${e2.to.x} ${e2.to.y}` : ` A ${e2.r} ${e2.r} 0 0 ${e2.sweep} ${e2.to.x} ${e2.to.y}`
    ).join("") + " Z"
  ).join(" ");
}
function applyPaint(doc, paint, theme) {
  const fill = fillColor(paint, theme);
  const stroke = paint.stroke && paint.stroke !== "none" ? paint.stroke : null;
  if (paint.width !== void 0) doc.lineWidth(paint.width);
  doc.lineJoin(paint.linejoin ?? "miter");
  if (paint.miterLimit !== void 0) doc.miterLimit(paint.miterLimit);
  doc.lineCap(paint.linecap === "square" ? "square" : "butt");
  if (paint.dash) doc.dash(paint.dash[0], { space: paint.dash[1] });
  else doc.undash();
  if (fill && stroke) doc.fillAndStroke(fill, stroke);
  else if (fill) doc.fill(fill);
  else if (stroke) doc.stroke(stroke);
  else doc.stroke();
}
var ROBOTO_ONLY = { pick: null };
function drawText(doc, ctx, at, rawValue, size, anchor, rotate, color) {
  const value = plainText(rawValue);
  if (ctx.record) {
    ctx.record.push(value);
    return;
  }
  if (ctx.pick) doc.font(ctx.pick(value));
  doc.undash();
  doc.fontSize(size).fillColor(color);
  const w2 = doc.widthOfString(value);
  let x = at.x;
  if (anchor === "middle") x -= w2 / 2;
  else if (anchor === "end") x -= w2;
  const y = at.y - size * 0.5;
  if (rotate !== void 0) {
    doc.save();
    doc.rotate(rotate, { origin: [at.x, at.y] });
    doc.text(value, x, y, { lineBreak: false });
    doc.restore();
  } else {
    doc.text(value, x, y, { lineBreak: false });
  }
}
function drawNode(doc, node, theme, ctx) {
  const { prim, paint } = node;
  switch (prim.t) {
    case "polygon":
      doc.polygon(...prim.pts.map((p) => [p.x, p.y]));
      applyPaint(doc, paint, theme);
      break;
    case "line":
      doc.moveTo(prim.a.x, prim.a.y).lineTo(prim.b.x, prim.b.y);
      applyPaint(doc, paint, theme);
      break;
    // A hatch IS a region — the same closed loops under the same nonzero fill rule.
    // The only difference is its `paint.fill`, an SVG `url(#pattern)` ref that PDF has
    // no equivalent of, and `fillColor` already collapses that to the solid poché base.
    // So they share one path rather than growing a second copy of `regionPath`.
    case "region":
    case "hatch": {
      const shows = prim.t === "hatch" && paint.fill?.startsWith("url(") === true && (isGroundSurfacePattern(node) || tintUnderPattern(prim.material, { room: theme, outdoor: theme }) !== void 0);
      if (shows && (!paint.stroke || paint.stroke === "none")) break;
      doc.path(regionPath(prim.t === "region" ? prim.loops : prim.region));
      applyPaint(doc, shows ? { ...paint, fill: "none" } : paint, theme);
      break;
    }
    case "path":
      doc.path(loopsPath(prim.loops));
      applyPaint(doc, paint, theme);
      break;
    case "arc":
      doc.path(`M ${prim.start.x} ${prim.start.y} A ${prim.r} ${prim.r} 0 0 ${prim.sweep} ${prim.end.x} ${prim.end.y}`);
      applyPaint(doc, paint, theme);
      break;
    case "circle":
      doc.circle(prim.center.x, prim.center.y, prim.r);
      applyPaint(doc, paint, theme);
      break;
    case "text":
      for (const line of textLines(prim)) {
        drawText(
          doc,
          ctx,
          line.at,
          line.value,
          prim.size,
          prim.anchor,
          prim.rotate,
          fillColor(paint, theme) ?? "#000000"
        );
      }
      break;
    default: {
      const unhandled = prim;
      throw new Error(`PDF export: unhandled scene primitive ${JSON.stringify(unhandled)}`);
    }
  }
}
async function toPdf(scene, opts = {}) {
  let PDFDocument;
  try {
    PDFDocument = (await import(
      /* webpackIgnore: true */
      /* @vite-ignore */
      "pdfkit"
    )).default;
  } catch {
    throw new Error("PDF export needs the optional dependency 'pdfkit'. Install it: npm install pdfkit");
  }
  const { theme, sizes, bounds: b } = scene;
  const m = (scene.chrome ?? layoutChrome({
    bounds: b,
    refDim: sizes.refDim,
    baseMargin: sizes.margin,
    nodes: scene.nodes,
    title: scene.title,
    scale: scene.scale
  })).margin;
  const page = scene.sheet?.page;
  const vbX = page ? page.x : b.minX - m.left;
  const vbY = page ? page.y : b.minY - m.top;
  const W = scene.width;
  const H = scene.height;
  const k = page && scene.sheet ? PT_PER_MM / scene.sheet.denom : 1;
  const doc = new PDFDocument({
    size: [W * k, H * k],
    margin: 0,
    info: { CreationDate: new Date(PDF_EPOCH_MS) }
  });
  doc.registerFont(BUNDLED_FONT_FAMILY, await bundledFontPath());
  doc.font(BUNDLED_FONT_FAMILY);
  const fonts = await planFonts(collectTexts(scene));
  for (const d of glyphDiagnostics(fonts.missing, "PDF")) opts.onDiagnostic?.(d);
  let ctx = ROBOTO_ONLY;
  if (fonts.cjk) {
    doc.registerFont(fonts.cjk.family, fonts.cjk.path);
    ctx = { pick: (text) => fonts.faceFor(text).family };
  }
  const chunks = [];
  const done = new Promise((resolve2, reject) => {
    doc.on("data", (c) => chunks.push(c));
    doc.on("end", () => resolve2());
    doc.on("error", (e2) => reject(e2));
  });
  doc.save();
  if (k !== 1) doc.scale(k);
  doc.translate(-vbX, -vbY);
  doc.rect(vbX, vbY, W, H).fill(theme.bg);
  for (const pass of RENDER_PASSES) {
    for (const node of scene.nodes) if (node.layer === pass) drawNode(doc, node, theme, ctx);
  }
  drawChrome(doc, scene, ctx);
  doc.restore();
  doc.end();
  await done;
  return concat2(chunks);
}
function collectTexts(scene) {
  const record = [];
  const ctx = { pick: null, record };
  const recorder = new Proxy(
    {},
    {
      get: () => () => recorder
    }
  );
  for (const pass of RENDER_PASSES) {
    for (const node of scene.nodes) if (node.layer === pass) drawNode(recorder, node, scene.theme, ctx);
  }
  drawChrome(recorder, scene, ctx);
  return record;
}
function drawChrome(doc, scene, ctx) {
  if (scene.view) return;
  const { theme, sizes, bounds: b } = scene;
  const refDim = sizes.refDim;
  const margin = sizes.margin;
  const thin = sizes.thin;
  const chrome = scene.chrome ?? layoutChrome({
    bounds: b,
    refDim,
    baseMargin: margin,
    nodes: scene.nodes,
    title: scene.title,
    scale: scene.scale
  });
  if (!scene.northHidden) {
    const { cx, cy, r, fs } = chrome.north ?? historicalNorth(b, margin, refDim);
    const deg = northBearingDeg(scene.north);
    doc.save();
    doc.rotate(deg, { origin: [cx, cy] });
    doc.polygon([cx, cy - r], [cx - r * 0.5, cy + r * 0.6], [cx, cy + r * 0.25], [cx + r * 0.5, cy + r * 0.6]).fill(theme.annotation);
    doc.restore();
    const rad = deg * Math.PI / 180;
    const lx = cx + Math.sin(rad) * (r + fs * 0.8);
    const ly = cy - Math.cos(rad) * (r + fs * 0.8);
    drawText(doc, ctx, { x: lx, y: ly }, scene.northLabel ?? "N", fs, "middle", void 0, theme.annotation);
  }
  if (!chrome.scaleBar.hidden) {
    const { x0, y0, barLen, hgt, fs } = chrome.scaleBar;
    const label = scaleBarLabel(chrome.scaleBar);
    const half2 = barLen / 2;
    doc.rect(x0, y0, half2, hgt).fill(theme.annotation);
    doc.lineWidth(thin).undash();
    doc.rect(x0 + half2, y0, half2, hgt).stroke(theme.annotation);
    drawText(doc, ctx, { x: x0, y: y0 + hgt + fs }, "0", fs, "start", void 0, theme.annotation);
    drawText(doc, ctx, { x: x0 + barLen, y: y0 + hgt + fs }, label, fs, "middle", void 0, theme.annotation);
  }
  if (chrome.titleBlock) {
    const { x0, y0, w: boxW, h: boxH, rowH, fs, pad, rows } = chrome.titleBlock;
    doc.lineWidth(thin).undash();
    doc.rect(x0, y0, boxW, boxH).stroke(theme.annotation);
    const tb = chrome.titleBlock;
    rows.forEach((ln, i) => {
      const ly = titleRowLines(tb, i);
      drawText(doc, ctx, { x: x0 + pad, y: ly.caption }, ln.k, fs * 0.8, "start", void 0, theme.annotationMuted);
      drawText(doc, ctx, { x: x0 + boxW - pad, y: ly.value }, ln.v, fs, "end", void 0, theme.annotation);
      if (i > 0) {
        doc.lineWidth(thin * 0.5).moveTo(x0, y0 + rowH * i).lineTo(x0 + boxW, y0 + rowH * i).stroke(theme.annotation);
      }
    });
  }
}
function concat2(chunks) {
  let total = 0;
  for (const c of chunks) total += c.length;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.length;
  }
  return out;
}

// src/backends/png.ts
function isOptionalDepError(e2) {
  return /resvg|pdfkit|optional dependency/i.test(e2.message ?? "");
}
function unescapeXml(s) {
  return s.replace(/&(amp|lt|gt|quot|apos|#x[0-9a-fA-F]+|#[0-9]+);/g, (_, e2) => {
    if (e2 === "amp") return "&";
    if (e2 === "lt") return "<";
    if (e2 === "gt") return ">";
    if (e2 === "quot") return '"';
    if (e2 === "apos") return "'";
    return String.fromCodePoint(e2[1] === "x" ? Number.parseInt(e2.slice(2), 16) : Number.parseInt(e2.slice(1), 10));
  });
}
function svgTexts(svg) {
  const out = [];
  for (const m of svg.matchAll(/<(text|tspan)\b[^>]*>([^<]*)</g)) {
    if (m[2]) out.push(unescapeXml(m[2]));
  }
  return out;
}
async function renderPngFromSvg(svg, opts = {}) {
  let Resvg;
  try {
    ({ Resvg } = await import(
      /* webpackIgnore: true */
      /* @vite-ignore */
      "@resvg/resvg-js"
    ));
  } catch {
    throw new Error(
      "PNG export needs the optional dependency '@resvg/resvg-js'. Install it: npm install @resvg/resvg-js"
    );
  }
  const fonts = await planFonts(svgTexts(svg));
  for (const d of glyphDiagnostics(fonts.missing, "PNG")) opts.onDiagnostic?.(d);
  const fontFiles = [await bundledFontPath()];
  if (fonts.cjk) fontFiles.push(fonts.cjk.path);
  const scale = opts.scale && opts.scale > 0 ? opts.scale : 1;
  const resvg = new Resvg(svg, {
    font: {
      fontFiles,
      loadSystemFonts: false,
      defaultFontFamily: BUNDLED_FONT_FAMILY
    },
    ...scale !== 1 ? { fitTo: { mode: "zoom", value: scale } } : {}
  });
  return resvg.render().asPng();
}
async function renderPng(scene, opts = {}) {
  return renderPngFromSvg(renderSvg(scene, opts), opts);
}

// src/backends/error-svg-public.ts
function renderErrorSvg(source, diagnostics, opts = {}) {
  return renderErrorCard(source, diagnostics, opts, anyCatalogFix);
}

// src/geometry/backend.ts
var active = null;
function setGeometryBackend(backend) {
  active = backend;
}
function getGeometryBackend() {
  return active;
}

// src/geometry/clipper.ts
var SCALE = 1e3;
var modulePromise = null;
async function loadModule() {
  if (modulePromise) return modulePromise;
  modulePromise = (async () => {
    let factory;
    try {
      const mod = await import(
        /* webpackIgnore: true */
        /* @vite-ignore */
        "clipper2-wasm"
      );
      factory = mod.default ?? mod;
    } catch {
      throw new Error(
        // No longer "angled-wall geometry needs…": the renderer does not need it at
        // all. The only caller left is the test oracle.
        "clipper2-wasm is not installed. It is a devDependency, used only as the angled oracle in test/joinery-oracle.test.ts; the renderer has not consulted a GeometryBackend since v1.30. Install it: npm install clipper2-wasm"
      );
    }
    return factory();
  })();
  return modulePromise;
}
function toPaths64(m, polys) {
  const paths = new m.Paths64();
  for (const poly of polys) {
    const coords = [];
    for (const p of poly) {
      coords.push(Math.round(p.x * SCALE), Math.round(p.y * SCALE));
    }
    const path = m.MakePath64(coords);
    paths.push_back(path);
    path.delete();
  }
  return paths;
}
function fromPaths64(paths) {
  const loops = [];
  const n = paths.size();
  for (let i = 0; i < n; i++) {
    const path = paths.get(i);
    const loop = [];
    const m = path.size();
    for (let j = 0; j < m; j++) {
      const pt2 = path.get(j);
      loop.push({ x: Number(pt2.x) / SCALE, y: Number(pt2.y) / SCALE });
      pt2.delete();
    }
    path.delete();
    if (loop.length >= 3) loops.push(loop);
  }
  return loops;
}
function joinType(m, join) {
  return join === "miter" ? m.JoinType.Miter : join === "round" ? m.JoinType.Round : m.JoinType.Square;
}
async function loadClipperBackend() {
  const m = await loadModule();
  const NZ = m.FillRule.NonZero;
  return {
    union(polys) {
      if (polys.length === 0) return [];
      const subj = toPaths64(m, polys);
      const clips = new m.Paths64();
      const res = m.Union64(subj, clips, NZ);
      const out = fromPaths64(res);
      res.delete();
      subj.delete();
      clips.delete();
      return out;
    },
    difference(subjPolys, clipPolys) {
      if (subjPolys.length === 0) return [];
      const subj = toPaths64(m, subjPolys);
      const clip = toPaths64(m, clipPolys);
      const res = m.Difference64(subj, clip, NZ);
      const out = fromPaths64(res);
      res.delete();
      subj.delete();
      clip.delete();
      return out;
    },
    offset(path, delta, join) {
      const paths = toPaths64(m, [path]);
      const res = m.InflatePaths64(paths, delta * SCALE, joinType(m, join), m.EndType.Polygon, MITER_LIMIT, 0);
      const out = fromPaths64(res);
      res.delete();
      paths.delete();
      return out;
    }
  };
}

// src/compile.ts
function compile(source, opts = {}) {
  return memoised(source, opts, compileUncached);
}

// src/index.ts
function clearCache() {
  clearCompileCache();
  clearLexCache();
  clearLineTableCache();
  clearParseCache();
  clearResolveCache();
  clearSceneMemo();
  clearNetAreaMemo();
  resetRerollCache();
}

export {
  reroll,
  effectiveRuleset,
  diagnosticRule,
  utf8ByteLength,
  inputTooLarge,
  rateLimited,
  MODULE_CAP_BYTES,
  cell,
  takeoffStoreys,
  takeoffCsv,
  openPlan3dToArch,
  SYNONYMS_VERSION,
  CONCEPTS,
  isKnownConcept,
  roomsMatchingConcept,
  isCirculationRoom,
  compileIntent,
  checkPredicates,
  projectSubscores,
  validateIntent,
  feedbackForResult,
  intentFromJson,
  INTENT_JSON_SCHEMA,
  diffPlans,
  unifiedDiff,
  parseLockList,
  checkLocks,
  MAX_WHY_DEPTH,
  impact,
  applyLetOverride,
  ERROR_CATALOG,
  ERROR_CODES,
  explain,
  plural,
  diagnosticsSummary,
  validateSummary,
  withThemeWord,
  lintFindings,
  lintReport,
  AUTHORING_STAGES,
  isAuthoringStage,
  stageAtMost,
  COMPILE_WARNING_STAGES,
  INTENT_CODE_STAGES,
  codeStage,
  predicateStage,
  violationStage,
  GRAPH_STAGE,
  ELEMENT_KIND_STAGES,
  keepStage,
  kindsOf,
  diagnosticStage,
  atStage,
  TASTE_ADVICE,
  TASTE_SUBSCORES,
  TASTE_PROFILES,
  TASTE_PROFILE_NAMES,
  TASTE_BUDGET,
  taste,
  NEXT_TIERS,
  nextDiagnostic,
  PNG_PREVIEW_WIDTH,
  CONTEXT_BUNDLE_KB,
  CONTEXT_LEVELS,
  EXPORT_FORMATS,
  buildManifest,
  MANIFEST_COMMAND_NAMES,
  extractArchBlocks,
  rewriteMarkdown,
  COMPLETION_KINDS,
  hover,
  completion,
  definition,
  rename,
  codeActions,
  refactorActions,
  signatureHelp,
  suggestTopology,
  toPdf,
  isOptionalDepError,
  renderPngFromSvg,
  renderPng,
  renderErrorSvg,
  setGeometryBackend,
  getGeometryBackend,
  loadClipperBackend,
  compile,
  clearCache
};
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
//# sourceMappingURL=chunk-UW2M7BWW.js.map