import {
  ANCHOR_BACK_EDGES,
  BUILTIN_RUNTIME,
  CATALOG_CATEGORIES,
  CHAIN_STEP,
  CLI_NAME,
  COLLIDE_MIN,
  DEFAULT_RULESET,
  DOORWAY_WIDTH_MM,
  DOUBLE_BED_MIN_WIDTH_MM,
  EM_PER_CHAR,
  EXTERIOR_NODE,
  FALLBACK_USE_VOCABULARY,
  FIXTURE_WALL_TOL_MM,
  FLUSH_MM,
  GridIndex,
  JAMB_PROBE_INSET_MM,
  KIND_WORD,
  LINT_PROFILES,
  MAX_EVAL_STEPS,
  MEET_TOL_MM,
  PARALLEL_SIN,
  PLAIN_SHEET_TEXT,
  PointInterner,
  SHEET_MM,
  USE_VOCABULARY,
  VERTEX_EPS,
  WALL_BODY_SLACK_MM,
  WALL_COLLISION_SLACK_MM,
  accessDigraph,
  actOnQuarterTurn,
  arcContainsRay,
  arcExtremes,
  arcOpeningVoid,
  arcSteps,
  arcWindowRoom,
  atFreeEnd,
  autoDimensions,
  backCandidateEdges,
  backEdgeForRotate,
  backEdgeOfDeg,
  backedEdgeList,
  backingWallForRoomEdge,
  backsOntoWall,
  blockedApproach,
  boxesMeet,
  boxesMeet2,
  buildDoorAccessGraph,
  buildLintContext,
  canonicalFixture,
  capFirst,
  carryRule,
  chainReadBox,
  chainStrokes,
  circleCircle,
  circuitousPath,
  cite,
  classifyLabelUses,
  clearStrips,
  clearWorldOf,
  clearancesClear,
  clippedArea,
  clippedSigned,
  collidesInPlan,
  collinearOverlapLength,
  connectorConnection,
  connectorFacePath,
  connectorFaces,
  cooksOn,
  curvedNear,
  cutPlaneLayer,
  defaultFootprint,
  deficitMm,
  det,
  dimBumpFix,
  dimLineMid,
  dimReadsInside,
  dimStrokes,
  dimSwapFix,
  dimSwapped,
  dimTextFix,
  dimTextPrim,
  distPointToArc,
  distPointToRect,
  distPointToSegment,
  distPointToWallSegment,
  distToPolygonEdge,
  doorClearance,
  doorLandingRect,
  doorLeaves,
  doorNearCorner,
  doorSwing,
  drawBudgetDiagnostic,
  drawnAutoDims,
  drawnFittings,
  drawnLeaders,
  drawnSeatLanes,
  drawnView,
  drawsAlready,
  edgeEnd,
  edgeMid,
  edgeStart,
  edgeTangentAt,
  edgeWallCover,
  emptyBounds,
  emptyBox,
  endsOfWall,
  entranceInputs,
  entranceWays,
  escalatorTravel,
  exitApproachBlocked,
  extendBounds,
  faceCover,
  faceLengthInRoom,
  facingTurn,
  fixesFrom,
  fixtureRotateFix,
  fixtureSpec,
  fmt0,
  fmt2,
  fmt3,
  fmtMessage,
  frontClearanceMm,
  frontClearanceRect,
  frontGapMm,
  frontRayHit,
  furnitureOnStair,
  grow,
  hinged,
  hobName,
  hobSideGap,
  inDrawnWall,
  inkExtent,
  innerFaceOfRoomEdge,
  inverse,
  isAgainstWall,
  isBedroom,
  isCirculation,
  isCookingSurface,
  isCorner,
  isDerivedWall,
  isDoubleDoorPair,
  isFloorLength,
  isGarage,
  isKitchen,
  isLowUnit,
  isServiceCounter,
  isShort,
  isStraightRun,
  isSymbolElement,
  isTallUnit,
  isUnderlay,
  isVertical,
  isWc,
  isWetRoom,
  judgesAsDwelling,
  largestPerimeterGap,
  largestPerimeterGapCircle,
  largestPerimeterGapEdges,
  largestPerimeterGapRing,
  leafAcrossDoorway,
  leafTooWide,
  length,
  lineBox,
  lineCircleParams,
  lintStoreys,
  loopWinding,
  lowUnitCover,
  matchVocabulary,
  meanExtent,
  measureClear,
  measureStrip,
  measureWcSides,
  meetLines,
  memoRoomNetAreaMm2,
  memoScene,
  mergedLength,
  mm,
  navCellSizeMm,
  navExtent,
  neighbours4,
  netAreaOmission,
  newLintWork,
  normal,
  normalizeLabel,
  northQuarterTurns,
  openBoundaryIds,
  openBoundaryPhrase,
  openShells,
  openingBlock,
  openingClauseById,
  openingClauseOf,
  openingName,
  orientationMatters,
  outdoorsOf,
  overlap1d,
  overlapIndex,
  pathTooNarrow,
  pieceHobCover,
  piecesOf,
  planCenterOfRooms,
  pocketRun,
  pointInPolygon,
  pointInRect,
  pointInRoomBox,
  pointKey,
  pointOnRoomEdge,
  polygonEdges,
  polygonLabelPoint,
  polygonStandoff,
  polygonsOverlap,
  polygonsOverlapCost,
  pure,
  reachFrom,
  rectCorners,
  rectInRoomBox,
  rectOf,
  rectOverlapAmounts,
  rectRing,
  rectsOverlap,
  relationText,
  relationalClause,
  requiresWall,
  resolvePlan,
  resolveRuleset,
  reverseArc,
  roomAreaMm2,
  roomBox,
  roomOf,
  roomOfVertical,
  roomOutside,
  roomRing,
  roomRing2,
  roomToward,
  roomUses,
  roomsAdjacent,
  roomsAtPoint,
  rotateForBackEdge,
  sameSeg,
  sectorIntersectsRect,
  sectorOf,
  segmentEntersRing,
  segmentLength,
  segmentPointAlong,
  segmentsCross,
  segmentsOfWall,
  shaftFootprintMismatch,
  shapesOf,
  sheetText,
  shortfall,
  siteBlock,
  siteOrientation,
  sofaLRunDepth,
  solidFurniture,
  stairHeadVoid,
  stairNoLanding,
  stairNoVoid,
  stairRiserTooHigh,
  stairSideEntry,
  stairTooSteep,
  stairUnmatched,
  stampRuleProfile,
  standingJunctionSpans,
  storeyNetAreaBands,
  storeyWalkDigraph,
  strokesEnter,
  sub,
  swingObstructed,
  swingOverStair,
  swingsCollide,
  symbolExtent,
  symbolFrame,
  textBox,
  textWidth,
  tightestCorner,
  titleBlockMetrics,
  titleRowFits,
  titleRows,
  titleValueFits,
  toCompass,
  unchainedOpenings,
  unit,
  validateRuleset,
  verticalObstacles,
  voidPieces,
  wallBackedEdges,
  wallBands,
  wallFaceProbes,
  wallFaces,
  wallIntrusionDepth,
  wallNamed,
  wallPhrase,
  wallRef,
  wcWorld,
  wetRoomsOnlyViaBedroom,
  windowBands,
  windowCover,
  windowFacingPage,
  windowServesRoom,
  withNetAreaBudget,
  withStorey,
  zoneFixtureCategories
} from "./chunk-DUM2IPO3.js";

// src/furnish-table.ts
var wet = zoneFixtureCategories("wet");
var kitchen = zoneFixtureCategories("kitchen");
var zoned = (zone, required, category, ...or) => {
  const [first, ...rest] = [category, ...or].filter((c) => zone.has(c) && defaultFootprint(c) !== null);
  return first === void 0 ? [] : [{ category: first, ...rest.length > 0 ? { or: rest } : {}, required, place: "wall" }];
};
var FURNISH_TABLE = Object.freeze({
  bedroom: [
    {
      category: "bed",
      required: true,
      place: "back",
      sizes: [
        [1500, 2e3],
        [900, 2e3]
      ]
    },
    {
      category: "wardrobe",
      required: false,
      place: "back",
      sizes: [
        [1800, 600],
        [1200, 600]
      ]
    }
  ],
  living: [
    {
      category: "sofa",
      required: true,
      place: "back",
      sizes: [
        [2e3, 900],
        [1600, 900]
      ]
    },
    { category: "coffee_table", required: false, place: "front", sizes: [[1e3, 600]] }
  ],
  dining: [
    {
      category: "dining_table",
      required: true,
      place: "centre",
      sizes: [
        [1800, 1500],
        [1400, 1300]
      ]
    }
  ],
  office: [
    {
      category: "desk",
      required: true,
      place: "back",
      sizes: [
        [1400, 700],
        [1200, 600]
      ]
    },
    { category: "office_chair", required: false, place: "front", sizes: [[500, 500]] }
  ],
  // PS2.17: a worktop is required, so a kitchen is never a sink, a hob and a fridge butted
  // together with nowhere to prepare food. `finish` stands it in the run beside the hob, and
  // against another wall only when the run has no room for it (`src/furnish.ts`, `spill`).
  kitchen: [
    ...zoned(kitchen, true, "kitchen_sink"),
    ...zoned(kitchen, true, "stove"),
    // The catalogue's 600 mm module first, then a 400 mm one, before the kitchen is given up.
    ...zoned(kitchen, true, "counter", "worktop").map((i) => ({
      ...i,
      sizes: [
        [600, 600],
        [400, 600]
      ]
    })),
    ...zoned(kitchen, false, "fridge")
  ],
  bath: [...zoned(wet, true, "wc"), ...zoned(wet, true, "basin"), ...zoned(wet, false, "bathtub", "shower")],
  wc: [...zoned(wet, true, "wc"), ...zoned(wet, true, "basin")]
});
var familyOf = (word) => canonicalFixture(word) ?? word;
var servedBy = (category) => {
  const serves = fixtureSpec(category)?.serves;
  return serves === void 0 ? [familyOf(category)] : [familyOf(category), familyOf(serves)];
};
var servedByPiece = (f) => {
  const drawn = drawnFittings(f.category, symbolFrame(f)).map(familyOf);
  return drawn.length === 0 ? servedBy(f.category) : [...servedBy(f.category), ...drawn];
};

// src/lint/overprint-ref.ts
var DETAILS = /* @__PURE__ */ new WeakMap();
function citeOverprint(d, detail) {
  DETAILS.set(d, detail);
  return d;
}
function diagnosticOverprint(d) {
  return DETAILS.get(d);
}
function carryOverprint(from, to) {
  const e = DETAILS.get(from);
  if (e) DETAILS.set(to, e);
  return to;
}

// src/lint/coverage.ts
var FAMILY_NOUN = {
  rooms: "room checks",
  furniture: "furniture checks",
  reachability: "reachability",
  doors: "door checks",
  circulation: "circulation walk",
  classification: "use classification",
  annotation: "annotation checks",
  vertical: "storey matching",
  orientation: "orientation",
  outdoor: "outdoor checks",
  privacy: "privacy checks",
  openings: "opening checks",
  daylight: "daylight",
  contents: "room contents",
  enclosure: "enclosure checks",
  stairs: "stair checks"
};
var SKIP_WHY = {
  "no-uses": "no classified use",
  "no-site": "the plan declares no site",
  "no-orientation": "the site names no street or hemisphere",
  "single-storey": "the plan has one storey",
  "arc-window-unattributed": "a window on a curved wall is attributed to no room",
  "non-rectangular-room": "the rule measures rectangles only",
  "no-entrance": "the storey has no way in",
  "block-stair": "a stair drawn as flights and landings is read in part",
  "no-brief": "no brief is given",
  "no-dwelling": "no dwelling is declared",
  "no-operable-window-data": "windows carry no operable-sash data",
  "balcony-only-entrance": "the only way in is a balcony or terrace door",
  "unsupported-host-geometry": "the door's wall is angled or curved",
  "no-kitchen-fixtures": "the room holds no kitchen fixtures to locate the kitchen",
  "enclosure-budget": "too much wall geometry to measure",
  "no-main-entrance": "no main entrance could be named",
  "hint-budget": "the run checked as many quoted fixture placements as it may, so later hints quote none",
  "non-dwelling": "the plan reads as non-residential",
  "annotation-budget": "the drawing is too large to measure for collisions",
  "no-bed": "the bedroom holds no bed to tell a single from a double",
  "curved-window-host": "a window stands on a curved wall, which the rule does not measure",
  "curved-wc-wall": "a curved wall stands beside a WC, which the rule does not measure",
  "no-storey-height": "the plan states no storey height",
  "curved-landing-wall": "a curved wall stands near a stair's landing, which the rule does not measure",
  "stair-budget": "too many stairs, doors and walls on the storey to measure",
  "no-vehicle-door": "the garage has no vehicle door to measure its depth from",
  "wide-wc-pan": "a WC in an accessible room is too wide for a side wall to stand within the figure",
  "outdoor-budget": "some ground surfaces and rooms have too many vertices to compare, so those surfaces are not judged",
  "net-area-cap": "the room's net area could not be measured, so its drawn area was read",
  "net-area-budget": "the storey's net-area work was spent on the rooms before it, so its drawn area was read",
  "enclosure-pieces": "the empty floor of a walled region could not be split into pieces, so only the share the rooms cover was judged",
  "chain-line-budget": "the dimension chains' lines are too much work to read against the symbols, section marks and ground labels, so no chain line is reported; the other collision checks still run"
};
var ENCLOSURE_CAP_WHY = {
  regions: "too many walls or walled regions to measure",
  "nested-regions": "too many walled regions nested in one place to measure",
  "room-region-pairs": "too many room\u2013region pairs to measure",
  "point-tests": "too many point tests to measure"
};
function foldCoverage(rules, notes, unclassified, storeys) {
  const families = [];
  for (const family of [...new Set(rules.map((r) => r.family))]) {
    const mine = notes.filter((n) => n.family === family);
    if (mine.length === 0) {
      families.push({ family, status: "ran" });
      continue;
    }
    const groups = /* @__PURE__ */ new Map();
    const planLevels = /* @__PURE__ */ new Map();
    const planRuns = /* @__PURE__ */ new Set();
    for (const n of mine) {
      const key = n.room ? `${n.reason}|room|${n.level ?? ""}` : `${n.reason}|plan|${n.cap ?? ""}`;
      let g = groups.get(key);
      if (!g) {
        g = {
          reason: n.reason,
          why: n.cap ? ENCLOSURE_CAP_WHY[n.cap] : SKIP_WHY[n.reason],
          ...n.cap ? { cap: n.cap } : {},
          ...n.room ? { rooms: [], roomIds: [] } : {},
          ...n.room && n.level !== void 0 ? { level: n.level } : {}
        };
        groups.set(key, g);
      }
      if (!n.room) {
        planRuns.add(`${n.rule}|${n.level ?? ""}`);
        if (n.level !== void 0) {
          const ls = planLevels.get(key) ?? /* @__PURE__ */ new Set();
          planLevels.set(key, ls.add(n.level));
        }
      } else if (!g.roomIds.includes(n.room.id)) {
        g.rooms.push(n.room.label ?? n.room.id);
        g.roomIds.push(n.room.id);
      }
    }
    for (const [key, ls] of planLevels) if (ls.size < storeys) groups.get(key).levels = [...ls];
    const ruleCount = new Set(rules.filter((r) => r.family === family).map((r) => r.name)).size;
    families.push({
      family,
      status: planRuns.size >= ruleCount * storeys ? "skipped" : "partial",
      skipped: [...groups.values()]
    });
  }
  return { families, unclassifiedRooms: [...unclassified] };
}
function andList(items) {
  return items.length <= 1 ? items[0] ?? "" : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
var quotedList = (names) => andList(names.map((n) => `"${n}"`));
function coverageLine(c) {
  const parts = [];
  const noUses = [];
  for (const f of c.families) {
    for (const s of f.skipped ?? []) {
      if (s.reason === "no-uses") {
        if (!noUses.includes(f.family)) noUses.push(f.family);
        continue;
      }
      const lv = s.levels ?? (s.level !== void 0 ? [s.level] : []);
      const on = lv.length > 0 ? ` on level${lv.length === 1 ? "" : "s"} ${andList(lv.map(String))}` : "";
      const rooms = s.rooms ? ` for ${quotedList(s.rooms)}` : "";
      parts.push(`${FAMILY_NOUN[f.family]}${rooms}${on} (${s.why})`);
    }
  }
  if (noUses.length > 0 && c.unclassifiedRooms.length > 0) {
    const named = c.unclassifiedRooms.map((r) => `"${r.name}"${r.level !== void 0 ? ` on level ${r.level}` : ""}`);
    const n = named.length;
    parts.push(
      `${andList(noUses.map((f) => FAMILY_NOUN[f]))} for ${n} room${n === 1 ? "" : "s"} with no classified use (${andList(named)})`
    );
  }
  if (parts.length === 0) return null;
  return `lint coverage: skipped ${parts.join("; ")}.`;
}

// src/lint/rules/dims.ts
var dimInside = {
  name: "dim-inside",
  family: "annotation",
  layer: "drafting",
  stage: "drafting",
  codes: ["W_DIM_INSIDE"],
  check(ctx) {
    const dims = ctx.ir.elements.filter((e) => e.kind === "dim");
    if (dims.length === 0 || ctx.roomRects.size === 0) return [];
    const box = emptyBounds();
    for (const r of ctx.roomRects.values()) {
      extendBounds(box, r.x, r.y);
      extendBounds(box, r.x + r.w, r.y + r.h);
    }
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const dm of dims) {
      if (!dm.span || dm.offset === 0) continue;
      const key = reportKey(dm);
      if (seen.has(key)) continue;
      if (!dimReadsInside(dm, box)) continue;
      seen.add(key);
      const swapHelps = !dimReadsInside(dimSwapped(dm), box);
      out.push({
        severity: "warning",
        code: "W_DIM_INSIDE",
        ...ctx.at(dm),
        // The offset as WRITTEN: a reflecting frame negated it on the way into plan space.
        message: `The dimension from ${pointWords(dm.from)} to ${pointWords(dm.to)} draws its line inside the building \u2014 the \`offset ${fmtMessage((offsetSign(ctx, dm) ?? 1) * dm.offset)}\` pushes it into the plan, not out to the margin.`,
        hints: [
          swapHelps ? "Swap the two endpoints (or negate the offset) so the dimension reads outside the building." : "This dimension runs THROUGH the building, so neither endpoint order puts its line outside \u2014 swapping or negating the offset only mirrors it to the other interior side. Measure along a facade instead, or raise the `offset` until the line clears the plan; leave the warning if the interior dimension is deliberate."
        ],
        ...fixesFrom(dimSwapFix(dm, box))
      });
    }
    return out;
  }
};
var dimOverlap = {
  name: "dim-overlap",
  family: "annotation",
  layer: "drafting",
  stage: "drafting",
  codes: ["W_DIM_OVERLAP"],
  check(ctx) {
    const dims = ctx.ir.elements.filter((e) => e.kind === "dim");
    if (dims.length < 2) return [];
    const { dimFont, tick } = annotationSizes(ctx);
    const back = tick * Math.SQRT1_2;
    const fore = dimFont * 1.2;
    const step = CHAIN_STEP * dimFont;
    const bands = dims.filter(hasDrawnBand).map((dm) => band(dm, dimFont));
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (let i = 0; i < bands.length; i++) {
      for (let j = i + 1; j < bands.length; j++) {
        const a = bands[i];
        const b = bands[j];
        if (a.key === b.key || !parallel(a, b) || !collide(a, b, back, fore)) continue;
        const later = b.at >= a.at ? b : a;
        const other = later === b ? a : b;
        if (seen.has(later.report)) continue;
        seen.add(later.report);
        const sLater = offsetSign(ctx, later.dm);
        const sOther = offsetSign(ctx, other.dm);
        const newOffset = sLater === null ? null : retier(later, other, { back, fore, step }, sLater);
        out.push({
          severity: "warning",
          code: "W_DIM_OVERLAP",
          ...ctx.at(later.dm),
          message: `The dimension from ${pointWords(later.dm.from)} to ${pointWords(later.dm.to)} is drawn over the one from ${pointWords(other.dm.from)} to ${pointWords(other.dm.to)} \u2014 both land in the same chain tier (\`offset ${fmt2((sLater ?? 1) * later.dm.offset)}\` and \`offset ${fmt2((sOther ?? 1) * other.dm.offset)}\`), so their lines and texts collide.`,
          hints: [
            newOffset === null ? "Move one of them out a tier \u2014 a larger `offset` on one of them clears the other's line and text." : `Move one of them out a tier \u2014 \`offset ${fmt2(newOffset)}\` clears the other's line and text.`
          ],
          // Offered only when the colliding dim was written in the diagnostic's own source, and
          // measured where it was written (`ctx.at` names its `file`, `RelatedSpan.file`).
          ...later.dm._file === other.dm._file ? { relatedSpans: [{ ...ctx.at(other.dm), span: other.span, message: "overlaps this dimension" }] } : {},
          ...newOffset === null ? {} : fixesFrom(dimBumpFix(later.dm, newOffset))
        });
      }
    }
    return out;
  }
};
var openingNotDimensioned = {
  name: "opening-not-dimensioned",
  family: "annotation",
  layer: "drafting",
  stage: "drafting",
  codes: ["W_OPENING_NOT_DIMENSIONED"],
  check(ctx) {
    const { ir, doors, windows, openings, at } = ctx;
    if (ir.autoDims !== "all") return [];
    const missed = unchainedOpenings(ir);
    if (missed.length === 0) return [];
    const byId = /* @__PURE__ */ new Map();
    for (const el of [...doors, ...windows, ...openings]) byId.set(el.id, el);
    const out = [];
    for (const m of missed) {
      const el = byId.get(m.ownerId);
      if (!el) continue;
      const why = m.reason === "curve" ? "it sits on a curved wall, and a chain measures along x or y, so a curve has no coordinate to tick (`dims auto` gives the curve an R call-out instead)" : m.reason === "angled" ? "it sits on an angled wall, and the facade chains measure along x or y only" : "its wall is not the building's outer outline there (a courtyard or a recessed face), so no facade chain runs past it";
      const on = el.host ? wallPhrase(el.host) : "its wall";
      const joins2 = openingClauseOf(el) ? `the ${el.kind} derived by an \`open between\` clause` : openingName(ctx, el);
      const named = joins2.endsWith(on) ? joins2 : `${joins2} on ${on}`;
      out.push({
        severity: "warning",
        code: "W_OPENING_NOT_DIMENSIONED",
        ...at(el),
        message: `${capFirst(named)} is on no \`dims auto all\` chain: ${why}.`,
        hints: [
          `Dimension it by hand: a \`dim\` from the nearest corner to each jamb of ${openingClauseOf(el) ? `the opening ${openingClauseOf(el)} derives` : `"${el.id}"`} states the position the auto chains cannot.`
        ]
      });
    }
    return out;
  }
};
var UNIT_UM = { "": 1e3, mm: 1e3, cm: 1e4, m: 1e6 };
function readDimText(text) {
  const m = /^(\s*)(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?(?:( ?)(mm|cm|m))?(\s*)$/.exec(text);
  if (!m) return null;
  const [, lead, intPart, frac = "", gap = "", unit2 = "", trail] = m;
  const grouped = intPart.includes(",");
  if (grouped && unit2 !== "") return null;
  if (unit2 === "" && !grouped && intPart.length <= 3 && frac.length === 3) return null;
  const perUnit = UNIT_UM[unit2];
  const scale = 10 ** frac.length;
  if (perUnit % scale !== 0) return null;
  const stepUm = perUnit / scale;
  const digits = Number(intPart.replaceAll(",", "") + frac);
  const um = digits * stepUm;
  if (!Number.isSafeInteger(um)) return null;
  const fmt = (len) => {
    const raw = String(Math.round(len / stepUm)).padStart(frac.length + 1, "0");
    let whole = raw.slice(0, raw.length - frac.length);
    if (grouped) {
      const groups = [];
      for (let end = whole.length; end > 0; end -= 3) groups.unshift(whole.slice(Math.max(0, end - 3), end));
      whole = groups.join(",");
    }
    const dec = frac.length > 0 ? `.${raw.slice(raw.length - frac.length)}` : "";
    return `${lead}${whole}${dec}${gap}${unit2}${trail}`;
  };
  return { um, stepUm, unit: unit2, fmt };
}
var dimTextMismatch = {
  name: "dim-text-mismatch",
  family: "annotation",
  layer: "drafting",
  stage: "drafting",
  codes: ["W_DIM_TEXT_MISMATCH"],
  check(ctx) {
    const dims = ctx.ir.elements.filter((e) => e.kind === "dim" && !!e.span && e.text !== void 0);
    if (dims.length === 0) return [];
    const drawn = /* @__PURE__ */ new Map();
    for (const dm of dims) drawn.set(reportKey(dm), (drawn.get(reportKey(dm)) ?? 0) + 1);
    const out = [];
    for (const dm of dims) {
      const read = readDimText(dm.text);
      if (!read) continue;
      const span = length(sub(dm.to, dm.from));
      const spanUm = Math.round(span * 1e3);
      if (2 * Math.abs(spanUm - read.um) <= read.stepUm) continue;
      const lettered = read.fmt(spanUm);
      const writtenMm = fmt3(read.um / 1e3);
      const shown = dm.text.trim();
      const reads = read.unit === "cm" || read.unit === "m" ? `${shown}, ${writtenMm} mm` : shown;
      const spanShown = read.stepUm < 10 ? fmt3(spanUm / 1e3) : fmt2(span);
      const shownUm = Math.round(Number(spanShown) * 1e3);
      const diff = fmt3(Math.abs(read.um - shownUm) / 1e3);
      const single = (drawn.get(reportKey(dm)) ?? 0) === 1;
      const fix = single ? dimTextFix(dm, lettered) : null;
      const remedy = !single ? "This statement draws more than one dimension, so no fix is offered: one rewrite of its text cannot be right for every span it draws." : dm._textSpan ? `Letter dim "${dm.id}" with what it measures, \`text "${lettered}"\` (or drop the \`text\` clause and the drawing prints ${fmt2(span)}); if the number is right, the endpoints are wrong: move them so they span ${writtenMm} mm.` : `Make dim "${dm.id}"'s text evaluate to what it measures, ${lettered.trim()} (or drop the \`text\` clause and the drawing prints ${fmt2(span)}); if the number is right, the endpoints are wrong: move them so they span ${writtenMm} mm.`;
      out.push({
        severity: "warning",
        code: "W_DIM_TEXT_MISMATCH",
        ...ctx.at(dm),
        message: `The dimension from ${pointWords(dm.from)} to ${pointWords(dm.to)} is lettered ${reads}, but its line spans ${spanShown} mm: the text is ${diff} mm ${read.um > shownUm ? "longer" : "shorter"} than what it measures.`,
        hints: [remedy],
        ...fixesFrom(fix)
      });
    }
    return out;
  }
};
var pointWords = (p) => `(${fmt2(p.x)}, ${fmt2(p.y)})`;
function hasDrawnBand(dm) {
  return !!dm.span && dm.offset !== 0 && length(sub(dm.to, dm.from)) > 0;
}
function band(dm, dimFont) {
  const span = dm.span;
  const u = unit(sub(dm.to, dm.from));
  const n = normal(u);
  const m = dm.offset < 0 ? { x: -n.x, y: -n.y } : n;
  const len = length(sub(dm.to, dm.from));
  const mid = dimLineMid(dm);
  const label = dm.text ?? fmt2(len);
  return {
    dm,
    span,
    at: span.start,
    key: `${dm._file ?? ""}:${span.start}:${span.end}`,
    report: reportKey(dm),
    u,
    n,
    m,
    mid,
    half: Math.max(len, textWidth(label, dimFont)) / 2
  };
}
var ONCE_PER_PLACEMENT_CODES = /* @__PURE__ */ new Set(["W_DIM_INSIDE", "W_DIM_OVERLAP"]);
function reportKey(dm) {
  const stmt = `${dm._file ?? ""}:${dm.span.start}:${dm.span.end}`;
  return dm._instance === void 0 ? stmt : `${stmt}@${dm._instance}`;
}
function parallel(a, b) {
  return Math.abs(a.u.x * b.u.y - a.u.y * b.u.x) <= 1e-9;
}
var dot = (p, q) => p.x * q.x + p.y * q.y;
var overlaps = (lo1, hi1, lo2, hi2) => Math.min(hi1, hi2) - Math.max(lo1, lo2) > 1e-6;
function collide(a, b, back, fore) {
  const d = sub(b.mid, a.mid);
  const s = dot(d, a.u);
  if (!overlaps(-a.half, a.half, s - b.half, s + b.half)) return false;
  const [lo, hi] = crossBand(dot(d, a.m), dot(b.m, a.m) > 0, back, fore);
  return overlaps(-back, fore, lo, hi);
}
function crossBand(t, sameSide, back, fore) {
  return sameSide ? [t - back, t + fore] : [t - fore, t + back];
}
function retier(later, other, size, sign) {
  const { back, fore, step } = size;
  const off = later.dm.offset;
  const dir = off > 0 ? 1 : -1;
  const t = dot(sub(other.mid, later.dm.from), later.n);
  const [lo, hi] = crossBand(t, dot(other.m, later.n) > 0, back, fore);
  const need = dir > 0 ? hi + back - off : off - (lo - back);
  const k = Math.max(1, Math.floor(need / step) + 1);
  return Math.round(sign * (off + dir * k * step));
}
function offsetSign(ctx, dm) {
  const g = ctx.frameOf(dm);
  return g === null ? null : det(g);
}
function annotationSizes(ctx) {
  const denom = ctx.ir.sheet?.denom;
  const refDim = denom !== void 0 ? SHEET_MM.ref * denom : drawingRef(ctx);
  return {
    dimFont: denom !== void 0 ? SHEET_MM.dimText * denom : refDim * 0.02,
    // The dimension tick is `refDim * 0.012` in elements/dim.ts — one formula, both modes.
    tick: refDim * 0.012
  };
}
function drawingRef(ctx) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  const put = (p) => {
    minX = Math.min(minX, p.x);
    minY = Math.min(minY, p.y);
    maxX = Math.max(maxX, p.x);
    maxY = Math.max(maxY, p.y);
  };
  for (const r of ctx.roomRects.values()) {
    put({ x: r.x, y: r.y });
    put({ x: r.x + r.w, y: r.y + r.h });
  }
  for (const w of ctx.ir.walls) for (const p of w.points) put(p);
  for (const e of ctx.ir.elements) {
    if (e.kind !== "dim") continue;
    put(e.from);
    put(e.to);
  }
  if (!Number.isFinite(minX)) return 1;
  return Math.max(maxX - minX, maxY - minY, 1);
}

// src/lint/rules/alias-match.ts
var USE_PHRASE = {
  living: "a living space",
  kitchen: "a kitchen",
  dining: "a dining space",
  bedroom: "a bedroom",
  bath: "a bathroom",
  wc: "a WC",
  hall: "a hall",
  circulation: "circulation",
  storage: "storage",
  utility: "a utility room",
  office: "an office",
  entry: "an entry",
  garage: "a garage"
};
var aliasMatch = {
  name: "alias-match",
  family: "classification",
  layer: "validity",
  stage: "rooms",
  codes: ["W_ALIAS_MATCH"],
  check(ctx) {
    const { rooms, labelOf, placeOf, at } = ctx;
    const out = [];
    for (const r of rooms) {
      if (r.uses && r.uses.length > 0) continue;
      const text = r.label ?? r.id;
      const { uses, aliases } = classifyLabelUses(text);
      if (aliases.length === 0) continue;
      const label = labelOf(r);
      const aliasWords = aliases.map((a) => `"${a.word}"`).join(", ");
      const inferred = aliases.map((a) => USE_PHRASE[a.kind]).join(", ");
      const usesText = uses.join(" ");
      out.push({
        severity: "warning",
        code: "W_ALIAS_MATCH",
        ...at(r),
        // A room with no label is classified from its id, so its message names the room by where it
        // stands and leaves the id (and the word taken from it) to the hint (PS2.22).
        message: r.label !== void 0 ? `Room "${label}" reads as ${inferred} only from the indirect term ${aliasWords} \u2014 its classification is a guess.` : `${capFirst(placeOf(r))} reads as ${inferred} only from an indirect term in its id \u2014 its classification is a guess.`,
        hints: [
          `Add \`uses ${usesText}\` to state the room's function explicitly.`,
          ...r.label !== void 0 ? [] : [`The term is ${aliasWords}, taken from the room's id \`${r.id}\`.`]
        ],
        ...r.span ? {
          fixes: [
            {
              title: `add \`uses ${usesText}\` to room "${label}"`,
              applicability: "machine-applicable",
              fixId: "alias-uses",
              edits: [{ span: { start: r.span.end, end: r.span.end }, newText: ` uses ${usesText}` }]
            }
          ]
        } : {}
      });
    }
    return out;
  }
};

// src/lint/rules/annotations.ts
var MAX_ANNOTATION_WORK = 1e6;
function readChainLines(lines, syms, marks, groundTexts, cap2 = MAX_ANNOTATION_WORK) {
  let markParts = groundTexts.length;
  for (const m of marks) markParts += m.strokes.length + m.names.length;
  let work = lines.length * (syms.length + markParts);
  let spent = work > cap2;
  const spend = (n) => {
    work += n;
    if (work > cap2) spent = true;
    return !spent;
  };
  const perLine = [];
  for (const ln of lines) {
    if (spent) break;
    const through = (ring) => strokesEnter(ln.strokes, ring);
    const hits2 = syms.filter((s) => boxesMeet(ln.box, s.box) && s.shapes.some((sh) => strokesEnter(ln.strokes, sh, spend))).map((s) => s.el);
    const onMarks = marks.filter(
      (m) => m.strokes.some((ms) => ln.strokes.some((st) => segmentsCross(st.a, st.b, ms.a, ms.b))) || m.nameInks.some((t) => through(t.rect))
    ).map((m) => m.el);
    const onGround = groundTexts.filter((g) => through(g.ink.rect));
    if (hits2.length + onMarks.length + onGround.length > 0)
      perLine.push({ nb: ln.nb, hits: hits2, marks: onMarks, ground: onGround });
  }
  return { perLine, spent, work };
}
var drawnByRun = /* @__PURE__ */ new WeakMap();
function drawnStorey(ctx) {
  const known = drawnByRun.get(ctx);
  if (known !== void 0) return known;
  const { ir } = ctx;
  const registry = BUILTIN_RUNTIME.registry;
  let out = null;
  if (drawBudgetDiagnostic([{ ir }], registry, void 0) === void 0) {
    const scene = memoScene(ir, { annotate: true });
    const layout = drawnAutoDims(scene) ?? { dims: autoDimensions(ir, scene.sizes, registry), unplaced: [] };
    out = { scene, layout, leaders: drawnLeaders(scene) ?? [] };
  }
  drawnByRun.set(ctx, out);
  return out;
}
var annotationOverlap = {
  name: "annotation-overlap",
  family: "annotation",
  layer: "drafting",
  stage: "drafting",
  codes: ["W_ANNOTATION_OVERLAP"],
  check(ctx) {
    const { ir } = ctx;
    const hasSymbols = ir.elements.some(isSymbolElement);
    const hasMarks = ir.elements.some(
      (el) => el.kind === "section" || el.kind === "outdoor" && el.label !== void 0
    );
    const rooms = ctx.rooms;
    if (rooms.length === 0 && !(ir.autoDims && (hasSymbols || hasMarks))) return [];
    const drawn = drawnStorey(ctx);
    if (drawn === null) {
      ctx.skip("annotation-budget");
      return [];
    }
    const { scene } = drawn;
    const byId = /* @__PURE__ */ new Map();
    for (const el of ir.elements) if (isSymbolElement(el)) byId.set(el.id, el);
    const symbols = /* @__PURE__ */ new Map();
    const pieceLabels = /* @__PURE__ */ new Map();
    const labels = [];
    const roomById = new Map(rooms.map((r) => [r.id, r]));
    const named = /* @__PURE__ */ new Set();
    const markById = /* @__PURE__ */ new Map();
    const groundById = /* @__PURE__ */ new Map();
    for (const el of ir.elements) {
      if (el.kind === "section") markById.set(el.id, el);
      else if (el.kind === "outdoor") groundById.set(el.id, el);
    }
    const marks = /* @__PURE__ */ new Map();
    const groundTexts = [];
    const groundNamed = /* @__PURE__ */ new Set();
    const walls = [];
    for (const n of scene.nodes) {
      if (n.layer === "wallFill" && n.prim.t === "hatch") walls.push(n.prim.region);
      if (n.elementId === void 0) continue;
      if (n.elementKind === "section") {
        const el2 = markById.get(n.elementId);
        if (!el2 || n.prim.t !== "line" && n.prim.t !== "text") continue;
        let m = marks.get(el2.id);
        if (!m) {
          m = { el: el2, strokes: [], names: [], nameInks: [] };
          marks.set(el2.id, m);
        }
        if (n.prim.t === "line") m.strokes.push({ a: n.prim.a, b: n.prim.b });
        else {
          m.names.push(textBox(n.prim));
          m.nameInks.push(chainReadBox(n.prim));
        }
        continue;
      }
      if (n.elementKind === "outdoor" && n.prim.t === "text") {
        const el2 = groundById.get(n.elementId);
        if (!el2) continue;
        const isName = !groundNamed.has(el2);
        groundNamed.add(el2);
        groundTexts.push({
          el: el2,
          prim: n.prim,
          text: textBox(n.prim),
          ink: chainReadBox(n.prim),
          isName
        });
        continue;
      }
      if (n.elementKind === "room" && n.prim.t === "text") {
        const room = roomById.get(n.elementId);
        if (!room) continue;
        const isName = !!room.label && !named.has(room);
        named.add(room);
        const inkW = inkExtent(n.prim).w;
        labels.push({
          room,
          prim: n.prim,
          text: textBox(n.prim),
          ink: textBox(n.prim, inkW),
          symbol: textBox(n.prim, symbolExtent(n.prim, inkW).w),
          isName
        });
        continue;
      }
      const el = byId.get(n.elementId);
      if (!el || el.kind !== n.elementKind) continue;
      if (el.kind === "furniture" && n.prim.t === "text") {
        const own = pieceLabels.get(el.id) ?? [];
        own.push({ el, prim: n.prim, text: textBox(n.prim) });
        pieceLabels.set(el.id, own);
        continue;
      }
      const shapes = shapesOf(n.prim);
      if (shapes.length === 0) continue;
      let s = symbols.get(el.id);
      if (!s) {
        s = { el, shapes: [], box: emptyBox() };
        symbols.set(el.id, s);
      }
      for (const sh of shapes) {
        s.shapes.push(sh);
        for (const p of sh) grow(s.box, p);
      }
    }
    const wording = sheetText(ctx.ir.sheetText?.entries);
    const plainArea = (drawn2) => {
      if (wording === PLAIN_SHEET_TEXT) return drawn2;
      const end = drawn2.indexOf(" m\xB2");
      const stamp = `${wording.plain(drawn2.slice(0, end))} m\xB2`;
      return drawn2.length > end + " m\xB2".length ? `${stamp} ${PLAIN_SHEET_TEXT.word("net")}` : stamp;
    };
    const numbers = drawn.layout.dims.map((dm) => {
      const prim = dimTextPrim(dm, scene.sizes, wording.mm);
      return { dm, prim, text: textBox(prim) };
    });
    const lines = numbers.flatMap((nb) => {
      const strokes = chainStrokes(nb.dm, scene.sizes);
      if (!strokes) return [];
      const box = emptyBox();
      for (const st of strokes) {
        grow(box, st.a);
        grow(box, st.b);
      }
      return [{ nb, strokes, box }];
    });
    const callouts = numbers.flatMap((nb) => {
      const kind = callOutKind(nb.dm);
      if (kind !== "radius" && kind !== "diameter") return [];
      const drawnStrokes = dimStrokes(nb.dm, scene.sizes);
      const strokes = [drawnStrokes.line, ...drawnStrokes.ticks];
      const box = emptyBox();
      for (const st of strokes) {
        grow(box, st.a);
        grow(box, st.b);
      }
      return [{ nb, kind, strokes, box }];
    });
    const syms = [...symbols.values()];
    const swings = ctx.doors.flatMap(
      (door) => doorLeaves(door).map((leaf) => {
        const ring = sectorOf(leaf);
        const box = emptyBox();
        for (const p of ring) grow(box, p);
        return { door, ring, box };
      })
    );
    const leaders = drawn.leaders.flatMap((l) => {
      const room = roomById.get(l.room);
      const host = roomById.get(l.host);
      return room && host ? [{ ...l, ledRoom: room, host }] : [];
    });
    const floorOf = (room) => leaders.find((l) => l.ledRoom === room)?.host ?? room;
    const markList = [...marks.values()];
    let markParts = groundTexts.length;
    for (const m of markList) markParts += m.strokes.length + m.names.length;
    const pairs = (numbers.length + labels.length) * (syms.length + leaders.length) + numbers.length * labels.length + numbers.length * markParts + callouts.length * labels.length;
    if (pairs > MAX_ANNOTATION_WORK) {
      ctx.skip("annotation-budget");
      return [];
    }
    let work = pairs;
    let spent = false;
    const share = (t, shapes) => {
      let best = 0;
      for (const sh of shapes) {
        work += sh.length;
        if (work > MAX_ANNOTATION_WORK) {
          spent = true;
          return 0;
        }
        best = Math.max(best, clippedArea(sh, t.rect));
      }
      return best;
    };
    const over = (t, shapes, box) => boxesMeet(t.box, box) && share(t, shapes) > COLLIDE_MIN * t.area;
    let fabricWork = labels.length * (swings.length + 1);
    const charge = (n) => {
      fabricWork += n;
      return fabricWork <= MAX_ANNOTATION_WORK;
    };
    const inkOf = (t, loops) => {
      let sum = 0;
      for (const loop of loops) if (charge(loop.length)) sum += clippedSigned(loop, t.rect);
      return Math.abs(sum);
    };
    const reach = wallReach(ir, walls);
    const nearWall = (t) => {
      let near = false;
      reach?.forEach(t.box, (b) => {
        near ||= boxesMeet(t.box, b);
      });
      return near;
    };
    const overWall = (t) => nearWall(t) && walls.some((w) => inkOf(t, w) > COLLIDE_MIN * t.area);
    const overSwing = (t, s) => boxesMeet(t.box, s.box) && charge(s.ring.length) && clippedArea(s.ring, t.rect) > COLLIDE_MIN * t.area;
    const leaves = (t, room) => {
      const ring = roomRing(room);
      return t.area - inkOf(t, [ring]) > COLLIDE_MIN * t.area;
    };
    const out = [];
    const perRoom = /* @__PURE__ */ new Map();
    const hitOn = (l) => {
      let e = perRoom.get(l.room);
      if (!e) {
        e = {
          name: false,
          area: null,
          hits: [],
          wall: false,
          doors: [],
          outside: false,
          furnitureLabels: [],
          nameTight: false,
          parts: /* @__PURE__ */ new Map(),
          leaders: []
        };
        perRoom.set(l.room, e);
      }
      if (l.isName) e.name = true;
      else e.area = plainArea(l.prim.value);
      return e;
    };
    const mark = (e, under, l) => {
      const found = e.parts.get(under) ?? /* @__PURE__ */ new Set();
      found.add(l.isName ? "name" : "area");
      e.parts.set(under, found);
    };
    const labelText = (room) => (labels.find((l) => l.room === room && l.isName) ?? labels.find((l) => l.room === room)).prim.value;
    for (const l of labels) {
      for (const s of syms) {
        if (!over(l.symbol, s.shapes, s.box)) continue;
        const e = hitOn(l);
        if (!e.hits.includes(s.el)) e.hits.push(s.el);
        mark(e, s.el, l);
        for (const fl of pieceLabels.get(s.el.id) ?? []) {
          if (!over(l.symbol, [fl.text.rect], fl.text.box)) continue;
          if (!e.furnitureLabels.includes(fl)) e.furnitureLabels.push(fl);
          mark(e, fl, l);
        }
      }
      for (const ld of leaders) {
        if (ld.ledRoom === l.room || !segmentEntersRing(ld.a, ld.b, l.text.rect)) continue;
        const e = hitOn(l);
        if (!e.leaders.includes(ld.ledRoom)) e.leaders.push(ld.ledRoom);
        mark(e, ld.ledRoom, l);
      }
    }
    const fabric = [];
    for (const l of labels) {
      if (l.room.labelAt && !pointInRoomFloor(l.room.labelAt, l.room)) continue;
      const doors = swings.filter((s) => overSwing(l.ink, s)).map((s) => s.door);
      const wall = overWall(l.ink);
      const outside = leaves(l.ink, floorOf(l.room));
      if (doors.length > 0 || wall || outside) fabric.push({ l, doors, wall, outside });
    }
    if (fabricWork > MAX_ANNOTATION_WORK) ctx.skip("annotation-budget");
    else
      for (const f of fabric) {
        const e = hitOn(f.l);
        for (const d of f.doors) if (!e.doors.includes(d)) e.doors.push(d);
        e.wall ||= f.wall;
        e.outside ||= f.outside;
        if (f.l.isName) e.nameTight ||= f.wall || f.outside;
        for (const d of f.doors) mark(e, d, f.l);
        if (f.wall) mark(e, "wall", f.l);
        if (f.outside) mark(e, "floor-edge", f.l);
      }
    const perNumber = [];
    for (const nb of numbers) {
      const hits2 = [];
      const onTexts = [];
      const onLabels = [];
      for (const s of syms) {
        if (!over(nb.text, s.shapes, s.box)) continue;
        hits2.push(s.el);
        for (const fl of pieceLabels.get(s.el.id) ?? [])
          if (over(nb.text, [fl.text.rect], fl.text.box)) onTexts.push(fl);
      }
      for (const l of labels) if (over(nb.text, [l.text.rect], l.text.box)) onLabels.push(l);
      const onLeaders = leaders.filter((ld) => segmentEntersRing(ld.a, ld.b, nb.text.rect)).map((ld) => ld.ledRoom);
      const onMarks = markList.filter(
        (m) => m.strokes.some((st) => segmentEntersRing(st.a, st.b, nb.text.rect)) || m.names.some((t) => over(nb.text, [t.rect], t.box))
      ).map((m) => m.el);
      const onGround = groundTexts.filter((g) => over(nb.text, [g.text.rect], g.text.box));
      if (hits2.length + onLabels.length + onLeaders.length + onMarks.length + onGround.length > 0)
        perNumber.push({
          dm: nb.dm,
          value: wording.plain(nb.prim.value),
          drawn: nb.prim.value,
          at: nb.prim.at,
          hits: hits2,
          furnitureLabels: onTexts,
          over: onLabels,
          leaders: onLeaders,
          marks: onMarks,
          ground: onGround
        });
    }
    const spend = (n) => {
      work += n;
      if (work > MAX_ANNOTATION_WORK) spent = true;
      return !spent;
    };
    const perCallout = [];
    for (const co of callouts) {
      const onLabels = labels.filter(
        (l) => boxesMeet(co.box, l.ink.box) && strokesEnter(co.strokes, l.ink.rect, spend)
      );
      if (onLabels.length > 0) perCallout.push({ nb: co.nb, kind: co.kind, over: onLabels });
    }
    if (spent) {
      ctx.skip("annotation-budget");
      return [];
    }
    const read = readChainLines(lines, syms, markList, groundTexts);
    if (read.spent) ctx.skip("chain-line-budget");
    const perLine = read.spent ? [] : read.perLine;
    for (const [room, e] of perRoom) {
      const name = room.label || void 0;
      const both = e.name && e.area !== null;
      const subject2 = both ? `The name "${name}" and the area figure (${e.area})` : e.name ? `The name "${name}"` : name !== void 0 ? `The area figure (${e.area}) of "${name}"` : `The area figure (${e.area}) of ${ctx.nameOf(room)}`;
      const things = listOf([
        ...e.hits.map(symbolWord),
        ...e.wall ? ["a wall"] : [],
        ...e.doors.map((d) => `the swing of ${openingName(ctx, d)}`),
        ...e.leaders.map((r) => `the leader of ${ctx.nameOf(r)}`)
      ]);
      const printed = things === "" ? "" : `${both ? "are" : "is"} printed over ${things}`;
      const off = e.outside ? `${printed === "" ? "" : " and "}${both ? "run" : "runs"} out of the room` : "";
      const onlySymbols = !e.wall && e.doors.length === 0 && !e.outside && e.leaders.length === 0;
      const after = onlySymbols ? "so the label and the symbol overprint each other on the drawing." : printed === "" ? "so part of the label is drawn off its own floor." : "so the label and what is under it overprint each other on the drawing.";
      const movable = [...e.hits.map(symbolWithId), ...e.doors.map(doorWithId)];
      const byId2 = listOf(movable);
      const pinned = room.labelAt !== void 0;
      const moveOr = movable.length > 0 ? `, or move ${byId2}` : "";
      const tight = e.wall || e.outside;
      const clearPoint = `\`label "${room.label ?? "\u2026"}" at (x,y)\``;
      const about = { kind: "room-label", room: room.id, text: labelText(room) };
      const parts = (k) => partsOf(e.parts.get(k));
      const under = [
        ...e.hits.map((el) => ({ ...symbolItem(el), parts: parts(el) })),
        ...e.furnitureLabels.map((fl) => ({ ...furnitureLabelItem(fl), parts: parts(fl) })),
        ...e.wall ? [{ kind: "wall", parts: parts("wall") }] : [],
        ...e.doors.map((d) => ({ kind: "door-swing", id: d.id, parts: parts(d) })),
        ...e.outside ? [{ kind: "floor-edge", room: room.id, parts: parts("floor-edge") }] : [],
        ...e.leaders.map((r) => ({ kind: "leader", room: r.id, parts: parts(r) }))
      ];
      const warning = {
        severity: "warning",
        code: "W_ANNOTATION_OVERLAP",
        ...ctx.at(room),
        message: `${subject2} ${printed}${off}, ${after}`,
        hints: [
          pinned ? `The label of ${roomRef(ctx, room)} is pinned by ${clearPoint}: ${orList([
            "move that point to a clear part of the floor",
            ...e.nameTight ? ["shorten the name"] : [],
            ...tight ? ["widen the room"] : [],
            ...movable.length > 0 ? [`move ${byId2}`] : []
          ])}.` : name === void 0 ? tight || e.doors.length > 0 ? `${movable.length > 0 ? `Move ${byId2} clear of the figure, enlarge the room` : "Enlarge the room"}, or name it and give its label a clear point with \`label "\u2026" at (x,y)\` if the floor has one.` : `Move ${byId2} off the middle of the floor, or name the room and give its label a clear point with \`label "\u2026" at (x,y)\`.` : `The label placer did not find a clear place for the label on the floor of ${roomRef(ctx, room)}, down to its smallest lettering. ${e.nameTight ? `Shorten the name or widen the room, or give it a clear point with ${clearPoint} if the floor has one` : tight ? `Widen the room, or give the label a clear point with ${clearPoint} if the floor has one` : `Give it a clear point with ${clearPoint}`}${moveOr}.`
        ]
      };
      out.push(citeOverprint(warning, { subject: about, over: under }));
    }
    const setting = `\`dims auto ${ir.autoDims ?? "all"}\``;
    for (const nb of perNumber) {
      const kind = callOutKind(nb.dm);
      const floor = rooms.find((r) => pointInRoomBox(nb.at, roomBox(r)));
      const where = floor && nb.hits.length > 0 ? ` in ${ctx.nameOf(floor)}` : "";
      const pieces = nb.hits.map(symbolWord);
      const labelWords = nb.over.map(
        (l) => l.isName ? `the name "${l.prim.value}"` : `the area figure (${plainArea(l.prim.value)}) of ${ctx.nameOf(l.room)}`
      );
      const mixed = where !== "" && (nb.over.some((l) => l.room !== floor) || nb.marks.length + nb.ground.length > 0);
      const leaderWords = nb.leaders.map((r) => `the leader of ${ctx.nameOf(r)}`);
      const markWords = nb.marks.map((m) => `the mark of section ${m.name}`);
      const groundWords = nb.ground.map(
        (g) => g.isName ? `the name "${g.prim.value}" of the ${g.el.surface}` : `the area figure (${plainArea(g.prim.value)}) of ${groundWord(g.el)}`
      );
      const things = mixed ? listOf([`${listOf(pieces)}${where}`, ...labelWords, ...leaderWords, ...markWords, ...groundWords]) : listOf([...pieces, ...labelWords, ...leaderWords, ...markWords, ...groundWords]);
      const tail = mixed ? "" : where;
      const pinnedLabel = nb.over.find((l) => l.room.labelAt !== void 0);
      const subject2 = {
        thickness: `The wall-thickness figure ${nb.value} that ${setting} writes beside its wall`,
        radius: `The radius call-out ${nb.value} that ${setting} draws from the arc's centre`,
        diameter: `The diameter call-out ${nb.value} that ${setting} draws across the circle`,
        chain: `The figure ${nb.value} of a ${setting} chain`
      }[kind];
      const labelled = nb.over[0]?.room ?? nb.leaders[0];
      const firstMove = pinnedLabel ? `Move the \`label "${pinnedLabel.room.label}" at (x,y)\` point of ${roomRef(ctx, pinnedLabel.room)} clear of it` : nb.hits.length > 0 ? `Move ${listOf(nb.hits.map(symbolWithId))} clear of it` : labelled !== void 0 ? `Give the label of ${roomRef(ctx, labelled)} a clear point with \`label "\u2026" at (x,y)\`` : void 0;
      const markMoves = nb.marks.map(
        (m) => `lengthen section ${m.name} so that its ends, where its strokes and name are drawn, stand beyond the chains`
      );
      const grounds = [...new Set(nb.ground.map((g) => g.el))];
      const clearGround = "so that it has clear ground beside the chain for its label (the label placer moves it there when it can";
      const groundMoves = grounds.map(
        (g) => !nb.ground.some((t) => t.el === g && t.isName) ? `move or resize ${groundWord(g)} ${clearGround}; a shorter name leaves its area figure as wide)` : `shorten the name of ${groundWord(g)}, or move or resize it ${clearGround})`
      );
      const moves = [...firstMove !== void 0 ? [firstMove] : [], ...markMoves, ...groundMoves];
      const move = moves.length > 0 ? `${moves[0][0].toUpperCase()}${listOf(moves).slice(1)}` : "";
      const why = {
        thickness: "`dims auto all` letters each wall thickness once, on the longest straight wall of that thickness, at a run no crossing wall, opening, piece of furniture or stair stands on; this wall has no such run.",
        radius: "The `R` call-out is lettered halfway along the line from the arc's centre to its midpoint.",
        diameter: "The `\u03C6` call-out is lettered at the circle's centre.",
        chain: "A chain number sits outside the building's outer faces."
      }[kind];
      const anchor = pinnedLabel?.room ?? nb.hits[0] ?? nb.over[0]?.room ?? nb.leaders[0] ?? nb.marks[0] ?? nb.ground[0].el;
      const figure = {
        kind: FIGURE_KIND[kind],
        ...floor ? { room: floor.id } : {},
        text: nb.drawn
      };
      const covered = /* @__PURE__ */ new Map();
      for (const l of nb.over) {
        const found = covered.get(l.room) ?? /* @__PURE__ */ new Set();
        found.add(l.isName ? "name" : "area");
        covered.set(l.room, found);
      }
      const under = [
        ...nb.hits.map(symbolItem),
        ...nb.furnitureLabels.map(furnitureLabelItem),
        ...[...covered].map(
          ([r, found]) => ({
            kind: "room-label",
            room: r.id,
            text: labelText(r),
            parts: partsOf(found)
          })
        ),
        ...nb.leaders.map((r) => ({ kind: "leader", room: r.id })),
        // A mark by its name, the id `describe()` lists it by (its element id is an auto-id).
        ...nb.marks.map((m) => ({ kind: "section-mark", id: m.name })),
        // One entry per ground surface whose label it covers, with the texts of that label it covers.
        ...grounds.map(
          (g) => ({
            kind: "outdoor-label",
            id: g.id,
            text: g.label,
            parts: LABEL_PARTS.filter((p) => nb.ground.some((t) => t.el === g && t.isName === (p === "name")))
          })
        )
      ];
      const warning = {
        severity: "warning",
        code: "W_ANNOTATION_OVERLAP",
        ...ctx.at(anchor),
        message: `${subject2} is printed over ${things}${tail}, so the two overprint each other on the drawing.`,
        hints: [
          `${why} ${move}${kind === "thickness" ? ", or draw with `dims auto rooms` and state that thickness with a hand `dim` (`offset 0`, face to face) where it reads clear" : ""}.`
        ]
      };
      out.push(citeOverprint(warning, { subject: figure, over: under }));
    }
    for (const ln of perLine) {
      const grounds = [...new Set(ln.ground.map((g) => g.el))];
      const things = listOf([
        ...ln.hits.map(symbolWord),
        ...ln.marks.map((m) => `the mark of section ${m.name}`),
        ...ln.ground.map(
          (g) => g.isName ? `the name "${g.prim.value}" of the ${g.el.surface}` : `the area figure (${plainArea(g.prim.value)}) of ${groundWord(g.el)}`
        )
      ]);
      const moves = [
        ...ln.hits.length > 0 ? [`move ${listOf(ln.hits.map(symbolWithId))} clear of that line`] : [],
        ...ln.marks.map(
          (m) => `lengthen section ${m.name} so that its ends, where its strokes and name are drawn, stand beyond the chains`
        ),
        ...grounds.map((g) => `move or resize ${groundWord(g)} so that its label stands clear of that line`)
      ];
      const move = listOf(moves);
      const under = [
        ...ln.hits.map(symbolItem),
        ...ln.marks.map((m) => ({ kind: "section-mark", id: m.name })),
        ...grounds.map(
          (g) => ({
            kind: "outdoor-label",
            id: g.id,
            text: g.label,
            parts: LABEL_PARTS.filter((p) => ln.ground.some((t) => t.el === g && t.isName === (p === "name")))
          })
        )
      ];
      const warning = {
        severity: "warning",
        code: "W_ANNOTATION_OVERLAP",
        ...ctx.at(ln.hits[0] ?? ln.marks[0] ?? ln.ground[0].el),
        message: `The dimension line of the figure ${wording.plain(ln.nb.prim.value)} of a ${setting} chain runs through ${things}, so they overprint each other on the drawing.`,
        hints: [
          `A chain's dimension line runs outside the building's outer faces, the whole length of its span. ${move[0].toUpperCase()}${move.slice(1)}.`
        ]
      };
      out.push(citeOverprint(warning, { subject: { kind: "dim-line", text: ln.nb.prim.value }, over: under }));
    }
    for (const co of perCallout) {
      const things = listOf(
        co.over.map(
          (l) => l.isName ? `the name "${l.prim.value}"` : `the area figure (${plainArea(l.prim.value)}) of ${ctx.nameOf(l.room)}`
        )
      );
      const value = wording.plain(co.nb.prim.value);
      const subject2 = co.kind === "radius" ? `The line of the radius call-out ${value} that ${setting} draws from the arc's centre` : `The line of the diameter call-out ${value} that ${setting} draws across the circle`;
      const covered = /* @__PURE__ */ new Map();
      for (const l of co.over) {
        const found = covered.get(l.room) ?? /* @__PURE__ */ new Set();
        found.add(l.isName ? "name" : "area");
        covered.set(l.room, found);
      }
      const labelled = [...covered.keys()];
      const moves = labelled.map(
        (r) => r.labelAt !== void 0 ? `move the \`label "${r.label ?? ""}" at (x,y)\` point of ${roomRef(ctx, r)} clear of it` : `give the label of ${roomRef(ctx, r)} a clear point with \`label "\u2026" at (x,y)\``
      );
      const move = listOf(moves);
      const why = co.kind === "radius" ? "The `R` call-out's line runs from the arc's centre to the arc's midpoint." : "The `\u03C6` call-out's line runs across the circle through its centre.";
      const under = [...covered].map(
        ([r, found]) => ({
          kind: "room-label",
          room: r.id,
          text: labelText(r),
          parts: partsOf(found)
        })
      );
      const warning = {
        severity: "warning",
        code: "W_ANNOTATION_OVERLAP",
        ...ctx.at(labelled.find((r) => r.labelAt !== void 0) ?? labelled[0]),
        message: `${subject2} runs through ${things}, so they overprint each other on the drawing.`,
        hints: [`${why} ${move[0].toUpperCase()}${move.slice(1)}.`]
      };
      out.push(citeOverprint(warning, { subject: { kind: "dim-line", text: co.nb.prim.value }, over: under }));
    }
    return out;
  }
};
var titleOverflow = {
  name: "title-overflow",
  family: "annotation",
  layer: "drafting",
  stage: "drafting",
  codes: ["W_TITLE_OVERFLOW"],
  check(ctx) {
    const title = ctx.ir.title;
    const block = ctx.ir.sheetText;
    if (ctx.ir.hide?.title || !title && !block) return [];
    if (ctx.building.multiStorey && !ctx.building.lowestStorey) return [];
    const { w, fs, pad } = titleBlockMetrics(1);
    const room = w - 2 * pad;
    const holds = Math.floor(room / (fs * EM_PER_CHAR));
    const out = [];
    const overflowing = /* @__PURE__ */ new Set();
    if (title)
      for (const row of titleRows({ ...title }, void 0)) {
        if (titleValueFits(row.v)) continue;
        const outside = textWidth(row.v, fs) > w - pad;
        overflowing.add(row.k);
        out.push({
          severity: "warning",
          code: "W_TITLE_OVERFLOW",
          ...ctx.at(title),
          message: `The title block's ${row.k} value is ${row.v.length} characters, wider than its row, which holds about ${holds} at the size the value is drawn: it prints over the ${row.k} caption${outside ? " and runs out of the block's frame" : ""}.`,
          hints: [
            `Shorten "${row.v}" to ${holds} characters or fewer \u2014 the title block neither wraps nor shrinks a value \u2014 and move the rest to a \`notes "\u2026"\` line.`
          ]
        });
      }
    if (!block) return out;
    const { level, levelName, scale } = ctx.ir;
    const stamp = level !== void 0 ? { level, ...levelName !== void 0 ? { name: levelName } : {} } : void 0;
    const english = titleRows(title, scale, stamp);
    titleRows(title, scale, stamp, sheetText(block.entries)).forEach((row, i) => {
      const caption = english[i].k;
      if (row.k === caption || overflowing.has(caption)) return;
      if (titleRowFits(row.k, row.v)) return;
      out.push({
        severity: "warning",
        code: "W_TITLE_OVERFLOW",
        ...ctx.at(block),
        message: `The title block's ${caption} row is narrower than the caption \`sheet text\` writes for it and its value together: the two print over each other.`,
        hints: ["Shorten the caption or the value: the title block neither wraps nor shrinks either."]
      });
    });
    return out;
  }
};
var thicknessUnplaced = {
  name: "thickness-unplaced",
  family: "annotation",
  layer: "drafting",
  stage: "drafting",
  codes: ["W_DIM_THICKNESS_UNPLACED"],
  check(ctx) {
    const { ir } = ctx;
    if (ir.autoDims !== "walls" && ir.autoDims !== "all" || ctx.rooms.length === 0) return [];
    const drawn = drawnStorey(ctx);
    if (drawn === null) {
      ctx.skip("annotation-budget");
      return [];
    }
    const wording = sheetText(ir.sheetText?.entries);
    const setting = `\`dims auto ${ir.autoDims}\``;
    const out = [];
    for (const u of drawn.layout.unplaced) {
      const wall = drawnView(ir).walls.find((w) => w.id === u.run.wallId);
      const value = wording.plain(wording.mm(u.thickness));
      const where = wallNamed(ctx, u.run);
      const runs = u.second ? `neither ${where}, the longest straight wall of that thickness, nor the next longest has any` : `${where}, the only straight wall of that thickness, has no`;
      const named = wall?._idAuthored === true ? ` (\`${wall.id}\`)` : "";
      const under = u.labelRooms.map((id) => ctx.rooms.find((r) => r.id === id)).filter((r) => !!r);
      const labelsOf = under.length > 0 ? listOf(under.map((r) => `the label of ${ctx.nameOf(r)}`)) : "a room's label";
      const remedies = [
        ...under.map(
          (r) => r.labelAt !== void 0 ? `move the \`label "${r.label ?? ""}" at (x,y)\` point of ${roomRef(ctx, r)} clear of it` : `give the label of ${roomRef(ctx, r)} a clear point with \`label "\u2026" at (x,y)\``
        ),
        `move what stands along that wall${named}`
      ];
      const first = orList(remedies);
      out.push({
        severity: "warning",
        code: "W_DIM_THICKNESS_UNPLACED",
        ...wall ? ctx.at(wall) : {},
        message: `The wall-thickness figure ${value} that ${setting} writes is not drawn: where it would stand it is printed over ${labelsOf}, and ${runs} other place for it, on a side with floor, clear of everything drawn there (labels, tags, symbols, walls, door swings and other figures).`,
        hints: [
          `${first.charAt(0).toUpperCase()}${first.slice(1)}; or draw with \`dims auto rooms\` and state the ${value} thickness with a hand \`dim\` (\`offset 0\`, face to face) where it reads clear.`
        ]
      });
    }
    return out;
  }
};
function callOutKind(dm) {
  if (dm.offset !== 0) return "chain";
  const t = dm.text ?? "";
  if (/^\d/.test(t)) return "thickness";
  return t.startsWith("R") ? "radius" : "diameter";
}
var FIGURE_KIND = {
  thickness: "dim-thickness",
  radius: "dim-radius",
  diameter: "dim-diameter",
  chain: "dim-chain"
};
var symbolItem = (el) => ({ kind: "symbol", id: el.id });
var furnitureLabelItem = (fl) => ({
  kind: "furniture-label",
  id: fl.el.id,
  text: fl.prim.value
});
var LABEL_PARTS = ["name", "area"];
var partsOf = (found) => LABEL_PARTS.filter((p) => found?.has(p) === true);
function symbolWord(el) {
  if (el.kind === "furniture") {
    const f = el;
    const word = f.category.replace(/_/g, " ");
    return f.label !== void 0 && f.label !== "" && f.label.toLowerCase() !== word ? `the ${word} "${f.label}"` : `the ${word}`;
  }
  return el.kind === "elevator" ? "the lift" : `the ${el.kind}`;
}
var symbolWithId = (el) => idAuthored(el) ? `${symbolWord(el)} (\`${el.id}\`)` : symbolWord(el);
var groundWord = (g) => `the ${g.surface} "${g.label}"`;
var idAuthored = (el) => el._idAuthored === true;
var roomRef = (ctx, r) => idAuthored(r) ? `room \`${r.id}\`` : ctx.nameOf(r);
function wallReach(ir, walls) {
  if (walls.length === 0) return void 0;
  const bands = wallBands(ir, 0);
  for (const fill of walls) {
    for (const loop of fill) {
      for (let i = 0; i < loop.length; i++) {
        const p = loop[i];
        const q = loop[(i + 1) % loop.length];
        const x = Math.min(p.x, q.x);
        const y = Math.min(p.y, q.y);
        bands.push({ x, y, w: Math.abs(p.x - q.x), h: Math.abs(p.y - q.y) });
      }
    }
  }
  const grid = new GridIndex(meanExtent(bands));
  for (const b of bands) {
    const box = { minX: b.x, minY: b.y, maxX: b.x + b.w, maxY: b.y + b.h };
    grid.insert(box, box);
  }
  return grid;
}
var doorWithId = (d) => idAuthored(d) ? `the door (\`${d.id}\`)` : "the door";
var pointInRoomFloor = (p, room) => room.circle ? Math.hypot(p.x - room.circle.c.x, p.y - room.circle.c.y) <= room.circle.r : room.edges ? (
  // An arc-edged ring (card ARC2): its exact edges' winding, boundary inside as a ring's.
  loopWinding(room.edges, p) !== 0 || room.edges.some(
    (e) => (e.t === "arc" ? distPointToArc(p, e.arc) : distPointToSegment(p, e.a, e.b)) <= VERTEX_EPS
  )
) : room.poly ? pointInPolygon(p.x, p.y, room.poly) : pointInRoomBox(p, roomBox(room));
function listOf(words) {
  const ws = [...new Set(words)];
  return ws.length <= 1 ? ws[0] ?? "" : `${ws.slice(0, -1).join(", ")} and ${ws[ws.length - 1]}`;
}
var orList = (words) => words.length <= 1 ? words[0] ?? "" : `${words.slice(0, -1).join(", ")}, or ${words[words.length - 1]}`;

// src/analyze/occupancy.ts
var MIN_CELL_MM = 100;
var MAX_CELLS_ROOM = 25e3;
var MAX_GRID_CELLS_ROOM = 25e4;
function roomCellSizeMm(areaMm2) {
  return Math.max(MIN_CELL_MM, Math.ceil(Math.sqrt(areaMm2 / MAX_CELLS_ROOM)));
}
var TIE_MM = 1e-6;
function spanCells(v, cell, n) {
  const line = Math.round(v / cell);
  const clampI = (i) => Math.min(n - 1, Math.max(0, i));
  if (Math.abs(line * cell - v) <= TIE_MM) return [clampI(line - 1), clampI(line)];
  const f = clampI(Math.floor(v / cell));
  return [f, f];
}
function computeRoomClearances(rooms, furniture, doors, openings, _walls, tolMm) {
  const furnRects = solidFurniture(furniture).map((f) => rectOf(f));
  const connectors = [
    ...doors.map((d) => ({ at: d.at })),
    ...openings.map((o) => ({ at: o.at }))
  ];
  return rooms.map((r) => {
    const rb = roomBox(r);
    const onPerim = connectors.filter((c) => pointOnRoomEdge(c.at, rb, tolMm));
    if (onPerim.length === 0) {
      return { roomId: r.id, hasConnector: false, reachableClearAreaM2: 0, totalClearAreaM2: 0 };
    }
    const cell = roomCellSizeMm(rb.w * rb.h);
    let nx = Math.max(1, Math.floor(rb.w / cell));
    let ny = Math.max(1, Math.floor(rb.h / cell));
    if (nx * ny > MAX_GRID_CELLS_ROOM) {
      nx = Math.min(nx, MAX_GRID_CELLS_ROOM);
      ny = Math.min(ny, MAX_GRID_CELLS_ROOM);
      const s = Math.min(1, Math.sqrt(MAX_GRID_CELLS_ROOM / (nx * ny)));
      nx = Math.max(1, Math.floor(nx * s));
      ny = Math.max(1, Math.floor(ny * s));
    }
    const cellW = rb.w / nx;
    const cellH = rb.h / ny;
    const area1 = cellW * cellH / 1e6;
    const free = new Uint8Array(nx * ny).fill(1);
    if (r.poly) {
      const ring = r.poly;
      for (let iy = 0; iy < ny; iy++) {
        const cy = rb.y + (iy + 0.5) * cellH;
        for (let ix = 0; ix < nx; ix++) {
          if (!pointInPolygon(rb.x + (ix + 0.5) * cellW, cy, ring)) free[iy * nx + ix] = 0;
        }
      }
    }
    for (const fr of furnRects) {
      const ix0 = Math.max(0, Math.floor((fr.x - rb.x) / cellW) - 1);
      const ix1 = Math.min(nx - 1, Math.ceil((fr.x + fr.w - rb.x) / cellW));
      const iy0 = Math.max(0, Math.floor((fr.y - rb.y) / cellH) - 1);
      const iy1 = Math.min(ny - 1, Math.ceil((fr.y + fr.h - rb.y) / cellH));
      for (let iy = iy0; iy <= iy1; iy++) {
        const cy = rb.y + (iy + 0.5) * cellH;
        for (let ix = ix0; ix <= ix1; ix++) {
          const k = iy * nx + ix;
          if (free[k] && pointInRect(rb.x + (ix + 0.5) * cellW, cy, fr)) free[k] = 0;
        }
      }
    }
    let totalFree = 0;
    for (let k = 0; k < free.length; k++) if (free[k]) totalFree++;
    const seen = new Uint8Array(nx * ny);
    const queue = [];
    const seed = (k) => {
      if (!seen[k]) {
        seen[k] = 1;
        queue.push(k);
      }
    };
    for (const c of onPerim) {
      const [ixLo, ixHi] = spanCells(c.at.x - rb.x, cellW, nx);
      const [iyLo, iyHi] = spanCells(c.at.y - rb.y, cellH, ny);
      if (r.poly) {
        let bestD = Infinity;
        const dist = (k) => Math.hypot(rb.x + (k % nx + 0.5) * cellW - c.at.x, rb.y + (Math.floor(k / nx) + 0.5) * cellH - c.at.y);
        for (let k = 0; k < free.length; k++) if (free[k]) bestD = Math.min(bestD, dist(k));
        const reach = Math.hypot(cellW, cellH) + tolMm;
        if (bestD <= reach) {
          for (let k = 0; k < free.length; k++) if (free[k] && dist(k) <= bestD + TIE_MM) seed(k);
        }
        continue;
      }
      const dx = Math.abs(c.at.x - rb.x) <= tolMm ? 1 : Math.abs(c.at.x - (rb.x + rb.w)) <= tolMm ? -1 : 0;
      const dy = Math.abs(c.at.y - rb.y) <= tolMm ? 1 : Math.abs(c.at.y - (rb.y + rb.h)) <= tolMm ? -1 : 0;
      for (let ix = ixLo; ix <= ixHi; ix++) {
        for (let iy = iyLo; iy <= iyHi; iy++) {
          for (let step = 0; step < nx + ny; step++) {
            const sx = Math.min(nx - 1, Math.max(0, ix + dx * step));
            const sy = Math.min(ny - 1, Math.max(0, iy + dy * step));
            const k = sy * nx + sx;
            if (free[k]) {
              seed(k);
              break;
            }
            if ((dx === 0 || sx === (dx > 0 ? nx - 1 : 0)) && (dy === 0 || sy === (dy > 0 ? ny - 1 : 0))) break;
          }
        }
      }
    }
    let reached2 = queue.length;
    const nb4 = new Int32Array(4);
    for (let h = 0; h < queue.length; h++) {
      for (let i = 0, m = neighbours4(queue[h], nx, ny, nb4); i < m; i++) {
        const nb = nb4[i];
        if (free[nb] && !seen[nb]) {
          seen[nb] = 1;
          queue.push(nb);
          reached2++;
        }
      }
    }
    return {
      roomId: r.id,
      hasConnector: true,
      reachableClearAreaM2: Math.round(reached2 * area1 * 100) / 100,
      totalClearAreaM2: Math.round(totalFree * area1 * 100) / 100
    };
  });
}

// src/lint/rules/circulation.ts
var roomNoClearPath = {
  name: "room-no-clear-path",
  family: "circulation",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_ROOM_NO_CLEAR_PATH"],
  check({ rooms, furniture, doors, openings, ir, rules, nameOf, at }) {
    const out = [];
    for (const rc of computeRoomClearances(rooms, furniture, doors, openings, ir.walls, rules.tolMm)) {
      if (rc.hasConnector && rc.reachableClearAreaM2 < rules.minClearAreaM2 && rc.totalClearAreaM2 >= rules.minClearAreaM2) {
        const r = rooms.find((x) => x.id === rc.roomId);
        out.push(
          cite(rules, "minClearAreaM2", {
            severity: "warning",
            code: "W_ROOM_NO_CLEAR_PATH",
            ...at(r),
            message: `${capFirst(nameOf(r, "room"))} can't be entered \u2014 furniture and door swings seal off the floor by its door (only ${rc.reachableClearAreaM2} m\xB2 reachable).`,
            hints: ["Move or shrink the pieces nearest the door so there's a continuous walkable path into the room."]
          })
        );
      }
    }
    return out;
  }
};

// src/lint/hob-landing.ts
var isLandingCounter = (category) => canonicalFixture(category) === "counter";
var ABUT_EPS_MM = VERTEX_EPS;
function hobLandings(src, f, counters, depth) {
  const rect = { x: f.at.x, y: f.at.y, w: f.size.w, h: f.size.h };
  const walls = wcWorld([], src);
  const one = (s) => {
    const alongX = s.u.x !== 0;
    const sign = alongX ? s.u.x : s.u.y;
    const spans = [];
    for (const c of counters) {
      if (c === f) continue;
      const l0 = alongX ? c.at.y : c.at.x;
      const l1 = l0 + (alongX ? c.size.h : c.size.w);
      if (Math.min(l1, s.hi) - Math.max(l0, s.lo) <= 0) continue;
      const n0 = alongX ? c.at.x : c.at.y;
      const n1 = n0 + (alongX ? c.size.w : c.size.h);
      const s0 = (n0 - s.face) * sign;
      const s1 = (n1 - s.face) * sign;
      spans.push(s0 <= s1 ? [s0, s1] : [s1, s0]);
    }
    spans.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    let landing = 0;
    let next = null;
    for (const [s0, s1] of spans) {
      if (s0 > landing + ABUT_EPS_MM) {
        next = s0;
        break;
      }
      if (s1 > landing) landing = s1;
    }
    const m = measureStrip(s, walls, f);
    return { landing, wall: m.by === null ? null : m.measured, strip: s, next };
  };
  const [a, b] = clearStrips(rect, f.rotate, "sides", depth);
  return [one(a), one(b)];
}

// src/lint/wc-front-zone.ts
var WC_FRONT_ZONE_MM = Object.freeze({ depth: 1100, half: 350 });
var WC_ZONE_ALLOWED = /* @__PURE__ */ new Set(["basin", "shower"]);
var allowedInWcZone = (category) => category === "sink" || WC_ZONE_ALLOWED.has(canonicalFixture(category) ?? category);
function wcFrontZone(rect, turn, depth, half) {
  const front = clearStrips(rect, turn, "front", depth)[0];
  const mid = (front.lo + front.hi) / 2;
  return { ...front, lo: mid - half, hi: mid + half };
}
function wcFrontIntruder(zone, pieces, walls, self) {
  const wall = measureStrip(zone, { ...walls, furniture: [], swings: [] }, self);
  let near = null;
  for (const p of pieces) {
    if (p === self || cutPlaneLayer(p.category) !== "body" || allowedInWcZone(p.category)) continue;
    const at = polygonStandoff(zone, rectRing({ x: p.at.x, y: p.at.y, w: p.size.w, h: p.size.h }));
    if (at === null || at >= wall.measured) continue;
    if (near === null || at < near.at) near = { at, piece: p };
  }
  return near;
}
function wcZoneClear(piece, others, walls) {
  const { depth, half } = WC_FRONT_ZONE_MM;
  const zoneOf = (f) => wcFrontZone(rectOf(f), f.rotate, depth, half);
  if (isWc(piece.category)) return wcFrontIntruder(zoneOf(piece), others, walls, piece) === null;
  return others.every((f) => !isWc(f.category) || wcFrontIntruder(zoneOf(f), [piece], walls, f) === null);
}

// src/lint/fixture-paste.ts
var EDGE_ANCHORS = {
  top: ["top", "top-left", "top-right"],
  bottom: ["bottom", "bottom-left", "bottom-right"],
  left: ["left", "top-left", "bottom-left"],
  right: ["right", "top-right", "bottom-right"]
};
function placementClear(ctx, fr, category, rotate, self) {
  if (ctx.wallSegs.some((s) => wallIntrusionDepth(fr, s, ctx.wallOpenings) > WALL_COLLISION_SLACK_MM)) return false;
  const others = ctx.furniture.filter((f) => f !== self);
  if (others.some((f) => rectsOverlap(fr, rectOf(f)))) return false;
  for (const d of ctx.doors) {
    if (doorLeaves(d).some((s) => sectorIntersectsRect(s, fr, ctx.rules.swingClearanceMm))) return false;
    const landing = doorLandingRect(d, ctx.rules.doorwayLandingMm);
    if (landing && rectsOverlap(landing, fr)) return false;
  }
  for (const o of ctx.openings) {
    const landing = doorLandingRect(o, ctx.rules.doorwayLandingMm);
    if (landing && rectsOverlap(landing, fr)) return false;
  }
  const clearance = frontClearanceMm(category);
  if (clearance > 0) {
    const front = frontClearanceRect({ at: { x: fr.x, y: fr.y }, size: { w: fr.w, h: fr.h }, rotate }, clearance);
    if (others.some((f) => !requiresWall(f.category) && rectsOverlap(front, rectOf(f)))) return false;
  }
  if (!requiresWall(category)) {
    for (const f of others) {
      const c = frontClearanceMm(f.category);
      if (c > 0 && rectsOverlap(frontClearanceRect(f, c), fr)) return false;
    }
  }
  return clearancesClear(ctx, fr, category, rotate, self);
}
function pasteFixture(ctx, room, category, along, depth, zone = false) {
  const g = ctx.ir.grid;
  const snap = (v) => g > 0 ? Math.round(v / g) * g : v;
  const A = snap(along);
  const D = snap(depth);
  if (A <= 0 || D <= 0) return { failure: "grid" };
  const sizeOn = (edge) => edge === "top" || edge === "bottom" ? { w: A, h: D } : { w: D, h: A };
  const printed = (edge) => edge === "top" || edge === "bottom" ? `${fmt2(along)}x${fmt2(depth)}` : `${fmt2(depth)}x${fmt2(along)}`;
  const face = (rect, edge) => innerFaceOfRoomEdge(rect, edge, ctx.ir.walls, FIXTURE_WALL_TOL_MM, ctx.wallSegs);
  const box = ctx.roomRects.get(room.id);
  const fits = (fr, edge) => box !== void 0 && rectInRoomBox(fr, box) && backingWallForRoomEdge(fr, edge, ctx.ir.walls, ctx.rules.fixtureWallTolMm, ctx.wallSegs) !== null && placementClear(ctx, fr, category, rotateForBackEdge(edge)) && (!zone || zoneClearIn(ctx, room, fr, category, rotateForBackEdge(edge)));
  let walled = false;
  let offGrid = false;
  if (!room.poly && room._unplaced !== true) {
    const rect = { x: room.at.x, y: room.at.y, w: room.size.w, h: room.size.h };
    for (const edge of ["top", "bottom", "left", "right"]) {
      if (face(rect, edge) === null) continue;
      walled = true;
      const { w, h } = sizeOn(edge);
      for (const a of EDGE_ANCHORS[edge]) {
        const backedBy = (shape) => ANCHOR_BACK_EDGES[a].filter((e) => shape.includes(e) && face(rect, e) !== null);
        const backed = backedBy(backCandidateEdges({ w, h }, { along, depth }));
        if (backed.length !== 1 || backed[0] !== edge) continue;
        const derived = backedBy(backCandidateEdges({ w, h }, defaultFootprint(category)));
        const turn = derived.length === 1 && derived[0] === edge || derived.length !== 1 && rotateForBackEdge(edge) === 0 ? "" : ` rotate ${rotateForBackEdge(edge)}`;
        const f = (e) => ANCHOR_BACK_EDGES[a].includes(e) ? face(rect, e) : null;
        const x = a === "top-left" || a === "left" || a === "bottom-left" ? f("left") ?? rect.x : a === "top-right" || a === "right" || a === "bottom-right" ? (f("right") ?? rect.x + rect.w) - w : rect.x + rect.w / 2 - w / 2;
        const y = a === "top-left" || a === "top" || a === "top-right" ? f("top") ?? rect.y : a === "bottom-left" || a === "bottom" || a === "bottom-right" ? (f("bottom") ?? rect.y + rect.h) - h : rect.y + rect.h / 2 - h / 2;
        if (fits({ x, y, w, h }, edge))
          return {
            stmt: `furniture ${category} in ${room.id} anchor ${a} flush size ${printed(edge)}${turn}`,
            rect: { x, y, w, h },
            rotate: rotateForBackEdge(edge)
          };
      }
    }
    return { failure: walled ? "no-room" : "no-wall" };
  }
  const ring = roomRing(room);
  const onGrid = (v, mode) => g > 0 ? (mode === "near" ? Math.round(v / g) : mode === "up" ? Math.ceil(v / g) : Math.floor(v / g)) * g : v;
  for (let i = 0; i < ring.length; i++) {
    const p = ring[i];
    const q = ring[(i + 1) % ring.length];
    const horizontal = p.y === q.y && p.x !== q.x;
    if (!horizontal && !(p.x === q.x && p.y !== q.y)) continue;
    const lo = horizontal ? Math.min(p.x, q.x) : Math.min(p.y, q.y);
    const hi = horizontal ? Math.max(p.x, q.x) : Math.max(p.y, q.y);
    const line = horizontal ? p.y : p.x;
    const mid = (lo + hi) / 2;
    const inward = horizontal ? pointInPolygon(mid, line + 1, ring) ? 1 : -1 : pointInPolygon(line + 1, mid, ring) ? 1 : -1;
    const edge = horizontal ? inward > 0 ? "top" : "bottom" : inward > 0 ? "left" : "right";
    const strip = horizontal ? { x: lo, y: inward > 0 ? line : line - 1, w: hi - lo, h: 1 } : { x: inward > 0 ? line : line - 1, y: lo, w: 1, h: hi - lo };
    const fc = face(strip, edge);
    if (fc === null) continue;
    walled = true;
    const { w, h } = sizeOn(edge);
    const span = horizontal ? w : h;
    if (hi - lo < span) continue;
    const back = inward > 0 ? fc : fc - (horizontal ? h : w);
    for (const c of [mid, lo + (hi - lo) / 4, hi - (hi - lo) / 4]) {
      const start = onGrid(c - span / 2, "near");
      for (const mode of ["near", inward > 0 ? "up" : "down"]) {
        const b = onGrid(back, mode);
        const fr = horizontal ? { x: start, y: b, w, h } : { x: b, y: start, w, h };
        const rot = rotateForBackEdge(edge);
        if (fits(fr, edge))
          return {
            stmt: `furniture ${category} at (${fmt2(fr.x)},${fmt2(fr.y)}) size ${printed(edge)}${rot === 0 ? "" : ` rotate ${rot}`} in ${room.id}`,
            rect: fr,
            rotate: rot
          };
      }
      const exact = horizontal ? { x: c - span / 2, y: back, w, h } : { x: back, y: c - span / 2, w, h };
      if (g > 0 && fits(exact, edge)) offGrid = true;
    }
  }
  return { failure: offGrid ? "grid-offset" : walled ? "no-room" : "no-wall" };
}
function zoneClearIn(ctx, room, fr, category, rotate) {
  const piece = { category, at: { x: fr.x, y: fr.y }, size: { w: fr.w, h: fr.h }, rotate, room: room.id };
  const mine = ctx.furniture.filter((f) => roomOf(f, ctx)?.id === room.id);
  return wcZoneClear(piece, mine, wcWorld([], ctx));
}
var runRoom = (room) => !room.poly && !room.circle && room._unplaced !== true;
function pasteLandingRun(ctx, room, hob, landings) {
  if (!runRoom(room)) return null;
  const g = ctx.ir.grid;
  const snap = (v) => g > 0 ? Math.round(v / g) * g : v;
  const rect = { x: room.at.x, y: room.at.y, w: room.size.w, h: room.size.h };
  const box = ctx.roomRects.get(room.id);
  if (box === void 0) return null;
  const face = (edge) => innerFaceOfRoomEdge(rect, edge, ctx.ir.walls, FIXTURE_WALL_TOL_MM, ctx.wallSegs);
  const H = { ...hob, A: snap(hob.along), D: snap(hob.depth) };
  if (H.A <= 0 || H.D <= 0) return null;
  for (const edge of ["top", "bottom", "left", "right"]) {
    if (face(edge) === null) continue;
    const horizontal = edge === "top" || edge === "bottom";
    const lo = horizontal ? rect.x : rect.y;
    const loFace = face(horizontal ? "left" : "top") ?? lo;
    const hiFace = face(horizontal ? "right" : "bottom") ?? lo + (horizontal ? rect.w : rect.h);
    const rotate = rotateForBackEdge(edge);
    for (const land of landings) {
      const L = { ...land, A: snap(land.along), D: snap(land.depth) };
      if (L.A <= 0 || L.D <= 0) continue;
      const len = 2 * L.A + H.A;
      for (const start of [loFace, hiFace - len, (loFace + hiFace) / 2 - len / 2]) {
        let here = ctx;
        const stmts = [];
        const rects = [];
        const pieces = [];
        let s = start;
        for (const p of [L, H, L]) {
          const back = againstEdgeBack(ctx, rect, edge, s, s + p.A);
          if (back === null) break;
          const near = edge === "top" || edge === "left" ? back : back - p.D;
          const fr = horizontal ? { x: s, y: near, w: p.A, h: p.D } : { x: near, y: s, w: p.D, h: p.A };
          if (!rectInRoomBox(fr, box) || backingWallForRoomEdge(fr, edge, ctx.ir.walls, ctx.rules.fixtureWallTolMm, ctx.wallSegs) === null || !placementClear(here, fr, p.word, rotate))
            break;
          stmts.push(
            `furniture ${p.word} against ${room.id}.${edge} offset ${fmt2(s + p.A / 2 - lo)} size ${fmt2(p.along)}x${fmt2(p.depth)}`
          );
          rects.push({ ...fr, rotate });
          const piece = {
            kind: "furniture",
            id: `hint-run-${pieces.length + 1}`,
            category: p.word,
            at: { x: fr.x, y: fr.y },
            size: { w: fr.w, h: fr.h },
            rotate,
            room: room.id
          };
          pieces.push(piece);
          here = { ...here, furniture: [...here.furniture, piece] };
          s += p.A;
        }
        if (pieces.length === 3) return { stmts, rects, pieces };
      }
    }
  }
  return null;
}
function pasteLandingCounters(ctx, room, hob, needs) {
  if (!runRoom(room) || room._idAuthored !== true || room._instance !== void 0) return null;
  const box = ctx.roomRects.get(room.id);
  if (box === void 0) return null;
  const g = ctx.ir.grid;
  const rect = { x: room.at.x, y: room.at.y, w: room.size.w, h: room.size.h };
  const edge = backEdgeOfDeg(hob.rotate);
  const horizontal = edge === "top" || edge === "bottom";
  const lo = horizontal ? rect.x : rect.y;
  const depth = horizontal ? hob.size.h : hob.size.w;
  const rotate = rotateForBackEdge(edge);
  let here = ctx;
  const stmts = [];
  const pieces = [];
  for (const { strip, landing, next, need } of needs) {
    const short = need - landing;
    if (short <= 0) continue;
    const gap = next !== null && next < need ? next - landing : null;
    if (gap !== null && g > 0 && Math.abs(gap / g - Math.round(gap / g)) > 1e-9) return null;
    const len = gap ?? (g > 0 ? Math.ceil(short / g) * g : short);
    const sign = strip.u.x !== 0 ? strip.u.x : strip.u.y;
    const start = strip.face + sign * landing;
    const s0 = Math.min(start, start + sign * len);
    const s1 = Math.max(start, start + sign * len);
    const back = againstEdgeBack(ctx, rect, edge, s0, s1);
    if (back === null) return null;
    const n0 = edge === "top" || edge === "left" ? back : back - depth;
    const fr = horizontal ? { x: s0, y: n0, w: len, h: depth } : { x: n0, y: s0, w: depth, h: len };
    if (!rectInRoomBox(fr, box) || backingWallForRoomEdge(fr, edge, ctx.ir.walls, ctx.rules.fixtureWallTolMm, ctx.wallSegs) === null || !placementClear(here, fr, "counter", rotate))
      return null;
    stmts.push(
      `furniture counter against ${room.id}.${edge} offset ${fmt2((s0 + s1) / 2 - lo)} size ${fmt2(len)}x${fmt2(depth)}`
    );
    const piece = {
      kind: "furniture",
      id: `hint-landing-${pieces.length + 1}`,
      category: "counter",
      at: { x: fr.x, y: fr.y },
      size: { w: fr.w, h: fr.h },
      rotate,
      room: room.id
    };
    pieces.push(piece);
    here = { ...here, furniture: [...here.furniture, piece] };
  }
  return stmts.length > 0 ? { stmts, pieces } : null;
}
function againstEdgeBack(ctx, rect, edge, s0, s1) {
  const horizontal = edge === "top" || edge === "bottom";
  const c = edge === "top" ? rect.y : edge === "bottom" ? rect.y + rect.h : edge === "left" ? rect.x : rect.x + rect.w;
  const runs = [];
  let t = null;
  for (const w of ctx.ir.walls)
    for (const seg of segmentsOfWall(w)) {
      if (seg.arc) continue;
      if (horizontal ? seg.a.y !== seg.b.y : seg.a.x !== seg.b.x) continue;
      const line = horizontal ? seg.a.y : seg.a.x;
      if (Math.abs(line - c) > FIXTURE_WALL_TOL_MM) continue;
      const a = horizontal ? Math.min(seg.a.x, seg.b.x) : Math.min(seg.a.y, seg.b.y);
      const b = horizontal ? Math.max(seg.a.x, seg.b.x) : Math.max(seg.a.y, seg.b.y);
      if (Math.min(b, s1) - Math.max(a, s0) <= 0) continue;
      if (line !== c || w.status === "demolish" || w._derived?.open !== void 0) return null;
      if (t !== null && seg.thickness !== t) return null;
      t = seg.thickness;
      runs.push([a, b]);
    }
  if (t === null) return null;
  runs.sort((p, q) => p[0] - q[0]);
  let reach = s0;
  for (const [a, b] of runs) {
    if (a > reach) break;
    reach = Math.max(reach, b);
  }
  if (reach < s1) return null;
  return edge === "top" || edge === "left" ? c + t / 2 : c - t / 2;
}

// src/lint/rules/clearances.ts
function subject(f, name, ctx) {
  const room = roomOf(f, ctx);
  if (room?.label !== void 0) return `The ${name} in ${room.label}`;
  return `${/^[aeiou]/i.test(name) ? "An" : "A"} ${name}`;
}
var wcName = (f) => f.label ?? (f.category === "toilet" ? "toilet" : "WC");
function obstaclePhrase(o, ctx) {
  switch (o.kind) {
    case "furniture":
      return { prose: `the ${o.piece.label ?? o.piece.category}`, hint: `"${o.piece.id}"` };
    case "wall":
      return {
        prose: `${/^[aeiou]/i.test(o.seg.category) ? "an" : "a"} ${o.seg.category} wall`,
        hint: wallRef(ctx.ir.walls, o.seg)
      };
    case "swing":
      return { prose: "a door's swing", hint: `the swing of door "${o.door.id}"` };
  }
}
var wcSideClearance = {
  name: "wc-side-clearance",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_WC_SIDE_CLEARANCE"],
  check(ctx) {
    const need = ctx.rules.wcSideClearanceMm;
    if (need === null) return [];
    const wcs = ctx.furniture.filter((f) => isWc(f.category));
    if (wcs.length === 0) return [];
    const world = wcWorld(ctx.furniture, ctx);
    const out = [];
    for (const f of wcs) {
      const m = measureWcSides(rectOf(f), f.rotate, need, world, f);
      if (m === null) continue;
      if (curvedNear(ctx.wallSegs, [m.sides[0].strip, m.sides[1].strip])) {
        ctx.skip("curved-wc-wall");
        continue;
      }
      const short = m.sides.filter((s) => isShort(s, m.depth));
      if (short.length === 0) continue;
      const near = short.reduce((a, b) => b.m.measured < a.m.measured ? b : a);
      const by = near.m.by;
      const o = obstaclePhrase(by, ctx);
      const d = deficitMm(need, m.half + near.m.measured);
      out.push(
        cite(ctx.rules, "wcSideClearanceMm", {
          severity: "warning",
          code: "W_WC_SIDE_CLEARANCE",
          ...ctx.at(f),
          message: `${subject(f, wcName(f), ctx)} has its centreline ${d.available} mm from ${o.prose} beside it; a WC needs ${d.required} mm to each side (${d.short} mm short).`,
          hints: [wcHint(f, m, near, need, world, ctx, o.hint, by.kind === "furniture")]
        })
      );
    }
    return out;
  }
};
var ACCESSIBLE_RE = /\b(?:accessible|wheelchair|disabled)\b/gi;
var NEGATED_RE = /\b(?:non|not)[\s-]*$/i;
function labelSaysAccessible(label) {
  if (label === void 0) return false;
  for (const m of label.matchAll(ACCESSIBLE_RE)) if (!NEGATED_RE.test(label.slice(0, m.index))) return true;
  return false;
}
var SIDE_WALL_REACH_MM = 1e4;
var accessibleWcSideWall = {
  name: "accessible-wc-side-wall",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_ACCESSIBLE_WC_SIDE_WALL"],
  check(ctx) {
    const max = ctx.rules.wcAccessibleSideWallMaxMm;
    if (max === null) return [];
    const wcs = ctx.furniture.filter((f) => isWc(f.category) && labelSaysAccessible(roomOf(f, ctx)?.label));
    if (wcs.length === 0) return [];
    const world = wcWorld([], ctx);
    const out = [];
    for (const f of wcs) {
      const m = measureWcSides(rectOf(f), f.rotate, max, world, f);
      if (m === null) {
        ctx.skip("wide-wc-pan");
        continue;
      }
      if (curvedNear(ctx.wallSegs, [m.sides[0].strip, m.sides[1].strip])) {
        ctx.skip("curved-wc-wall");
        continue;
      }
      let far = null;
      for (const side of m.sides) {
        const r = measureStrip({ ...side.strip, depth: SIDE_WALL_REACH_MM }, world, f);
        if (r.by !== null && (far === null || r.measured < far.measured)) far = { measured: r.measured, by: r.by };
      }
      if (far !== null && m.half + far.measured <= max + VERTEX_EPS) continue;
      const name = subject(f, wcName(f), ctx);
      const figure = `the ruleset's \`wcAccessibleSideWallMaxMm\` is ${mm(max)} mm, centreline to a side wall's face`;
      if (far === null) {
        out.push(
          cite(ctx.rules, "wcAccessibleSideWallMaxMm", {
            severity: "warning",
            code: "W_ACCESSIBLE_WC_SIDE_WALL",
            ...ctx.at(f),
            message: `${name} has no side wall within ${mm(SIDE_WALL_REACH_MM)} mm of its centreline; an accessible WC needs one within ${mm(max)} mm, for a grab rail and a side transfer.`,
            hints: [
              `"${f.id}" has no wall beside it (${figure}): move it into a corner, its centreline ${mm(max)} mm or less from the side wall.`
            ]
          })
        );
        continue;
      }
      const at = Math.ceil(m.half + far.measured - VERTEX_EPS);
      const wall = obstaclePhrase(far.by, ctx);
      out.push(
        cite(ctx.rules, "wcAccessibleSideWallMaxMm", {
          severity: "warning",
          code: "W_ACCESSIBLE_WC_SIDE_WALL",
          ...ctx.at(f),
          message: `${name} has its centreline ${mm(at)} mm from the nearer side wall; an accessible WC needs one within ${mm(max)} mm, for a grab rail and a side transfer (${mm(at - max)} mm too far).`,
          hints: [
            `"${f.id}"'s centreline is ${mm(at)} mm from ${wall.hint} (${figure}): slide it at least ${mm(at - max)} mm along its back wall toward ${wall.hint}, its centreline no nearer that wall than \`wcSideClearanceMm\`.`
          ]
        })
      );
    }
    return out;
  }
};
function wcHint(f, m, near, need, world, ctx, obstacle, movable) {
  const d = deficitMm(need, m.half + near.m.measured);
  const shift = m.depth - near.m.measured;
  const farSide = m.sides[0] === near ? m.sides[1] : m.sides[0];
  const reach = m.depth + shift;
  const far = measureStrip({ ...farSide.strip, depth: reach }, world, f);
  const figure = `the ruleset's \`wcSideClearanceMm\` is ${d.required} mm, centreline to a side wall or fixture`;
  const orMove = movable ? `; or move ${obstacle}` : "";
  if (far.measured >= reach)
    return `"${f.id}"'s centreline is ${d.available} mm from ${obstacle} (${figure}): slide it ${d.short} mm along its back wall, away from ${obstacle}, and its other side still keeps ${d.required} mm${orMove}.`;
  const width = 2 * m.half + near.m.measured + far.measured;
  const other = far.by !== null ? obstaclePhrase(far.by, ctx).hint : "its other side";
  return `"${f.id}"'s centreline is ${d.available} mm from ${obstacle} (${figure}), and the space across it, from ${obstacle} to ${other}, is ${mm(width)} mm, under the ${mm(2 * need)} mm a WC needs: move it to a wider run${movable ? `, or move ${obstacle}` : ""}.`;
}
var furnitureOverWindow = {
  name: "furniture-over-window",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_FURNITURE_OVER_WINDOW"],
  check(ctx) {
    const floorLength = ctx.windows.some(isFloorLength);
    const pieces = ctx.furniture.filter((f) => isTallUnit(f.category) || floorLength && isLowUnit(f.category));
    if (pieces.length === 0 || ctx.windows.length === 0) return [];
    const bands = windowBands(ctx.windows, () => ctx.skip("curved-window-host"));
    const tol = ctx.rules.fixtureWallTolMm;
    const out = [];
    for (const f of pieces) {
      const tall = isTallUnit(f.category);
      let slideOwed = true;
      for (const band2 of bands) {
        const { w } = band2;
        if (!tall && !isFloorLength(w)) continue;
        const cover = (tall ? windowCover : lowUnitCover)(band2, rectOf(f), tol);
        if (cover === null) continue;
        const name = f.label ?? f.category;
        if (!tall) {
          const slide = slideOwed ? lowUnitSlide(f, band2, cover, ctx) : null;
          slideOwed = false;
          out.push({
            severity: "warning",
            code: "W_FURNITURE_OVER_WINDOW",
            ...ctx.at(f),
            message: `${subject(f, name, ctx)} stands against ${mm(cover.covered)} mm of a ${mm(w.width)} mm floor-length window, so the glass is not clear to the floor there.`,
            hints: [
              `${capFirst(pieceRef(f, ctx))} stands against ${mm(cover.covered)} mm of ${w._idAuthored === true ? `window "${w.id}"` : `the ${mm(w.width)} mm window`} on ${wallRef(ctx.ir.walls, w.host)}: ${slide ?? "stand it away from the glass"}, or raise the window's \`sill\` above it, or move the window.`
            ]
          });
          continue;
        }
        const toStart = cover.hi + w.width / 2;
        const toEnd = w.width / 2 - cover.lo;
        out.push({
          severity: "warning",
          code: "W_FURNITURE_OVER_WINDOW",
          ...ctx.at(f),
          message: `${subject(f, name, ctx)} stands in front of ${mm(cover.covered)} mm of a ${mm(w.width)} mm window: a tall unit against the glass blocks its light and view.`,
          hints: [
            `"${f.id}" covers ${mm(cover.covered)} mm of window "${w.id}" on ${wallRef(ctx.ir.walls, w.host)}: slide it ${mm(Math.min(toStart, toEnd))} mm along the wall past the window's ${toStart <= toEnd ? "start" : "end"} (its end nearer the wall's ${toStart <= toEnd ? "first" : "last"} point), or move the window${isFloorLength(w) ? "" : `, or stand a unit no higher than the sill (${mm(w.sill)} mm) there instead`}.`
          ]
        });
      }
    }
    return out;
  }
};
function lowUnitSlide(f, band2, cover, ctx) {
  const { w, d } = band2;
  const fr = rectOf(f);
  const room = roomOf(f, ctx);
  const box = room === null ? void 0 : ctx.roomRects.get(room.id);
  const clear = (shift) => {
    const moved = { x: fr.x + d.x * shift, y: fr.y + d.y * shift, w: fr.w, h: fr.h };
    return (box === void 0 || rectInRoomBox(moved, box)) && placementClear(ctx, moved, f.category, f.rotate ?? 0, f);
  };
  const toStart = Math.ceil(cover.hi + w.width / 2);
  const toEnd = Math.ceil(w.width / 2 - cover.lo);
  const start = `slide it ${mm(toStart)} mm along the wall past the window's start (its end nearer the wall's first point)`;
  const end = `slide it ${mm(toEnd)} mm along the wall past the window's end (its end nearer the wall's last point)`;
  const ways = [
    [-toStart, start],
    [toEnd, end]
  ];
  if (toEnd < toStart) ways.reverse();
  return ways.find(([shift]) => clear(shift))?.[1] ?? null;
}
var hobUnderWindow = {
  name: "hob-under-window",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_HOB_UNDER_WINDOW"],
  check(ctx) {
    const hobs = ctx.furniture.filter(cooksOn);
    if (hobs.length === 0 || ctx.windows.length === 0) return [];
    const bands = windowBands(ctx.windows, () => ctx.skip("curved-window-host"));
    const tol = ctx.rules.fixtureWallTolMm;
    const out = [];
    for (const f of hobs) {
      for (const band2 of bands) {
        const cover = pieceHobCover(band2, f, tol);
        if (cover === null) continue;
        const { w } = band2;
        const toStart = cover.hi + w.width / 2;
        const toEnd = w.width / 2 - cover.lo;
        const name = hobName(f);
        out.push({
          severity: "warning",
          code: "W_HOB_UNDER_WINDOW",
          ...ctx.at(f),
          message: `${subject(f, name, ctx)} stands under ${mm(cover.covered)} mm of a ${mm(w.width)} mm window: a cooking surface under a window puts its curtain or blind over the flames, and the reach to open it across the burners.`,
          hints: [
            `${capFirst(pieceRef(f, ctx))} stands under ${mm(cover.covered)} mm of ${w._idAuthored === true ? `window "${w.id}"` : `the ${mm(w.width)} mm window`} on ${wallRef(ctx.ir.walls, w.host)}: slide it ${mm(Math.min(toStart, toEnd))} mm along the wall past the window's ${toStart <= toEnd ? "start" : "end"} (its end nearer the wall's ${toStart <= toEnd ? "first" : "last"} point) and stand the sink or a worktop under the window, or move the window.`
          ]
        });
      }
    }
    return out;
  }
};
var hobFridgeGap = {
  name: "hob-fridge-gap",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_HOB_FRIDGE_GAP"],
  check(ctx) {
    const need = ctx.rules.hobLandingMm;
    if (need === null) return [];
    const hobs = ctx.furniture.filter(cooksOn);
    if (hobs.length === 0) return [];
    const tall = ctx.furniture.filter((f) => isTallUnit(f.category));
    if (tall.length === 0) return [];
    const out = [];
    for (const f of hobs) {
      const near = hobSideGap(ctx, f, tall, need);
      if (near === null) continue;
      const by = near.piece;
      const d = deficitMm(need, near.gap);
      const byName = by.label ?? by.category;
      out.push(
        cite(ctx.rules, "hobLandingMm", {
          severity: "warning",
          code: "W_HOB_FRIDGE_GAP",
          ...ctx.at(f),
          message: `${subject(f, hobName(f), ctx)} stands ${d.available} mm from the ${byName} beside it; a cooking surface needs ${d.required} mm of worktop on each side before a tall unit (${d.short} mm short).`,
          hints: [
            `${capFirst(pieceRef(f, ctx))} is ${d.available} mm from ${pieceRef(by, ctx)} (the ruleset's \`hobLandingMm\` is ${d.required} mm): move one of them ${d.short} mm further along the run and put a worktop in the gap, or stand the ${byName} at the far end of the run.`
          ]
        })
      );
    }
    return out;
  }
};
var hobNoLanding = {
  name: "hob-no-landing",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_HOB_NO_LANDING"],
  // A quoted defining set that stands a hob with no worktop beside it raises this code: the set
  // is re-linted against it, and the landed set quoted in its place (`withClearances`).
  readsFurniture: true,
  check(ctx) {
    const lesser = ctx.rules.hobLandingMm;
    const greater = ctx.rules.hobLandingLongMm;
    if (lesser === null && greater === null) return [];
    const hobs = ctx.furniture.filter((f) => isCookingSurface(f.category));
    if (hobs.length === 0) return [];
    if (!judgesAsDwelling(ctx)) {
      ctx.skip("non-dwelling");
      return [];
    }
    const tall = lesser === null ? [] : ctx.furniture.filter((f) => isTallUnit(f.category));
    const counters = ctx.furniture.filter((f) => isLandingCounter(f.category));
    const one = lesser ?? 0;
    const other = greater ?? 0;
    const out = [];
    for (const f of hobs) {
      if (lesser !== null && tall.length > 0 && hobSideGap(ctx, f, tall, lesser) !== null) continue;
      ctx.work.hobLandingTests = (ctx.work.hobLandingTests ?? 0) + 2 * counters.length;
      const [a, b] = hobLandings(ctx, f, counters, Math.max(one, other));
      const room = (s, need) => s.wall === null || s.wall >= need;
      const ways = [
        { lo: a, hi: b },
        { lo: b, hi: a }
      ].filter((w) => room(w.lo, one) && room(w.hi, other));
      if (ways.length === 0) continue;
      const [lo, hi] = a.landing <= b.landing ? [a, b] : [b, a];
      if (lo.landing >= one && hi.landing >= other) continue;
      const cost = (w) => Math.max(0, one - w.lo.landing) + Math.max(0, other - w.hi.landing);
      const way = ways.reduce((p, q) => cost(q) < cost(p) || cost(q) === cost(p) && q.lo === lo ? q : p);
      const has = (s) => deficitMm(0, s.landing).available;
      const bare = has(a) === "0" && has(b) === "0";
      const adds = [
        { side: way.lo, need: one, where: "one side" },
        { side: way.hi, need: other, where: "the other" }
      ].flatMap(({ side, need, where }) => {
        const d = deficitMm(need, side.landing);
        if (d.short === "0") return [];
        if (bare) return [`${d.short} mm of counter against ${where}`];
        return [
          d.available === "0" ? `${d.short} mm of counter against the side with none` : `${d.short} mm more counter on the side with ${d.available} mm`
        ];
      });
      const home = roomOf(f, ctx);
      let paste = null;
      for (const w of [way, ...ways.filter((q) => q !== way)]) {
        if (home === null || paste !== null) break;
        ctx.work.hobLandingTests = (ctx.work.hobLandingTests ?? 0) + 2 + 2 * (counters.length + 2);
        const got = pasteLandingCounters(ctx, home, f, [
          { ...w.lo, need: one },
          { ...w.hi, need: other }
        ]);
        if (got === null) continue;
        const [p, q] = hobLandings(ctx, f, [...counters, ...got.pieces], Math.max(one, other));
        if (Math.min(p.landing, q.landing) >= one && Math.max(p.landing, q.landing) >= other) paste = got.stmts;
      }
      const lesserMm = lesser === null ? "" : deficitMm(lesser, 0).required;
      const greaterMm = greater === null ? "" : deficitMm(greater, 0).required;
      const needs = lesser === null ? `${greaterMm} mm of counter abutting one side` : greater === null ? `${lesserMm} mm of counter abutting each side` : `${lesserMm} mm of counter abutting one side and ${greaterMm} mm the other`;
      const figures = [
        ...lesser === null ? [] : [`\`hobLandingMm\` is ${lesserMm} mm`],
        ...greater === null ? [] : [`\`hobLandingLongMm\` ${greaterMm} mm`]
      ].join(" and ");
      out.push(
        cite(ctx.rules, lesser !== null && lo.landing < lesser ? "hobLandingMm" : "hobLandingLongMm", {
          severity: "warning",
          code: "W_HOB_NO_LANDING",
          ...ctx.at(f),
          message: `${subject(f, f.label ?? f.category, ctx)} has ${has(lo)} mm of worktop on one side and ${has(hi)} mm on the other; a cooking surface needs ${needs} to land a pan on.`,
          hints: [
            `${capFirst(pieceRef(f, ctx))} lands on ${has(lo)} mm and ${has(hi)} mm of worktop (the ruleset's ${figures}, NKBA guideline 17): ${paste === null ? `stand ${adds.join(" and ")}, each run abutting the hob with no gap (move the hob along its run first where a piece beside it stands in the way)` : `add ${paste.map((q) => `\`${q}\``).join(" and ")}, ${paste.length === 1 ? "which abuts" : "each abutting"} its run with no gap`}. A sink, a fridge or bare floor is not a landing.`
          ]
        })
      );
    }
    return out;
  }
};
function pieceRef(f, ctx) {
  if (f._idAuthored === true) return `"${f.id}"`;
  const room = roomOf(f, ctx);
  return `the ${f.label ?? f.category}${room ? ` in "${ctx.labelOf(room)}"` : ""}`;
}

// src/lint/rules/openings.ts
var EPS = 1e-6;
var dot2 = (a, b) => a.x * b.x + a.y * b.y;
var cross = (a, b) => a.x * b.y - a.y * b.x;
var sub2 = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
var unitOf = (v) => {
  const l = Math.hypot(v.x, v.y);
  return l > 0 ? { x: v.x / l, y: v.y / l } : null;
};
function onRun(el, order) {
  const seg = el.host;
  if (!seg) return null;
  if (seg.arc) {
    const span = arcOpeningVoid(seg.arc, el.at, el.width, seg.thickness);
    return span ? { el, order, seg, lo: span[0], hi: span[1] } : null;
  }
  const u = unitOf(sub2(seg.b, seg.a));
  if (!u) return null;
  const rel = sub2(el.at, seg.a);
  if (Math.abs(cross(u, rel)) > seg.thickness / 2 + Math.max(seg.thickness, 1)) return null;
  const s = dot2(rel, u);
  return { el, order, seg, lo: s - el.width / 2, hi: s + el.width / 2 };
}
function openingsOnRuns(ctx) {
  const out = [];
  ctx.ir.elements.forEach((e, i) => {
    if (e.kind !== "door" && e.kind !== "window" && e.kind !== "opening") return;
    const r = onRun(e, i);
    if (r) out.push(r);
  });
  return out;
}
function cornerEnd(host, s, all) {
  const tol = Math.max(1, host.thickness / 2);
  for (const end of ["a", "b"]) {
    const p = host[end];
    const touches = [s.a, s.b].some((q) => Math.hypot(q.x - p.x, q.y - p.y) <= tol);
    if (touches && isCorner(host, end, all)) return end;
  }
  return null;
}
function junctionsOn(host, all, open) {
  return standingJunctionSpans(host, all, open).map((j) => ({ ...j, corner: cornerEnd(host, j.wall, all) }));
}
var NO_OPEN_BOUNDARIES = /* @__PURE__ */ new Set();
function junctionLookup(ctx) {
  const cache = /* @__PURE__ */ new Map();
  const open = openBoundaryIds(ctx.ir.walls);
  return ({ el, seg }) => {
    const derived = el.kind === "opening" && el._derived !== void 0;
    const k = `${seg.wallId}#${seg.index}#${derived}`;
    const hit = cache.get(k);
    if (hit) return hit;
    const v = junctionsOn(seg, ctx.wallSegs, derived ? NO_OPEN_BOUNDARIES : open);
    cache.set(k, v);
    return v;
  };
}
var cornerReported = (ctx, o) => o.el.kind === "door" && tightestCorner(o.el, o.seg, ctx.wallSegs, o.seg.thickness * ctx.rules.minCornerNibRatio) !== null;
var junctionsFor = (ctx, o, js) => cornerReported(ctx, o) ? js.filter((j) => j.corner === null) : [...js];
function nibOf(ctx, seg) {
  const fixed = ctx.rules.minJunctionNibMm;
  const byThickness = seg.thickness * ctx.rules.junctionNibThicknessRatio;
  return {
    need: Math.max(fixed, byThickness),
    key: fixed >= byThickness ? "minJunctionNibMm" : "junctionNibThicknessRatio"
  };
}
var nibNeed = (ctx, seg) => nibOf(ctx, seg).need;
function runCoord(seg, s) {
  const p = segmentPointAlong(seg, s);
  if (!seg.arc && seg.a.y === seg.b.y) return `x ${mm(p.x)}`;
  if (!seg.arc && seg.a.x === seg.b.x) return `y ${mm(p.y)}`;
  return `(${mm(p.x)}, ${mm(p.y)})`;
}
function runSpan(seg, lo, hi) {
  const a = runCoord(seg, lo);
  const b = runCoord(seg, hi);
  if (a.startsWith("(")) return `${a}\u2013${b}`;
  const axis = a.slice(0, 2);
  const [p, q] = [a.slice(2), b.slice(2)].map(Number).sort((m, k) => m - k);
  return `${axis}${mm(p)}\u2013${mm(q)}`;
}
var reached = (g) => new Set(g.rooms.filter((r) => r.reachable).map((r) => r.id));
var cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
var ratioWords = (r) => r === 0.5 ? "half" : r === 1 ? "all of" : `${r} \xD7`;
var distinct = (xs) => xs.filter((x, i) => xs.indexOf(x) === i);
function moveUnit(o, all) {
  const leaves = [
    o,
    ...all.filter(
      (p) => p !== o && sameSeg(p.seg, o.seg) && Math.min(o.hi, p.hi) - Math.max(o.lo, p.lo) <= EPS && doubleDoor(o.el, p.el)
    )
  ];
  return { leaves, lo: Math.min(...leaves.map((l) => l.lo)), hi: Math.max(...leaves.map((l) => l.hi)) };
}
function keepouts(ctx, o, u, all, js) {
  const len = segmentLength(o.seg);
  const need = nibNeed(ctx, o.seg);
  const out = [
    { lo: -Infinity, hi: 0 },
    { lo: len, hi: Infinity }
  ];
  for (const j of js) out.push({ lo: j.lo - need, hi: j.hi + need });
  for (const p of all) {
    if (u.leaves.includes(p) || !sameRun(o, p)) continue;
    const q = alongOf(o, p);
    out.push({ lo: q.lo - ctx.rules.minMullionMm, hi: q.hi + ctx.rules.minMullionMm });
  }
  if (o.el.kind === "door") {
    const corner = o.seg.thickness * ctx.rules.minCornerNibRatio;
    if (isCorner(o.seg, "a", ctx.wallSegs)) out.push({ lo: -Infinity, hi: corner });
    if (isCorner(o.seg, "b", ctx.wallSegs)) out.push({ lo: len - corner, hi: Infinity });
  }
  return out;
}
var hits = (k, lo, hi) => k.lo < hi - EPS && k.hi > lo + EPS;
function snappedCentre(ctx, o, shift) {
  const c = (o.lo + o.hi) / 2 + shift;
  const g = ctx.ir.grid;
  const p = segmentPointAlong(o.seg, c);
  if (!(g > 0)) return { s: c, at: p };
  const at = { x: Math.round(p.x / g) * g, y: Math.round(p.y / g) * g };
  if (o.seg.arc) {
    const span = arcOpeningVoid(o.seg.arc, at, 0, o.seg.thickness);
    return { s: span ? span[0] : Number.NaN, at };
  }
  const u = unitOf(sub2(o.seg.b, o.seg.a));
  if (Math.abs(cross(u, sub2(at, o.seg.a))) > MEET_TOL_MM) return { s: Number.NaN, at };
  return { s: dot2(sub2(at, o.seg.a), u), at };
}
function clearMove(ctx, u, ks, dir) {
  const g = ctx.ir.grid > 0 ? ctx.ir.grid : 1;
  const centre = (l) => (l.lo + l.hi) / 2;
  let shift = 0;
  for (let step = 0; step <= 2 * ks.length + 4; step++) {
    const lo = u.lo + shift;
    const hi = u.hi + shift;
    const blocking = ks.filter((k) => hits(k, lo, hi));
    if (blocking.length === 0) {
      if (shift === 0) return null;
      const q = Math.ceil(Math.abs(shift) / g - EPS) * g * dir;
      const placed = u.leaves.map((leaf) => ({ leaf, ...snappedCentre(ctx, leaf, q) }));
      if (placed.some((p) => Number.isNaN(p.s))) return null;
      const d = placed[0].s - centre(u.leaves[0]);
      const nlo = u.lo + d;
      const nhi = u.hi + d;
      const apart = placed.some((p) => Math.abs(p.s - centre(p.leaf) - d) > EPS);
      if (apart || ks.some((k) => hits(k, nlo, nhi))) {
        shift = q + dir * g;
        continue;
      }
      return { shift: Math.abs(d), lo: nlo, hi: nhi, placed };
    }
    const edge = dir > 0 ? Math.max(...blocking.map((k) => k.hi)) - u.lo : Math.min(...blocking.map((k) => k.lo)) - u.hi;
    if (!Number.isFinite(edge)) return null;
    shift = edge;
  }
  return null;
}
function nearestNib(lo, hi, js) {
  let best = null;
  for (const j of js) {
    const nib = j.hi <= lo ? lo - j.hi : j.lo >= hi ? j.lo - hi : 0;
    if (best === null || nib < best.nib) best = { nib, j };
  }
  return best;
}
function wallPosition(ctx, seg, s) {
  let acc = 0;
  for (const t of ctx.wallSegs) {
    if (t.wallId !== seg.wallId) continue;
    if (t.index === seg.index) break;
    acc += segmentLength(t);
  }
  return acc + s;
}
function placeClause(ctx, o, at, s) {
  const rel = o.el._relation ? relationalClause(o.el._relation, ctx.rooms, at) : void 0;
  if (rel !== void 0) return rel;
  return o.el._placement === "attached" && !isDerivedWall(ctx.ir.walls, o.seg) ? `on ${o.seg.wallId} at ${mm(wallPosition(ctx, o.seg, s))}` : `at (${mm(at.x)}, ${mm(at.y)})`;
}
var towards = (seg, dir) => {
  const p = dir > 0 ? seg.b : seg.a;
  return `towards (${mm(p.x)}, ${mm(p.y)})`;
};
function joined(ctx, between) {
  const names = between.filter((x) => x !== "").map((id) => {
    if (id === EXTERIOR_NODE) return "the outside";
    const r = ctx.rooms.find((x) => x.id === id);
    return r ? `"${ctx.labelOf(r)}"` : "no room";
  });
  if (names.length <= 1) return names[0] ?? "no room";
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
function servesSame(ctx) {
  const key = (b) => [...b].sort().join("|");
  return (moved) => {
    let first = null;
    for (const { el, at } of moved) {
      const before = key(connectorConnection(el, ctx.roomRects, ctx.rules.tolMm).between);
      const r = connectorConnection({ ...el, at }, ctx.roomRects, ctx.rules.tolMm);
      if (r.ambiguous || r.straddles !== void 0 || key(r.between) !== before) return null;
      first ??= r.between;
    }
    return first ? `still opens between ${joined(ctx, first)}` : null;
  };
}
function widestStretch(o, ks) {
  const cuts = ks.map((k) => ({ lo: k.lo, hi: k.hi })).sort((a, b) => a.lo - b.lo || a.hi - b.hi);
  let best = 0;
  let from = -Infinity;
  for (const k of [...cuts, { lo: Infinity, hi: Infinity }]) {
    if (k.lo > from && Number.isFinite(from)) {
      const overlaps2 = Math.min(k.lo, o.hi) > Math.max(from, o.lo);
      if (overlaps2) best = Math.max(best, k.lo - from);
    }
    from = Math.max(from, k.hi);
  }
  return best;
}
function moveHints(ctx, o, all, js, what, check = servesSame(ctx)) {
  const u = moveUnit(o, all);
  const pair = u.leaves.length > 1;
  const subject2 = pair ? `${what} with its other leaf (one double door)` : what;
  const ks = keepouts(ctx, o, u, all, js);
  const out = [];
  for (const dir of [-1, 1]) {
    const m = clearMove(ctx, u, ks, dir);
    if (!m) continue;
    const result = check(m.placed.map((p) => ({ el: p.leaf.el, at: p.at })));
    if (result === null) continue;
    const near = nearestNib(m.lo, m.hi, js);
    const leaves = near === null ? "" : `, ${mm(near.nib)} mm from ${near.j.boundary ? "the edge of the nearest open boundary" : "the nearest meeting wall's face"}`;
    const clause = (p) => `\`${placeClause(ctx, p.leaf, p.at, p.s)}\``;
    const edit = o.el._instance !== void 0 ? "" : pair ? ` \u2014 ${m.placed.map((p) => `${clause(p)} for "${p.leaf.el.id}"`).join(" and ")}` : ` \u2014 ${clause(m.placed[0])}`;
    out.push(
      `Move ${subject2} ${mm(m.shift)} mm along the wall ${towards(o.seg, dir)}, to ${runSpan(o.seg, m.lo, m.hi)}${leaves}; that position was checked clear of every junction and opening on the run, and ${pair ? "the pair" : "it"} ${result}${edit}.`
    );
  }
  if (out.length === 0) {
    const free = widestStretch(u, ks);
    out.push(
      `No position along this run clears it and still serves the same rooms. ${free > 0 ? `The longest clear stretch of wall it overlaps, after the nibs and mullions, is ${mm(free)} mm, against its ${mm(u.hi - u.lo)} mm span.` : "No stretch of wall it overlaps is clear once the nibs and mullions are kept."} Move it to another wall the same rooms share, or move the wall that meets it.`
    );
  }
  if (o.el._instance !== void 0)
    out.push("It is drawn by a placed component, so make the move in the component's own frame.");
  return out;
}
var idHint = (ctx, el) => {
  const on = wallRef(ctx.ir.walls, el.host ?? { wallId: "" });
  const clause = openingClauseOf(el);
  return clause ? `The opening is derived by ${clause} of \`walls from rooms\` (its \`width\` is set there), on ${on}.` : `The ${KIND_WORD[el.kind]} is "${el.id}" on ${on}.`;
};
var openingAtJunction = {
  name: "opening-at-junction",
  family: "openings",
  layer: "validity",
  stage: "openings",
  codes: ["W_OPENING_AT_JUNCTION"],
  check(ctx) {
    const out = [];
    const all = openingsOnRuns(ctx);
    const jsOf = junctionLookup(ctx);
    for (const o of all) {
      const js = jsOf(o);
      const corner = o.el.kind === "window" ? o.el._corner : void 0;
      const mine = junctionsFor(ctx, o, js).filter((j) => !corner || !sameSeg(j.wall, corner.other));
      if (mine.length === 0) continue;
      const { need, key: nibKey } = nibOf(ctx, o.seg);
      const short = (nib) => nib < need - EPS && !(o.el.kind === "opening" && nib <= FLUSH_MM);
      const inside = mine.filter((j) => j.lo < o.hi - EPS && j.hi > o.lo + EPS);
      let left = null;
      let right = null;
      const derived = o.el.kind === "opening" && o.el._derived !== void 0;
      const pier = (j, leftSide) => derived && mine.some(
        (k) => k !== j && !inside.includes(k) && k.lo <= j.lo + EPS && k.hi >= j.hi - EPS && (leftSide ? Math.abs(k.hi - o.lo) <= FLUSH_MM : Math.abs(k.lo - o.hi) <= FLUSH_MM)
      );
      for (const j of mine) {
        if (inside.includes(j)) continue;
        if (j.hi <= o.lo + EPS) {
          if (pier(j, true)) continue;
          const nib = Math.max(0, o.lo - j.hi);
          if (short(nib) && (!left || nib < left.nib)) left = { j, nib };
        } else {
          if (pier(j, false)) continue;
          const nib = Math.max(0, j.lo - o.hi);
          if (short(nib) && (!right || nib < right.nib)) right = { j, nib };
        }
      }
      if (inside.length === 0 && !left && !right) continue;
      const name = openingName(ctx, o.el);
      const span = runSpan(o.seg, o.lo, o.hi);
      const reported = [...inside, ...left ? [left.j] : [], ...right ? [right.j] : []];
      const allFree = reported.every((j) => j.boundary?.freeEnd);
      const freeEndOf = (j) => allFree ? "" : atFreeEnd(j);
      const facts = [];
      for (const j of inside) {
        const lo = Math.max(j.lo, o.lo);
        const hi = Math.min(j.hi, o.hi);
        facts.push(
          j.boundary ? `${openBoundaryPhrase(j.wall)}${freeEndOf(j) && `${freeEndOf(j)},`} lies inside its span (${span}; it is measured over ${runSpan(o.seg, j.lo, j.hi)}, ${mm(hi - lo)} mm of the opening)` : `${wallPhrase(j.wall)} stands inside its span (${span}; that wall occupies ${runSpan(o.seg, j.lo, j.hi)}, ${mm(hi - lo)} mm of the opening)`
        );
      }
      for (const [side, at] of [
        [left, o.lo],
        [right, o.hi]
      ]) {
        if (!side) continue;
        const { j } = side;
        const face = j.hi <= o.lo + EPS ? j.hi : j.lo;
        const met = j.boundary ? `edge of ${openBoundaryPhrase(j.wall)}` : `face of ${wallPhrase(j.wall)}`;
        facts.push(
          `its jamb at ${runCoord(o.seg, at)} is ${mm(side.nib)} mm from the ${met} (at ${runCoord(o.seg, face)})${freeEndOf(j)}`
        );
      }
      const reason = inside.length > 0 ? inside.every((j) => j.boundary) ? "The wall stops at that boundary, so the opening's frame has no wall to close on there." : "A wall standing inside an opening is a pier in it, and the opening's frame has no jamb to close on." : `A jamb needs at least ${mm(need)} mm of wall beside it (the larger of ${mm(ctx.rules.minJunctionNibMm)} mm and ${ratioWords(ctx.rules.junctionNibThicknessRatio)} this wall's ${mm(o.seg.thickness)} mm thickness) to carry its frame or lining.`;
      const accept = allFree ? "Accept it if the end of the wall is detailed to carry the frame." : inside.length > 0 ? o.el.kind === "window" ? "Accept it if the glazing is meant to run past the junction, with the meeting wall stopping on a mullion." : o.el.kind === "opening" ? "Accept it if the meeting wall is a screen that stops short of the opening's head." : null : "Accept it if the frame is meant to be fixed into the meeting wall itself (a flush corner detail).";
      const diag = {
        severity: "warning",
        code: "W_OPENING_AT_JUNCTION",
        ...ctx.at(o.el),
        message: `${cap(name)} ${allFree ? "stands at a free end of its wall" : "meets a wall junction"} \u2014 ${distinct(facts).join("; ")}. ${reason}`,
        hints: [
          ...corner ? ["A window run to a corner stays at it: make it narrower, or move the wall that meets it."] : moveHints(ctx, o, all, js, `the ${KIND_WORD[o.el.kind]}`),
          ...accept ? [accept] : [],
          idHint(ctx, o.el)
        ]
      };
      out.push(inside.length === 0 ? cite(ctx.rules, nibKey, diag) : diag);
    }
    return out;
  }
};
function sameRun(p, q) {
  if (sameSeg(p.seg, q.seg)) return true;
  if (p.seg.wallId !== q.seg.wallId || p.seg.arc || q.seg.arc) return false;
  const u = unitOf(sub2(p.seg.b, p.seg.a));
  const v = unitOf(sub2(q.seg.b, q.seg.a));
  if (!u || !v || Math.abs(cross(u, v)) >= PARALLEL_SIN) return false;
  return Math.abs(cross(u, sub2(q.seg.a, p.seg.a))) <= MEET_TOL_MM;
}
function alongOf(p, q) {
  if (sameSeg(p.seg, q.seg)) return { lo: q.lo, hi: q.hi };
  const u = unitOf(sub2(p.seg.b, p.seg.a));
  const c = dot2(sub2(q.el.at, p.seg.a), u);
  return { lo: c - q.el.width / 2, hi: c + q.el.width / 2 };
}
function doubleDoor(p, q) {
  if (p.kind !== "door" || q.kind !== "door") return false;
  const a = doorSwing(p);
  const b = doorSwing(q);
  return a !== null && b !== null && isDoubleDoorPair(a, b);
}
var openingOverlap = {
  name: "opening-overlap",
  family: "openings",
  layer: "validity",
  stage: "openings",
  codes: ["W_OPENING_OVERLAP"],
  check(ctx) {
    const out = [];
    const all = openingsOnRuns(ctx);
    const jsOf = junctionLookup(ctx);
    const min = ctx.rules.minMullionMm;
    for (let j = 0; j < all.length; j++) {
      const later = all[j];
      for (let i = 0; i < j; i++) {
        const earlier = all[i];
        if (!sameRun(later, earlier)) continue;
        const e = alongOf(later, earlier);
        const overlap = Math.min(later.hi, e.hi) - Math.max(later.lo, e.lo);
        if (overlap <= EPS && -overlap >= min - EPS) continue;
        if (overlap <= EPS && doubleDoor(later.el, earlier.el)) continue;
        const nameL = openingName(ctx, later.el);
        const nameE = openingName(ctx, earlier.el);
        const kL = KIND_WORD[later.el.kind];
        const kE = KIND_WORD[earlier.el.kind];
        const spans = `this ${kL} spans ${runSpan(later.seg, later.lo, later.hi)} and the ${kE} ${runSpan(later.seg, e.lo, e.hi)}`;
        const fact = overlap > EPS ? `${spans}, so ${mm(overlap)} mm of wall is claimed by both` : `${spans}, leaving a ${mm(-overlap)} mm pier between them, under the ${mm(min)} mm of a mullion`;
        const reason = overlap > EPS ? "Two openings cannot share a length of wall: one cuts through the other's frame." : "A pier thinner than a mullion has no room for the two frames that meet on it.";
        const hints = [
          ...moveHints(ctx, later, all, jsOf(later), `this ${kL}`),
          ...moveHints(ctx, earlier, all, jsOf(earlier), `the ${kE}`).filter((h) => h.startsWith("Move")).map((h) => `Or m${h.slice(1)}`),
          ...overlap > EPS ? [] : [
            "Accept it if the two are one framed unit (a door with a sidelight, or windows meeting on a mullion thinner than 100 mm)."
          ],
          `This ${kL} is "${later.el.id}"; the ${kE} is "${earlier.el.id}"; both are on ${wallRef(ctx.ir.walls, later.seg)}.`
        ];
        const diag = {
          severity: "warning",
          code: "W_OPENING_OVERLAP",
          ...ctx.at(later.el),
          message: `${cap(nameL)} ${overlap > EPS ? "overlaps" : "almost meets"} ${nameE} on ${wallPhrase(later.seg)} \u2014 ${fact}. ${reason}`,
          hints
        };
        out.push(overlap > EPS ? diag : cite(ctx.rules, "minMullionMm", diag));
      }
    }
    return out;
  }
};
function straddlesRooms(ctx, o, faces, js) {
  const need = Math.max(ctx.rules.minStraddleCoverMm, o.seg.thickness * ctx.rules.junctionNibThicknessRatio);
  const w = o.el.width;
  const half = Math.max(0, w / 2 - Math.min(JAMB_PROBE_INSET_MM, w / 4));
  const mid = (o.lo + o.hi) / 2;
  const cuts = js.map((j) => ({ lo: Math.max(j.lo - mid, -half), hi: Math.min(j.hi - mid, half) })).filter((b) => b.hi > b.lo + EPS).sort((a, b) => a.lo - b.lo);
  const bodies = [];
  for (const b of cuts) {
    const last = bodies[bodies.length - 1];
    if (last && b.lo <= last.hi) last.hi = Math.max(last.hi, b.hi);
    else bodies.push({ ...b });
  }
  return [0, 1].some((i) => {
    const side = i === 0 ? "minus" : "plus";
    const rooms = faces[i].cover.filter((x) => {
      const box = ctx.roomRects.get(x.id);
      const body = box ? bodies.reduce((a, b) => a + faceLengthInRoom(o.seg, o.el.at, b.lo, b.hi, side, box), 0) : 0;
      return x.mm - body >= need - EPS;
    });
    return rooms.length >= 2;
  });
}
var connectorAmbiguous = {
  name: "connector-ambiguous",
  family: "openings",
  layer: "validity",
  stage: "openings",
  codes: ["W_CONNECTOR_AMBIGUOUS"],
  check(ctx) {
    const out = [];
    const edges = ctx.access().edges;
    const all = openingsOnRuns(ctx);
    const jsOf = junctionLookup(ctx);
    const label = (id) => {
      const r = ctx.rooms.find((x) => x.id === id);
      return r ? ctx.nameOf(r) : "outside";
    };
    const listWith = (name) => (ids) => ids.length <= 1 ? ids.map(name).join("") : `${ids.slice(0, -1).map(name).join(", ")} and ${name(ids[ids.length - 1])}`;
    const list = listWith(label);
    const hlist = listWith((id) => {
      const r = ctx.rooms.find((x) => x.id === id);
      return r ? `"${ctx.labelOf(r)}"` : "outside";
    });
    ctx.connectors.forEach((c, k) => {
      const e = edges[k];
      if (!e || e.doorId !== c.id) return;
      if (!e.ambiguous && !e.straddles) return;
      const faces = connectorFaces(c, ctx.roomRects);
      if (!faces || !c.host) return;
      const o = all.find((x) => x.el === c);
      const js = o ? jsOf(o) : [];
      if (!e.ambiguous && o && !straddlesRooms(ctx, o, faces, js)) return;
      const word = KIND_WORD[c.kind];
      const exteriorHost = c.host.category === "exterior";
      const isOuter = (i) => exteriorHost && faces[i].cover.length === 0;
      const sideName = (i) => isOuter(i) ? "its outer side" : isOuter(i === 0 ? 1 : 0) ? "its inner side" : i === 0 ? "one side" : "the other side";
      const sides = [];
      for (const i of [0, 1]) {
        const f = faces[i];
        const nm = sideName(i);
        if (f.cover.length > 1) {
          sides.push(`${nm} spans ${f.cover.map((x) => `${label(x.id)} (${mm(x.mm)} mm)`).join(" and ")}`);
        } else if (f.holders.length > 1) {
          sides.push(`${nm} is centred on the boundary between ${list(f.holders)}`);
        } else if (f.cover.length === 1) {
          sides.push(`${nm} opens into ${label(f.cover[0].id)}`);
        } else if (f.holders.length === 1) {
          sides.push(`${nm} opens into ${label(f.holders[0])}`);
        } else {
          sides.push(isOuter(i) ? `${nm} is outside` : `${nm} opens onto no room`);
        }
      }
      const reading = e.ambiguous ? "so the plan does not say which two spaces it joins and the access graph leaves it out of every route" : `so which room it opens into is a guess (the access graph reads it as between ${list(e.between.filter((x) => x !== ""))})`;
      const near = /* @__PURE__ */ new Set([
        EXTERIOR_NODE,
        ...faces.flatMap((f) => [...f.holders, ...f.cover.map((x) => x.id)])
      ]);
      const reachedNow = reached(ctx.access());
      const checkMove = (moved) => {
        let mineAfter = null;
        for (const { el, at } of moved) {
          const r = connectorConnection({ ...el, at }, ctx.roomRects, ctx.rules.tolMm);
          if (r.ambiguous || r.straddles !== void 0 || !r.between.every((x) => near.has(x))) return null;
          if (el === c) mineAfter = r.between;
        }
        const move = (xs) => xs.map((x) => {
          const m = moved.find((y) => y.el.id === x.id);
          return m ? { ...x, at: m.at } : x;
        });
        const after = reached(
          buildDoorAccessGraph(
            ctx.rooms,
            move(ctx.doors),
            ctx.rules.tolMm,
            void 0,
            move(ctx.openings),
            ctx.openRuns,
            outdoorsOf(ctx.ir)
          )
        );
        if (![...reachedNow].every((id) => after.has(id))) return null;
        return mineAfter ? `then opens between ${joined(ctx, mineAfter)}` : null;
      };
      const moves = o ? moveHints(ctx, o, all, js, `the ${word}`, checkMove) : [];
      const wallInside = o !== void 0 && junctionsFor(ctx, o, js).some((j) => j.lo < o.hi && j.hi > o.lo);
      const straddled = e.straddles ?? [];
      const hints = [
        ...moves.filter((h) => h.startsWith("Move")),
        ...moves.some((h) => h.startsWith("Move")) ? [] : [
          `No checked position along this wall puts each side of the ${word} in one room. Move it to a wall two rooms share, or move the walls that meet it.`
        ],
        ...!e.ambiguous && !wallInside && straddled.length > 1 ? [
          `Accept it if ${hlist(straddled)} are one open space with no wall between them, so the ${word} serves both.`
        ] : [],
        `The ${word} is "${c.id}" on ${wallRef(ctx.ir.walls, c.host)}${straddled.length ? `; its span covers rooms ${straddled.map((x) => `"${x}"`).join(", ")}` : ""}.`
      ];
      out.push({
        severity: "warning",
        code: "W_CONNECTOR_AMBIGUOUS",
        ...ctx.at(c),
        message: `${cap(`the ${word} on ${wallPhrase(c.host)}`)} does not join two rooms cleanly \u2014 ${sides.join(", and ")}, ${reading}. A doorway joins exactly two spaces, and each side of it should lie in one of them.`,
        hints
      });
    });
    return out;
  }
};

// src/lint/doorway-move.ts
function doorwayMoves(ctx, el, blocked, counts = () => true) {
  const lead = el._lead;
  const seg = el.host;
  if (!lead || !seg || seg.arc || el._instance !== void 0 || ctx.at(el).file !== void 0) return [];
  const all = openingsOnRuns(ctx);
  const o = all.find((r) => r.el === el);
  if (!o) return [];
  const u = moveUnit(o, all);
  if (u.leaves.length > 1) return [];
  const js = junctionLookup(ctx)(o);
  const ks = keepouts(ctx, o, u, all, js);
  const horiz = seg.a.y === seg.b.y;
  const len = segmentLength(seg);
  const reach = ctx.rules.doorwayLandingMm + seg.thickness / 2;
  const across = horiz ? el.at.y : el.at.x;
  const along = (p) => horiz ? (p - seg.a.x) * Math.sign(seg.b.x - seg.a.x) : (p - seg.a.y) * Math.sign(seg.b.y - seg.a.y);
  for (const f of ctx.furniture) {
    if (!counts(f)) continue;
    const r = rectOf(f);
    const [c0, c1] = horiz ? [r.y, r.y + r.h] : [r.x, r.x + r.w];
    if (!(c0 < across + reach && c1 > across - reach)) continue;
    const [p, q] = (horiz ? [r.x, r.x + r.w] : [r.y, r.y + r.h]).map(along);
    ks.push({ lo: Math.min(p, q), hi: Math.max(p, q) });
  }
  const mid = (o.lo + o.hi) / 2;
  const bayLo = Math.max(0, ...js.filter((j) => j.hi <= mid).map((j) => j.hi));
  const bayHi = Math.min(len, ...js.filter((j) => j.lo >= mid).map((j) => j.lo));
  const same = servesSame(ctx);
  const clr = ctx.rules.swingClearanceMm;
  const swings = ctx.doors.filter((d) => d !== el).flatMap((d) => doorLeaves(d));
  const found = [];
  for (const dir of [-1, 1]) {
    const m = clearMove(ctx, u, ks, dir);
    if (!m || m.lo < bayLo - 1e-6 || m.hi > bayHi + 1e-6) continue;
    const { at, s } = m.placed[0];
    const moved = { ...el, at };
    if (blocked(moved) || same([{ el, at }]) === null) continue;
    if (moved.kind === "door" && !doorLeaves(moved).every(
      (sw) => !ctx.furniture.some((f) => sectorIntersectsRect(sw, rectOf(f), clr)) && swings.every((t) => !swingsCollide(sw, t, clr))
    ))
      continue;
    let text;
    if (el._relation) {
      const clause = relationalClause(el._relation, ctx.rooms, at);
      const lead2 = `${relationText({ ...el._relation, at: void 0 })} `;
      text = clause?.startsWith(lead2) ? clause.slice(lead2.length) : void 0;
    } else {
      const pos = wallPosition(ctx, seg, s);
      const total = ctx.wallSegs.filter((t) => t.wallId === seg.wallId).reduce((a, t) => a + segmentLength(t), 0);
      text = `at ${fmt3(lead.from === "end" ? total - pos : pos)}${lead.from ? ` from ${lead.from}` : ""}`;
    }
    if (text !== void 0) found.push({ span: lead.span, text, shift: m.shift });
  }
  const near = Math.min(...found.map((f) => f.shift));
  return found.filter((f) => f.shift === near);
}
function doorwayMoveFix(moves, what, piece) {
  return moves.length === 0 ? null : moves.map(
    (m) => ({
      title: `move the ${what} ${mm(m.shift)} mm along its wall (\`${m.text}\`), so its landing misses "${piece}"`,
      applicability: "maybe-incorrect",
      fixId: "doorway-move",
      edits: [{ span: m.span, newText: m.text }]
    })
  );
}

// src/lint/rules/doorway.ts
var doorwayBlocked = {
  name: "doorway-blocked",
  family: "doors",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_DOORWAY_BLOCKED"],
  check(ctx) {
    const out = [];
    for (const d of ctx.doors) {
      if (d.doorKind === "garage") continue;
      const hit = blockedApproach(d, ctx);
      if (!hit) continue;
      const { blocker, depth, gap, short } = hit;
      const gn = blocker.label ?? blocker.category;
      out.push(
        cite(ctx.rules, "doorwayLandingMm", {
          severity: "warning",
          code: "W_DOORWAY_BLOCKED",
          ...ctx.at(d),
          message: `Doorway is blocked \u2014 the approach needs ${mm(depth)} mm clear on each side but "${gn}" leaves ${mm(gap)} mm (${mm(short)} mm short).`,
          hints: [
            `Move "${gn}" ${mm(short)} mm clear of the opening \u2014 \`${CLI_NAME} repair\` computes the smallest clearing shift.`,
            `Or shrink it by ${mm(short)} mm on the axis facing the door, so it stops ${mm(depth)} mm short of the opening.`,
            `Or move the door along its wall (\`on <wall> at <pos>\`) so its landing misses "${gn}".`
          ],
          ...fixesFrom(
            doorwayMoveFix(
              doorwayMoves(ctx, d, (x) => blockedApproach(x, ctx) !== null),
              "door",
              gn
            )
          )
        })
      );
    }
    for (const o of ctx.openings) {
      if (o.width > DOORWAY_WIDTH_MM) {
        const wide = wideOpeningBlocked(o, ctx);
        if (wide) out.push(wide);
        continue;
      }
      const counts = (f) => !isServiceCounter(f.category);
      const hit = blockedApproach(o, ctx, counts);
      if (!hit) continue;
      const { blocker, depth, gap, short } = hit;
      const gn = blocker.label ?? blocker.category;
      const ref = blocker._idAuthored === true ? `"${blocker.id}"` : `"${gn}"`;
      const name = openingName(ctx, o);
      out.push(
        cite(ctx.rules, "doorwayLandingMm", {
          severity: "warning",
          code: "W_DOORWAY_BLOCKED",
          ...ctx.at(o),
          message: `${name[0].toUpperCase()}${name.slice(1)} is blocked \u2014 the approach needs ${mm(depth)} mm clear on each side but "${gn}" leaves ${mm(gap)} mm (${mm(short)} mm short).`,
          hints: [
            `Move ${ref} ${mm(short)} mm clear of the opening \u2014 \`${CLI_NAME} repair\` computes the smallest clearing shift.`,
            `Or shrink it by ${mm(short)} mm on the axis facing the opening, so it stops ${mm(depth)} mm short of the wall's face.`,
            o._derived ? "The opening is derived by `open between` and spans the rooms' shared edge, so the piece is what moves." : `Or move the opening along its wall (\`on <wall> at <pos>\`) so its landing misses ${ref}.`
          ],
          ...fixesFrom(
            doorwayMoveFix(
              doorwayMoves(ctx, o, (x) => blockedApproach(x, ctx, counts) !== null, counts),
              "opening",
              gn
            )
          )
        })
      );
    }
    return out;
  }
};
function wideOpeningBlocked(o, ctx) {
  const pieces = ctx.furniture.filter((f) => !isServiceCounter(f.category));
  const block = openingBlock(o, ctx.rules.doorwayLandingMm, pieces.map(rectOf));
  if (block === null) {
    if (o.host) ctx.skip("unsupported-host-geometry");
    return null;
  }
  if (!block.blocked) return null;
  const blocker = pieces[block.inside[0]];
  const gn = blocker.label ?? blocker.category;
  const ref = blocker._idAuthored === true ? `"${blocker.id}"` : `"${gn}"`;
  const others = block.inside.length - 1;
  const name = openingName(ctx, o);
  const short = shortfall(DOORWAY_WIDTH_MM, block.stretch);
  return cite(ctx.rules, "doorwayLandingMm", {
    severity: "warning",
    code: "W_DOORWAY_BLOCKED",
    ...ctx.at(o),
    message: `${name[0].toUpperCase()}${name.slice(1)} is blocked \u2014 "${gn}"${others > 0 ? ` and ${others} other piece${others > 1 ? "s" : ""}` : ""} in its ${mm(ctx.rules.doorwayLandingMm)} mm approach leave${others > 0 ? "" : "s"} ${mm(block.stretch)} mm of its ${mm(o.width)} mm clear, under the ${mm(DOORWAY_WIDTH_MM)} mm a doorway needs (${mm(short)} mm short).`,
    hints: [
      `Move ${ref} out of the opening's approach (${mm(ctx.rules.doorwayLandingMm)} mm past each face of the wall) or along it, so ${mm(DOORWAY_WIDTH_MM)} mm of the opening stays clear \u2014 \`${CLI_NAME} repair\` clears the whole approach.`,
      o._derived ? "The opening is derived by `open between` and spans the rooms' shared edge, so the pieces are what move." : `Or widen the opening, or move it along its wall (\`on <wall> at <pos>\`), so a ${mm(DOORWAY_WIDTH_MM)} mm stretch of it misses ${ref}.`
    ]
  });
}

// src/lint/rules/furniture-relations.ts
function inRoomPhrase(f, ctx, forHint = false) {
  const room = (f.room !== void 0 ? ctx.rooms.find((r) => r.id === f.room) : void 0) ?? ctx.rooms.find((r) => {
    const box = ctx.roomRects.get(r.id);
    return box !== void 0 && pointInRoomBox({ x: f.at.x + f.size.w / 2, y: f.at.y + f.size.h / 2 }, box);
  });
  return room ? ` in ${room.label ?? (forHint ? room.id : ctx.nameOf(room))}` : "";
}
var pieceName = (f) => f.label ?? f.category;
function obstaclePhrase2(o, ctx) {
  switch (o.kind) {
    case "furniture":
      return { prose: `the ${pieceName(o.piece)}`, hint: `"${o.piece.id}"` };
    case "wall":
      return { prose: `a ${o.seg.category} wall`, hint: wallRef(ctx.ir.walls, o.seg) };
    case "swing":
      return { prose: "a door's swing", hint: `the swing of door "${o.door.id}"` };
  }
}
var furnClearDeclared = {
  name: "furn-clear-declared",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_FURN_CLEAR_FRONT", "W_FURN_CLEAR_SIDES"],
  check(ctx) {
    const { furniture, ir, doors, at } = ctx;
    if (!furniture.some((f) => f._clear)) return [];
    const world = clearWorldOf(furniture, ir.walls, doors);
    const out = [];
    for (const f of furniture) {
      const c = f._clear;
      if (!c) continue;
      for (const zone of ["front", "sides"]) {
        const declared = c[zone];
        if (declared === void 0) continue;
        const m = measureClear(f, zone, declared, world);
        if (m.measured >= declared || m.by === null) continue;
        const o = obstaclePhrase2(m.by, ctx);
        const where = zone === "front" ? "in front" : "at each side";
        out.push({
          severity: "warning",
          ...zone === "front" ? { code: "W_FURN_CLEAR_FRONT" } : { code: "W_FURN_CLEAR_SIDES" },
          ...at(f),
          message: `The ${pieceName(f)}${inRoomPhrase(f, ctx)} needs ${mm(declared)} mm clear ${where}, but ${o.prose} leaves ${mm(m.measured)} mm (${mm(declared - m.measured)} mm short).`,
          hints: [
            `Move ${o.hint} or "${f.id}" ${mm(declared - m.measured)} mm apart, or lower \`clear ${zone}\` on "${f.id}" if less will do.`
          ]
        });
      }
    }
    return out;
  }
};
var SEATS = /* @__PURE__ */ new Set(["chair", "office_chair", "outdoor_chair"]);
var TABLES = /* @__PURE__ */ new Set([
  "table",
  "dining_table",
  "meeting_table",
  "outdoor_table",
  "desk",
  "reception_desk",
  // The visual-assets tranche (V8): a desk pod is desks, and a picnic table is sat at.
  "workstation",
  "picnic_table"
]);
function roomHolding(rooms, roomRects, f) {
  const fr = rectOf(f);
  for (const r of rooms) {
    const box = roomRects.get(r.id);
    if (box !== void 0 && rectInRoomBox(fr, box)) return r.id;
  }
  return null;
}
function gapMm(a, b) {
  const dx = Math.max(b.at.x - (a.at.x + a.size.w), a.at.x - (b.at.x + b.size.w), 0);
  const dy = Math.max(b.at.y - (a.at.y + a.size.h), a.at.y - (b.at.y + b.size.h), 0);
  return Math.max(dx, dy);
}
var seatFacingAway = {
  name: "seat-facing-away",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_SEAT_FACING_AWAY"],
  check(ctx) {
    const { furniture, rules, rooms, roomRects, at, frameOf } = ctx;
    const reach = rules.seatTableReachMm;
    if (reach === null) return [];
    const tables = furniture.filter((f) => TABLES.has(canonicalFixture(f.category) ?? ""));
    if (tables.length === 0) return [];
    const roomOf2 = (f) => roomHolding(rooms, roomRects, f);
    const out = [];
    for (const s of furniture) {
      if (s._facing !== void 0 || !SEATS.has(canonicalFixture(s.category) ?? "")) continue;
      const home = roomOf2(s);
      const near = tables.filter((t) => gapMm(s, t) <= reach && roomOf2(t) === home);
      if (near.length === 0) continue;
      const rect = rectOf(s);
      if (near.some((t) => (frontRayHit(rect, s.rotate ?? 0, rectOf(t)) ?? Infinity) <= reach)) continue;
      let nearest = near[0];
      for (const t of near) if (gapMm(s, t) < gapMm(s, nearest)) nearest = t;
      const res = facingTurn(rect, rectOf(nearest));
      const sameGroup = s._instance === nearest._instance;
      const localId = s._instance !== void 0 && nearest.id.startsWith(`${s._instance}.`) ? nearest.id.slice(s._instance.length + 1) : nearest.id;
      const g = frameOf(s);
      const turn = res.kind === "turn" && g !== null ? actOnQuarterTurn(inverse(g), res.turn) : null;
      const facingClause = nearest._idAuthored === true ? `add \`facing ${localId}\`` : `name the ${pieceName(nearest)} (\`id=\`) and add \`facing <its id>\``;
      const hint = sameGroup && res.kind === "turn" ? `On "${s.id}", ${facingClause} (it turns to \`rotate ${turn ?? res.turn}\`).` : turn !== null ? `Turn "${s.id}" to face "${nearest.id}" (\`rotate ${turn}\`).` : `Move "${s.id}" so its front lines up with "${nearest.id}", then ${facingClause}.`;
      out.push({
        severity: "warning",
        code: "W_SEAT_FACING_AWAY",
        ...at(s),
        message: `${/^[aeiou]/i.test(pieceName(s)) ? "An" : "A"} ${pieceName(s)}${inRoomPhrase(s, ctx)} faces away from the ${pieceName(nearest)} beside it.`,
        hints: [hint]
      });
    }
    return out;
  }
};
var SEPARATE_SEATS = /* @__PURE__ */ new Set([...SEATS, "stool"]);
var SEATLESS = {
  dining_table: "table",
  meeting_table: "table",
  workstation: "desk",
  bar_counter: "counter"
};
var boxesOverlap = (a, b) => overlap1d(a.x, a.x + a.w, b.x, b.x + b.w) > FLOAT_EPS_MM && overlap1d(a.y, a.y + a.h, b.y, b.y + b.h) > FLOAT_EPS_MM;
var seatDrawnTwice = {
  name: "seat-drawn-twice",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_SEAT_DRAWN_TWICE"],
  readsFurniture: true,
  check(ctx) {
    const { furniture, rules, rooms, roomRects, at } = ctx;
    const reach = rules.seatTableReachMm;
    if (reach === null) return [];
    const seats = furniture.filter((f) => SEPARATE_SEATS.has(canonicalFixture(f.category) ?? ""));
    if (seats.length === 0) return [];
    const roomOf2 = (f) => roomHolding(rooms, roomRects, f);
    const hosts = [];
    for (const f of furniture) {
      if (SEPARATE_SEATS.has(canonicalFixture(f.category) ?? "")) continue;
      if (!seats.some((s) => gapMm(s, f) <= reach)) continue;
      const lanes = drawnSeatLanes(f, reach);
      if (lanes.length > 0) hosts.push({ piece: f, lanes, room: roomOf2(f) });
    }
    if (hosts.length === 0) return [];
    const spanKey = (f) => `${f._file ?? ""}:${f.span?.start}:${f.span?.end}`;
    const placed = /* @__PURE__ */ new Map();
    for (const f of furniture) placed.set(spanKey(f), (placed.get(spanKey(f)) ?? 0) + 1);
    const faced = new Set(furniture.flatMap((f) => f._facing === void 0 ? [] : [f._facing]));
    const out = [];
    for (const s of seats) {
      const rect = rectOf(s);
      const home = roomOf2(s);
      const host = hosts.find((h) => h.room === home && h.lanes.some((l) => boxesOverlap(l, rect)))?.piece;
      if (host === void 0) continue;
      const family = canonicalFixture(host.category) ?? host.category;
      const where = at(s);
      const sole = where.span !== void 0 && s._instance === void 0 && placed.get(spanKey(s)) === 1 && s._idAuthored !== true && !faced.has(s.id);
      const plain = SEATLESS[family];
      out.push({
        severity: "warning",
        code: "W_SEAT_DRAWN_TWICE",
        ...where,
        message: `${/^[aeiou]/i.test(pieceName(s)) ? "An" : "A"} ${pieceName(s)}${inRoomPhrase(s, ctx)} stands on a seat the ${pieceName(host)} already draws: its symbol draws its own seats, so the plan shows two.`,
        hints: [
          `Delete "${s.id}": a \`${family}\` draws its seats inside its own footprint, which is the whole zone, seats included.`,
          ...plain ? [
            `Or keep the separate seats and write the ${pieceName(host)} as a \`${plain}\`, which draws no seat of its own.`
          ] : []
        ],
        ...sole ? {
          fixes: [
            {
              title: `delete the ${s.category}: the ${host.category} draws this seat`,
              applicability: "maybe-incorrect",
              fixId: "seat-drawn-twice",
              edits: [{ span: where.span, newText: "" }]
            }
          ]
        } : {}
      });
    }
    return out;
  }
};
var LOUNGE_SEATS = /* @__PURE__ */ new Set(["sofa", "sofa_l", "loveseat", "armchair"]);
var FLOAT_EPS_MM = 1e-6;
var isLoungeSeat = (category) => LOUNGE_SEATS.has(canonicalFixture(category) ?? "");
function lineKey(s) {
  if (s.arc) return null;
  if (Math.abs(s.a.y - s.b.y) < FLOAT_EPS_MM) return `h${(s.a.y + s.b.y) / 2}`;
  if (Math.abs(s.a.x - s.b.x) < FLOAT_EPS_MM) return `v${(s.a.x + s.b.x) / 2}`;
  return null;
}
function wallCutsOf(elements) {
  const cuts = /* @__PURE__ */ new Map();
  elements.forEach((e, i) => {
    if (e.kind !== "door" && e.kind !== "opening") return;
    const r = onRun(e, i);
    const key = r ? lineKey(r.seg) : null;
    if (!r || key === null) return;
    const { a, b } = r.seg;
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    if (len <= 0) return;
    const horizontal = key.startsWith("h");
    const p0 = horizontal ? a.x : a.y;
    const dir = (horizontal ? b.x - a.x : b.y - a.y) / len;
    const ends = [p0 + r.lo * dir, p0 + r.hi * dir];
    const span = [Math.min(...ends), Math.max(...ends)];
    const list = cuts.get(key);
    if (list) list.push(span);
    else cuts.set(key, [span]);
  });
  return cuts;
}
function minusCuts(lo, hi, cuts, work) {
  let parts = [[lo, hi]];
  if (work) work.seatWallTests += cuts?.length ?? 0;
  for (const [clo, chi] of cuts ?? []) {
    const next = [];
    for (const [plo, phi] of parts) {
      if (chi <= plo || clo >= phi) {
        next.push([plo, phi]);
        continue;
      }
      if (clo > plo) next.push([plo, clo]);
      if (chi < phi) next.push([chi, phi]);
    }
    parts = next;
  }
  return parts;
}
function seatFronts(f) {
  const k = (f.rotate ?? 0) / 90 % 4;
  const cx = f.at.x + f.size.w / 2;
  const cy = f.at.y + f.size.h / 2;
  const pw = k % 2 === 1 ? f.size.h : f.size.w;
  const ph = k % 2 === 1 ? f.size.w : f.size.h;
  const left = -pw / 2;
  const right = pw / 2;
  const top = -ph / 2;
  const bottom = ph / 2;
  let runs;
  if (canonicalFixture(f.category) === "sofa_l") {
    const d = sofaLRunDepth(pw, ph);
    runs = f._mirror ? [
      [left, top + d, right - d, top + d, 0, 1],
      [right - d, top + d, right - d, bottom, -1, 0]
    ] : [
      [left + d, top + d, right, top + d, 0, 1],
      [left + d, top + d, left + d, bottom, 1, 0]
    ];
  } else runs = [[left, bottom, right, bottom, 0, 1]];
  const turn = (x, y) => {
    let p = [x, y];
    for (let i = 0; i < k; i++) p = [-p[1], p[0]];
    return p;
  };
  return runs.map(([ax, ay, bx, by, nx, ny]) => {
    const [px, py] = turn(ax, ay);
    const [qx, qy] = turn(bx, by);
    const [ux, uy] = turn(nx, ny);
    return ux === 0 ? { axis: "h", at: cy + py, lo: cx + Math.min(px, qx), hi: cx + Math.max(px, qx), out: uy > 0 ? 1 : -1 } : { axis: "v", at: cx + px, lo: cy + Math.min(py, qy), hi: cy + Math.max(py, qy), out: ux > 0 ? 1 : -1 };
  });
}
function frontAgainstWall(front, segs, cuts, work) {
  const len = front.hi - front.lo;
  if (len <= 0) return null;
  if (work) work.seatWallTests += segs.length;
  const line = front.out * front.at;
  const covered = [];
  let best = null;
  for (const s of segs) {
    if (s.arc) continue;
    const horizontal = Math.abs(s.a.y - s.b.y) < 1e-6;
    const vertical = Math.abs(s.a.x - s.b.x) < 1e-6;
    if (front.axis === "h" ? !horizontal : !vertical) continue;
    const c = front.out * (front.axis === "h" ? (s.a.y + s.b.y) / 2 : (s.a.x + s.b.x) / 2);
    const half = s.thickness / 2;
    if (!(c - half <= line + FLOAT_EPS_MM && line < c + half - FLOAT_EPS_MM)) continue;
    const slo = front.axis === "h" ? Math.min(s.a.x, s.b.x) : Math.min(s.a.y, s.b.y);
    const shi = front.axis === "h" ? Math.max(s.a.x, s.b.x) : Math.max(s.a.y, s.b.y);
    if (overlap1d(slo, shi, front.lo, front.hi) <= 0) continue;
    const key = lineKey(s);
    const parts = minusCuts(
      Math.max(slo, front.lo),
      Math.min(shi, front.hi),
      key === null ? void 0 : cuts.get(key),
      work
    );
    covered.push(...parts);
    const along = mergedLength(parts);
    if (along > 0 && (best === null || along > best.along)) best = { s, along };
  }
  return best !== null && mergedLength(covered) >= len * 0.5 ? best.s : null;
}
function seatFrontWall(f, segs, cuts, work) {
  for (const front of seatFronts(f)) {
    const s = frontAgainstWall(front, segs, cuts, work);
    if (s !== null) return s;
  }
  return null;
}
var seatFacingWall = {
  name: "seat-facing-wall",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_SEAT_FACING_WALL"],
  check(ctx) {
    const { furniture, wallSegs, at, frameOf, work } = ctx;
    const seats = furniture.filter((f) => isLoungeSeat(f.category));
    if (seats.length === 0) return [];
    const cuts = wallCutsOf(ctx.ir.elements);
    const out = [];
    for (const f of seats) {
      const family = canonicalFixture(f.category) ?? "";
      if (seatFrontWall(f, wallSegs, cuts, work) === null) continue;
      const name = f.label || f.category;
      const which = f._idAuthored === true ? `"${f.id}"` : `the ${name}`;
      const g = frameOf(f);
      const derived = f._authored?.mode === "against" || f._authored?.mode === "against-edge" || f._againstWall !== void 0 || f._relation !== void 0;
      const turnable = family !== "sofa_l" && f._facing === void 0 && !derived && g !== null;
      work.seatWallTests += ctx.rooms.length;
      const rot = f.rotate ?? 0;
      const local = (deg) => actOnQuarterTurn(inverse(g), deg % 360);
      const deep = family !== "armchair" && (rot % 180 === 0 ? f.size.h > f.size.w : f.size.w > f.size.h);
      const quarter = turnable && deep ? [local(rot + 90), local(rot + 270)].sort((a, b) => a - b) : null;
      out.push({
        severity: "warning",
        code: "W_SEAT_FACING_WALL",
        ...at(f),
        message: `${/^[aeiou]/i.test(name) ? "An" : "A"} ${name}${inRoomPhrase(f, ctx)} has its front against a wall, with no floor in front of it to sit down from.`,
        hints: [
          quarter !== null ? `Turn ${which} a quarter turn (\`rotate ${quarter[0]}\` or \`rotate ${quarter[1]}\`, whichever puts its back on a wall): it is drawn deeper than it is wide, so a long side is its back. Or move it off the wall.` : turnable ? `Turn ${which} to \`rotate ${local(rot + 180)}\` so its back is on that wall and it faces the room, or move it off the wall.` : `Move ${which} so its front faces open floor (\`rotate 0\` puts its back to the north).`
        ]
      });
    }
    return out;
  }
};

// src/lint/rules/footprint.ts
var oblong = (long, short) => 4 * long >= 5 * short;
function judgedFootprint(category) {
  const spec = fixtureSpec(category);
  if (spec?.fixedAspect !== true || spec.symmetric === true) return null;
  return defaultFootprint(category);
}
function sideOnRecipe(f, g) {
  const lead = "To stand it side-on to the wall instead, write";
  const deg = f.rotate ?? 0;
  if (g === null || deg % 90 !== 0)
    return `${lead} it with \`at (x,y)\` or \`in <room> anchor <edge> flush\`, keep its plan width x height, and add the \`rotate\` that points its back along the wall.`;
  const local = g.k % 2 === 1 ? { w: f.size.h, h: f.size.w } : f.size;
  const turn = actOnQuarterTurn(inverse(g), (deg + 90) % 360);
  const at = f._instance === void 0 ? `(${fmt2(f.at.x)},${fmt2(f.at.y)})` : "(x,y)";
  return `${lead} \`at ${at} size ${fmt2(local.w)}x${fmt2(local.h)} rotate ${turn}\` (the same floor, its symbol turned a quarter so its back runs along the wall), or \`in <room> anchor <edge> flush\` with that size and turn.`;
}
var footprintTransposed = {
  name: "footprint-transposed",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_FOOTPRINT_TRANSPOSED"],
  check(ctx) {
    const out = [];
    for (const f of ctx.furniture) {
      const fp = judgedFootprint(f.category);
      if (fp === null) continue;
      const s = symbolFrame(f);
      const wide = fp.along > fp.depth;
      const transposed = wide ? oblong(s.h, s.w) : oblong(s.w, s.h);
      if (!transposed) continue;
      const name = f.label ?? f.category;
      const where = inRoomPhrase(f, ctx);
      const exact = s.w === fp.depth && s.h === fp.along;
      const swap = exact ? f._sizeSwap : void 0;
      const turnable = f._againstWall === void 0 && f._relation === void 0;
      const ref = f._idAuthored === true ? `"${f.id}"` : `the ${name}${inRoomPhrase(f, ctx, true)}`;
      const shape = wide ? `a ${f.category} is wider than it is deep (${mm(fp.along)} \xD7 ${mm(fp.depth)} mm), so its long side is drawn as its depth` : `a ${f.category} is deeper than it is wide (${mm(fp.along)} \xD7 ${mm(fp.depth)} mm), so its long side is drawn along its back`;
      out.push({
        severity: "warning",
        code: "W_FOOTPRINT_TRANSPOSED",
        ...ctx.at(f),
        message: `The ${name}${where} is drawn turned a quarter: its symbol is ${mm(s.w)} mm along its back and ${mm(s.h)} mm deep, but ${shape}.`,
        hints: [
          `Swap the two sides of \`size\` on ${ref}${swap ? ` (\`size ${swap.text}\`)` : ""}` + (turnable ? ", or keep the size and turn the symbol a quarter: add 90 to its `rotate` or take 90 from it, whichever puts its back where it belongs." : wide || backsOntoWall(f.category) ? "; the wall it backs onto states its turn." : `; \`against\` always backs a piece onto the wall. ${sideOnRecipe(f, ctx.frameOf(f))}`)
        ],
        ...swap ? {
          fixes: [
            {
              title: `swap the size to \`${swap.text}\`, the ${f.category}'s catalogue footprint the right way round`,
              applicability: "maybe-incorrect",
              fixId: "footprint-transposed",
              edits: [{ span: swap.span, newText: swap.text }]
            }
          ]
        } : {}
      });
    }
    return out;
  }
};
var ADULT_BEDS = /* @__PURE__ */ new Set(["bed", "double_bed", "bunk_bed"]);
var bedUndersized = {
  name: "bed-undersized",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_BED_UNDERSIZED"],
  check(ctx) {
    const out = [];
    const minLength = ctx.rules.bedMinLengthMm;
    const minWidth = ctx.rules.bedMinWidthMm;
    if (minLength === null && minWidth === null) return out;
    for (const f of ctx.furniture) {
      if (!ADULT_BEDS.has(f.category)) continue;
      const length2 = Math.max(f.size.w, f.size.h);
      const width = Math.min(f.size.w, f.size.h);
      const short = [];
      const keys = [];
      if (minLength !== null && length2 < minLength) {
        keys.push("bedMinLengthMm");
        const of = minLength === DEFAULT_RULESET.bedMinLengthMm ? "the shortest standard bed (a UK single, 90 \xD7 190 cm; Which? UK bed sizes)" : "`bedMinLengthMm`";
        short.push(`${mm(length2)} mm long, under the ${mm(minLength)} mm of ${of}: ${mm(minLength - length2)} mm short`);
      }
      if (minWidth !== null && width < minWidth) {
        keys.push("bedMinWidthMm");
        const of = minWidth === DEFAULT_RULESET.bedMinWidthMm ? "the narrowest standard bed (a UK small single, 75 \xD7 190 cm; Which? UK bed sizes)" : "`bedMinWidthMm`";
        short.push(`${mm(width)} mm wide, under the ${mm(minWidth)} mm of ${of}: ${mm(minWidth - width)} mm short`);
      }
      if (short.length === 0) continue;
      const name = f.label ?? f.category;
      const want = [
        minLength !== null ? `${mm(minLength)} mm long` : "",
        minWidth !== null ? `${mm(minWidth)} mm wide` : ""
      ].filter((s) => s !== "");
      const diag = {
        severity: "warning",
        code: "W_BED_UNDERSIZED",
        ...ctx.at(f),
        message: `The ${name}${inRoomPhrase(f, ctx)} is ${short.join(", and ")}.`,
        hints: [
          `Draw the ${name}${inRoomPhrase(f, ctx, true)} at least ${want.join(" and ")}, moving what it was cut to clear. A piece that is not a bed (an examination couch) has no catalogue family yet; the warning stands until it does.`
        ]
      };
      out.push(keys.length === 1 ? cite(ctx.rules, keys[0], diag) : diag);
    }
    return out;
  }
};

// src/lint/rules/entrance.ts
var ADD_DOOR = "Add a `door` (or a cased `opening`) on an `exterior` wall.";
var NO_WAY_IN = {
  message: "The plan has no exterior door or opening \u2014 there is no way into the building.",
  hint: ADD_DOOR
};
var kindWord = (kind) => kind === "elevator" ? "elevator" : kind === "escalator" ? "escalator" : "stair";
var landsOnNoRoom = (stop) => (stop.steps_off ? [stop.steps_off.below, stop.steps_off.above] : [stop.room]).includes(null);
function storeyGap(ctx, level) {
  const { building, verticals } = ctx;
  const reachable = building.reachableLevels ?? /* @__PURE__ */ new Set();
  if (reachable.size === 0) return NO_WAY_IN;
  const own = `Level ${level} has no exterior door or opening of its own`;
  const here = (building.connections ?? []).filter((c) => c.levels.includes(level));
  const stopOn = (c) => c.stops.find((s) => s.level === level);
  const landing = [...building.landedShafts ?? []].map((id) => here.find((c) => c.id === id)).find((c) => c !== void 0 && landsOnNoRoom(stopOn(c)));
  if (reachable.has(level) && landing !== void 0) {
    const word = kindWord(landing.kind);
    return {
      message: `${own}, and the ${word} that reaches it lands on no room here, so there is no floor to step off onto.`,
      hint: `Land ${word} \`${landing.id}\` on a room's floor on this storey, or add a room under it. Or: ${ADD_DOOR}`
    };
  }
  if (here.length > 0) {
    const stopElsewhere = (c) => c.stops.find((s) => s.level !== level && reachable.has(s.level));
    const dead = here.find((c) => stopElsewhere(c) !== void 0) ?? here[0];
    const word = kindWord(dead.kind);
    const other = stopElsewhere(dead);
    const several = `${own}, and none of the ${here.length} stairs, elevators or escalators that stop here leads from a room a person can walk to.`;
    if (other === void 0) {
      return {
        message: here.length > 1 ? several : `${own}, and the ${word} that stops here joins it only to storeys with no way in either.`,
        hint: `${capFirst(word)} \`${dead.id}\` stops on levels ${dead.levels.join(", ")}: join one of them to a storey with a way in. Or: ${ADD_DOOR}`
      };
    }
    const runHere = verticals.find((v) => v.id === dead.id);
    const near = building.shaftNeighbours?.get(dead.id);
    const from = other.level < level ? near?.below?.run : near?.above?.run;
    const travel = runHere && from ? other.level < level ? escalatorTravel(runHere, from, runHere) : escalatorTravel(runHere, runHere, from) : "both";
    if (here.length === 1 && dead.kind === "escalator" && travel === (other.level < level ? "down" : "up")) {
      return {
        message: `${own}, and the escalator that stops here only carries people away from it: both its stops write \`dir ${travel}\`.`,
        hint: `Escalator \`${dead.id}\` travels ${travel} at both its stops: write the stop on level ${other.level} as \`dir ${travel === "down" ? "up" : "down"}\` if it is the one that carries people here, or draw a second escalator that travels this way. Or: ${ADD_DOOR}`
      };
    }
    const room = roomToward(other, other.level < level ? "above" : "below");
    return {
      message: here.length > 1 ? several : `${own}, and the ${word} that stops here stands in a room nobody can walk to on level ${other.level}.`,
      hint: `On level ${other.level}, ${word} \`${dead.id}\` stands in room \`${room}\`: give that room a door from a room with a way in, or move the ${word} into one. Or: ${ADD_DOOR}`
    };
  }
  if (verticals.length > 0) {
    const runs = verticals.map((v) => `\`${v.id}\``).join(", ");
    return {
      message: verticals.length === 1 ? `${own}, and its ${kindWord(verticals[0].kind)} stops on no other storey, so nothing leads to it.` : `${own}, and none of its ${verticals.length} stairs, elevators or escalators stops on another storey, so nothing leads to it.`,
      hint: `Only the id joins two stops: give ${runs} the id of the run it meets on the storey above or below. Or: ${ADD_DOOR}`
    };
  }
  return {
    message: `${own}, and no stair, elevator or escalator joins it to another storey, so there is no way onto it.`,
    hint: `Draw a \`stair\` with one id on this storey and on a storey with a way in. Or: ${ADD_DOOR}`
  };
}
function waterGap(water, level) {
  const where = level === void 0 ? "The plan's" : `Level ${level}'s`;
  const what = water.length === 1 ? "only door to the outside opens" : `${water.length} doors to the outside all open`;
  const ids = water.map((e) => `\`${e.doorId}\``).join(", ");
  return {
    message: `${where} ${what} onto water, so there is no way into the building${level === void 0 ? "" : " on this storey"}.`,
    hint: `${ids} ${water.length === 1 ? "opens" : "open"} onto an \`outdoor water\` surface with nothing walkable drawn over it at the door: draw a \`deck\` or \`paving\` over the water there (a bridge), or move the water. Or: ${ADD_DOOR}`
  };
}
var noEntrance = {
  name: "no-entrance",
  family: "reachability",
  layer: "validity",
  stage: "openings",
  codes: ["W_NO_ENTRANCE"],
  check(ctx) {
    const { rooms, access, building, ir } = ctx;
    const reachedByShaft = building.arrivalRooms.length > 0;
    if (rooms.length > 0 && !access().hasEntrance && !reachedByShaft) {
      const named = (building.storeyCount ?? 1) > 1 && ir.level !== void 0;
      const water = access().edges.filter((e) => e.onto !== void 0);
      const gap = water.length > 0 ? waterGap(water, named ? ir.level : void 0) : named ? storeyGap(ctx, ir.level) : NO_WAY_IN;
      return [{ severity: "warning", code: "W_NO_ENTRANCE", message: gap.message, hints: [gap.hint] }];
    }
    return [];
  }
};
var exteriorDoorOntoRoof = {
  name: "exterior-door-onto-roof",
  family: "reachability",
  layer: "validity",
  stage: "openings",
  codes: ["W_EXTERIOR_DOOR_ONTO_ROOF"],
  check(ctx) {
    const roof = ctx.building.roofDoors;
    if (!roof || roof.size === 0) return [];
    const { rooms, connectors, access, at, nameOf } = ctx;
    const out = [];
    for (const c of connectors) {
      const below = roof.get(c.id);
      if (below === void 0) continue;
      const e = access().edges.find((x) => x.exterior && x.doorId === c.id);
      const roomId = e ? e.between[0] === EXTERIOR_NODE ? e.between[1] : e.between[0] : void 0;
      const room = rooms.find((r) => r.id === roomId);
      const what = c.kind === "door" ? "door" : "opening";
      out.push({
        severity: "warning",
        code: "W_EXTERIOR_DOOR_ONTO_ROOF",
        ...at(c),
        message: `The exterior ${what}${room ? ` from ${nameOf(room)}` : ""} opens over the footprint of level ${below}; if that is a roof, nobody arrives through it: draw a deck or balcony there, or make it a window.`,
        hints: [
          `\`${c.id}\` opens over level ${below}: draw an \`outdoor deck\` or \`balcony\` outside it if that is a roof, or the ground (an \`outdoor paving\` or \`lawn\`) if the site meets this storey there; or make it a window. Until then nobody arrives through it: the storey is walked from its other ways in.`
        ]
      });
    }
    return out;
  }
};

// src/lint/rules/furniture.ts
var furnitureOverlap = {
  name: "furniture-overlap",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_FURNITURE_OVERLAP"],
  check({ furniture, at }) {
    const out = [];
    for (let i = 0; i < furniture.length; i++) {
      for (let j = i + 1; j < furniture.length; j++) {
        const a = furniture[i];
        const b = furniture[j];
        if (!collidesInPlan(a.category, b.category)) continue;
        if (rectsOverlap(rectOf(a), rectOf(b))) {
          const nameI = a.label ?? a.category;
          const nameJ = b.label ?? b.category;
          const [under, hung] = drawsAlready(a.category, b.category) !== null ? [a, b] : [b, a];
          const without = drawsAlready(under.category, hung.category);
          out.push({
            severity: "warning",
            code: "W_FURNITURE_OVERLAP",
            ...at(b),
            message: `Furniture "${nameJ}" overlaps "${nameI}".`,
            hints: without === null ? ["Move or resize one piece so they don't intersect; leave a walkway between them."] : [
              `A \`${under.category}\` already draws a \`${hung.category}\` on it, so the plan shows two: delete the \`${hung.category}\`, or draw the unit under a wall-hung \`${hung.category}\` as a \`${without}\`, which draws none.`
            ]
          });
        }
      }
    }
    return out;
  }
};
var furnClearance = {
  name: "furn-clearance",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_FURN_CLEARANCE"],
  check({ furniture, at }) {
    const out = [];
    for (const f of furniture) {
      const clear = frontClearanceMm(f.category);
      if (clear <= 0) continue;
      if (f._clear?.front !== void 0 && f._clear.front >= clear) continue;
      const zone = frontClearanceRect(f, clear);
      for (const g of furniture) {
        if (g === f || requiresWall(g.category) || isUnderlay(g.category)) continue;
        if (rectsOverlap(zone, rectOf(g))) {
          const fn = f.label ?? f.category;
          const gn = g.label ?? g.category;
          const gap = frontGapMm(rectOf(f), zone, rectOf(g), clear);
          const short = shortfall(clear, gap);
          out.push({
            severity: "warning",
            code: "W_FURN_CLEARANCE",
            ...at(f),
            message: `Fixture "${fn}" needs ${mm(clear)} mm of clear space in front but "${gn}" leaves ${mm(gap)} mm (${mm(short)} mm short).`,
            hints: [
              `Move "${gn}" ${mm(short)} mm further from the front of "${fn}".`,
              `Or shrink "${gn}" by ${mm(short)} mm on the axis facing "${fn}".`,
              `Or turn "${fn}" (\`rotate 0|90|180|270\`) so its front faces clear floor \u2014 its back must stay on a wall.`,
              `Or move "${fn}" to a wall run with ${mm(clear)} mm of free floor in front of it.`
            ]
          });
          break;
        }
      }
    }
    return out;
  }
};
var fixtureFloating = {
  name: "fixture-floating",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_FIXTURE_FLOATING"],
  check({ furniture, ir, rules, wallSegs, at }) {
    const out = [];
    for (const f of furniture) {
      if (requiresWall(f.category) && !isAgainstWall(rectOf(f), ir.walls, rules.fixtureWallTolMm, wallSegs)) {
        const name = f.label ?? f.category;
        out.push({
          severity: "warning",
          code: "W_FIXTURE_FLOATING",
          ...at(f),
          message: `Fixture "${name}" is not against a wall.`,
          hints: ["Place it so one edge backs onto a wall \u2014 plumbing/venting runs in the wall."]
        });
      }
    }
    return out;
  }
};
function sizeTurnHint(size, walled, g, anchored) {
  const side = walled.join("/");
  const why = "a fixture's catalogued depth runs away from the wall it backs onto";
  const then = anchored ? "the anchor then derives the rotation" : null;
  if (g === null)
    return `Its plan \`size\` runs its depth along the wall on its ${side} side: swap W and H (${why}); ${then ?? "then add the `rotate` that backs it onto that wall"}.`;
  const local = g.k % 2 === 1 ? { w: size.h, h: size.w } : size;
  const turn = then ?? (walled.length === 1 ? `then add \`rotate ${actOnQuarterTurn(inverse(g), rotateForBackEdge(walled[0]))}\`` : "then add the `rotate` that backs it onto the wall you mean");
  return `Its ${fmt2(local.w)}x${fmt2(local.h)} size puts its depth along the wall on its ${side} side, so its symbol cannot face that wall without being squashed: write \`size ${fmt2(local.h)}x${fmt2(local.w)}\` (${why}); ${turn}.`;
}
var fixtureBackToRoom = {
  name: "fixture-back-to-room",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_FIXTURE_BACK_TO_ROOM"],
  readsFurniture: true,
  check({ furniture, ir, rooms, rules, wallSegs, at, frameOf, skip }) {
    const out = [];
    const polyRooms = rooms.filter((r) => r.poly);
    for (const f of furniture) {
      if (!orientationMatters(f.category)) continue;
      const cx = f.at.x + f.size.w / 2;
      const cy = f.at.y + f.size.h / 2;
      const inPoly = polyRooms.find((r) => pointInPolygon(cx, cy, r.poly));
      if (inPoly) {
        skip("non-rectangular-room", inPoly);
        continue;
      }
      const backing = wallBackedEdges(rectOf(f), ir.walls, rules.fixtureWallTolMm, wallSegs);
      const back = backEdgeForRotate(f.rotate);
      if (backing[back] !== null) continue;
      const walled = backedEdgeList(backing);
      if (walled.length === 0) continue;
      const name = f.label ?? f.category;
      const shape = backCandidateEdges(f.size, defaultFootprint(f.category));
      const targets = walled.filter((e) => shape.includes(e));
      const front = backEdgeForRotate((f.rotate ?? 0) + 180);
      if (targets.length === 0 && !backsOntoWall(f.category) && !walled.includes(front)) continue;
      const facing = targets.length === 1 ? rotateForBackEdge(targets[0]) : null;
      const g = frameOf(f);
      const unique = facing !== null && g !== null && f._facing === void 0 ? actOnQuarterTurn(inverse(g), facing) : null;
      out.push({
        severity: "warning",
        code: "W_FIXTURE_BACK_TO_ROOM",
        ...at(f),
        message: `Fixture "${name}" has its back to the room \u2014 the wall it stands against is on its ${walled.join("/")} side.`,
        hints: [
          unique !== null ? `Add \`rotate ${unique}\` so the symbol's back faces the wall (rotate 0 = back to the north).` : targets.length === 0 ? sizeTurnHint(f.size, walled, g, f._authored?.mode === "anchor") : "Give it an explicit `rotate` for the wall you mean it to back onto, or place it with `against wall <id>` / `in <room> anchor <edge>` and let the rotation be derived."
        ],
        ...unique !== null ? fixesFrom(fixtureRotateFix(f, unique)) : {}
      });
    }
    return out;
  }
};
var fixtureWrongRoom = {
  name: "fixture-wrong-room",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_FIXTURE_WRONG_ROOM"],
  check({ furniture, roomRects, rooms, nameOf, at }) {
    const out = [];
    for (const f of furniture) {
      if (f.room === void 0) continue;
      const rect = roomRects.get(f.room);
      if (!rect) continue;
      if (!rectInRoomBox(rectOf(f), rect)) {
        const name = f.label ?? f.category;
        const declared = rooms.find((r) => r.id === f.room);
        out.push({
          severity: "warning",
          code: "W_FIXTURE_WRONG_ROOM",
          ...at(f),
          message: `Fixture "${name}" is not inside ${declared ? `${nameOf(declared)}, the room it is declared in` : "its declared room"}.`,
          hints: [`Move it inside that room, or correct the \`in <roomId>\` (it says \`${f.room}\`).`]
        });
      }
    }
    return out;
  }
};
var furnitureWallCollision = {
  name: "furniture-wall-collision",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_FURNITURE_WALL_COLLISION"],
  check(ctx) {
    const { furniture, wallSegs, wallOpenings, at } = ctx;
    const out = [];
    for (const f of furniture) {
      const fr = rectOf(f);
      let hit;
      let depth = 0;
      for (const s of wallSegs) {
        const d = wallIntrusionDepth(fr, s, wallOpenings);
        if (d > WALL_COLLISION_SLACK_MM) {
          hit = s;
          depth = d;
          break;
        }
      }
      if (hit) {
        const name = f.label ?? f.category;
        const where = axisLine(hit);
        out.push({
          severity: "warning",
          code: "W_FURNITURE_WALL_COLLISION",
          ...at(f),
          message: `Furniture "${name}" penetrates ${where ? "the" : /^[aeiou]/i.test(hit.category) ? "an" : "a"} ${hit.category} wall${where} \u2014 ${mm(depth)} mm into its ${mm(hit.thickness)} mm thickness.`,
          hints: [collisionHint(f, fr, hit, ctx)]
        });
      }
    }
    return out;
  }
};
function axisLine(s) {
  if (s.arc) return "";
  if (s.a.x === s.b.x && s.a.y !== s.b.y) return ` at x ${mm(s.a.x)}`;
  if (s.a.y === s.b.y && s.a.x !== s.b.x) return ` at y ${mm(s.a.y)}`;
  return "";
}
function collisionHint(f, fr, hit, ctx) {
  const { wallSegs, roomRects } = ctx;
  const generic = isDerivedWall(ctx.ir.walls, hit) ? `Move or resize it so it clears ${wallRef(ctx.ir.walls, hit)} \u2014 against its face, not through it \u2014 or place it with \`in <room> anchor <edge> flush\`.` : `Move or resize it so it clears ${wallRef(ctx.ir.walls, hit)} \u2014 against its face, not through it \u2014 or place it with \`against wall <id>\` (whose \`offset\` is the distance along the wall to the piece's CENTRE) or \`in <room> anchor <edge> flush\`.`;
  const ag = f._authored;
  if (ag?.mode !== "against") return generic;
  const hosts = wallSegs.filter((s) => s.wallId === ag.wall || s.category === ag.wall);
  const wallIds = new Set(hosts.map((s) => s.wallId));
  if (wallIds.size !== 1) return generic;
  const host = hosts.find((s) => s.index === (ag.segment ?? 0));
  if (!host || host.arc) return generic;
  const d = unitOf2(host);
  if (d === null) return generic;
  const len = Math.hypot(host.b.x - host.a.x, host.b.y - host.a.y);
  const n = { x: -d.y, y: d.x };
  const along = (p) => (p.x - host.a.x) * d.x + (p.y - host.a.y) * d.y;
  const across = (p) => (p.x - host.a.x) * n.x + (p.y - host.a.y) * n.y;
  const corners = [
    { x: fr.x, y: fr.y },
    { x: fr.x + fr.w, y: fr.y + fr.h }
  ];
  const lo = Math.min(...corners.map(along));
  const hi = Math.max(...corners.map(along));
  const centre = (lo + hi) / 2;
  const half = (hi - lo) / 2;
  const written = ag.offset ?? len / 2;
  if (Math.abs(written - centre) > 1) return generic;
  const run = `\`offset\` is the distance along "${host.wallId}" to the piece's CENTRE, not its edge: at ${mm(centre)} this ${mm(hi - lo)} mm piece spans ${mm(lo)}\u2013${mm(hi)} along it, through ${wallRef(ctx.ir.walls, hit)}`;
  const hd = hit.arc ? null : unitOf2(hit);
  if (hd !== null && Math.abs(hd.x * d.x + hd.y * d.y) > 1 - 1e-9)
    return `${run}, which runs along it: reduce the piece's depth.`;
  const nlo = Math.min(...corners.map(across));
  const nhi = Math.max(...corners.map(across));
  const raw = [Math.ceil(half), Math.floor(len - half)];
  for (const s of wallSegs) {
    const sd = s.arc ? null : unitOf2(s);
    if (sd === null || Math.abs(sd.x * d.x + sd.y * d.y) > 1e-9) continue;
    const a = across(s.a);
    const b = across(s.b);
    if (Math.max(a, b) <= nlo || Math.min(a, b) >= nhi) continue;
    const p = along(s.a);
    raw.push(Math.floor(p - s.thickness / 2 - half), Math.ceil(p + s.thickness / 2 + half));
  }
  const room = f.room !== void 0 ? roomRects.get(f.room) : void 0;
  const obstacles = ctx.furniture.filter((o) => o !== f).map((o) => rectOf(o));
  for (const o of ctx.openings) {
    const landing = doorLandingRect(o, ctx.rules.doorwayLandingMm);
    if (landing) obstacles.push(landing);
  }
  for (const door of ctx.doors) {
    const landing = doorLandingRect(door, ctx.rules.doorwayLandingMm);
    if (landing) obstacles.push(landing);
    for (const sw of doorLeaves(door)) {
      const r = sw.radius + ctx.rules.swingClearanceMm;
      obstacles.push({ x: sw.hinge.x - r, y: sw.hinge.y - r, w: 2 * r, h: 2 * r });
    }
  }
  for (const o of obstacles) {
    const oc = [
      { x: o.x, y: o.y },
      { x: o.x + o.w, y: o.y + o.h }
    ];
    if (Math.max(...oc.map(across)) <= nlo || Math.min(...oc.map(across)) >= nhi) continue;
    raw.push(Math.floor(Math.min(...oc.map(along)) - half), Math.ceil(Math.max(...oc.map(along)) + half));
  }
  const clear = (o) => {
    if (o - half < 0 || o + half > len) return false;
    const shift = o - centre;
    const moved = { x: fr.x + d.x * shift, y: fr.y + d.y * shift, w: fr.w, h: fr.h };
    if (room !== void 0 && !rectInRoomBox(moved, room)) return false;
    return placementClear(ctx, moved, f.category, f.rotate ?? 0, f);
  };
  const valid = [...new Set(raw)].filter(clear).sort((a, b) => Math.abs(a - centre) - Math.abs(b - centre) || a - b);
  if (valid.length > 0) return `${run}. \`offset ${mm(valid[0])}\` clears it.`;
  const where = f.room !== void 0 ? ` inside "${f.room}"` : "";
  return `${run}, and no position along "${host.wallId}"${where} clears every wall: move it to another wall or shorten it.`;
}
function unitOf2(s) {
  if (s.arc) return null;
  const l = Math.hypot(s.b.x - s.a.x, s.b.y - s.a.y);
  return l > 0 ? { x: (s.b.x - s.a.x) / l, y: (s.b.y - s.a.y) / l } : null;
}

// src/analyze/unassigned-pieces.ts
var CLEAR_TOL_MM = 1e-3;
var NULL_LOOP_MM2 = 1;
var TURN_EPS = 1e-9;
var edgeBox = (e) => e.t === "line" ? lineBox(e.a, e.b) : {
  minX: e.arc.center.x - e.arc.r,
  minY: e.arc.center.y - e.arc.r,
  maxX: e.arc.center.x + e.arc.r,
  maxY: e.arc.center.y + e.arc.r
};
function tangentAt(e, p) {
  if (e.t === "line") {
    const dx = e.b.x - e.a.x;
    const dy = e.b.y - e.a.y;
    const l = Math.hypot(dx, dy);
    return l > 0 ? { x: dx / l, y: dy / l } : { x: 0, y: 0 };
  }
  const { center, r, sweep } = e.arc;
  const s = sweep >= 0 ? 1 : -1;
  return { x: -s * (p.y - center.y) / r, y: s * (p.x - center.x) / r };
}
var turnOf = (d, t) => Math.atan2(d.x * t.y - d.y * t.x, d.x * t.x + d.y * t.y);
var bendOf = (e) => e.t === "line" ? 0 : e.arc.sweep >= 0 ? 1 / e.arc.r : -1 / e.arc.r;
function directed(fp) {
  const { piece, curve } = fp;
  const forward = piece.side === 1;
  let edge;
  if (curve.t === "line") {
    edge = forward ? { t: "line", a: piece.p0, b: piece.p1 } : { t: "line", a: piece.p1, b: piece.p0 };
  } else {
    const arc = curve.arc;
    const sub3 = {
      center: arc.center,
      r: arc.r,
      a: piece.p0,
      b: piece.p1,
      sweep: arc.sweep * (piece.t1 - piece.t0),
      start: arc.start + arc.sweep * piece.t0
    };
    edge = { t: "arc", arc: forward ? sub3 : reverseArc(sub3) };
  }
  return { edge, box: edgeBox(edge), signed: piece.signed, from: fp };
}
function unassignedPieces(pieces, admit) {
  if (!admit(pieces.length * pieces.length)) return "unafforded";
  const edges = pieces.map(directed);
  const intern = new PointInterner();
  const fromKey = [];
  const toKey = [];
  for (const e of edges) {
    fromKey.push(pointKey(intern.get(edgeStart(e.edge))));
    toKey.push(pointKey(intern.get(edgeEnd(e.edge))));
  }
  const leaving = /* @__PURE__ */ new Map();
  fromKey.forEach((k, i) => {
    const list = leaving.get(k);
    if (list) list.push(i);
    else leaving.set(k, [i]);
  });
  const next = edges.map((e, i) => {
    const d = tangentAt(e.edge, edgeEnd(e.edge));
    let best = -1;
    let bestTurn = 0;
    let bestBend = 0;
    for (const j of leaving.get(toKey[i]) ?? []) {
      const turn = turnOf(d, tangentAt(edges[j].edge, edgeStart(edges[j].edge)));
      const bend = bendOf(edges[j].edge);
      if (best < 0 || turn > bestTurn + TURN_EPS || Math.abs(turn - bestTurn) <= TURN_EPS && bend > bestBend) {
        best = j;
        bestTurn = turn;
        bestBend = bend;
      }
    }
    return best;
  });
  const used = edges.map(() => false);
  const loops = [];
  for (let i = 0; i < edges.length; i++) {
    if (used[i]) continue;
    const loop = [];
    let area = 0;
    let cur = i;
    for (; ; ) {
      used[cur] = true;
      loop.push(cur);
      area += edges[cur].signed;
      const nx = next[cur];
      if (nx === i) break;
      if (nx < 0 || used[nx]) return "unread";
      cur = nx;
    }
    if (Math.abs(area) >= NULL_LOOP_MM2) loops.push({ edges: loop, area });
  }
  const outer = loops.filter((l) => l.area > 0);
  const holes = loops.filter((l) => l.area < 0);
  const asEdges = (l) => l.edges.map((k) => edges[k].edge);
  const outerEdges = outer.map(asEdges);
  if (!admit(holes.length * outerEdges.reduce((n, l) => n + l.length, 0))) return "unafforded";
  const holesOf = outer.map(() => []);
  for (let h = 0; h < holes.length; h++) {
    const probe = edges[holes[h].edges[0]].from.piece.mid;
    let best = -1;
    outer.forEach((o, k) => {
      if (loopWinding(outerEdges[k], probe) === 0) return;
      if (best < 0 || o.area < outer[best].area) best = k;
    });
    if (best < 0) return "unread";
    holesOf[best].push(h);
  }
  return outer.map((o, k) => {
    const members = [o, ...holesOf[k].map((h) => holes[h])];
    const all = members.flatMap((l) => l.edges.map((i) => edges[i]));
    const owners = [...new Set(all.map((e) => e.from.owner).filter((n) => n >= 0))].sort((a, b) => a - b);
    const onWalls = all.filter((e) => e.from.owner < 0);
    return {
      area: members.reduce((n, l) => n + l.area, 0),
      owners,
      wallMids: onWalls.map((e) => e.from.piece.mid),
      curvedWall: onWalls.some((e) => e.edge.t === "arc"),
      loops: members.map(asEdges)
    };
  });
}
var grow2 = (b, by) => ({
  minX: b.minX - by,
  minY: b.minY - by,
  maxX: b.maxX + by,
  maxY: b.maxY + by
});
function holdsCircle(piece, diameter, admit) {
  const r = diameter / 2;
  if (!(r > 0)) return piece.area > 0;
  const edges = piece.loops.flat();
  const offsets = [];
  const candidates = [];
  const vertices = new PointInterner();
  const seen = /* @__PURE__ */ new Set();
  for (const e of edges) {
    const v = vertices.get(edgeStart(e));
    const key = pointKey(v);
    if (!seen.has(key)) {
      seen.add(key);
      offsets.push({ t: "circle", c: v, r, box: grow2({ minX: v.x, minY: v.y, maxX: v.x, maxY: v.y }, r) });
    }
    const box = grow2(edgeBox(e), r);
    if (e.t === "line") {
      const d = { x: e.b.x - e.a.x, y: e.b.y - e.a.y };
      const len = Math.hypot(d.x, d.y);
      if (!(len > 0)) continue;
      const n = { x: -d.y / len, y: d.x / len };
      const p = { x: e.a.x + n.x * r, y: e.a.y + n.y * r };
      offsets.push({ t: "line", p, d, box });
      candidates.push(p, { x: e.b.x + n.x * r, y: e.b.y + n.y * r });
    } else {
      const { center, r: R, sweep } = e.arc;
      const rho = sweep > 0 ? R - r : R + r;
      if (Math.abs(rho) <= CLEAR_TOL_MM) candidates.push(center);
      if (!(rho > CLEAR_TOL_MM)) continue;
      offsets.push({ t: "circle", c: center, r: rho, box });
      for (const q of [e.arc.a, e.arc.b])
        candidates.push({
          x: center.x + (q.x - center.x) * rho / R,
          y: center.y + (q.y - center.y) * rho / R
        });
    }
  }
  if (!admit(offsets.length * offsets.length)) return null;
  for (let i = 0; i < offsets.length; i++) {
    const f = offsets[i];
    for (let j = i + 1; j < offsets.length; j++) {
      const g = offsets[j];
      if (!boxesMeet2(f.box, g.box, 0)) continue;
      if (f.t === "line" && g.t === "line") {
        const m = meetLines(f.p, f.d, g.p, g.d);
        if (m) candidates.push(m);
      } else if (f.t === "circle" && g.t === "circle") {
        candidates.push(...circleCircle(f.c, f.r, g.c, g.r));
      } else {
        const [ln, ci] = f.t === "line" ? [f, g] : [g, f];
        for (const s of lineCircleParams(ln.p, ln.d, ci.c, ci.r))
          candidates.push({ x: ln.p.x + ln.d.x * s, y: ln.p.y + ln.d.y * s });
      }
    }
  }
  if (!admit(candidates.length * 2 * edges.length)) return null;
  const reach = r - CLEAR_TOL_MM;
  for (const q of candidates) {
    if (!Number.isFinite(q.x) || !Number.isFinite(q.y)) continue;
    let clear = true;
    for (const e of edges) {
      const d = e.t === "line" ? distPointToSegment(q, e.a, e.b) : distPointToArc(q, e.arc);
      if (d < reach) {
        clear = false;
        break;
      }
    }
    if (!clear) continue;
    let w = 0;
    for (const l of piece.loops) w += loopWinding(l, q);
    if (w !== 0) return true;
  }
  return false;
}

// src/lint/rules/enclosure.ts
var OPEN_PLAN = /* @__PURE__ */ new Set(["kitchen", "dining", "living"]);
var BOUNDARY_FIXTURES = /* @__PURE__ */ new Set(["counter", "bar_counter", "island"]);
var RUN_PROBE_MM = 50;
var MIN_INSIDE_SHARE = 0.5;
var DEFAULT_PARTITION_MM = 100;
var EPS2 = 1e-6;
function listOf2(names) {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
function runWords(p, q) {
  if (Math.abs(p.x - q.x) < EPS2)
    return `on the line x ${mm(p.x)}, y ${mm(Math.min(p.y, q.y))}\u2013${mm(Math.max(p.y, q.y))}`;
  if (Math.abs(p.y - q.y) < EPS2)
    return `on the line y ${mm(p.y)}, x ${mm(Math.min(p.x, q.x))}\u2013${mm(Math.max(p.x, q.x))}`;
  return `from (${mm(p.x)}, ${mm(p.y)}) to (${mm(q.x)}, ${mm(q.y)})`;
}
var SAME_LINE_MM = 1;
function clipStrip(poly, across, half) {
  let pts = [...poly];
  for (const sign of [1, -1]) {
    const lim = half + EPS2;
    const inside = (p) => sign * across(p) <= lim;
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const ia = inside(a);
      const ib = inside(b);
      if (ia) out.push(a);
      if (ia !== ib) {
        const fa = sign * across(a) - lim;
        const fb = sign * across(b) - lim;
        const t = fa / (fa - fb);
        out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      }
    }
    pts = out;
    if (pts.length === 0) break;
  }
  return pts;
}
function gapsOf(covered, len) {
  const sorted = covered.map(([a, b]) => [Math.max(0, a), Math.min(len, b)]).filter(([a, b]) => b > a).sort((a, b) => a[0] - b[0]);
  const out = [];
  let at = 0;
  for (const [a, b] of sorted) {
    if (a > at) out.push([at, a]);
    at = Math.max(at, b);
  }
  if (len > at) out.push([at, len]);
  return out;
}
var RUN_BOX_PAD_MM = 1;
function runCandidates(ctx, pad = RUN_BOX_PAD_MM) {
  const straight = ctx.wallSegs.filter((s) => !s.arc);
  const links = [...ctx.connectors, ...ctx.openRuns];
  const grow3 = (minX, minY, maxX, maxY, by) => ({
    minX: minX - by,
    minY: minY - by,
    maxX: maxX + by,
    maxY: maxY + by
  });
  const segBoxes = straight.map(
    (s) => grow3(
      Math.min(s.a.x, s.b.x),
      Math.min(s.a.y, s.b.y),
      Math.max(s.a.x, s.b.x),
      Math.max(s.a.y, s.b.y),
      s.thickness / 2 + WALL_BODY_SLACK_MM + pad
    )
  );
  const linkBoxes = links.map(
    (c) => grow3(
      c.at.x,
      c.at.y,
      c.at.x,
      c.at.y,
      Math.abs(c.width) / 2 + (c.host?.thickness ?? 0) / 2 + WALL_BODY_SLACK_MM + pad
    )
  );
  const segsNear = overlapIndex(segBoxes);
  const linksNear = overlapIndex(linkBoxes);
  return {
    straight,
    links,
    hits: (run) => {
      const box = runBox(run, pad);
      return { segs: segsNear(box), links: linksNear(box) };
    },
    counters: ctx.furniture.filter((f) => BOUNDARY_FIXTURES.has(f.category)).map((f) => rectRing(rectOf(f)))
  };
}
function runBox(run, pad) {
  const by = run.sep / 2 + pad;
  return {
    minX: Math.min(run.p.x, run.q.x) - by,
    minY: Math.min(run.p.y, run.q.y) - by,
    maxX: Math.max(run.p.x, run.q.x) + by,
    maxY: Math.max(run.p.y, run.q.y) + by
  };
}
function sharedRuns(ctx, a, b) {
  const ba = ctx.roomRects.get(a.id);
  const bb = ctx.roomRects.get(b.id);
  const tol = ctx.rules.tolMm;
  const ringA = roomRing2(ba);
  const ringB = roomRing2(bb);
  const inA = (p) => pointInRoomBox(p, ba);
  const inB = (p) => pointInRoomBox(p, bb);
  const pieces = [];
  for (let i = 0; i < ringA.length; i++) {
    const a1 = ringA[i];
    const a2 = ringA[(i + 1) % ringA.length];
    const la = Math.hypot(a2.x - a1.x, a2.y - a1.y);
    if (la < EPS2) continue;
    const e = { x: (a2.x - a1.x) / la, y: (a2.y - a1.y) / la };
    const en = { x: -e.y, y: e.x };
    for (let j = 0; j < ringB.length; j++) {
      const b1 = ringB[j];
      const b2 = ringB[(j + 1) % ringB.length];
      if (collinearOverlapLength(a1, a2, b1, b2, tol) <= EPS2) continue;
      const off = (b1.x - a1.x) * en.x + (b1.y - a1.y) * en.y;
      const t1 = (b1.x - a1.x) * e.x + (b1.y - a1.y) * e.y;
      const t2 = (b2.x - a1.x) * e.x + (b2.y - a1.y) * e.y;
      const lo = Math.max(0, Math.min(t1, t2));
      const hi = Math.min(la, Math.max(t1, t2));
      if (hi - lo <= EPS2) continue;
      const at = (t) => ({ x: a1.x + e.x * t + en.x * off / 2, y: a1.y + e.y * t + en.y * off / 2 });
      const mid = at((lo + hi) / 2);
      const d = Math.abs(off) / 2 + RUN_PROBE_MM;
      const plus = { x: mid.x + en.x * d, y: mid.y + en.y * d };
      const minus = { x: mid.x - en.x * d, y: mid.y - en.y * d };
      const opposite = inA(minus) && inB(plus) && !inA(plus) && !inB(minus) || inA(plus) && inB(minus) && !inA(minus) && !inB(plus);
      if (!opposite) continue;
      const u = e.x > EPS2 || Math.abs(e.x) <= EPS2 && e.y > 0 ? e : { x: -e.x, y: -e.y };
      const n = { x: -u.y, y: u.x };
      const p = at(lo);
      const q = at(hi);
      const sp = p.x * u.x + p.y * u.y;
      const sq = q.x * u.x + q.y * u.y;
      pieces.push({ u, n, c: p.x * n.x + p.y * n.y, s0: Math.min(sp, sq), s1: Math.max(sp, sq), sep: Math.abs(off) });
    }
  }
  pieces.sort((x, y) => x.u.x - y.u.x || x.u.y - y.u.y || x.c - y.c || x.s0 - y.s0);
  const out = [];
  let cur = null;
  const flush = () => {
    if (!cur) return;
    const p = { x: cur.u.x * cur.s0 + cur.n.x * cur.c, y: cur.u.y * cur.s0 + cur.n.y * cur.c };
    const q = { x: cur.u.x * cur.s1 + cur.n.x * cur.c, y: cur.u.y * cur.s1 + cur.n.y * cur.c };
    out.push({ p, q, len: cur.s1 - cur.s0, sep: cur.sep });
  };
  for (const x of pieces) {
    const sameLine = cur !== null && Math.abs(cur.u.x - x.u.x) <= EPS2 && Math.abs(cur.u.y - x.u.y) <= EPS2 && Math.abs(cur.c - x.c) <= SAME_LINE_MM;
    if (cur !== null && sameLine && x.s0 <= cur.s1 + EPS2) {
      cur = { u: cur.u, n: cur.n, c: cur.c, s0: cur.s0, s1: Math.max(cur.s1, x.s1), sep: Math.max(cur.sep, x.sep) };
      continue;
    }
    flush();
    cur = { ...x };
  }
  flush();
  return out;
}
function openStretches(ctx, run, near) {
  const { p, q, len, sep } = run;
  const u = { x: (q.x - p.x) / len, y: (q.y - p.y) / len };
  const n = { x: -u.y, y: u.x };
  const along = (x) => (x.x - p.x) * u.x + (x.y - p.y) * u.y;
  const across = (x) => (x.x - p.x) * n.x + (x.y - p.y) * n.y;
  const hit = near.hits(run);
  const straight = hit.segs.map((i) => near.straight[i]);
  const links = hit.links.map((i) => near.links[i]);
  ctx.work.boundaryRunTests += straight.length + links.length + near.counters.length;
  const covered = edgeWallCover(p, q, straight, ctx.rules.tolMm, { halfGap: sep / 2, slack: WALL_BODY_SLACK_MM });
  for (const s of straight) {
    const dx = s.b.x - s.a.x;
    const dy = s.b.y - s.a.y;
    const sl = Math.hypot(dx, dy);
    if (sl < EPS2 || Math.abs(u.x * dy - u.y * dx) / sl <= 1e-9) continue;
    const h = s.thickness / 2;
    const sn = { x: -dy / sl * h, y: dx / sl * h };
    const quad = [
      { x: s.a.x + sn.x, y: s.a.y + sn.y },
      { x: s.b.x + sn.x, y: s.b.y + sn.y },
      { x: s.b.x - sn.x, y: s.b.y - sn.y },
      { x: s.a.x - sn.x, y: s.a.y - sn.y }
    ];
    const acr = quad.map(across);
    const half = sep / 2;
    if (!(Math.min(...acr) < -half - EPS2 && Math.max(...acr) > half + EPS2)) continue;
    const clipped = clipStrip(quad, across, half);
    if (clipped.length === 0) continue;
    const al = clipped.map(along);
    const lo = Math.min(...al);
    const hi = Math.max(...al);
    if (lo <= EPS2 || hi >= len - EPS2) continue;
    covered.push([lo, hi]);
  }
  let connector = false;
  for (const c of links) {
    const half = (c.host?.thickness ?? 0) / 2;
    if (Math.abs(across(c.at)) - half - WALL_BODY_SLACK_MM > sep / 2) continue;
    const s = along(c.at);
    if (s + c.width / 2 <= 0 || s - c.width / 2 >= len) continue;
    covered.push([s - c.width / 2, s + c.width / 2]);
    connector = true;
  }
  const counters = [];
  for (const corners of near.counters) {
    const ns = corners.map(across);
    if (!(Math.min(...ns) < 0 && Math.max(...ns) > 0)) continue;
    const ss = corners.map(along);
    counters.push([Math.min(...ss), Math.max(...ss)]);
  }
  const bareRun = covered.length === 0 && counters.length === 0;
  const out = [];
  for (const [lo, hi] of gapsOf(covered, len)) {
    const inGap = counters.map(([a, b]) => [Math.max(a, lo), Math.min(b, hi)]).filter(([a, b]) => b > a).map(([a, b]) => [a - lo, b - lo]);
    if (inGap.length > 0) {
      const leftOpen = gapsOf(inGap, hi - lo).reduce((t, [a, b]) => t + (b - a), 0);
      if (leftOpen <= ctx.rules.maxBoundaryGapMm + EPS2) continue;
    }
    out.push({ run, lo, hi, bare: bareRun, connector });
  }
  return out;
}
var boxesNear = (a, b, tol) => a.x <= b.x + b.w + tol && b.x <= a.x + a.w + tol && a.y <= b.y + b.h + tol && b.y <= a.y + a.h + tol;
function onArcEdge(run, a, b, tol) {
  const mid = { x: (run.p.x + run.q.x) / 2, y: (run.p.y + run.q.y) / 2 };
  for (const r of [a, b]) {
    for (const e of r.edges ?? []) {
      if (e.t !== "arc" || !arcContainsRay(e.arc, mid)) continue;
      const sag = e.arc.r * (1 - Math.cos(Math.abs(e.arc.sweep) / arcSteps(e.arc) / 2));
      if (distPointToArc(mid, e.arc) <= tol + sag) return true;
    }
  }
  return false;
}
var boundaryNoWall = {
  name: "boundary-no-wall",
  family: "enclosure",
  layer: "validity",
  stage: "walls",
  codes: ["W_BOUNDARY_NO_WALL"],
  check(ctx) {
    const out = [];
    const max = ctx.rules.maxBoundaryGapMm;
    const tol = ctx.rules.tolMm;
    const rooms = ctx.rooms;
    const thinnest = ctx.ir.walls.reduce(
      (t, w) => w.category === "partition" ? Math.min(t, w.thickness) : t,
      Number.POSITIVE_INFINITY
    );
    const rects = rooms.map((r) => ctx.roomRects.get(r.id));
    const openPlan = [];
    const isOpenPlan = (i) => openPlan[i] ??= [...roomUses(rooms[i])].some((x) => OPEN_PLAN.has(x));
    let near = null;
    for (let j = 0; j < rooms.length; j++) {
      const b = rooms[j];
      if (b.circle) continue;
      for (let i = 0; i < j; i++) {
        const a = rooms[i];
        if (a.circle) continue;
        if (!boxesNear(rects[i], rects[j], tol)) continue;
        if (isOpenPlan(i) && isOpenPlan(j)) continue;
        near ??= runCandidates(ctx);
        const runs = a.edges || b.edges ? sharedRuns(ctx, a, b).filter((run2) => !onArcEdge(run2, a, b, tol)) : sharedRuns(ctx, a, b);
        const stretches = runs.flatMap((run2) => openStretches(ctx, run2, near));
        if (stretches.length === 0) continue;
        const worst = stretches.reduce((w, s) => s.hi - s.lo > w.hi - w.lo ? s : w);
        const gapLen = worst.hi - worst.lo;
        if (gapLen <= max + EPS2) continue;
        const { run } = worst;
        const u = { x: (run.q.x - run.p.x) / run.len, y: (run.q.y - run.p.y) / run.len };
        const ends = [worst.lo, worst.hi].map((s) => ({ x: run.p.x + u.x * s, y: run.p.y + u.y * s })).sort((m, k) => Math.round(m.x) - Math.round(k.x) || m.y - k.y);
        const g0 = ends[0];
        const g1 = ends[1];
        const na = ctx.nameOf(a);
        const nb = ctx.nameOf(b);
        const reason = (it) => worst.connector ? `A door or opening on the run joins them, but through ${it} they are one space, so privacy and enclosure are read as if it were walled.` : `Through ${it} they are one space that anyone walks through, but no door or opening joins them in the plan, so routes, privacy and enclosure are read as if it were walled.`;
        const message = worst.bare && Math.abs(gapLen - run.len) <= EPS2 ? `${capFirst(na)} and ${nb} have no wall between them: they meet along ${mm(run.len)} mm ${runWords(run.p, run.q)} with no wall, door or opening anywhere on it, wider than a ${mm(max)} mm doorway. ${reason("that boundary")}` : `The boundary between ${na} and ${nb} is open for ${mm(gapLen)} mm (${runWords(g0, g1).replace(/^on the line /, "")}), wider than a ${mm(max)} mm doorway: they meet along ${mm(run.len)} mm ${runWords(run.p, run.q)}, and that stretch has no wall, door or opening. ${reason("that stretch")}`;
        const thick = run.sep > EPS2 ? run.sep : Number.isFinite(thinnest) ? thinnest : DEFAULT_PARTITION_MM;
        const stmt = `wall partition thickness ${mm(thick)} { (${mm(g0.x)},${mm(g0.y)}) (${mm(g1.x)},${mm(g1.y)}) }`;
        out.push(
          cite(ctx.rules, "maxBoundaryGapMm", {
            severity: "warning",
            code: "W_BOUNDARY_NO_WALL",
            ...ctx.at(b),
            message,
            hints: [
              `Draw the missing partition, e.g. \`${stmt}\`, and put a \`door\` in it if the two rooms should connect.`,
              `If they are one space by design, draw that wall with a cased \`opening\` across the gap, so the plan says how they join.`,
              `Accept it if the boundary is closed by something the plan does not draw (a fixed screen, a balustrade, a level change).`,
              `The rooms are "${a.id}" and "${b.id}".`
            ]
          })
        );
      }
    }
    return out;
  }
};
var CAP_OF = {
  "too-many-segments": "regions",
  "too-many-wall-contacts": "regions",
  "too-many-faces": "regions",
  "too-many-face-curves": "regions",
  "too-many-loops-per-cell": "nested-regions",
  "too-many-face-rooms": "room-region-pairs",
  "too-many-room-curves": "room-region-pairs",
  "too-many-candidate-tests": "point-tests"
};
var FACES = /* @__PURE__ */ new WeakMap();
var facesOf = (ctx) => {
  const ir = ctx.ir;
  if (!FACES.has(ir)) FACES.set(ir, wallFaces(ir.walls, [...ctx.rooms, ...nonRoomCover(ctx)], ctx.rooms));
  const wf = FACES.get(ir) ?? null;
  if (wf === null) return null;
  if ("refused" in wf) {
    ctx.skip("enclosure-budget", void 0, CAP_OF[wf.refused]);
    return null;
  }
  return wf;
};
function faceHasOpening(ctx, wf, fi) {
  return [...ctx.connectors, ...ctx.windows].some((c) => {
    if (!c.host) return false;
    const probes = wallFaceProbes(c.host, c.at, Math.max(c.host.thickness, 1));
    return wf.faceAt(probes.plus) === fi || wf.faceAt(probes.minus) === fi;
  });
}
function wallsRound(ctx, wf, fi) {
  const mids = wf.faces[fi].loop.map(edgeMid);
  const ids = /* @__PURE__ */ new Set();
  for (const s of ctx.wallSegs) {
    if (mids.some((m) => distPointToWallSegment(m, s) <= s.thickness / 2 + 1)) ids.add(s.wallId);
  }
  return ctx.ir.walls.filter((w) => ids.has(w.id));
}
function roomsBeyond(ctx, wf, fi) {
  const found = /* @__PURE__ */ new Set();
  for (const e of wf.faces[fi].loop) {
    const m = edgeMid(e);
    const t = edgeTangentAt(e, m);
    const n = { x: -t.y, y: t.x };
    const inward = wf.faceAt({ x: m.x + n.x, y: m.y + n.y }) === fi ? 1 : -1;
    let thick = 0;
    for (const s of ctx.wallSegs)
      if (distPointToWallSegment(m, s) <= s.thickness / 2 + 1) thick = Math.max(thick, s.thickness);
    const d = -inward * (thick + RUN_PROBE_MM);
    const probe = { x: m.x + n.x * d, y: m.y + n.y * d };
    for (const r of ctx.rooms) if (pointInRoomBox(probe, ctx.roomRects.get(r.id))) found.add(r.id);
  }
  return ctx.rooms.filter((r) => found.has(r.id));
}
function nonRoomCover(ctx) {
  const out = [];
  for (const e of ctx.ir.elements) {
    if (e.kind === "outdoor")
      out.push({
        id: e.id,
        at: e.at,
        size: e.size,
        ...e.poly ? { poly: e.poly } : {}
      });
    else if (e.kind === "void") out.push({ id: e.id, at: e.at, size: e.size, ...e.poly ? { poly: e.poly } : {} });
  }
  for (const v of ctx.verticals) {
    for (const r of piecesOf(v)) out.push({ id: v.id, at: { x: r.x, y: r.y }, size: { w: r.w, h: r.h } });
  }
  return out;
}
var floorUnassigned = {
  name: "floor-unassigned",
  family: "enclosure",
  layer: "validity",
  stage: "openings",
  codes: ["W_FLOOR_UNASSIGNED"],
  check(ctx) {
    if (ctx.rooms.length === 0) return [];
    const wf = facesOf(ctx);
    if (!wf || wf.faces.length === 0) return [];
    const found = [];
    const extra = nonRoomCover(ctx);
    const cover = [...ctx.rooms, ...extra];
    let left = MAX_EVAL_STEPS;
    let unafforded = false;
    let unread = false;
    const admit = (units) => {
      if (units > left) {
        unafforded = true;
        return false;
      }
      left -= units;
      return true;
    };
    for (let fi = 0; fi < wf.faces.length; fi++) {
      const pieces = [];
      const c = faceCover(wf, fi, cover, pieces);
      if (!c) continue;
      const covered = 1 - c.unassigned / c.area;
      if (c.unassigned / 1e6 < ctx.rules.minUnassignedM2 - EPS2) continue;
      const bordering = c.bordering.filter((k) => k < ctx.rooms.length).map((k) => ctx.rooms[k]);
      if (bordering.length === 0 && !faceHasOpening(ctx, wf, fi)) continue;
      if (covered >= ctx.rules.minFaceCoverRatio - EPS2) {
        const s = standingRoom(ctx, wf, fi, c, pieces, admit);
        if (s === "unread") unread = true;
        else if (s) found.push(s);
        continue;
      }
      const walls = wallsRound(ctx, wf, fi);
      const beyond = bordering.length === 0 ? roomsBeyond(ctx, wf, fi) : [];
      const names = (rs) => listOf2(rs.map((r) => ctx.nameOf(r)));
      const where = bordering.length > 0 ? ` next to ${names(bordering)}` : beyond.length > 0 ? `, behind the walls of ${names(beyond)},` : "";
      const pct = Math.floor(covered * 1e3) / 10;
      const site = bordering[0] ?? walls[0];
      const authored = walls.filter((w) => w._idAuthored === true).map((w) => `"${w.id}"`);
      const idHint2 = [
        bordering.length > 0 ? `The rooms are ${bordering.map((r) => `"${r.id}"`).join(", ")}` : "",
        authored.length > 0 ? `the walls round it are ${authored.join(", ")}` : ""
      ].filter(Boolean).join("; ");
      const siteKey = bordering.length > 0 ? ctx.rooms.indexOf(bordering[0]) : ctx.rooms.length + (walls[0] ? ctx.ir.walls.indexOf(walls[0]) : ctx.ir.walls.length);
      found.push({
        key: [siteKey, -Math.round(c.unassigned), -Math.round(c.area)],
        // RM1.6b: no `rule`. The warning needs BOTH the cover ratio under `minFaceCoverRatio` and
        // the unassigned floor at least `minUnassignedM2`, and raising either one silences it, so
        // two ruleset numbers hold every warning at once and neither alone decided it.
        d: {
          severity: "warning",
          code: "W_FLOOR_UNASSIGNED",
          ...site ? ctx.at(site) : {},
          message: `${fmt2(Math.round(c.unassigned / 1e4) / 100)} m\xB2 of walled floor${where} is in no room: the walls there enclose ${fmt2(Math.round(c.area / 1e4) / 100)} m\xB2 and rooms cover ${fmt2(pct)} % of it, under ${fmt2(ctx.rules.minFaceCoverRatio * 100)} %. Floor inside the walls that no room claims has no use, no area and no route the plan can check.`,
          hints: [
            bordering.length > 0 ? `Extend ${listOf2(bordering.map((r) => `"${ctx.labelOf(r)}"`))} over it, draw a room on it, or move the walls in to the rooms' edges.` : "Draw a room on it, or move the walls so they enclose only rooms.",
            "If it is open ground (a courtyard, a light well), draw it as an `outdoor` surface; if it is a shaft, draw its stair or lift.",
            "Accept it if the floor is a sealed void: then draw it as a `void`, so the plan says so.",
            ...idHint2 ? [`${idHint2}.`] : []
          ]
        }
      });
    }
    if (unafforded) ctx.skip("enclosure-budget", void 0, "point-tests");
    if (unread) ctx.skip("enclosure-pieces");
    found.sort((p, q) => p.key[0] - q.key[0] || p.key[1] - q.key[1] || p.key[2] - q.key[2]);
    return found.map((x) => x.d);
  }
};
function standingRoom(ctx, wf, fi, c, pieces, admit) {
  const all = unassignedPieces(pieces, admit);
  if (all === "unread") return "unread";
  if (all === "unafforded") return null;
  const standable = [];
  for (const p of all) {
    if (p.area / 1e6 < ctx.rules.minUnassignedM2 - EPS2) continue;
    if (holdsCircle(p, ctx.rules.minStandableMm, admit) === true) standable.push(p);
  }
  if (standable.length === 0) return null;
  const printed = (p) => Math.round(p.area / 1e4);
  const earlier = (a, b) => {
    for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) return a[i] < b[i];
    return a.length > b.length;
  };
  const piece = standable.reduce(
    (best, p) => printed(p) > printed(best) || printed(p) === printed(best) && earlier(p.owners, best.owners) ? p : best
  );
  const rooms = piece.owners.filter((k) => k < ctx.rooms.length).map((k) => ctx.rooms[k]);
  const ids = /* @__PURE__ */ new Set();
  for (const s of ctx.wallSegs)
    if (piece.wallMids.some((m) => distPointToWallSegment(m, s) <= s.thickness / 2 + 1)) ids.add(s.wallId);
  const walls = ctx.ir.walls.filter((w) => ids.has(w.id));
  const beyond = rooms.length === 0 ? roomsBeyond(ctx, wf, fi) : [];
  const names = (rs) => listOf2(rs.map((r) => ctx.nameOf(r)));
  const along = piece.curvedWall ? "along a curved wall" : "";
  const where = rooms.length > 0 ? ` next to ${names(rooms)}${along ? `, ${along},` : ""}` : beyond.length > 0 ? `, behind the walls of ${names(beyond)},` : along ? `, ${along},` : "";
  const covered = 1 - c.unassigned / c.area;
  const pct = Math.floor(covered * 1e3) / 10;
  const site = rooms[0] ?? walls[0];
  const authored = walls.filter((w) => w._idAuthored === true).map((w) => `"${w.id}"`);
  const idHint2 = [
    rooms.length > 0 ? `The rooms are ${rooms.map((r) => `"${r.id}"`).join(", ")}` : "",
    authored.length > 0 ? `the walls round it are ${authored.join(", ")}` : ""
  ].filter(Boolean).join("; ");
  const siteKey = rooms.length > 0 ? ctx.rooms.indexOf(rooms[0]) : ctx.rooms.length + (walls[0] ? ctx.ir.walls.indexOf(walls[0]) : ctx.ir.walls.length);
  const m2 = (a) => fmt2(Math.round(a / 1e4) / 100);
  const more = standable.length > 1 ? `, the largest of ${standable.length} such pieces` : "";
  return {
    key: [siteKey, -Math.round(piece.area), -Math.round(c.area)],
    // No `rule`, as on the share's report: the warning needs the piece to hold BOTH the circle
    // (`minStandableMm`) and the floor (`minUnassignedM2`), and either one alone silences it.
    d: {
      severity: "warning",
      code: "W_FLOOR_UNASSIGNED",
      ...site ? ctx.at(site) : {},
      message: `${m2(piece.area)} m\xB2 of walled floor${where} is in no room, in one piece a person could stand in (it holds a circle ${fmt2(ctx.rules.minStandableMm)} mm across)${more}: the walls there enclose ${m2(c.area)} m\xB2 and rooms cover ${fmt2(pct)} % of it. Floor inside the walls that no room claims has no use, no area and no route the plan can check.`,
      hints: [
        rooms.length > 0 ? `Extend ${listOf2(rooms.map((r) => `"${ctx.labelOf(r)}"`))} over it, draw a room on it, or move the walls in to the rooms' edges.` : "Draw a room on it, or move the walls so they enclose only rooms.",
        "If it is open ground (a courtyard, a light well), draw it as an `outdoor` surface; if it is a shaft, draw its stair or lift.",
        "Accept it if the floor is a sealed void: then draw it as a `void`, so the plan says so.",
        ...idHint2 ? [`${idHint2}.`] : []
      ]
    }
  };
}
var roomOutsideShell = {
  name: "room-outside-shell",
  family: "enclosure",
  layer: "validity",
  stage: "walls",
  codes: ["W_ROOM_OUTSIDE_SHELL"],
  check(ctx) {
    if (ctx.rooms.length === 0) return [];
    const wf = facesOf(ctx);
    if (!wf || wf.faces.length === 0) return [];
    const out = [];
    for (const r of ctx.rooms) {
      const o = roomOutside(wf, r);
      if (!o || o.area / 1e6 < ctx.rules.minOutsideShellM2 - EPS2) continue;
      if (o.inFaces < MIN_INSIDE_SHARE * o.gross) continue;
      const m2 = fmt2(Math.round(o.area / 1e4) / 100);
      const depth = o.depth >= 0.5 ? `, up to ${mm(o.depth)} mm past their outer face` : "";
      out.push(
        cite(ctx.rules, "minOutsideShellM2", {
          severity: "warning",
          code: "W_ROOM_OUTSIDE_SHELL",
          ...ctx.at(r),
          message: `${capFirst(ctx.nameOf(r, "room"))} has ${m2} m\xB2 of its floor outside the building's walls${depth}. A room drawn past the outside wall has floor no wall encloses, usually a room resized or moved while its walls stayed put.`,
          hints: [
            `Bring "${ctx.labelOf(r)}" back inside the walls (resize or move it so its edge meets the outside wall), or move the outside wall out to the room's edge.`,
            "If that part is meant to be outside (a terrace, a balcony, a porch), it is not a room: draw it as an `outdoor` surface instead and keep the room inside the walls.",
            `The room is "${r.id}".`
          ]
        })
      );
    }
    return out;
  }
};
var levelWords = (ctx) => (ctx.building.storeyCount ?? 1) > 1 && ctx.ir.level !== void 0 ? ` on level ${ctx.ir.level}` : "";
function wallKindWords(category) {
  return category === "exterior" ? "exterior wall" : category === "partition" ? "partition" : `${category} wall`;
}
function aKind(category) {
  const w = wallKindWords(category);
  return /^[aeiou]/.test(w) ? `an ${w}` : `a ${w}`;
}
function wallLineWords(s) {
  if (s.a.x === s.b.x && s.a.y !== s.b.y) return `on the line x ${mm(s.a.x)}`;
  if (s.a.y === s.b.y && s.a.x !== s.b.x) return `on the line y ${mm(s.a.y)}`;
  return `from (${mm(s.a.x)}, ${mm(s.a.y)}) to (${mm(s.b.x)}, ${mm(s.b.y)})`;
}
var END_SCAN_STEP_MM = 1;
var MAX_WALL_GAP_SCAN_MM = 500;
var SHORT_ENDS = /* @__PURE__ */ new WeakMap();
function shortEnds(ctx) {
  const known = SHORT_ENDS.get(ctx);
  if (known) return known;
  const found = scanShortEnds(ctx);
  SHORT_ENDS.set(ctx, found);
  return found;
}
function scanShortEnds(ctx) {
  const configured = ctx.rules.wallGapMm;
  if (configured === null || !(configured > 0)) return [];
  const limit = Math.min(configured, MAX_WALL_GAP_SCAN_MM);
  const out = [];
  for (const w of ctx.ir.walls) {
    for (const { e, from, seg, which } of endsOfWall(w)) {
      if (w.arcs?.[seg]) continue;
      const len = Math.hypot(e.x - from.x, e.y - from.y);
      if (len < EPS2) continue;
      const d = { x: (e.x - from.x) / len, y: (e.y - from.y) / len };
      const tip = { x: e.x + d.x * w.thickness / 2, y: e.y + d.y * w.thickness / 2 };
      const near = ctx.wallSegs.filter(
        (s) => s.wallId !== w.id && !s.arc && distPointToWallSegment(tip, s) <= limit + s.thickness + 1
      );
      if (near.length === 0) continue;
      if (near.some((s) => inDrawnWall(tip, s))) continue;
      let hit;
      for (let g = END_SCAN_STEP_MM; g <= limit && !hit; g += END_SCAN_STEP_MM) {
        const p = { x: tip.x + d.x * g, y: tip.y + d.y * g };
        const s = near.find((o) => inDrawnWall(p, o));
        if (s) hit = { gap: g, s };
      }
      if (!hit) continue;
      const other = ctx.ir.walls.find((x) => x.id === hit.s.wallId);
      if (!other) continue;
      out.push({ wall: w, which, seg, gap: hit.gap, target: hit.s, other });
    }
  }
  return out;
}
var wallEndShort = {
  name: "wall-end-short",
  family: "enclosure",
  layer: "validity",
  stage: "walls",
  codes: ["W_WALL_END_SHORT"],
  check(ctx) {
    const level = levelWords(ctx);
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const { wall: w, seg, gap, target, other } of shortEnds(ctx)) {
      const key = `${[w.id, other.id].sort().join("|")}|${gap}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const mine = ctx.wallSegs.find((s) => s.wallId === w.id && s.index === seg);
      if (!mine) continue;
      const ids = [w, other].filter((x) => x._idAuthored === true).map((x) => `"${x.id}"`);
      out.push(
        cite(ctx.rules, "wallGapMm", {
          severity: "warning",
          code: "W_WALL_END_SHORT",
          ...ctx.at(w),
          message: `${capFirst(aKind(w.category))} ${wallLineWords(mine)} ends ${mm(gap)} mm short of ${aKind(other.category)} ${wallLineWords(target)}${level}, as drawn. The two do not meet, so the plan shows a slit of ${mm(gap)} mm between them and the walls do not close.`,
          hints: [
            `Extend the end of the ${wallKindWords(w.category)} to the face of the ${wallKindWords(other.category)}, or into it so they join; if the slit is a real opening, draw a door or an \`opening\` there instead.`,
            ...ids.length > 0 ? [`The walls are ${ids.join(" and ")}.`] : []
          ]
        })
      );
    }
    return out;
  }
};
function squaredGap(p, q) {
  const dx = p.x - q.x;
  const dy = p.y - q.y;
  return dx * dx + dy * dy;
}
function pairEnds(ends, allowed) {
  const pairs = [];
  for (let a = 0; a < ends.length; a++) {
    for (let b = a + 1; b < ends.length; b++) {
      const p = ends[a];
      const q = ends[b];
      if (allowed(p, q)) pairs.push({ a, b, d2: squaredGap(p.at, q.at) });
    }
  }
  pairs.sort((p, q) => p.d2 - q.d2 || p.a - q.a || p.b - q.b);
  const used = /* @__PURE__ */ new Set();
  const out = [];
  for (const { a, b } of pairs) {
    if (used.has(a) || used.has(b)) continue;
    used.add(a).add(b);
    out.push([ends[a], ends[b]]);
  }
  return out.sort((p, q) => p[0].order - q[0].order || p[1].order - q[1].order);
}
var gapsLength = (gaps) => gaps.reduce((n, [p, q]) => n + Math.sqrt(squaredGap(p.at, q.at)), 0);
function gapsBetween(ends, straightShells) {
  const across = pairEnds(ends, (p, q) => p.shell !== q.shell || !straightShells[p.shell]);
  if (straightShells.every(Boolean)) return across;
  const own = pairEnds(ends, (p, q) => p.shell === q.shell && !straightShells[p.shell]);
  return gapsLength(across) < gapsLength(own) - EPS2 ? across : own;
}
var NO_SHELL = "so the shell encloses no floor and counts in no gross internal area";
function ringHints(walls) {
  const ids = [...new Set(walls.filter((w) => w._idAuthored === true).map((w) => `"${w.id}"`))];
  return [
    "If the gap is a way in, draw the wall across it and put a `door` or an `opening` in that wall.",
    "If this run is not the building's shell (a garden wall, a carport), give it another category: only `exterior` walls are read as the shell.",
    ...ids.length > 0 ? [`${ids.length > 1 ? "The walls are" : "The wall is"} ${ids.join(" and ")}.`] : []
  ];
}
var exteriorRingOpen = {
  name: "exterior-ring-open",
  family: "enclosure",
  layer: "validity",
  stage: "walls",
  codes: ["W_EXTERIOR_RING_OPEN"],
  check(ctx) {
    if (ctx.rooms.length === 0) return [];
    const read = openShells({
      walls: ctx.ir.walls,
      segs: ctx.wallSegs,
      rooms: ctx.rooms,
      rects: ctx.roomRects
    });
    if ("refused" in read) {
      const why = read.refused;
      const cap2 = why === "too-much-work" ? "regions" : why === "point-tests" ? "point-tests" : CAP_OF[why];
      ctx.skip("enclosure-budget", void 0, cap2);
      return [];
    }
    const shells = read.runs;
    if (shells.length === 0) return [];
    const inOrder = new Map(ctx.ir.walls.map((w, i) => [w.id, i]));
    const slits = new Set(shortEnds(ctx).map((s) => `${s.wall.id}|${s.which}`));
    const ends = read.ends.filter((e) => !slits.has(`${e.wall.id}|${e.which}`)).map((e) => ({ ...e, order: 2 * inOrder.get(e.wall.id) + e.which })).sort((p, q) => p.order - q.order);
    const straight = shells.map(isStraightRun);
    const level = levelWords(ctx);
    const gaps = gapsBetween(ends, straight);
    if (gaps.length === 0) {
      return ends.filter((end) => !straight[end.shell]).map((end) => ({
        severity: "warning",
        code: "W_EXTERIOR_RING_OPEN",
        ...ctx.at(end.wall),
        message: `The exterior walls do not close: a run stops at (${mm(end.at.x)}, ${mm(end.at.y)})${level} with no wall to meet there, ${NO_SHELL}.`,
        hints: ["Carry the wall on until it meets another wall.", ...ringHints([end.wall])]
      }));
    }
    return gaps.map(([a, b]) => {
      const [p, q] = [a.at, b.at].sort((m, k) => Math.round(m.x) - Math.round(k.x) || m.y - k.y);
      const span = Math.sqrt(squaredGap(p, q));
      const stmt = `wall exterior thickness ${mm(a.wall.thickness)} { (${mm(p.x)},${mm(p.y)}) (${mm(q.x)},${mm(q.y)}) }`;
      const axial = Math.abs(p.x - q.x) < EPS2 || Math.abs(p.y - q.y) < EPS2;
      return {
        severity: "warning",
        code: "W_EXTERIOR_RING_OPEN",
        ...ctx.at(a.wall),
        message: `The exterior walls do not close: their ends stop ${mm(span)} mm apart ${runWords(p, q)}, centreline to centreline${level}. No wall joins them, ${NO_SHELL}.`,
        hints: [
          axial ? `Draw the missing run, e.g. \`${stmt}\`, or carry one wall on to meet the other.` : "Carry the walls on until their ends meet.",
          ...ringHints([a.wall, b.wall])
        ]
      };
    });
  }
};

// src/lint/rules/floor-gaps.ts
function floorGapsOf(elements) {
  return elements.flatMap((e) => {
    if (e.kind === "void")
      return voidPieces(e).map((p) => ({ rect: { x: p.at.x, y: p.at.y, w: p.size.w, h: p.size.h }, of: e }));
    return isVertical(e) && e.kind !== "stair" ? piecesOf(e).map((rect) => ({ rect, of: e })) : [];
  });
}
var WHAT = {
  void: { noun: "a void", of: "the hole in this floor" },
  elevator: { noun: "a lift shaft", of: "the shaft" },
  escalator: { noun: "an escalator", of: "its footprint" },
  stair: { noun: "a stair", of: "its footprint" }
};
var furnitureOnVoid = {
  name: "furniture-on-void",
  family: "furniture",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_FURNITURE_ON_VOID"],
  check(ctx) {
    if (ctx.furniture.length === 0) return [];
    const gaps = floorGapsOf(ctx.ir.elements);
    if (gaps.length === 0) return [];
    const out = [];
    for (const piece of ctx.furniture) {
      const foot = rectOf(piece);
      const seen = /* @__PURE__ */ new Set();
      for (const g of gaps) {
        if (seen.has(g.of) || !rectsOverlap(foot, g.rect)) continue;
        seen.add(g.of);
        const r = g.rect;
        const centre = { x: r.x + r.w / 2, y: r.y + r.h / 2 };
        const room = ctx.rooms.find((x) => {
          const b = ctx.roomRects.get(x.id);
          return b !== void 0 && pointInRoomBox(centre, b);
        });
        const where = withStorey(room ? `in ${ctx.nameOf(room)}` : ctx.placeAt(centre), ctx);
        const what = WHAT[g.of.kind];
        const { ox, oy } = rectOverlapAmounts(foot, r);
        out.push({
          severity: "warning",
          code: "W_FURNITURE_ON_VOID",
          ...ctx.at(piece),
          message: `Furniture "${piece.label ?? piece.category}" stands on ${what.noun} ${where}: it covers ${mm(ox)} \xD7 ${mm(oy)} mm of ${what.of}, and there is no floor there to stand on.`,
          hints: [
            `Move or resize it so it clears \`${g.of.id}\` (x ${mm(r.x)}\u2013${mm(r.x + r.w)}, y ${mm(r.y)}\u2013${mm(r.y + r.h)}), or move the ${g.of.kind === "void" ? "void" : g.of.kind === "elevator" ? "lift" : "escalator"}.`
          ]
        });
      }
    }
    return out;
  }
};

// src/lint/defining.ts
var DEFINING = Object.freeze({
  bedroom: "required",
  dining: "required",
  kitchen: "required",
  bath: { pick: ["bathtub"] },
  wc: { pick: ["wc"] },
  living: {
    none: "a living room is furnished many ways (armchairs, a piano, floor cushions); no one piece defines it"
  },
  office: { none: "a study can be a reading room with no desk; no one piece defines it" }
});
function definingItems(use) {
  const row = FURNISH_TABLE[use];
  const spec = DEFINING[use];
  if (row === void 0 || spec === void 0 || typeof spec === "object" && "none" in spec) return [];
  if (spec === "required") return row.filter((i) => i.required);
  return spec.pick.flatMap((c) => row.filter((i) => i.category === c));
}
var WASH_WITH = Object.freeze({
  bath: { held: "wc", needs: "basin" }
});
function washItems(use) {
  const spec = WASH_WITH[use];
  const row = FURNISH_TABLE[use];
  if (spec === void 0 || row === void 0) return void 0;
  const held = row.find((i) => i.category === spec.held);
  const needs = row.find((i) => i.category === spec.needs);
  return held && needs ? { held, needs } : void 0;
}
function roomDefiningItems(r) {
  const out = [];
  for (const u of roomUses(r)) for (const i of definingItems(u)) if (!out.includes(i)) out.push(i);
  return out;
}
var NOUN = {
  bedroom: "bedroom",
  dining: "dining room",
  kitchen: "kitchen",
  bath: "bathroom",
  wc: "WC"
};
var useNoun = (use) => NOUN[use] ?? use;
var itemWords = (i) => [i.category, ...i.or ?? []];
function footprintsOf(item, word) {
  const sizes = word === item.category ? item.sizes : void 0;
  if (sizes && sizes.length > 0) return sizes.map(([along, depth]) => ({ along, depth }));
  const fp = defaultFootprint(word);
  return fp ? [fp] : [];
}
function pasteSet(ctx, room, items) {
  const got = pasteSetOf(ctx, room, items, null, false, false);
  return "stmts" in got ? { stmts: got.stmts, rects: got.rects } : got;
}
function withClearances(ctx, room, items, main) {
  if (!("stmts" in main) && main.failure === "no-landing") {
    const run2 = landingRun(ctx, room, items);
    if (!run2) return main;
    const zone2 = items.some((i) => itemWords(i).some(isWc)) || ctx.furniture.some((f) => isWc(f.category));
    const was2 = pasteSetOf(ctx, room, items, null, false, true, false);
    const got2 = pasteSetOf(ctx, room, items, run2, zone2, true);
    if ("stmts" in got2 && "words" in was2 && got2.words.join() === was2.words.join())
      return { stmts: got2.stmts, rects: got2.rects };
    const unverified = !("stmts" in got2) && got2.failure === "unverified";
    return { ...main, failure: unverified ? "landing-unverified" : "landing-refused" };
  }
  if (!("stmts" in main)) return main;
  const run = landingRun(ctx, room, items);
  const zone = items.some((i) => itemWords(i).some(isWc)) || ctx.furniture.some((f) => isWc(f.category));
  if (!run && !zone) return main;
  const was = pasteSetOf(ctx, room, items, null, false, true, false);
  const got = pasteSetOf(ctx, room, items, run, zone, true);
  if (!("stmts" in got) || !("words" in was) || got.words.join() !== was.words.join()) return main;
  return { stmts: got.stmts, rects: got.rects };
}
function pasteSetOf(ctx, room, items, run, zone, own, verify = true) {
  const stmts = [];
  const rects = [];
  const words = [];
  let here = run ? { ...ctx, furniture: [...ctx.furniture, ...run.pieces] } : ctx;
  for (const item of items) {
    if (run && item === run.hob) {
      stmts.push(...run.stmts);
      rects.push(...run.rects);
      words.push(run.pieces[1].category);
      continue;
    }
    if (run && item === run.landing) {
      words.push(run.pieces[0].category);
      continue;
    }
    let first = null;
    let placed = false;
    for (const [w, fp] of itemWords(item).flatMap((w2) => footprintsOf(item, w2).map((fp2) => [w2, fp2]))) {
      const paste = pasteFixture(here, room, w, fp.along, fp.depth, zone);
      if ("stmt" in paste) {
        stmts.push(paste.stmt);
        rects.push({ ...paste.rect, rotate: paste.rotate });
        const phantom = {
          kind: "furniture",
          id: `hint-piece-${stmts.length}`,
          category: w,
          at: { x: paste.rect.x, y: paste.rect.y },
          size: { w: paste.rect.w, h: paste.rect.h },
          rotate: paste.rotate,
          room: room.id
        };
        here = { ...here, furniture: [...here.furniture, phantom] };
        words.push(w);
        placed = true;
        break;
      }
      first ??= { footprint: fp, failure: paste.failure };
    }
    if (!placed)
      return {
        item,
        footprint: first?.footprint ?? footprintsOf(item, item.category)[0] ?? null,
        failure: first?.failure ?? "no-room"
      };
  }
  if (verify && stmts.length > 0 && !(VERIFYING in ctx)) {
    const run2 = runOf(ctx, own);
    const unverified = () => {
      if (!own && !run2.reported) {
        run2.reported = true;
        ctx.skip("hint-budget");
      }
      const last = items[items.length - 1];
      return { item: last, footprint: footprintsOf(last, last.category)[0] ?? null, failure: "unverified" };
    };
    if (run2.used + 1 > (own ? MAX_CLEARANCE_VERIFICATIONS : MAX_HINT_VERIFICATIONS)) return unverified();
    const walk = mayPinch(ctx, room, here.furniture.slice(ctx.furniture.length), here.furniture);
    const walkCost = walk ? ctx.rooms.length * ((own ? BASELINE_OWN : BASELINE).get(ctx)?.walked ? 1 : 2) : 0;
    if (run2.walked + walkCost > (own ? MAX_CLEARANCE_WALK_ROOMS : MAX_HINT_WALK_ROOMS)) return unverified();
    run2.used++;
    run2.walked += walkCost;
    const wet2 = nearWetRoom(ctx, room);
    const rules = ctx.lintRules.filter(
      (r) => r.readsFurniture === true || walk && r.readsFurniture === "walk" || wet2 && r.readsFurniture === "wet-door"
    );
    const before = new Set(rules.flatMap((r) => baselineOf(ctx, r, own)));
    const pass = quietCopy(here);
    const gained = rules.flatMap((r) => r.check(pass)).map(said).find((m) => !before.has(m));
    if (gained !== void 0) {
      const last = items[items.length - 1];
      return {
        item: last,
        footprint: footprintsOf(last, last.category)[0] ?? null,
        failure: gained.startsWith("W_PATH_TOO_NARROW|") ? "squeeze" : gained.startsWith("W_HOB_NO_LANDING|") ? "no-landing" : "raises"
      };
    }
  }
  return { stmts, rects, words };
}
function landingRun(ctx, room, items) {
  const hob = items.find((i) => itemWords(i).some(isCookingSurface));
  if (hob === void 0 || !runRoom(room)) return null;
  const worktop = (i) => itemWords(i).some((w) => familyOf(w) === "counter");
  const landing = items.find((i) => i !== hob && worktop(i));
  const source = landing ?? FURNISH_TABLE.kitchen?.find((i) => i.required && worktop(i));
  if (source === void 0) return null;
  const lands = itemWords(source).flatMap((w) => footprintsOf(source, w).map((fp) => ({ word: w, ...fp })));
  for (const w of itemWords(hob).filter(isCookingSurface))
    for (const fp of footprintsOf(hob, w)) {
      const run = pasteLandingRun(ctx, room, { word: w, ...fp }, lands);
      if (run) return { hob, landing, ...run };
    }
  return null;
}
var MAX_HINT_VERIFICATIONS = 64;
var MAX_HINT_WALK_ROOMS = 128;
var MAX_CLEARANCE_VERIFICATIONS = 16;
var MAX_CLEARANCE_WALK_ROOMS = 64;
var said = (d) => `${d.code}|${d.message}`;
function quietCopy(c) {
  return { ...c, skip: () => {
  }, building: ownBudget(c.building), [VERIFYING]: true };
}
var BASELINE = /* @__PURE__ */ new WeakMap();
var BASELINE_OWN = /* @__PURE__ */ new WeakMap();
function baselineOf(ctx, rule, own = false) {
  const map = own ? BASELINE_OWN : BASELINE;
  let b = map.get(ctx);
  if (b === void 0) {
    b = { pass: quietCopy(ctx), byRule: /* @__PURE__ */ new Map() };
    map.set(ctx, b);
  }
  let found = b.byRule.get(rule);
  if (found === void 0) {
    found = rule.check(b.pass).map(said);
    b.byRule.set(rule, found);
    if (rule.readsFurniture === "walk") b.walked = true;
  }
  return found;
}
function nearWetRoom(ctx, room) {
  const wetRoom = (id) => {
    const r = ctx.rooms.find((x) => x.id === id);
    if (!r) return false;
    const u = roomUses(r);
    return u.has("bath") || u.has("wc");
  };
  if (wetRoom(room.id)) return true;
  return ctx.access().edges.some((e) => e.between.includes(room.id) && wetRoom(e.between[0] === room.id ? e.between[1] : e.between[0]));
}
function mayPinch(ctx, room, quoted2, all) {
  if (room.poly || room.circle) return true;
  const cell = navExtent(ctx.rooms)?.cell ?? navCellSizeMm(0);
  const min = ctx.rules.minPathClearWidthMm + 2 * Math.max(0, cell - navCellSizeMm(0));
  const tight = min + cell;
  const half = Math.max(0, ...ctx.wallSegs.map((s) => s.thickness / 2));
  const x0 = room.at.x;
  const y0 = room.at.y;
  const x1 = x0 + room.size.w;
  const y1 = y0 + room.size.h;
  const rectOfPiece = (f) => ({ x: f.at.x, y: f.at.y, w: f.size.w, h: f.size.h });
  const nearDoor = (p) => ctx.connectors.some((c) => {
    const dx = Math.max(p.x - c.at.x, 0, c.at.x - (p.x + p.w));
    const dy = Math.max(p.y - c.at.y, 0, c.at.y - (p.y + p.h));
    return Math.hypot(dx, dy) < min + c.width / 2;
  });
  const flush = (p) => ({
    left: p.x - x0 <= half + 1,
    right: x1 - (p.x + p.w) <= half + 1,
    top: p.y - y0 <= half + 1,
    bottom: y1 - (p.y + p.h) <= half + 1
  });
  const inside = interiorObstacles(ctx, room, half);
  for (const f of quoted2) {
    const p = rectOfPiece(f);
    const fp = flush(p);
    if (nearDoor(p)) return true;
    if (inside.some((o) => o(p) < tight)) return true;
    const across = (opposite, side1, side2) => opposite || !(side1 || side2);
    const gaps = [
      [p.x - x0, across(fp.right, fp.top, fp.bottom)],
      [x1 - (p.x + p.w), across(fp.left, fp.top, fp.bottom)],
      [p.y - y0, across(fp.bottom, fp.left, fp.right)],
      [y1 - (p.y + p.h), across(fp.top, fp.left, fp.right)]
    ];
    for (const [d, counts] of gaps) if (counts && d > half + 1 && d - half < min) return true;
    for (const o of all) {
      if (o === f) continue;
      const q = rectOfPiece(o);
      const fq = flush(q);
      const gx = Math.max(q.x - (p.x + p.w), p.x - (q.x + q.w));
      const gy = Math.max(q.y - (p.y + p.h), p.y - (q.y + q.h));
      if (gx < 0 && gy < 0) continue;
      if (gx >= 0 && gy < 0 && (fp.top && fq.top || fp.bottom && fq.bottom)) continue;
      if (gy >= 0 && gx < 0 && (fp.left && fq.left || fp.right && fq.right)) continue;
      const onRow = (s) => s.top || s.bottom;
      const onCol = (s) => s.left || s.right;
      const pocket = () => {
        const [row, col] = onRow(fp) && onCol(fq) ? [fp, fq] : [fq, fp];
        const cx = col.left ? x0 : x1;
        const cy = row.top ? y0 : y1;
        const lx = Math.min(p.x, q.x, cx);
        const ly = Math.min(p.y, q.y, cy);
        return { x: lx, y: ly, w: Math.max(p.x + p.w, q.x + q.w, cx) - lx, h: Math.max(p.y + p.h, q.y + q.h, cy) - ly };
      };
      if (gx > 0 && gy > 0 && (onRow(fp) && onCol(fq) || onCol(fp) && onRow(fq)) && !nearDoor(pocket())) continue;
      if (Math.hypot(Math.max(0, gx), Math.max(0, gy)) < tight) return true;
    }
  }
  return false;
}
function interiorObstacles(ctx, room, half) {
  const m = half + 1;
  const core = { x: room.at.x + m, y: room.at.y + m, w: room.size.w - 2 * m, h: room.size.h - 2 * m };
  if (core.w <= 0 || core.h <= 0) return [];
  const out = [];
  for (const s of ctx.wallSegs) {
    if (s.arc) {
      const box = boxOf(arcExtremes(s.arc));
      if (rectGap(box, core) > s.thickness / 2) continue;
      out.push((p) => Math.max(0, rectGap(p, box) - s.thickness / 2));
      continue;
    }
    if (segRectGap(s.a, s.b, core) > 0) continue;
    out.push((p) => Math.max(0, segRectGap(s.a, s.b, p) - s.thickness / 2));
  }
  const rects = [...verticalObstacles(ctx.verticals).map((o) => o.rect), ...ctx.voids.map((v) => rectOf(v))];
  for (const r of rects) if (rectGap(r, core) === 0) out.push((p) => rectGap(p, r));
  return out;
}
function boxOf(pts) {
  const xs = pts.map((q) => q.x);
  const ys = pts.map((q) => q.y);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
}
function rectGap(a, b) {
  const gx = Math.max(0, b.x - (a.x + a.w), a.x - (b.x + b.w));
  const gy = Math.max(0, b.y - (a.y + a.h), a.y - (b.y + b.h));
  return Math.hypot(gx, gy);
}
function segRectGap(a, b, r) {
  let t0 = 0;
  let t1 = 1;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const clip = (pp, q) => {
    if (pp === 0) return q >= 0;
    const t = q / pp;
    if (pp < 0) {
      if (t > t1) return false;
      if (t > t0) t0 = t;
    } else {
      if (t < t0) return false;
      if (t < t1) t1 = t;
    }
    return true;
  };
  if (clip(-dx, a.x - r.x) && clip(dx, r.x + r.w - a.x) && clip(-dy, a.y - r.y) && clip(dy, r.y + r.h - a.y) && t0 <= t1)
    return 0;
  const corners = [
    { x: r.x, y: r.y },
    { x: r.x + r.w, y: r.y },
    { x: r.x, y: r.y + r.h },
    { x: r.x + r.w, y: r.y + r.h }
  ];
  return Math.min(distPointToRect(a, r), distPointToRect(b, r), ...corners.map((c) => distPointToSegment(c, a, b)));
}
var SPENT = /* @__PURE__ */ new WeakMap();
var SPENT_OWN = /* @__PURE__ */ new WeakMap();
function runOf(ctx, own = false) {
  const key = ctx.building.attributionMeasures ?? ctx;
  const spent = own ? SPENT_OWN : SPENT;
  let s = spent.get(key);
  if (s === void 0) {
    s = { used: 0, walked: 0, reported: false };
    spent.set(key, s);
  }
  return s;
}
function ownBudget(b) {
  return { ...b, attributionMeasures: { left: 0, storeys: 0 } };
}
var VERIFYING = /* @__PURE__ */ Symbol("pasteSet verifying");

// src/lint/rules/per-room.ts
var WET_FIX = zoneFixtureCategories("wet");
var KITCHEN_FIX = zoneFixtureCategories("kitchen");
var areaM2 = (r) => Math.round(roomAreaMm2(r) / 1e6 * 100) / 100;
function netAreaM2(ctx, r) {
  const mm22 = memoRoomNetAreaMm2(r, storeyNetAreaBands(ctx.ir.walls));
  return mm22 === void 0 ? void 0 : Math.round(mm22 / 1e6 * 100) / 100;
}
function netAreaOmissionOf(ctx, r) {
  return netAreaOmission(r, storeyNetAreaBands(ctx.ir.walls));
}
var GROSS_AREA_HINT = "gross-area: this room's net area could not be measured (too much wall geometry for the net-area budget, or walls crossing it in a way the exact measure cannot settle), so its drawn area, to the wall centrelines, was read instead; the clause measures net floor.";
var GROSS_AREA_BUDGET_HINT = "gross-area: this room's net area was not measured because the net-area work this storey may cost (a count, `MAX_NET_PLAN_WORK`) was spent on the rooms before it, so its drawn area, to the wall centrelines, was read instead; the clause measures net floor.";
function roomHasWindow(ctx, r) {
  return ctx.windows.some((win) => windowServesRoom(win, r.id, ctx.roomRects, ctx.rules.tolMm, ctx.wallSegs));
}
function lacksZoneFixture(ctx, r) {
  const isWet = isWetRoom(r);
  if (!isWet && !isKitchen(r)) return false;
  const rect = ctx.roomRects.get(r.id);
  const want = isWet ? WET_FIX : KITCHEN_FIX;
  return !ctx.furniture.some((f) => {
    const fr = rectOf(f);
    const cx = fr.x + fr.w / 2;
    const cy = fr.y + fr.h / 2;
    return want.has(f.category) && pointInRoomBox({ x: cx, y: cy }, rect);
  });
}
var CAR_BAY_WIDTH_MM = 2700;
var GARAGE_DOOR_SINGLE_MM = 2400;
var GARAGE_DOOR_DOUBLE_MM = 4200;
var GARAGE_DOOR_SOURCE = `${GARAGE_DOOR_SINGLE_MM} mm (one car) and ${GARAGE_DOOR_DOUBLE_MM} mm (two side by side) are common practice for a sectional door, not a published standard.`;
var PARKED_CATEGORIES = /* @__PURE__ */ new Set(["car"]);
function parkedCars(ctx, rect) {
  return ctx.furniture.filter((f) => {
    const fr = rectOf(f);
    return PARKED_CATEGORIES.has(f.category) && pointInRoomBox({ x: fr.x + fr.w / 2, y: fr.y + fr.h / 2 }, rect);
  }).length;
}
function noFixtureHint(ctx, r) {
  const items = roomDefiningItems(r);
  const paste = withClearances(ctx, r, items, noFixturePaste(ctx, r));
  const named = items.map(
    (i) => itemWords(i).map((w) => `\`${w}\``).join(" or ")
  ).join(" and ");
  if ("stmts" in paste)
    return `Place the fixtures that make it a ${noun(r)} (nothing to import) \u2014 e.g. ${paste.stmts.map((s) => `\`${s}\``).join(" and ")}.`;
  const fp = paste.footprint;
  return `Place the fixtures that make it a ${noun(r)} (nothing to import), ${named}: a \`${paste.item.category}\`${fp ? ` (${fmt2(fp.along)} along a wall, ${fmt2(fp.depth)} deep)` : ""} does not fit, because ${pasteFailureWhy(ctx, paste.failure)}.`;
}
var NO_FIXTURE_PASTE = /* @__PURE__ */ new WeakMap();
function noFixturePaste(ctx, r) {
  let byRoom = NO_FIXTURE_PASTE.get(ctx);
  if (byRoom === void 0) {
    byRoom = /* @__PURE__ */ new Map();
    NO_FIXTURE_PASTE.set(ctx, byRoom);
  }
  let paste = byRoom.get(r.id);
  if (paste === void 0) {
    paste = pasteSet(ctx, r, roomDefiningItems(r));
    byRoom.set(r.id, paste);
  }
  return paste;
}
var noun = (r) => isWetRoom(r) ? roomUses(r).has("bath") ? "bathroom" : "WC" : "kitchen";
function pasteFailureWhy(ctx, failure) {
  return failure === "grid" ? `the plan's \`grid ${fmt2(ctx.ir.grid)}\` snaps that footprint away, so use a finer grid` : failure === "grid-offset" ? `the plan's \`grid ${fmt2(ctx.ir.grid)}\` snaps an \`at (x,y)\` placement off the wall face here, so use a finer grid or a rectangular room with \`anchor \u2026 flush\`` : failure === "squeeze" ? "the placement found would squeeze the walk below its minimum clear width (`W_PATH_TOO_NARROW`), so make room first" : failure === "raises" ? "the placement found would raise another finding, so place it by hand" : failure === "no-landing" ? "the placement found would leave the hob without the worktop NKBA guideline 17 asks either side (`W_HOB_NO_LANDING`), and no run here stands a worktop each side of it, so make room first or place them by hand" : failure === "landing-unverified" ? "the placement found would leave the hob without the worktop NKBA guideline 17 asks either side (`W_HOB_NO_LANDING`), and this lint run has checked as many landed sets as it may, so none is quoted; place them by hand" : failure === "landing-refused" ? "the placement found would leave the hob without the worktop NKBA guideline 17 asks either side (`W_HOB_NO_LANDING`), and the set that stands a worktop each side of it would raise another finding here or change a piece, so place them by hand" : failure === "unverified" ? "this lint run has checked as many quoted placements as it may (`hint-budget` in the coverage report), so none is quoted; place it by hand" : failure === "no-wall" ? "it has no straight wall running square to the page for one to back onto, so give it one or place the fixture with `at (x,y)` and `rotate`" : "no wall of it has a run clear of its doors and furniture for one, so make room first";
}
var USE_FLOOR_NOUN = {
  wc: "a WC",
  bath: "a bathroom",
  // Reached only under a ruleset that gives these uses a floor (no default does).
  bedroom: "a bedroom",
  living: "a living room",
  kitchen: "a kitchen",
  dining: "a dining room"
};
var USE_WIDTH_NOUN = {
  ...USE_FLOOR_NOUN,
  hall: "a hall",
  circulation: "a passage",
  entry: "an entry",
  storage: "a store",
  utility: "a utility room",
  office: "an office",
  garage: "a garage"
};
var BED_CATEGORIES = /* @__PURE__ */ new Set(["bed", "double_bed", "hospital_bed"]);
function bedroomBeds(ctx, r) {
  const rect = ctx.roomRects.get(r.id);
  const beds = ctx.furniture.filter((f) => {
    if (!BED_CATEGORIES.has(f.category)) return false;
    const fr = rectOf(f);
    return pointInRoomBox({ x: fr.x + fr.w / 2, y: fr.y + fr.h / 2 }, rect);
  });
  if (beds.length === 0) return "no-bed";
  if (beds.length >= 2) return "double";
  const b = beds[0];
  return b.category === "double_bed" || Math.min(b.size.w, b.size.h) > DOUBLE_BED_MIN_WIDTH_MM ? "double" : "single";
}
function roomClearShortSideMm(ctx, r) {
  if (r.poly || r.circle) return null;
  const rect = ctx.roomRects.get(r.id);
  const face = (e) => innerFaceOfRoomEdge(rect, e, ctx.ir.walls, ctx.rules.fixtureWallTolMm, ctx.wallSegs);
  const left = face("left") ?? rect.x;
  const right = face("right") ?? rect.x + rect.w;
  const top = face("top") ?? rect.y;
  const bottom = face("bottom") ?? rect.y + rect.h;
  return Math.min(right - left, bottom - top);
}
function garageClearDepth(ctx, r) {
  if (r.poly || r.circle) return null;
  const rect = ctx.roomRects.get(r.id);
  const tol = ctx.rules.tolMm;
  const face = (e) => innerFaceOfRoomEdge(rect, e, ctx.ir.walls, ctx.rules.fixtureWallTolMm, ctx.wallSegs);
  let best = null;
  for (const d of ctx.doors) {
    if (d.doorKind !== "garage" || !pointOnRoomEdge(d.at, rect, tol)) continue;
    const onSide = Math.abs(d.at.x - rect.x) <= tol || Math.abs(d.at.x - (rect.x + rect.w)) <= tol;
    const onEnd = Math.abs(d.at.y - rect.y) <= tol || Math.abs(d.at.y - (rect.y + rect.h)) <= tol;
    const across = onSide && onEnd && d.host ? Math.abs(d.host.b.y - d.host.a.y) > Math.abs(d.host.b.x - d.host.a.x) : onSide && !onEnd;
    const mm3 = across ? (face("right") ?? rect.x + rect.w) - (face("left") ?? rect.x) : (face("bottom") ?? rect.y + rect.h) - (face("top") ?? rect.y);
    if (best === null || mm3 > best.mm) best = { mm: mm3, door: d };
  }
  return best ?? "no-door";
}
var GARAGE_DEPTH_SOURCE = {
  5e3: "5000 mm is the length of a parking bay or a car port, the car alone (Buckinghamshire parking guidance 2022, Table 9: a space 5.0 \xD7 2.8 m; Monmouthshire SPG Domestic Garages 2013 \xB621: a car port 5.0 m long).",
  6e3: "6000 mm is a garage's clear internal length, room to walk round the car (Monmouthshire SPG Domestic Garages 2013 \xB612 and \xB625, citing Manual for Streets: 3.0 \xD7 6.0 m; Buckinghamshire parking guidance 2022, Table 11)."
};
var asksWidths = (rules) => Object.keys(rules.minRoomShortSideByUseMm).length > 0 || Object.keys(rules.minPathClearWidthByUseMm).length > 0 || rules.minDoubleBedroomShortSideMm !== null || rules.minMainDoubleBedroomShortSideMm !== null || rules.minEntryPassageWidthMm !== null;
var readsBeds = (rules) => rules.minDoubleBedroomAreaM2 !== null || rules.minDoubleBedroomShortSideMm !== null || rules.minMainDoubleBedroomShortSideMm !== null;
function widthAsk(ctx, r, beds, mainDouble) {
  const { rules } = ctx;
  const uses = roomUses(r);
  const cands = [];
  for (const u of uses) {
    const mm3 = rules.minRoomShortSideByUseMm[u];
    if (mm3 !== void 0)
      cands.push({ mm: mm3, of: USE_WIDTH_NOUN[u] ?? `a room used as ${u}`, key: `minRoomShortSideByUseMm.${u}` });
  }
  if (uses.has("bedroom") && beds === "double") {
    if (r.id === mainDouble && rules.minMainDoubleBedroomShortSideMm !== null)
      cands.push({
        mm: rules.minMainDoubleBedroomShortSideMm,
        of: "one double bedroom of every home (none here is that wide)",
        key: "minMainDoubleBedroomShortSideMm"
      });
    else if (rules.minDoubleBedroomShortSideMm !== null)
      cands.push({ mm: rules.minDoubleBedroomShortSideMm, of: "a double bedroom", key: "minDoubleBedroomShortSideMm" });
  }
  const byUse = rules.minPathClearWidthByUseMm;
  const entry = rules.minEntryPassageWidthMm;
  if (isCirculation(r) && (entry !== null || Object.keys(byUse).length > 0)) {
    const edges = ctx.access().edges.filter((e) => !e.ambiguous && e.between.includes(r.id));
    if (entry !== null && (uses.has("entry") || edges.some((e) => e.between.includes(EXTERIOR_NODE))))
      cands.push({ mm: entry, of: "an entry passage", key: "minEntryPassageWidthMm" });
    const byId = new Map(ctx.rooms.map((x) => [x.id, x]));
    for (const e of edges) {
      const other = byId.get(e.between[0] === r.id ? e.between[1] : e.between[0]);
      if (!other || other.id === r.id) continue;
      let best;
      let bestUse;
      for (const u of roomUses(other)) {
        const mm3 = byUse[u];
        if (mm3 !== void 0 && (best === void 0 || mm3 > best)) {
          best = mm3;
          bestUse = u;
        }
      }
      if (best !== void 0)
        cands.push({
          mm: best,
          of: `a passage that leads to ${ctx.nameOf(other)}`,
          key: `minPathClearWidthByUseMm.${bestUse}`
        });
    }
  }
  let out = null;
  for (const c of cands) if (out === null || c.mm > out.mm) out = c;
  return out;
}
function mainDoubleOf(ctx, beds) {
  const main = ctx.rules.minMainDoubleBedroomShortSideMm;
  if (main === null) return null;
  const doubles = ctx.rooms.filter((r) => isBedroom(r) && beds.get(r.id) === "double");
  if (doubles.length === 0) return null;
  if (ctx.building.multiStorey) {
    ctx.skip("no-dwelling");
    return null;
  }
  let widest = null;
  for (const r of doubles) {
    const mm3 = roomClearShortSideMm(ctx, r);
    if (mm3 === null) return null;
    if (mm3 >= main) return null;
    if (widest === null || mm3 > widest.mm) widest = { id: r.id, mm: mm3 };
  }
  return widest?.id ?? null;
}
var USE_FLOOR_SOURCE = {
  wc: "GB 50096-2011 \xA75.4.2(5) (read as advice) asks at least 1.10 m\xB2 for a room with a WC alone.",
  bath: "GB 50096-2011 \xA75.4.2(2)\u2013(3) (read as advice) gives 2.00 m\xB2 for a bathing fixture with a toilet or washbasin. GB 55038-2025 \xA74.1.6 gives 2.50 m\xB2 when all three share a room."
};
function roomAreaFloor(r, rules, beds) {
  const floor = useAreaFloor(r, rules);
  const dbl = rules.minDoubleBedroomAreaM2;
  if (beds !== "double" || dbl === null || !roomUses(r).has("bedroom")) return floor;
  return floor === null || dbl > floor.m2 ? { m2: dbl, use: "bedroom", double: true } : floor;
}
function useAreaFloor(r, rules) {
  const uses = [...roomUses(r)];
  if (uses.length === 0) return { m2: rules.minRoomAreaM2, use: null };
  let best = rules.roomAreaFloorMode === "at-least-generic" ? { m2: rules.minRoomAreaM2, use: null } : null;
  for (const u of uses) {
    const own = Object.hasOwn(rules.minRoomAreaByUseM2, u) ? rules.minRoomAreaByUseM2[u] : void 0;
    if (own === null) continue;
    const cand = own === void 0 ? { m2: rules.minRoomAreaM2, use: null } : { m2: own, use: u };
    if (best === null || cand.m2 > best.m2 || cand.m2 === best.m2 && cand.use === null) best = cand;
  }
  return best;
}
var perRoomRules = {
  name: "per-room",
  family: "rooms",
  layer: "validity",
  // One stage per code: a room's size exists with the room; a door, a window or a wall does not.
  stage: {
    W_ROOM_TOO_SMALL: "rooms",
    W_ROOM_DISCONNECTED: "openings",
    W_BEDROOM_NO_WINDOW: "openings",
    W_ROOM_NOT_ENCLOSED: "walls",
    W_ROOM_NO_FIXTURE: "fixtures",
    W_GARAGE_TOO_NARROW: "rooms",
    W_ROOM_TOO_NARROW: "walls",
    W_GARAGE_OPENING_UNDERSIZED: "openings"
  },
  codes: [
    "W_ROOM_TOO_SMALL",
    "W_ROOM_DISCONNECTED",
    "W_BEDROOM_NO_WINDOW",
    "W_ROOM_NOT_ENCLOSED",
    "W_ROOM_NO_FIXTURE",
    "W_GARAGE_TOO_NARROW",
    "W_ROOM_TOO_NARROW",
    "W_GARAGE_OPENING_UNDERSIZED"
  ],
  check(ctx) {
    const { rules, rooms, connectors, roomRects, wallSegs, nameOf, at, ir } = ctx;
    const out = [];
    const beds = readsBeds(rules) ? new Map(rooms.filter((r) => isBedroom(r)).map((r) => [r.id, bedroomBeds(ctx, r)])) : null;
    const mainDouble = beds ? mainDoubleOf(ctx, beds) : null;
    const widths = asksWidths(rules);
    for (const r of rooms) {
      const rect = roomRects.get(r.id);
      const onEdge = (p) => pointOnRoomEdge(p, rect, rules.tolMm);
      if (roomUses(r).size === 0) ctx.skip("no-uses", r);
      const rBeds = beds?.get(r.id);
      const floor = roomAreaFloor(r, rules, rBeds);
      const byNet = rules.roomAreaMeasure === "net" && floor !== null && floor.use !== null;
      const net = byNet ? netAreaM2(ctx, r) : void 0;
      const omitted = byNet && net === void 0 ? netAreaOmissionOf(ctx, r) : null;
      if (omitted !== null) ctx.skip(omitted === "budget" ? "net-area-budget" : "net-area-cap", r);
      const a = net ?? areaM2(r);
      if (floor !== null && a < floor.m2) {
        const noun2 = floor.double ? "a double bedroom" : floor.use === null ? "" : USE_FLOOR_NOUN[floor.use] ?? `a room used as ${floor.use}`;
        const source = floor.use !== null && floor.m2 === DEFAULT_RULESET.minRoomAreaByUseM2[floor.use] ? USE_FLOOR_SOURCE[floor.use] : void 0;
        const key = floor.double ? "minDoubleBedroomAreaM2" : floor.use === null ? "minRoomAreaM2" : `minRoomAreaByUseM2.${floor.use}`;
        out.push(
          cite(rules, key, {
            severity: "warning",
            code: "W_ROOM_TOO_SMALL",
            ...at(r),
            message: floor.use === null ? `${capFirst(nameOf(r, "room"))} is only ${a} m\xB2 (under ${rules.minRoomAreaM2} m\xB2).` : `${capFirst(nameOf(r, "room"))} is only ${a} m\xB2${net !== void 0 ? " of net floor" : ""} (under ${fmt2(floor.m2)} m\xB2, the floor for ${noun2}).`,
            hints: floor.use === null ? ["Increase its `size`, or merge it into an adjacent space."] : [
              ...source !== void 0 ? [source] : [],
              ...byNet && net === void 0 ? [omitted === "budget" ? GROSS_AREA_BUDGET_HINT : GROSS_AREA_HINT] : [],
              "Increase its `size`, or merge it into an adjacent space.",
              floor.double ? DOUBLE_HINT : `If \`${r.id}\` is not ${noun2}, say what it is with \`uses \u2026\`: a room's use is read from its \`uses\`, or from its label when it has none.`
            ]
          })
        );
      }
      if (!connectors.some((c) => onEdge(c.at)) && !ctx.openRuns.some((c) => onEdge(c.at))) {
        out.push({
          severity: "warning",
          code: "W_ROOM_DISCONNECTED",
          ...at(r),
          message: `${capFirst(nameOf(r, "room"))} has no door or opening \u2014 it can't be entered.`,
          hints: ["Add a `door` or a cased `opening` on one of its walls."]
        });
      }
      if (isBedroom(r) && !roomHasWindow(ctx, r)) {
        out.push({
          severity: "warning",
          code: "W_BEDROOM_NO_WINDOW",
          ...at(r),
          message: `${capFirst(nameOf(r, "bedroom"))} has no window.`,
          hints: ["Add a `window` on an exterior wall of this room."]
        });
      }
      if (isWetRoom(r)) {
        const segs = ctx.openRuns.length > 0 ? [...wallSegs, ...openRunSegs(ctx)] : wallSegs;
        const gap = r.circle ? largestPerimeterGapCircle(r.circle.c, r.circle.r, segs, rules.tolMm) : r.edges ? largestPerimeterGapEdges(r.edges, segs, rules.tolMm) : r.poly ? largestPerimeterGapRing(r.poly, ir.walls, rules.tolMm, segs) : largestPerimeterGap(rect, ir.walls, rules.tolMm, segs);
        if (gap > rules.maxUnenclosedMm) {
          out.push(
            cite(rules, "maxUnenclosedMm", {
              severity: "warning",
              code: "W_ROOM_NOT_ENCLOSED",
              ...at(r),
              message: `${capFirst(nameOf(r, "bathroom"))} is not fully enclosed (~${Math.round(gap)} mm of its perimeter has no wall).`,
              hints: [
                "Extend the partition so the room is walled on all sides \u2014 a door or window in the wall is fine."
              ]
            })
          );
        }
      }
      const isWet = isWetRoom(r);
      const isKit = isKitchen(r);
      if (isWet || isKit) {
        if (lacksZoneFixture(ctx, r)) {
          out.push({
            severity: "warning",
            code: "W_ROOM_NO_FIXTURE",
            ...at(r),
            message: `${capFirst(nameOf(r, isWet ? "bathroom" : "kitchen"))} has no ${isWet ? "fixtures (WC, basin, shower\u2026)" : "fixtures (sink, counter, stove\u2026)"}.`,
            hints: [noFixtureHint(ctx, r)]
          });
        }
      }
      if (isGarage(r) && r.poly) ctx.skip("non-rectangular-room", r);
      if (isGarage(r) && !r.poly) {
        const cars = parkedCars(ctx, rect);
        const bays = Math.max(1, cars);
        const need = bays * CAR_BAY_WIDTH_MM;
        const have = Math.min(rect.w, rect.h);
        if (have < need) {
          const drawn = cars === 0 ? "no car drawn, so one bay is assumed" : `${cars} car${cars === 1 ? "" : "s"}`;
          out.push({
            severity: "warning",
            code: "W_GARAGE_TOO_NARROW",
            ...at(r),
            message: `${capFirst(nameOf(r, "garage"))} is ${mm(have)} mm across its short side, under the ${mm(need)} mm ${bays} bay${bays === 1 ? "" : "s"} need (${drawn}) \u2014 ${mm(shortfall(need, have))} mm short.`,
            hints: [
              `A parking bay wants ${CAR_BAY_WIDTH_MM} mm of clear width \u2014 body plus a door opening each side.`,
              cars > 1 ? "Widen the room, or park fewer cars in it." : "Widen the room, or drop the `uses garage` tag if it is not one."
            ]
          });
        }
      }
      if (rBeds === "no-bed") ctx.skip("no-bed", r);
      const ask = widths ? widthAsk(ctx, r, rBeds, mainDouble) : null;
      if (ask !== null) {
        const have = roomClearShortSideMm(ctx, r);
        if (have === null) ctx.skip("non-rectangular-room", r);
        else if (have < ask.mm) {
          const d = deficitMm(ask.mm, have);
          out.push(
            cite(rules, ask.key, {
              severity: "warning",
              code: "W_ROOM_TOO_NARROW",
              ...at(r),
              message: `${capFirst(nameOf(r, "room"))} is ${d.available} mm wide between its wall faces, under the ${d.required} mm the profile asks of ${ask.of} \u2014 ${d.short} mm short.`,
              hints: [
                `Widen its short side until ${d.required} mm stand clear between the walls' inner faces (the drawn size runs to the wall centrelines, so add half of each wall's thickness).`,
                ...ask.of === "a double bedroom" || ask.of.startsWith("one double bedroom") ? [DOUBLE_HINT] : [],
                ...ask.of === "an entry passage" ? [ENTRY_HINT] : []
              ]
            })
          );
        }
      }
      const depthNeed = rules.garageDepthMm;
      if (isGarage(r) && depthNeed !== null && !r.poly) {
        const depth = garageClearDepth(ctx, r);
        if (depth === null) ctx.skip("non-rectangular-room", r);
        else if (depth === "no-door") ctx.skip("no-vehicle-door", r);
        else if (depth.mm < depthNeed) {
          const d = deficitMm(depthNeed, depth.mm);
          const source = GARAGE_DEPTH_SOURCE[depthNeed];
          out.push(
            cite(rules, "garageDepthMm", {
              severity: "warning",
              code: "W_GARAGE_TOO_NARROW",
              ...at(r),
              message: `${capFirst(nameOf(r, "garage"))} is ${d.available} mm deep from its vehicle door, between its wall faces, under the ${d.required} mm of clear depth a parked car needs \u2014 ${d.short} mm short.`,
              hints: [
                ...source !== void 0 ? [source] : [],
                `Lengthen \`${r.id}\` along the line of its vehicle door${depth.door._idAuthored === true ? ` \`${depth.door.id}\`` : ""} until ${d.required} mm stand clear between the walls' inner faces (the drawn size runs to the wall centrelines, so add half of each wall's thickness), or drop the \`uses garage\` tag if it is not one.`
              ]
            })
          );
        }
      }
      if (isGarage(r) && !r.poly && !r.circle) {
        const vehicle = ctx.doors.filter((d) => d.doorKind === "garage" && onEdge(d.at));
        if (vehicle.length > 0) {
          const widest = vehicle.reduce((a2, b) => b.width > a2.width ? b : a2);
          const cars = parkedCars(ctx, rect);
          const singles = vehicle.filter((d) => d.width >= GARAGE_DOOR_SINGLE_MM).length;
          const need = widest.width < GARAGE_DOOR_SINGLE_MM ? GARAGE_DOOR_SINGLE_MM : cars >= 2 && widest.width < GARAGE_DOOR_DOUBLE_MM && singles < 2 ? GARAGE_DOOR_DOUBLE_MM : null;
          if (need !== null) {
            const d = deficitMm(need, widest.width);
            const two = need === GARAGE_DOOR_DOUBLE_MM;
            const door = vehicle.length === 1 ? "a vehicle door" : "vehicle doors at most";
            out.push({
              severity: "warning",
              code: "W_GARAGE_OPENING_UNDERSIZED",
              ...at(r),
              message: `${capFirst(nameOf(r, "garage"))} has ${door} ${d.available} mm wide, under the ${d.required} mm ${two ? `its ${cars} cars need to drive through side by side` : "one car needs to drive through"} \u2014 ${d.short} mm short.`,
              hints: [
                GARAGE_DOOR_SOURCE,
                `Widen the vehicle door${widest._idAuthored === true ? ` \`${widest.id}\`` : ""} to ${d.required} mm or more${two ? `, add a second vehicle door at least ${GARAGE_DOOR_SINGLE_MM} mm wide` : ""}, ${cars > 0 ? `or park fewer cars in \`${r.id}\`` : `or drop the \`uses garage\` tag if \`${r.id}\` is not one`}.`
              ]
            });
          }
        }
      }
    }
    return out;
  }
};
var ENTRY_HINT = "It is read as the entry passage because a door from outside opens into it (or it is `uses entry`); a door onto a balcony counts too for now, which overstates a passage that is entered only from a balcony.";
var DOUBLE_HINT = `It reads as a double bedroom from its bed: a \`double_bed\`, a \`bed\` wider than ${DOUBLE_BED_MIN_WIDTH_MM} mm, or two beds.`;
function openRunSegs(ctx) {
  return ctx.openRuns.flatMap((c, index) => {
    const h = c.host;
    if (!h) return [];
    const dx = h.b.x - h.a.x;
    const dy = h.b.y - h.a.y;
    const len = Math.hypot(dx, dy);
    if (!(len > 0)) return [];
    const ux = dx / len * (c.width / 2);
    const uy = dy / len * (c.width / 2);
    return [
      {
        a: { x: c.at.x - ux, y: c.at.y - uy },
        b: { x: c.at.x + ux, y: c.at.y + uy },
        thickness: h.thickness,
        category: h.category,
        wallId: h.wallId,
        index
      }
    ];
  });
}

// src/lint/rules/privacy.ts
var PUBLIC_USES = /* @__PURE__ */ new Set([
  "living",
  "dining",
  "kitchen",
  "hall",
  "circulation",
  "entry"
]);
var HABITABLE_USES = /* @__PURE__ */ new Set(["living", "dining", "kitchen", "bedroom", "office"]);
var SUITE_USES = /* @__PURE__ */ new Set(["bedroom", "bath", "wc", "storage"]);
var CIRCULATION_USES = /* @__PURE__ */ new Set(["hall", "circulation", "entry"]);
var NOUN2 = { bedroom: "bedroom", bath: "bathroom", wc: "WC" };
function doorFloorMm(uses) {
  let w = 0;
  for (const u of uses) {
    const f = u === "bath" || u === "wc" ? 700 : u === "kitchen" ? 800 : HABITABLE_USES.has(u) ? 900 : 800;
    w = Math.max(w, f);
  }
  return w || 800;
}
var NIBS_MM = 200;
var FRONT_DOOR_MM = 1e3;
var CORRIDOR_MM = 900;
var ENTRY_LOBBY_MM = 1200;
var mm2 = (n) => fmt2(Math.round(n));
function privateKind(uses) {
  for (const u of uses) if (PUBLIC_USES.has(u)) return null;
  if (uses.has("bedroom")) return "bedroom";
  if (uses.has("bath")) return "bath";
  if (uses.has("wc")) return "wc";
  return null;
}
var hasAny = (uses, of) => {
  for (const u of uses) if (of.has(u)) return true;
  return false;
};
var joins = (e) => !e.ambiguous && e.between[0] !== "" && e.between[1] !== "";
function longestRunMm(ring, segs, tol) {
  const lines = /* @__PURE__ */ new Map();
  for (const [a1, a2] of polygonEdges(ring)) {
    const len = Math.hypot(a2.x - a1.x, a2.y - a1.y);
    if (len === 0) continue;
    let ux = (a2.x - a1.x) / len;
    let uy = (a2.y - a1.y) / len;
    if (ux < 0 || ux === 0 && uy < 0) {
      ux = -ux;
      uy = -uy;
    }
    const t = (q) => q.x * ux + q.y * uy;
    const key = `${fmt2(ux)},${fmt2(uy)},${Math.round(a1.y * ux - a1.x * uy)}`;
    for (const [b1, b2] of segs) {
      if (collinearOverlapLength(a1, a2, b1, b2, tol) <= 0) continue;
      const lo = Math.max(Math.min(t(a1), t(a2)), Math.min(t(b1), t(b2)));
      const hi = Math.min(Math.max(t(a1), t(a2)), Math.max(t(b1), t(b2)));
      if (hi <= lo) continue;
      const list = lines.get(key) ?? [];
      list.push([lo, hi]);
      lines.set(key, list);
    }
  }
  let best = 0;
  for (const list of lines.values()) {
    list.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
    let [lo, hi] = list[0];
    for (const [a, b] of list.slice(1)) {
      if (a <= hi + 1e-6) hi = Math.max(hi, b);
      else {
        best = Math.max(best, hi - lo);
        [lo, hi] = [a, b];
      }
    }
    best = Math.max(best, hi - lo);
  }
  return best;
}
function sharedEdgeMm(a, b, tol) {
  if (!roomsAdjacent(a, b, tol)) return 0;
  return longestRunMm(roomRing2(a), polygonEdges(roomRing2(b)), tol);
}
function exteriorRunMm(box, segs, tol) {
  const ext = segs.filter((s) => s.category === "exterior" && !s.arc).map((s) => [s.a, s.b]);
  return ext.length === 0 ? 0 : longestRunMm(roomRing2(box), ext, tol);
}
function connectorBetween(edges, a, b) {
  return edges.find(
    (e) => joins(e) && (e.between[0] === a && e.between[1] === b || e.between[0] === b && e.between[1] === a)
  )?.doorId;
}
function hops(g, sources, avoid) {
  const dist = /* @__PURE__ */ new Map();
  const queue = [];
  for (const [id, d] of [...sources].sort((x, y) => x[1] - y[1])) {
    if (id === EXTERIOR_NODE || avoid?.(id) || dist.has(id)) continue;
    dist.set(id, d);
    queue.push(id);
  }
  for (let i = 0; i < queue.length; i++) {
    const n = queue[i];
    const d = dist.get(n);
    for (const { to } of g.out(n)) {
      if (to === EXTERIOR_NODE || dist.has(to) || avoid?.(to)) continue;
      dist.set(to, d + 1);
      queue.push(to);
    }
  }
  return dist;
}
function classifiedFactsOf(ctx) {
  const f = factsOf(ctx);
  for (const r of ctx.rooms) if (f.uses.get(r.id).size === 0) ctx.skip("no-uses", r);
  return f;
}
var KITCHEN_FAMILIES = /* @__PURE__ */ new Set([
  "kitchen_sink",
  "stove",
  "oven",
  "fridge",
  "counter",
  "island",
  "dishwasher"
]);
function segmentsCross2(a, b, c, d) {
  const cross2 = (o, p, q) => (p.x - o.x) * (q.y - o.y) - (p.y - o.y) * (q.x - o.x);
  const d1 = cross2(c, d, a);
  const d2 = cross2(c, d, b);
  const d3 = cross2(a, b, c);
  const d4 = cross2(a, b, d);
  return (d1 > 0 && d2 < 0 || d1 < 0 && d2 > 0) && (d3 > 0 && d4 < 0 || d3 < 0 && d4 > 0);
}
function pathToRectMm(path, r) {
  const corners = rectRing(r);
  const inside = (p) => p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
  if (path.some(inside)) return 0;
  let best = Number.POSITIVE_INFINITY;
  for (let i = 0; i < 4; i++) {
    const c = corners[i];
    const d = corners[(i + 1) % 4];
    for (const a of path) best = Math.min(best, distPointToSegment(a, c, d));
    for (let k = 0; k + 1 < path.length; k++) {
      const a = path[k];
      const b = path[k + 1];
      if (segmentsCross2(a, b, c, d)) return 0;
      best = Math.min(best, distPointToSegment(c, a, b));
    }
  }
  return best;
}
function kitchenNearDoor(ctx, doorId, to) {
  const box = ctx.roomRects.get(to.id);
  const pieces = ctx.furniture.filter((p) => {
    if (!KITCHEN_FAMILIES.has(canonicalFixture(p.category) ?? "")) return false;
    const r = rectOf(p);
    return pointInRoomBox({ x: r.x + r.w / 2, y: r.y + r.h / 2 }, box);
  });
  if (pieces.length === 0) return null;
  const c = ctx.connectors.find((x) => x.id === doorId);
  if (!c) return null;
  let path = [c.at];
  if (c.host) {
    const faces = connectorFaces(c, ctx.roomRects);
    const covers = (i) => faces?.[i].cover.find((x) => x.id === to.id)?.mm ?? 0;
    const minus = covers(0);
    const plus = covers(1);
    if (minus > 0 || plus > 0) path = connectorFacePath({ ...c, host: c.host }, plus > minus ? "plus" : "minus");
  }
  let best = null;
  for (const p of pieces) {
    const d = pathToRectMm(path, rectOf(p));
    if (!best || d < best.mm) best = { mm: d, category: p.category };
  }
  return best && { mm: Number(fmt0(best.mm)), category: best.category };
}
function factsOf(ctx) {
  const { rooms, roomRects, building, access } = ctx;
  const all = access().edges;
  const arrivals = building.arrivalRooms.filter((id) => roomRects.has(id));
  const g = storeyWalkDigraph(
    rooms.map((r) => r.id),
    all,
    ctx.ir,
    arrivals.length === 0
  );
  const edges = all.filter(joins);
  const uses = new Map(rooms.map((r) => [r.id, roomUses(r)]));
  const priv = /* @__PURE__ */ new Map();
  for (const r of rooms) {
    const k = privateKind(uses.get(r.id));
    if (k) priv.set(r.id, k);
  }
  const ground = entranceWays(access(), entranceInputs(ctx.ir, roomRects)).filter((w) => roomRects.has(w.room) && !w.balcony).map((w) => ({ room: w.room, doorId: w.doorId, kind: w.kind }));
  const keep = ctx.walkWays();
  const sources = [
    ...ground.filter((w) => keep === null || keep.has(w.doorId)).map((w) => [w.room, 1]),
    ...arrivals.map((id) => [id, 1])
  ];
  return {
    g,
    edges,
    arrivals,
    ground,
    sources,
    wayIn: sources.length > 0,
    uses,
    priv,
    byId: new Map(rooms.map((r) => [r.id, r])),
    depth: hops(g, sources),
    depthNoPrivate: hops(g, sources, (id) => priv.has(id))
  };
}
function privateDominators(ctx, f) {
  const out = /* @__PURE__ */ new Map();
  if (!f.wayIn) return out;
  const order = new Map(ctx.rooms.map((r, i) => [r.id, i]));
  const ps = ctx.rooms.filter((r) => f.priv.has(r.id) && f.depth.has(r.id)).filter((r) => {
    const inside = new Set(f.g.out(r.id).map((x) => x.to));
    inside.delete(EXTERIOR_NODE);
    const ground = f.ground.some((w) => w.room === r.id) ? 1 : 0;
    return inside.size + ground + (f.arrivals.includes(r.id) ? 1 : 0) >= 2;
  }).sort((a, b) => f.depth.get(a.id) - f.depth.get(b.id) || order.get(a.id) - order.get(b.id));
  for (const p of ps) {
    const without = hops(f.g, f.sources, (id) => id === p.id);
    for (const r of ctx.rooms) {
      if (r.id === p.id || !f.depth.has(r.id) || without.has(r.id) || f.ground.some((w) => w.room === r.id)) continue;
      const list = out.get(r.id) ?? [];
      list.push(p.id);
      out.set(r.id, list);
    }
  }
  return out;
}
var quoted = (ctx, r, noun2) => noun2 === void 0 ? ctx.nameOf(r) : ctx.nameAs(r, noun2);
var saysNoun = (name, noun2) => !name.startsWith('"') && name.includes(noun2);
var hq = (ctx, r) => `"${ctx.labelOf(r)}"`;
var quotedStart = (ctx, r) => capFirst(ctx.nameOf(r));
function chain(names) {
  const shown = shorten(names, (n) => `${n} more private rooms`);
  return shown.length <= 2 ? shown.join(" then ") : shown.join(", then ");
}
function listed(names) {
  return names.length <= 1 ? names[0] ?? "" : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
function shorten(items, rest) {
  if (items.length <= 4) return [...items];
  return [items[0], items[1], rest(items.length - 3), items[items.length - 1]];
}
var roomViaPrivate = {
  name: "room-via-private",
  family: "privacy",
  layer: "validity",
  stage: "openings",
  codes: ["W_ROOM_VIA_PRIVATE"],
  check(ctx) {
    const out = [];
    const f = classifiedFactsOf(ctx);
    if (!f.wayIn) {
      if (ctx.rooms.length > 0)
        ctx.skip(f.edges.some((e) => e.between.includes(EXTERIOR_NODE)) ? "balcony-only-entrance" : "no-entrance");
      return out;
    }
    if (ctx.mainEntrance()?.door === null) ctx.skip("no-main-entrance");
    const doms = privateDominators(ctx, f);
    if (doms.size === 0) return out;
    const exterior = f.arrivals.length === 0;
    const walk = f.g;
    const reachAll = reachFrom(walk, { extraSources: f.arrivals, exterior });
    const reachNoBed = reachFrom(walk, {
      extraSources: f.arrivals,
      exterior,
      avoid: (id) => {
        const r = f.byId.get(id);
        return r ? isBedroom(r) : false;
      }
    });
    const viaBedroom = wetRoomsOnlyViaBedroom(ctx.rooms, reachAll, reachNoBed);
    const entered = new Set(judgesAsDwelling(ctx) ? privateEntrances(ctx, f).map((w) => w.room.id) : []);
    const order = new Map(ctx.rooms.map((r, i) => [r.id, i]));
    for (const d of ctx.rooms) {
      const ps = doms.get(d.id)?.filter((p) => !entered.has(p));
      if (!ps || ps.length === 0) continue;
      const uses = f.uses.get(d.id);
      if (uses.size === 0) continue;
      const kind = f.priv.get(d.id);
      if (kind === "bath" || kind === "wc") continue;
      if ([...uses].every((u) => u === "storage")) continue;
      if (viaBedroom.has(d.id)) continue;
      const depth = f.depth.get(d.id);
      const names = ps.map((p) => quoted(ctx, f.byId.get(p)));
      const kinds = [...new Set(ps.map((p) => NOUN2[f.priv.get(p)]))];
      const message = `${quotedStart(ctx, d)} is reached only through ${chain(names)} (access depth ${depth}). A route through a ${kinds.join(" or ")} takes away that room's privacy (Ching's pass-through rule, Alexander pattern 131; ResPlan: about 0.03 % of 16,317 dwellings reach a room this way).`;
      out.push({
        severity: "warning",
        code: "W_ROOM_VIA_PRIVATE",
        ...ctx.at(d),
        message,
        hints: viaPrivateHints(ctx, f, d, ps, order)
      });
    }
    return out;
  }
};
function viaPrivateHints(ctx, f, d, ps, order) {
  const hints = [];
  const tol = ctx.rules.tolMm;
  const dBox = ctx.roomRects.get(d.id);
  const floor = doorFloorMm(f.uses.get(d.id));
  const cands = [];
  for (const h of ctx.rooms) {
    if (h.id === d.id || !f.depthNoPrivate.has(h.id) || !hasAny(f.uses.get(h.id), PUBLIC_USES)) continue;
    const shared = sharedEdgeMm(ctx.roomRects.get(h.id), dBox, tol);
    if (shared < floor + NIBS_MM) continue;
    cands.push({ r: h, shared, depth: f.depthNoPrivate.get(h.id) + 1 });
  }
  cands.sort((a, b) => a.depth - b.depth || b.shared - a.shared || order.get(a.r.id) - order.get(b.r.id));
  for (const c of cands.slice(0, 3)) {
    hints.push(
      `${hq(ctx, c.r)} (${c.r.id}) shares a straight ${mm2(c.shared)} mm of edge with ${hq(ctx, d)} (${d.id}), on centrelines: a door at least ${floor} mm wide there, with 100 mm of wall left at each jamb, reaches it at depth ${c.depth} without passing a bedroom, bathroom or WC.`
    );
  }
  let outside = false;
  if (!f.priv.has(d.id)) {
    const run = exteriorRunMm(dBox, ctx.wallSegs, tol);
    outside = run >= FRONT_DOOR_MM + NIBS_MM;
    if (outside)
      hints.push(
        `${hq(ctx, d)} (${d.id}) has a straight run of ${mm2(run)} mm of exterior wall, on centrelines: a door from outside at least ${FRONT_DOOR_MM} mm wide there, with 100 mm of wall left at each jamb, reaches it at depth 1.`
      );
  }
  if (cands.length === 0 && !outside)
    hints.push(
      `No room reached without a bedroom, bathroom or WC shares a door-wide edge with ${hq(ctx, d)} (${d.id}), ${f.priv.has(d.id) ? "so no new door between rooms" : "and it has no exterior wall for a door, so no single new door"} can fix this: move partitions so a hall or corridor at least ${CORRIDOR_MM} mm clear runs to it, keeping every room at least the size its use needs (do not shrink or delete a room to silence this).`
    );
  hints.push(
    `Accept if the route through ${shorten(ps, (n) => `${n} more`).join(" and ")} is deliberate: a room that belongs to that room's own suite (a dressing room, nursery or study off a main bedroom), or a railroad flat. The warning is advisory.`
  );
  return hints;
}
var wetRoomDoor = {
  name: "wet-room-door",
  family: "privacy",
  layer: "validity",
  stage: "openings",
  codes: ["W_WET_ROOM_DOOR"],
  readsFurniture: "wet-door",
  check(ctx) {
    const out = [];
    const f = classifiedFactsOf(ctx);
    const wets = ctx.rooms.filter((r) => {
      const k = f.priv.get(r.id);
      return k === "bath" || k === "wc";
    });
    if (wets.length === 0) return out;
    if (f.wayIn && ctx.mainEntrance()?.door === null) ctx.skip("no-main-entrance");
    const home = judgesAsDwelling(ctx);
    if (!home) ctx.skip("non-dwelling");
    const edges = f.edges;
    const doms = privateDominators(ctx, f);
    const tol = ctx.rules.tolMm;
    const order = new Map(ctx.rooms.map((r, i) => [r.id, i]));
    for (const w of wets) {
      const noun2 = NOUN2[f.priv.get(w.id)];
      const mine = edges.filter((e) => e.between[0] === w.id || e.between[1] === w.id);
      const far = (e) => e.between[0] === w.id ? e.between[1] : e.between[0];
      const room = (id) => f.byId.get(id);
      const wBox = ctx.roomRects.get(w.id);
      const reported = /* @__PURE__ */ new Set();
      const only = mine.length === 1 ? mine[0] : void 0;
      const onlyTo = only ? room(far(only)) : void 0;
      if (home && only && only.kind === "opening" && onlyTo && hasAny(f.uses.get(onlyTo.id), HABITABLE_USES)) {
        reported.add(only.doorId);
        const clause = openingClauseById(ctx.ir.elements, only.doorId);
        const hints2 = [
          clause ? `Hang a leaf in it: remove ${clause} from \`walls from rooms\` and put a \`door\` on that partition, at least 700 mm wide.` : `Hang a leaf in it: write \`door\` in place of \`opening\` for ${only.doorId}, at the same position, at least 700 mm wide.`,
          ...movesOnto(ctx, f, w, wBox, /* @__PURE__ */ new Set([onlyTo.id]), order, tol, clause ?? only.doorId),
          f.priv.get(onlyTo.id) === "bedroom" ? `Accept if an open en-suite inside the bedroom suite of ${onlyTo.id} is the design intent. The warning is advisory.` : "Accept if an open wash area is the design intent and it is screened from view. The warning is advisory."
        ];
        out.push({
          severity: "warning",
          code: "W_WET_ROOM_DOOR",
          ...ctx.at(w),
          message: `${quotedStart(ctx, w)} has no door: its only way in is a leaf-less opening ${mm2(only.nominalWidth)} mm wide from ${quoted(ctx, onlyTo)}. A ${noun2} that cannot be closed gives no privacy and lets steam and odour into a habitable room (GB 50096-2011 Table 5.8.7 gives a bath or WC a door of at least 700 mm, cited as advice).`,
          hints: hints2
        });
      }
      for (const e of mine) {
        if (reported.has(e.doorId)) continue;
        const to = room(far(e));
        if (!to) continue;
        const u = f.uses.get(to.id);
        if (!(u.has("kitchen") || u.has("dining"))) continue;
        if (u.has("living") && !u.has("kitchen")) continue;
        if (!home && !u.has("kitchen")) continue;
        if (f.priv.has(to.id)) continue;
        let near2 = null;
        if (u.has("kitchen") && u.has("living")) {
          near2 = kitchenNearDoor(ctx, e.doorId, to);
          if (!near2) {
            ctx.skip("no-kitchen-fixtures", to);
            continue;
          }
          if (near2.mm >= ctx.rules.wetDoorKitchenProximityMm) continue;
        }
        reported.add(e.doorId);
        const what = u.has("kitchen") ? "a kitchen" : "a dining room";
        const useWord = u.has("kitchen") ? "kitchen" : "dining room";
        const toName = quoted(ctx, to, useWord);
        const moves = movesOnto(ctx, f, w, wBox, /* @__PURE__ */ new Set([to.id]), order, tol, e.doorId);
        const way = `${e.kind === "door" ? "a door" : "an opening"} ${mm2(e.nominalWidth)} mm wide`;
        const diag = {
          severity: "warning",
          code: "W_WET_ROOM_DOOR",
          ...ctx.at(w),
          message: (near2 ? `${quotedStart(ctx, w)} opens straight into ${saysNoun(toName, "kitchen") ? toName : `the kitchen of ${toName}`} through ${way}, ${mm2(near2.mm)} mm from its ${near2.category}. ` : `${quotedStart(ctx, w)} opens straight into ${toName}${saysNoun(toName, useWord) ? "" : `, ${what}`}, through ${way}. `) + `A ${noun2} door should not open directly onto a kitchen or dining room without a lobby (GB 50096-2011 5.4.3, cited as advice, not compliance; ResPlan: about 0.3 % of bath doors open off a kitchen).`,
          hints: [
            ...moves,
            ...near2 ? [
              `Keep the kitchen of ${hq(ctx, to)} (${to.id}) at least ${mm2(ctx.rules.wetDoorKitchenProximityMm)} mm from ${openingClauseById(ctx.ir.elements, e.doorId) ? `the opening ${openingClauseById(ctx.ir.elements, e.doorId)} derives` : e.doorId}, measured from the doorway's face: its ${near2.category} is ${mm2(near2.mm)} mm away.`
            ] : [],
            ...moves.length === 0 ? [
              `No hall or corridor shares a door-wide edge with ${hq(ctx, w)} (${w.id}): a lobby at least ${CORRIDOR_MM} mm clear between ${hq(ctx, to)} (${to.id}) and it keeps the door off the ${what.slice(2)}.`
            ] : [],
            `Accept if the plan follows a code that allows it, or ${hq(ctx, to)} is the only room the ${noun2} can open from. The warning is advisory.`
          ]
        };
        out.push(near2 ? cite(ctx.rules, "wetDoorKitchenProximityMm", diag) : diag);
      }
      if (!home || mine.length < 2) continue;
      const farRooms = [];
      const doorTo = /* @__PURE__ */ new Map();
      for (const e of mine) {
        const to = room(far(e));
        if (!to || doorTo.has(to.id)) continue;
        const u = f.uses.get(to.id);
        if (u.size === 0 || hasAny(u, SUITE_USES)) continue;
        doorTo.set(to.id, e.doorId);
        farRooms.push(to);
      }
      if (farRooms.length < 2) continue;
      if (farRooms.some((r) => doms.get(r.id)?.includes(w.id))) continue;
      const names = farRooms.map((r) => quoted(ctx, r));
      const joined2 = [];
      for (const e of mine) {
        const to = room(far(e));
        const name = to ? quoted(ctx, to) : "outside";
        if (!joined2.includes(name)) joined2.push(name);
      }
      const without = hops(f.g, f.sources, (id) => id === w.id);
      const hop = (id) => without.get(id) ?? Number.MAX_SAFE_INTEGER;
      const near = [...farRooms].sort((a, b) => hop(a.id) - hop(b.id) || order.get(a.id) - order.get(b.id));
      const hints = [];
      for (const b of near.slice(1)) {
        if (hints.length >= 2) break;
        const direct = ctx.rooms.find(
          (h) => h.id !== w.id && h.id !== b.id && without.has(h.id) && connectorBetween(edges, h.id, b.id) !== void 0
        );
        if (direct) {
          hints.push(
            `${hq(ctx, b)} (${b.id}) already opens onto ${hq(ctx, direct)} (${direct.id}) through ${connectorBetween(edges, direct.id, b.id)}: remove ${doorTo.get(b.id)}, and the ${noun2} is no longer on the way.`
          );
          continue;
        }
        const floor = doorFloorMm(f.uses.get(b.id));
        const bBox = ctx.roomRects.get(b.id);
        const cands = [];
        for (const h of ctx.rooms) {
          if (h.id === w.id || h.id === b.id || !without.has(h.id) || f.priv.has(h.id)) continue;
          const u = f.uses.get(h.id);
          if (u.size === 0 || hasAny(u, SUITE_USES)) continue;
          const shared = sharedEdgeMm(ctx.roomRects.get(h.id), bBox, tol);
          if (shared >= floor + NIBS_MM) cands.push({ r: h, shared });
        }
        const isFar = (r) => farRooms.includes(r) ? 0 : 1;
        cands.sort(
          (x, y) => isFar(x.r) - isFar(y.r) || hop(x.r.id) - hop(y.r.id) || y.shared - x.shared || order.get(x.r.id) - order.get(y.r.id)
        );
        const c = cands[0];
        if (!c) continue;
        hints.push(
          `${hq(ctx, c.r)} (${c.r.id}) shares a straight ${mm2(c.shared)} mm of edge with ${hq(ctx, b)} (${b.id}), on centrelines: re-host ${doorTo.get(b.id)} onto it, at least ${floor} mm wide with 100 mm of wall left at each jamb, so ${hq(ctx, b)} is reached without crossing the ${noun2}.`
        );
      }
      if (hints.length === 0)
        hints.push(
          `No room reached without the ${noun2} shares a door-wide edge with ${near.slice(1).map((r) => hq(ctx, r)).join(" or ")}: a hall or corridor at least ${CORRIDOR_MM} mm clear between ${farRooms.map((r) => hq(ctx, r)).join(" and ")} takes the route out of the ${noun2}.`
        );
      hints.push(
        `Accept if ${w.id} is a utility or mud room meant to be walked through, with the ${noun2} closed off by a door of its own. The warning is advisory.`
      );
      out.push({
        severity: "warning",
        code: "W_WET_ROOM_DOOR",
        ...ctx.at(w),
        message: `${quotedStart(ctx, w)} is a passage: its ${mine.length} connectors join ${listed(joined2)}, so the way between ${listed(names)} runs through a ${noun2}. A ${noun2} should be a dead end off circulation, not a route between rooms (Ching's pass-through rule; privacy and hygiene).`,
        hints
      });
    }
    return out;
  }
};
function movesOnto(ctx, f, w, wBox, except, order, tol, connectorId) {
  const cands = [];
  for (const h of ctx.rooms) {
    if (h.id === w.id || except.has(h.id) || !hasAny(f.uses.get(h.id), CIRCULATION_USES)) continue;
    const existing = connectorBetween(f.edges, h.id, w.id);
    if (existing !== void 0)
      return [
        `${hq(ctx, w)} (${w.id}) already opens onto ${hq(ctx, h)} (${h.id}) through ${existing}: remove ${connectorId}.`
      ];
    const shared = sharedEdgeMm(ctx.roomRects.get(h.id), wBox, tol);
    if (shared >= 700 + NIBS_MM) cands.push({ r: h, shared });
  }
  cands.sort((a, b) => b.shared - a.shared || order.get(a.r.id) - order.get(b.r.id));
  return cands.slice(0, 2).map(
    (c) => `${hq(ctx, c.r)} (${c.r.id}) shares a straight ${mm2(c.shared)} mm of edge with ${hq(ctx, w)} (${w.id}), on centrelines: re-host ${connectorId} onto it as a door at least 700 mm wide, with 100 mm of wall left at each jamb.`
  );
}
function privateEntrances(ctx, f) {
  if (ctx.building.arrivalRooms.length > 0) return [];
  if (f.ground.length === 0 || f.ground.some((w) => !f.priv.has(w.room))) return [];
  if (!ctx.rooms.some((r) => f.uses.get(r.id).size > 0 && !f.priv.has(r.id))) return [];
  const doors = new Map(ctx.doors.map((d) => [d.id, d]));
  const out = [];
  for (const w of f.ground) {
    const door = doors.get(w.doorId);
    const room = f.byId.get(w.room);
    if (w.kind === "door" && door && room) out.push({ door, room });
  }
  return out;
}
var entranceIntoPrivate = {
  name: "entrance-into-private",
  family: "privacy",
  layer: "validity",
  stage: "openings",
  codes: ["W_ENTRANCE_INTO_PRIVATE"],
  check(ctx) {
    const out = [];
    if (!judgesAsDwelling(ctx)) {
      ctx.skip("non-dwelling");
      return out;
    }
    const f = classifiedFactsOf(ctx);
    const ways = privateEntrances(ctx, f);
    const tol = ctx.rules.tolMm;
    const order = new Map(ctx.rooms.map((r, i) => [r.id, i]));
    for (const { door, room } of ways) {
      const noun2 = NOUN2[f.priv.get(room.id)];
      const there = quoted(ctx, room, noun2);
      const fact = saysNoun(there, noun2) ? ways.length === 1 ? `The only door from outside opens into ${there}.` : `A door from outside opens into ${there}, and no door from outside opens into a hall, living space or kitchen.` : ways.length === 1 ? `The only door from outside opens into ${there}, a ${noun2}.` : `The door from outside into ${there} opens into a ${noun2}, and no door from outside opens into a hall, living space or kitchen.`;
      const cands = [];
      for (const h of ctx.rooms) {
        if (h.id === room.id || !hasAny(f.uses.get(h.id), PUBLIC_USES) || f.priv.has(h.id)) continue;
        const run = exteriorRunMm(ctx.roomRects.get(h.id), ctx.wallSegs, tol);
        if (run < FRONT_DOOR_MM + NIBS_MM) continue;
        const k = hops(f.g, [[h.id, 0]]).get(room.id);
        if (k === void 0) continue;
        cands.push({ r: h, run, depth: k + 1 });
      }
      cands.sort((a, b) => a.depth - b.depth || b.run - a.run || order.get(a.r.id) - order.get(b.r.id));
      const hints = cands.slice(0, 3).map(
        (c) => `Move ${door.id} onto ${hq(ctx, c.r)} (${c.r.id}), which has a straight run of ${mm2(c.run)} mm of exterior wall on centrelines, at least ${FRONT_DOOR_MM} mm wide with 100 mm of wall left at each jamb: ${hq(ctx, room)} (${room.id}) is then at depth ${c.depth}.`
      );
      hints.push(
        `${cands.length > 0 ? "Or put" : "Put"} an entrance hall or lobby at least ${ENTRY_LOBBY_MM} mm clear (GB 50096-2011 5.7.1, as advice) between ${door.id} and ${hq(ctx, room)} (${room.id}).`
      );
      hints.push(`Accept if ${room.id} is a bedsit or cabin with no separate living space. The warning is advisory.`);
      out.push({
        severity: "warning",
        code: "W_ENTRANCE_INTO_PRIVATE",
        ...ctx.at(door),
        message: `${fact} A front door opens into a hall, living space or kitchen, never straight into a bedroom, bathroom or WC (Alexander patterns 112 and 130; ResPlan: 0 of 16,317 front doors).`,
        hints
      });
    }
    return out;
  }
};
function circulationOnly(uses) {
  if (uses.size === 0) return false;
  for (const u of uses) if (!CIRCULATION_USES.has(u)) return false;
  return true;
}
function holdsVertical(ctx, room) {
  return ctx.verticals.some((v) => roomOfVertical(v, ctx.rooms) === room.id);
}
var NOT_A_WAY_THROUGH = [
  FALLBACK_USE_VOCABULARY.storage,
  FALLBACK_USE_VOCABULARY.office,
  FALLBACK_USE_VOCABULARY.utility
];
var STORE_WORDS = { canonical: ["cupboard", "coats", "coat"], aliases: [] };
function labelNamesStore(r) {
  const label = r.label;
  if (label === void 0) return false;
  return [...NOT_A_WAY_THROUGH, STORE_WORDS].some((v) => matchVocabulary(label, v) !== null);
}
function corridorsDrawnInside(ctx) {
  if (ctx.building.arrivalRooms.length > 0) return [];
  const access = ctx.access();
  const ways = entranceWays(access, entranceInputs(ctx.ir, ctx.roomRects)).filter((w) => ctx.roomRects.has(w.room));
  if (ways.length === 0 || ways.some((w) => !w.balcony)) return [];
  const byId = new Map(ctx.rooms.map((r) => [r.id, r]));
  const doors = new Map(ctx.doors.map((d) => [d.id, d]));
  const edgesOf = /* @__PURE__ */ new Map();
  for (const e of access.edges)
    for (const id of new Set(e.between)) {
      const list = edgesOf.get(id);
      if (list) list.push(e);
      else edgesOf.set(id, [e]);
    }
  const out = [];
  const reported = /* @__PURE__ */ new Set();
  const order = [...ctx.rooms].sort(
    (a, b) => Number(roomUses(b).has("circulation")) - Number(roomUses(a).has("circulation"))
  );
  for (const c of order) {
    if (!circulationOnly(roomUses(c)) || labelNamesStore(c)) continue;
    const own = edgesOf.get(c.id) ?? [];
    if (own.length === 0 || own.some((e) => e.ambiguous || e.exterior || e.between.includes(EXTERIOR_NODE))) continue;
    const others = new Set(own.map((e) => e.between[0] === c.id ? e.between[1] : e.between[0]));
    if (others.size !== 1) continue;
    const into = byId.get([...others][0]);
    if (!into || into.id === c.id) continue;
    const door = own.map((e) => e.kind === "door" ? doors.get(e.doorId) : void 0).find((d) => d && hinged(d));
    if (!door || reported.has(door.id) || holdsVertical(ctx, c)) continue;
    reported.add(door.id);
    out.push({ corridor: c, door, into });
  }
  return out;
}
var corridorDrawnInside = {
  name: "corridor-drawn-inside",
  family: "privacy",
  layer: "validity",
  stage: "openings",
  codes: ["W_CORRIDOR_DRAWN_INSIDE"],
  check(ctx) {
    const out = [];
    if (!judgesAsDwelling(ctx)) {
      ctx.skip("non-dwelling");
      return out;
    }
    for (const { corridor, door, into } of corridorsDrawnInside(ctx)) {
      const outside = `If ${hq(ctx, corridor)} (${corridor.id}) is the building's common corridor, draw it outside the dwelling's exterior walls (for example as an \`outdoor paving\` surface labelled "Corridor") and hang ${door.id} on the exterior wall of ${hq(ctx, into)} (${into.id}) that faces it, as a door from outside.`;
      const front = `If ${hq(ctx, corridor)} (${corridor.id}) belongs to the dwelling, draw its door to the outside: that door is then the way in.`;
      const entrance = !roomUses(corridor).has("circulation");
      out.push({
        severity: "warning",
        code: "W_CORRIDOR_DRAWN_INSIDE",
        ...ctx.at(door),
        message: `Every door to the outside opens onto a balcony, and ${quoted(ctx, corridor)} has no door to the outside: it opens only into ${quoted(ctx, into)}, by a hinged door. So the only way in reads as the balcony: either the building's corridor is drawn inside the dwelling's exterior walls and that door is the front door, or this room's own door to the outside is not drawn.`,
        hints: [
          ...entrance ? [front, outside] : [outside, front],
          "Accept if the plan is a fragment of a larger dwelling whose way in is not drawn. The warning is advisory."
        ]
      });
    }
    return out;
  }
};

// src/lint/rules/reachability.ts
var reachability = {
  name: "reachability",
  family: "reachability",
  layer: "validity",
  stage: "openings",
  codes: ["W_BATH_VIA_BEDROOM", "W_ROOM_UNREACHABLE"],
  check({
    rooms,
    connectors,
    openRuns,
    roomRects,
    rules,
    nameOf,
    at,
    building,
    access,
    skip,
    ir
  }) {
    const out = [];
    for (const r of rooms) if (roomUses(r).size === 0) skip("no-uses", r);
    const g = accessDigraph(
      rooms.map((r) => r.id),
      access().edges
    );
    const arrivals = building.arrivalRooms.filter((id) => roomRects.has(id));
    const isBedroomId = (id) => {
      const r = rooms.find((x) => x.id === id);
      return r ? isBedroom(r) : false;
    };
    if (g.out(EXTERIOR_NODE).length > 0 || arrivals.length > 0) {
      const exterior = arrivals.length === 0;
      const roofDoors = building.roofDoors;
      const walk = exterior && (roofDoors === void 0 || roofDoors.size === 0) ? g : storeyWalkDigraph(
        rooms.map((r) => r.id),
        access().edges,
        ir,
        exterior,
        roofDoors
      );
      const reachAll = reachFrom(walk, { extraSources: arrivals, exterior });
      const reachNoBed = reachFrom(walk, { extraSources: arrivals, avoid: isBedroomId, exterior });
      const viaBedroom = wetRoomsOnlyViaBedroom(rooms, reachAll, reachNoBed);
      for (const r of rooms) {
        if (viaBedroom.has(r.id)) {
          out.push({
            severity: "warning",
            code: "W_BATH_VIA_BEDROOM",
            ...at(r),
            message: `${capFirst(nameOf(r, "bathroom"))} is reachable only through a bedroom.`,
            hints: [
              "Connect it to a hall or living space \u2014 or, if it is an en-suite, add a second bathroom or WC on the same storey that is reached without passing through a bedroom."
            ]
          });
        }
        const rect = roomRects.get(r.id);
        const hasConnector = [...connectors, ...openRuns].some((c) => pointOnRoomEdge(c.at, rect, rules.tolMm));
        if (hasConnector && !reachAll.has(r.id)) {
          out.push({
            severity: "warning",
            code: "W_ROOM_UNREACHABLE",
            ...at(r),
            message: `${capFirst(nameOf(r, "room"))} can't be reached from the entrance.`,
            hints: [
              "Add a door or cased `opening` linking it (directly or through a hall) to a space that reaches the entrance."
            ]
          });
        }
      }
    } else if (rooms.length > 0) skip("no-entrance");
    return out;
  }
};

// src/lint/rules/room-contents.ts
var HABITABLE = [
  ["living", "Living room"],
  ["dining", "Dining room"],
  ["kitchen", "Kitchen"]
];
function withArea(name, area) {
  return name.endsWith(")") ? `${name.slice(0, -1)}; ${area})` : `${name} (${area})`;
}
var OUTSIDE_PROBE_MM = 400;
function outsideWallsAlong(ctx, r) {
  const box = ctx.roomRects.get(r.id);
  const ring = roomRing2(box);
  const out = [];
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % ring.length];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    if (len === 0) continue;
    const n = { x: -(b.y - a.y) / len, y: (b.x - a.x) / len };
    for (const t of [0.25, 0.5, 0.75]) {
      const p = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
      const side = pointInRoomBox({ x: p.x + n.x, y: p.y + n.y }, box) ? -1 : 1;
      const probe = { x: p.x + side * n.x * OUTSIDE_PROBE_MM, y: p.y + side * n.y * OUTSIDE_PROBE_MM };
      if ([...ctx.roomRects.values()].some((other) => pointInRoomBox(probe, other))) continue;
      for (const s of ctx.wallSegs) {
        if (s.category !== "exterior" || out.includes(s.wallId)) continue;
        if (distPointToWallSegment(p, s) <= ctx.rules.tolMm) out.push(s.wallId);
      }
    }
  }
  return out;
}
function arcWindowUnattributed(ctx, r) {
  const box = ctx.roomRects.get(r.id);
  const tol = ctx.rules.tolMm;
  return ctx.windows.some(
    (w) => w.host?.arc !== void 0 && roomsAtPoint(w.at, ctx.roomRects, tol).length === 0 && arcWindowRoom({ at: w.at, width: w.width, host: w.host }, ctx.roomRects, tol, ctx.wallSegs) === null && ctx.wallSegs.some(
      (s) => s.arc !== void 0 && distPointToWallSegment(w.at, s) <= tol && pointOnRoomEdge(s.a, box, tol) && pointOnRoomEdge(s.b, box, tol)
    )
  );
}
var habitableNoWindow = {
  name: "habitable-no-window",
  family: "daylight",
  layer: "validity",
  stage: "openings",
  codes: ["W_HABITABLE_NO_WINDOW"],
  check(ctx) {
    const out = [];
    for (const r of ctx.rooms) {
      const uses = roomUses(r);
      if (uses.size === 0) ctx.skip("no-uses", r);
      const kind = HABITABLE.find(([u]) => uses.has(u));
      if (kind === void 0 || isBedroom(r)) continue;
      if (kind[0] === "kitchen" && !judgesAsDwelling(ctx)) {
        ctx.skip("non-dwelling", r);
        continue;
      }
      if (roomHasWindow(ctx, r)) continue;
      if (arcWindowUnattributed(ctx, r)) {
        ctx.skip("arc-window-unattributed", r);
        continue;
      }
      const along = outsideWallsAlong(ctx, r);
      const named = along.filter((id) => ctx.ir.walls.find((w) => w.id === id)?._idAuthored === true);
      const where = along.length === 0 ? `No \`exterior\` wall runs along an outside edge of this room (\`${r.id}\`): give it an outside wall to take a \`window\`, or accept that it is an inner room.` : named.length === 0 ? `Add a \`window\` on the \`exterior\` wall that runs along this room's (\`${r.id}\`) outside edge.` : `Add a \`window\` on ${named.length === 1 ? "wall" : "one of walls"} ${named.map((w) => `\`${w}\``).join(", ")}, which ${named.length === 1 ? "runs" : "run"} along this room's (\`${r.id}\`) outside edge.`;
      out.push({
        severity: "warning",
        code: "W_HABITABLE_NO_WINDOW",
        ...ctx.at(r),
        message: `${withArea(capFirst(ctx.nameOf(r, kind[1].toLowerCase())), `${fmt2(areaM2(r))} m\xB2`)} has no window on any of its walls; a room people live in needs daylight.`,
        hints: [where, "Accept it if the room is lit in a way the plan cannot draw (a roof light, a light well)."]
      });
    }
    return out;
  }
};
var spoken = (category) => category.replace(/_/g, " ");
function heldIn(ctx, r) {
  const rect = ctx.roomRects.get(r.id);
  return ctx.furniture.filter((f) => {
    const fr = rectOf(f);
    return pointInRoomBox({ x: fr.x + fr.w / 2, y: fr.y + fr.h / 2 }, rect);
  });
}
function holdsOf(held) {
  const families = new Set(held.flatMap(servedByPiece));
  return (i) => itemWords(i).some((w) => families.has(familyOf(w)));
}
function basinNextDoor(ctx, r, item) {
  for (const e of ctx.access().edges) {
    if (!e.between.includes(r.id)) continue;
    const other = ctx.rooms.find((x) => x.id === (e.between[0] === r.id ? e.between[1] : e.between[0]));
    if (other === void 0 || other === r || roomUses(other).has("kitchen")) continue;
    if (holdsOf(heldIn(ctx, other))(item)) return true;
  }
  return false;
}
function definingReport(ctx, r, uses, held) {
  const noFixture = lacksZoneFixture(ctx, r);
  const holds = holdsOf(held);
  const missing = [];
  for (const use of uses) {
    if (noFixture && (use === "bath" || use === "wc" || use === "kitchen")) continue;
    const items = definingItems(use).filter((i) => !holds(i) && !missing.some((m) => m.items.includes(i)));
    if (items.length > 0) missing.push({ use, items });
  }
  let wash;
  let washUse;
  if (missing.length === 0) {
    for (const use of uses) {
      const w = washItems(use);
      if (wash || !w || noFixture && use === "bath" || !holds(w.held) || holds(w.needs)) continue;
      if (basinNextDoor(ctx, r, w.needs)) continue;
      wash = w.needs;
      washUse = use;
    }
  }
  return { missing, wash, washUse };
}
var roomMissingDefining = {
  name: "room-missing-defining",
  family: "contents",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_ROOM_MISSING_DEFINING"],
  check(ctx) {
    const out = [];
    for (const r of ctx.rooms) {
      const uses = [...roomUses(r)];
      if (uses.length === 0) {
        ctx.skip("no-uses", r);
        continue;
      }
      const held = heldIn(ctx, r);
      if (held.length === 0) continue;
      const { missing, wash, washUse } = definingReport(ctx, r, uses, held);
      if (missing.length === 0 && wash === void 0) continue;
      const items = wash ? [wash] : missing.flatMap((m) => m.items);
      const pieces = [...new Set(held.map((f) => spoken(f.category)))].join(", ");
      const lackList = items.map((i) => `no ${itemWords(i).map(spoken).join(" or ")}`);
      const lacks = lackList.length <= 1 ? lackList[0] ?? "" : `${lackList.slice(0, -1).join(", ")} and ${lackList[lackList.length - 1]}`;
      const nouns = missing.map((m) => `a ${useNoun(m.use)}`).join(" and ");
      const said2 = wash ? `${lacks}: a room with a WC needs one to wash hands at, in the room or in one a door joins it to (not a kitchen)` : `${lacks}: ${items.length === 1 ? "the piece that makes" : "the pieces that make"} it ${nouns}`;
      const paste = withClearances(ctx, r, items, pasteSet(ctx, r, items));
      const add = "stmts" in paste ? `Add ${paste.stmts.length === 1 ? "it" : "them"} (nothing to import), e.g. ${paste.stmts.map((s) => `\`${s}\``).join(" and ")}.` : `Add \`furniture ${paste.item.category} in ${r.id} \u2026\`${paste.footprint ? ` (${fmt2(paste.footprint.along)} along a wall, ${fmt2(paste.footprint.depth)} deep)` : ""}; ${pasteFailureWhy(ctx, paste.failure)}.`;
      out.push({
        severity: "warning",
        code: "W_ROOM_MISSING_DEFINING",
        ...ctx.at(r),
        message: `${capFirst(ctx.nameOf(r))} is furnished (${pieces}) but has ${said2}.`,
        hints: [
          add,
          `If \`${r.id}\` is not ${wash ? `a ${useNoun(washUse)}` : nouns}, say what it is with \`uses \u2026\`: a room's use is read from its \`uses\`, or from its label when it has none.`
        ]
      });
    }
    return out;
  }
};
var wordsOf = (s) => normalizeLabel(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
function runIn(a, b) {
  for (let i = 0; i + a.length <= b.length; i++) if (a.every((w, k) => b[i + k] === w)) return true;
  return false;
}
var ROOM_NAMING_PIECES = /* @__PURE__ */ (() => {
  const room = [...Object.values(USE_VOCABULARY), ...Object.values(FALLBACK_USE_VOCABULARY)].flatMap(
    (v) => [...v.canonical, ...v.aliases].map(wordsOf)
  );
  return CATALOG_CATEGORIES.filter((c) => room.some((w) => runIn(wordsOf(c), w)));
})();
var PIECE_WORDS = /* @__PURE__ */ CATALOG_CATEGORIES.filter(
  (c) => !ROOM_NAMING_PIECES.includes(c) && fixtureSpec(familyOf(c))?.place !== true
).map((c) => [c, wordsOf(c)]).sort((a, b) => b[1].length - a[1].length);
var NOT_BEFORE = /* @__PURE__ */ new Set(["no", "without", "ex", "future"]);
var NOT_AFTER = /* @__PURE__ */ new Set(["free", "removed"]);
var sameWord = (said2, w, last) => said2 === w || last && (said2 === `${w}s` || /(s|x|z|ch|sh)$/.test(w) && said2 === `${w}es`);
var saidOf = (s) => s.split(/[^\p{L}\p{N}]+/u).filter(Boolean).map((text) => ({ low: text.toLowerCase(), text }));
function unnumbered(words) {
  let n = words.length;
  while (n > 0 && /^\p{N}+$/u.test(words[n - 1].low)) n--;
  return words.slice(0, n);
}
function labelPieceWords(label) {
  const out = [];
  const read = (words, end, atEnd) => {
    for (let i = 0; i < end; ) {
      const hit = PIECE_WORDS.find(
        ([, run]) => run.every((w, k) => sameWord(words[i + k]?.low, w, k === run.length - 1))
      );
      const n = hit?.[1].length ?? 1;
      const negated = NOT_BEFORE.has(words[i - 1]?.low ?? "") || NOT_AFTER.has(words[i + n]?.low ?? "");
      if (hit && (atEnd ? i + n === end : i + n <= end) && !negated && !out.some((p) => familyOf(p.word) === familyOf(hit[0])))
        out.push({
          word: hit[0],
          said: words.slice(i, i + n).map((w) => w.text).join(" ")
        });
      i += n;
    }
  };
  const lists = [];
  const outside = label.replace(/\(([^()]*)\)/g, (_, inner) => {
    lists.push(inner);
    return " ";
  });
  const [name = "", ...afterWith] = outside.split(/(?:^|[^\p{L}\p{N}])with(?=[^\p{L}\p{N}]|$)/iu);
  const names = name.split("/").map((n) => unnumbered(saidOf(n)));
  const shared = (names[names.length - 1]?.length ?? 0) >= 2;
  for (let k = 0; k < names.length; k++) {
    const words = names[k];
    read(words, shared && k < names.length - 1 ? words.length : words.length - 1, false);
  }
  for (const list of [...afterWith, ...lists])
    for (const phrase of list.split(/[,;&+/]|(?:^|[^\p{L}\p{N}])(?:and|or|with)(?=[^\p{L}\p{N}]|$)/iu)) {
      const words = unnumbered(saidOf(phrase));
      read(words, words.length, true);
    }
  return out;
}
var asSaid = (said2) => said2.split(" ").map((w) => /^\p{Lu}\p{Ll}*$/u.test(w) ? w.toLowerCase() : w).join(" ");
function standsFor(held, word) {
  const family = familyOf(word);
  if (held.flatMap(servedBy).includes(family)) return true;
  const said2 = wordsOf(word);
  const at = (run, from) => said2.every((w, k) => run[from + k] === w);
  return held.map(wordsOf).some((run) => run.length > said2.length && (at(run, 0) || word === family && at(run, run.length - said2.length)));
}
var pastedCategory = (stmt) => /^furniture (\S+)/.exec(stmt)?.[1] ?? "";
var labelPieceMissing = {
  name: "label-piece-missing",
  family: "contents",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_LABEL_PIECE_MISSING"],
  check(ctx) {
    const out = [];
    for (const r of ctx.rooms) {
      if (!r.label) continue;
      const named = labelPieceWords(r.label);
      if (named.length === 0) continue;
      const held = heldIn(ctx, r);
      const has = held.map((f) => f.category);
      const uses = [...roomUses(r)];
      const report = held.length > 0 && uses.length > 0 ? definingReport(ctx, r, uses, held) : null;
      const reported = report ? (report.wash ? [report.wash] : report.missing.flatMap((m) => m.items)).flatMap(itemWords) : [];
      const noFixture = lacksZoneFixture(ctx, r);
      const fixtureHint = noFixture ? noFixturePaste(ctx, r) : null;
      const offered = fixtureHint === null ? [] : "stmts" in fixtureHint ? fixtureHint.stmts.map(pastedCategory) : roomDefiningItems(r).flatMap(itemWords);
      const lack = named.filter(
        (p) => !standsFor(has, p.word) && !standsFor(reported, p.word) && !standsFor(offered, p.word)
      );
      if (lack.length === 0) continue;
      const nos = lack.map((p) => `no ${asSaid(p.said)}`);
      const one = lack.length === 1;
      const items = lack.map((p) => {
        const row = Object.values(FURNISH_TABLE).flat().find((i) => i?.category === familyOf(p.word));
        return row ? { category: row.category, required: true, place: row.place, ...row.sizes ? { sizes: row.sizes } : {} } : { category: p.word, required: true, place: "wall" };
      });
      const sized = items.filter((i) => (i.sizes?.length ?? 0) > 0 || defaultFootprint(i.category) !== null);
      const unsized = items.filter((i) => !sized.includes(i)).map((i) => `\`furniture ${i.category} at (x,y) size \u2026 in ${r.id}\``);
      const brings = held.length === 0 || noFixture ? roomDefiningItems(r).filter(
        (i) => !itemWords(i).some((w) => standsFor(has, w)) && !itemWords(i).some((w) => sized.some((s) => standsFor([s.category], w)))
      ) : [];
      const set = [...sized, ...brings];
      const paste = sized.length > 0 ? pasteSet(ctx, r, set) : null;
      const nouns = uses.filter((u) => definingItems(u).some((i) => brings.includes(i))).map((u) => `a ${useNoun(u)}`).join(" and ");
      const withBrought = brings.length === 0 ? "" : `, with the ${brings.map((i) => spoken(i.category)).join(" and ")} that ${brings.length === 1 ? "makes" : "make"} it ${nouns}`;
      const hints = paste === null ? [] : "stmts" in paste ? [
        `Add ${sized.length === 1 ? "it" : "them"}${withBrought} (nothing to import), e.g. ${paste.stmts.map((s) => `\`${s}\``).join(" and ")}.`
      ] : [`Add \`furniture ${paste.item.category} in ${r.id} \u2026\`; ${pasteFailureWhy(ctx, paste.failure)}.`];
      if (unsized.length > 0)
        hints.push(
          `Add ${unsized.join(" and ")}: the catalogue gives ${unsized.length === 1 ? "it" : "them"} no default size.`
        );
      out.push({
        severity: "warning",
        code: "W_LABEL_PIECE_MISSING",
        ...ctx.at(r),
        message: `${capFirst(ctx.nameOf(r, "room"))} holds ${one ? nos[0] : `${nos.slice(0, -1).join(", ")} and ${nos[nos.length - 1]}`}, though its label names ${one ? "one" : "them"}.`,
        hints: [
          ...hints,
          `If \`${r.id}\` is not meant to hold ${one ? "one" : "them"}, change its label, which says it does.`
        ]
      });
    }
    return out;
  }
};
var DINING_TABLE_WORDS = /* @__PURE__ */ new Set(
  CATALOG_CATEGORIES.filter((c) => fixtureSpec(c)?.serves === "dining_table")
);
var TABLE_SEATS = /* @__PURE__ */ new Set([...SEATS, "stool", "bench"]);
var TABLE_LABEL_DINING = /* @__PURE__ */ new Set([
  "dining",
  "dinner",
  "dine",
  "eat",
  "breakfast"
]);
var TABLE_LABEL_OTHER_PIECE = /* @__PURE__ */ new Set([
  "desk",
  "island",
  "nightstand",
  "bedside",
  "dressing",
  "console",
  "coffee"
]);
var TABLE_LABEL_OTHER_PHRASES = [
  ["side", "table"],
  ["end", "table"],
  ["tv", "table"],
  ["tv", "stand"]
];
function labelReadsAsDiningTable(label) {
  if (!label) return true;
  const words = label.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w !== "");
  if (words.some((w) => TABLE_LABEL_DINING.has(w))) return true;
  if (words.some((w) => TABLE_LABEL_OTHER_PIECE.has(w))) return false;
  for (let i = 0; i + 1 < words.length; i++)
    if (TABLE_LABEL_OTHER_PHRASES.some(([x, y]) => words[i] === x && words[i + 1] === y)) return false;
  return true;
}
var TABLE_DAY_USES = HABITABLE.map(([u]) => u);
var tableNoSeat = {
  name: "table-no-seat",
  family: "contents",
  layer: "validity",
  stage: "fixtures",
  codes: ["W_TABLE_NO_SEAT"],
  check(ctx) {
    const tables = ctx.furniture.filter((f) => DINING_TABLE_WORDS.has(f.category) && labelReadsAsDiningTable(f.label));
    if (tables.length === 0) return [];
    if (!judgesAsDwelling(ctx)) {
      ctx.skip("non-dwelling");
      return [];
    }
    const read = new Set(tables);
    const homesOf = /* @__PURE__ */ new Map();
    for (const r of ctx.rooms) {
      ctx.work.tableSeatTests += ctx.furniture.length;
      const held = heldIn(ctx, r);
      const uses = roomUses(r);
      const home = {
        r,
        seated: held.some((f) => TABLE_SEATS.has(canonicalFixture(f.category) ?? "")),
        dayUse: TABLE_DAY_USES.some((u) => uses.has(u)),
        noUses: uses.size === 0
      };
      for (const f of held) {
        if (!read.has(f)) continue;
        const list = homesOf.get(f);
        if (list) list.push(home);
        else homesOf.set(f, [home]);
      }
    }
    const out = [];
    const declared = /* @__PURE__ */ new Set();
    for (const t of tables) {
      const homes = homesOf.get(t) ?? [];
      if (homes.some((h) => h.seated)) continue;
      const r = homes.find((h) => h.dayUse)?.r;
      if (r === void 0) {
        for (const h of homes)
          if (h.noUses && !declared.has(h.r)) {
            declared.add(h.r);
            ctx.skip("no-uses", h.r);
          }
        continue;
      }
      const theTable = t.label ? `the ${spoken(t.category)} "${t.label}"` : `a ${spoken(t.category)}`;
      const which = t._idAuthored === true ? `"${t.id}"` : `the ${spoken(t.category)}${t.label ? ` "${t.label}"` : ""}`;
      const inRoom = r._idAuthored === true ? ` in ${r.id}` : "";
      out.push({
        severity: "warning",
        code: "W_TABLE_NO_SEAT",
        ...ctx.at(t),
        message: `${capFirst(theTable)} stands in ${ctx.nameOf(r)}, which holds no seat lint counts for a table (a chair, stool or bench).`,
        hints: [
          `Add a chair at ${which}, its front toward the table (\`furniture chair \u2026${inRoom}\`), or draw ${which} as a \`dining_table\`, whose symbol includes its chairs (its size is then the table and the chairs together).`
        ]
      });
    }
    return out;
  }
};

// src/lint/rules/outdoor.ts
function ringOf(o) {
  if (o.poly) return o.poly;
  if (o.size.w <= 0 || o.size.h <= 0) return null;
  return rectCorners(o.at.x, o.at.y, o.size.w, o.size.h);
}
function surfaceNames(ctx, surfaces, reach) {
  const names = /* @__PURE__ */ new Map();
  const base = /* @__PURE__ */ new Map();
  for (const o of surfaces) {
    if (o.label !== void 0) {
      names.set(o, `${o.surface} "${o.label}"`);
      continue;
    }
    const ring = ringOf(o);
    let near;
    let best = Infinity;
    if (ring && reach >= 0) {
      const sb = boundsOfRing(ring);
      for (const r of ctx.rooms) {
        const box = ctx.roomRects.get(r.id);
        if (!box) continue;
        if (box.x > sb.x1 + reach || box.x + box.w < sb.x0 - reach || box.y > sb.y1 + reach || box.y + box.h < sb.y0 - reach)
          continue;
        const floor = box.poly ?? rectRing(box);
        const d = polygonsOverlap(ring, floor) ? 0 : Math.min(...ring.map((p) => distToPolygonEdge(p, floor)), ...floor.map((p) => distToPolygonEdge(p, ring)));
        if (d <= reach && d < best) {
          best = d;
          near = r;
        }
      }
    }
    const centre = ring ? polygonLabelPoint(ring) : { x: o.at.x + o.size.w / 2, y: o.at.y + o.size.h / 2 };
    base.set(
      o,
      near !== void 0 ? `the ${o.surface} off ${ctx.nameOf(near)}` : `the ${o.surface} ${ctx.placeAt(centre)}`
    );
  }
  const alike = /* @__PURE__ */ new Map();
  for (const [o, b] of base) alike.set(b, [...alike.get(b) ?? [], o]);
  for (const [b, group] of alike) {
    const ordered = [...group].sort((p, q) => p.at.y - q.at.y || p.at.x - q.at.x);
    for (const [i, o] of ordered.entries()) names.set(o, group.length > 1 ? `${b} (${i + 1} of ${group.length})` : b);
  }
  return names;
}
function boundsOfRing(ring) {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const p of ring) {
    x0 = Math.min(x0, p.x);
    y0 = Math.min(y0, p.y);
    x1 = Math.max(x1, p.x);
    y1 = Math.max(y1, p.y);
  }
  return { x0, y0, x1, y1 };
}
var outdoorOverlapsRoom = {
  name: "outdoor-overlaps-room",
  family: "outdoor",
  layer: "validity",
  stage: "rooms",
  codes: ["W_OUTDOOR_OVERLAPS_ROOM"],
  check(ctx) {
    const out = [];
    const outdoors = ctx.ir.elements.filter((e) => e.kind === "outdoor");
    if (outdoors.length === 0) return out;
    let left = MAX_EVAL_STEPS;
    let skipped = false;
    const hits2 = [];
    for (const o of outdoors) {
      const ring = ringOf(o);
      if (!ring) continue;
      let cost = 0;
      for (const r of ctx.rooms) {
        const box = ctx.roomRects.get(r.id);
        if (box) cost += polygonsOverlapCost(ring, box.poly ?? rectRing(box));
      }
      if (cost > left) {
        skipped = true;
        continue;
      }
      left -= cost;
      for (const r of ctx.rooms) {
        const box = ctx.roomRects.get(r.id);
        if (!box) continue;
        const floor = box.poly ?? rectRing(box);
        if (!polygonsOverlap(ring, floor)) continue;
        hits2.push({ o, r });
        break;
      }
    }
    if (skipped) ctx.skip("outdoor-budget");
    const names = surfaceNames(
      ctx,
      hits2.map((h) => h.o),
      -1
    );
    for (const { o, r } of hits2)
      out.push({
        severity: "warning",
        message: `${capFirst(names.get(o))} overlaps the floor of ${ctx.nameOf(r, "room")}. Ground and floor are reported in separate totals, so the overlapping ground is counted twice by anything that adds them.`,
        code: "W_OUTDOOR_OVERLAPS_ROOM",
        ...ctx.at(o),
        hints: [`The surface is \`${o.id}\` and the room it overlaps is \`${r.id}\`.`]
      });
    return out;
  }
};
var balconyNoDoor = {
  name: "balcony-no-door",
  family: "outdoor",
  layer: "validity",
  stage: "openings",
  codes: ["W_BALCONY_NO_DOOR"],
  check(ctx) {
    const out = [];
    const balconies = ctx.ir.elements.filter((e) => e.kind === "outdoor" && e.surface === "balcony");
    if (balconies.length === 0) return out;
    const reach = ctx.ir.walls.length > 0 ? Math.max(...ctx.ir.walls.map((w) => w.thickness)) : 250;
    const unserved = [];
    for (const b of balconies) {
      const ring = ringOf(b);
      if (!ring) continue;
      const near = (p) => pointInPolygon(p.x, p.y, ring) || distToPolygonEdge(p, ring) <= reach;
      if (ctx.doors.some((d) => near(d.at))) continue;
      const windows = ctx.windows.filter((w) => near(w.at));
      if (windows.some((w) => !stopsAboveFloor(w) && !shutToWalking(w))) continue;
      unserved.push({ b, sealed: windows });
    }
    const names = surfaceNames(
      ctx,
      unserved.map((u) => u.b),
      reach
    );
    for (const { b, sealed } of unserved) {
      out.push({
        severity: "warning",
        message: sealed.length === 0 ? `${capFirst(names.get(b))} has no door or window within ${fmtMessage(reach)} mm of any of its edges, so there is no way onto it. Add a door (or a full-height window) on the wall it hangs off.` : sealed.some(shutToWalking) ? `${capFirst(names.get(b))} has no door within ${fmtMessage(reach)} mm of any of its edges, and ${sealed.length === 1 ? "the window there is not one to walk through" : "no window there is one to walk through"}, so there is no way onto it. Add a door, or make the window a kind that opens.` : `${capFirst(names.get(b))} has no door within ${fmtMessage(reach)} mm of any of its edges, and ${sillPhrase(sealed)}, so there is no way onto it. Add a door, or bring the window down to the floor.`,
        code: "W_BALCONY_NO_DOOR",
        ...ctx.at(b),
        hints: [
          sealed.length === 0 ? `The balcony is \`${b.id}\`.` : sealed.some(shutToWalking) ? `The balcony is \`${b.id}\`. Add a \`door\` on the wall it hangs off, or make ${sealed.map(windowRef).join(" or ")} a \`casement\`, \`tilt_turn\` or \`sliding\` window reaching the floor.` : `The balcony is \`${b.id}\`. Add a \`door\` on the wall it hangs off, or write \`sill 0\` on ${sealed.map(windowRef).join(" or ")}.`
        ]
      });
    }
    return out;
  }
};
var stopsAboveFloor = (w) => w._sillAuthored === true && w.sill > 0;
var shutToWalking = (w) => w.windowKind === "fixed" || w.windowKind === "tilt";
function sillPhrase(windows) {
  const lowest = mm(windows.reduce((least, w) => Math.min(least, w.sill), Infinity));
  return windows.length === 1 ? `the window there has its sill at ${lowest} mm` : `the lowest of the ${windows.length} windows there has its sill at ${lowest} mm`;
}
var windowRef = (w) => w._idAuthored === true ? `window \`${w.id}\`` : `the ${mm(w.width)} mm window`;

// src/lint/rules/site.ts
function isHabitable(r) {
  const u = roomUses(r);
  return u.has("bedroom") || u.has("living") || u.has("dining");
}
var roomNotEquatorFacing = {
  name: "room-not-equator-facing",
  family: "orientation",
  layer: "validity",
  stage: "openings",
  codes: ["W_ROOM_NOT_EQUATOR_FACING"],
  check(ctx) {
    const orientation = siteOrientation(siteBlock(ctx.ir));
    if (orientation === void 0) {
      const judgeable = ctx.rooms.some((r) => {
        const rect = ctx.roomRects.get(r.id);
        return isHabitable(r) && rect && ctx.windows.some((w) => pointOnRoomEdge(w.at, rect, ctx.rules.tolMm));
      });
      if (judgeable) ctx.skip(siteBlock(ctx.ir) ? "no-orientation" : "no-site");
      return [];
    }
    const { equator_side: equator, hemisphere } = orientation;
    const turns = northQuarterTurns(ctx.ir.north);
    const planCenter = planCenterOfRooms(ctx.roomRects);
    const out = [];
    for (const r of ctx.rooms) {
      if (roomUses(r).size === 0) ctx.skip("no-uses", r);
      if (!isHabitable(r)) continue;
      const rect = ctx.roomRects.get(r.id);
      if (!rect) continue;
      const wins = ctx.windows.filter((w) => windowServesRoom(w, r.id, ctx.roomRects, ctx.rules.tolMm, ctx.wallSegs));
      if (wins.length === 0) continue;
      const facings = wins.map(
        (w) => toCompass(
          windowFacingPage(
            w.at,
            pointOnRoomEdge(w.at, rect, ctx.rules.tolMm) ? rect : null,
            w.host,
            planCenter,
            ctx.roomRects
          ),
          turns
        )
      );
      if (facings.includes(equator)) continue;
      out.push({
        severity: "warning",
        code: "W_ROOM_NOT_EQUATOR_FACING",
        ...ctx.at(r),
        message: `${capFirst(ctx.nameOf(r, "room"))} has ${wins.length} window(s), none facing ${equator} (the equator side in the ${hemisphere}ern hemisphere) \u2014 they face ${[...new Set(facings)].join(", ")}.`,
        hints: [
          `A drafting heuristic, not a daylight measurement: it reports the aspect, not the light. Move a window onto the ${equator} facade, or accept it.`
        ]
      });
    }
    return out;
  }
};

// src/lint/rules/index.ts
var LINT_RULES = [
  perRoomRules,
  furnitureOverlap,
  furnClearance,
  fixtureFloating,
  fixtureWrongRoom,
  furnitureWallCollision,
  reachability,
  swingObstructed,
  doorwayBlocked,
  doorClearance,
  roomNoClearPath,
  noEntrance,
  // Circulation-quality advisories (ADR 0008) — appended last so existing lint output
  // ordering is unchanged.
  pathTooNarrow,
  circuitousPath,
  // Classification advisory: a room's use inferred from an indirect alias.
  // Appended after the circulation advisories so existing output ordering is unchanged.
  aliasMatch,
  // Orientation advisory: a fixture standing on a wall but facing the wrong way.
  // Appended last, again to leave every existing plan's diagnostic ORDER unchanged.
  fixtureBackToRoom,
  // Annotation advisory: a hand-written dimension line reading inside the building.
  // Appended last for the same reason.
  dimInside,
  // Multi-storey advisory: a vertical run whose id matches nothing on any other
  // storey. Appended last so no existing plan's diagnostic ORDER moves.
  stairUnmatched,
  // Annotation advisory: two hand-written dimensions drawn on top of each other. Appended
  // LAST — every existing plan's diagnostic ORDER has to stay exactly where it was, and a
  // rule that fires only on a `dim` pair can be read at the end of the list.
  dimOverlap,
  // Orientation advisory (the site layer): a habitable room whose windows all miss the
  // equator-facing aspect. Appended LAST, for the same reason as every rule above it —
  // no existing plan's diagnostic ORDER may move — and it cannot fire at all unless the
  // plan declares `site`, so no plan written before it existed can see it.
  roomNotEquatorFacing,
  // Door-vocabulary soundness: a `pocket` door with no wall to slide into.
  // Appended LAST, for the same reason as every rule above it — no existing plan's
  // diagnostic ORDER may move — and it cannot fire at all unless a door names the
  // `pocket` kind, so no plan written before it existed can see it.
  pocketRun,
  // Ground-surface advisories: a terrace laid over a room's floor, and a balcony
  // with no way onto it. Appended LAST, for the same reason as every rule above them —
  // no existing plan's diagnostic ORDER may move — and neither can fire at all unless the
  // plan declares an `outdoor` surface, so no plan written before they existed can see
  // one.
  outdoorOverlapsRoom,
  balconyNoDoor,
  // Drafting advisory: a door jamb leaving less wall between it and a
  // corner than the wall is thick. Appended LAST, for the same reason as every rule
  // above it — no existing plan's diagnostic ORDER may move.
  doorNearCorner,
  // Annotation advisory: an opening on the outside of the building that no
  // `dims auto all` chain measures. Appended LAST, for the same reason as every rule above
  // it, and it cannot fire unless the plan says `dims auto all`.
  openingNotDimensioned,
  // Circulation and privacy (plan-soundness PS2.5–PS2.7): a room reached only through a
  // bedroom or bath, a wet room's door in the wrong place, and a front door into a private
  // room. Appended LAST, in that order, so no existing rule's diagnostic ORDER moves.
  roomViaPrivate,
  wetRoomDoor,
  entranceIntoPrivate,
  // Plan-soundness advisories on openings and the walls around them (PS2.1–PS2.3): an
  // opening at a wall junction, two openings sharing a run, and a connector whose sides do
  // not each lie in one room. Appended LAST, in that order, so no existing plan's
  // diagnostic ORDER moves.
  openingAtJunction,
  openingOverlap,
  connectorAmbiguous,
  // Room-contents advisories (plan-soundness PS2.8, PS2.9): a living room, dining room or
  // kitchen with no window, and a furnished room missing the piece that defines it. Appended
  // LAST, in this order, so no existing diagnostic moves within the array.
  habitableNoWindow,
  roomMissingDefining,
  // Space-enclosure advisories (plan-soundness PS2.4): two rooms with no wall between them,
  // walled floor in no room, and a room outside the building's walls. Appended LAST, in this
  // order, so no existing diagnostic moves within the array.
  boundaryNoWall,
  floorUnassigned,
  roomOutsideShell,
  // Furniture relations (ADR 0029 §6): a declared `clear front|sides` measured short, and the
  // undeclared PS2.11 seat check (a chair at a table facing away from it). Appended LAST, in
  // this order, so no existing diagnostic moves within the array.
  furnClearDeclared,
  seatFacingAway,
  // Annotation validity (plan-soundness PS2.10): a hand-written dimension whose number is not
  // the span its line measures. Appended LAST so no existing diagnostic moves within the array.
  dimTextMismatch,
  // Annotation collisions on the drawn sheet (plan-soundness PS2.12): a `dims auto` number or a
  // room label printed over a symbol or a label, and a title-block value wider than its row.
  // Drafting only — they read the drawing, never `describe()`. Appended LAST, in this order, so
  // no existing diagnostic moves within the array.
  annotationOverlap,
  titleOverflow,
  // The clearance family (plan-soundness PS2.11a, PS2.11b): a WC whose centreline stands too near
  // a side wall or fixture, and a tall unit standing in front of a window. Appended LAST, in this
  // order, so no existing diagnostic moves within the array.
  wcSideClearance,
  furnitureOverWindow,
  // Clearances (plan-soundness PS2.11c, PS2.11d): a directional piece written with its depth on
  // its long side, and a door's open leaf parked across another doorway's approach. Appended
  // LAST, in this order, so no existing diagnostic moves within the array.
  footprintTransposed,
  leafAcrossDoorway,
  // Stair safety (plan-soundness PS2.11e, the stair bullets, and PS2.34): a door swinging over a
  // flight or its landing, a flight with no landing, a doorway onto its side, a void at its head
  // and a run too short for its storey; then PS2.15, a shaft whose stops do not stand over each
  // other. Appended LAST, in this order, so no existing diagnostic moves within the array.
  swingOverStair,
  stairNoLanding,
  stairSideEntry,
  stairHeadVoid,
  stairTooSteep,
  shaftFootprintMismatch,
  // The clearance remainder (plan-soundness PS2.11e, PS2.46): a hob under a window, a hob with a
  // fridge or tall unit beside it, and a swinging leaf wider than a door is made. Appended LAST,
  // in this order, so no existing diagnostic moves within the array. (`W_DOORWAY_BLOCKED` now also
  // reads leaf-less openings, after every door, inside its own rule.)
  hobUnderWindow,
  hobFridgeGap,
  leafTooWide,
  // An accessible WC's pan far from every side wall (plan-soundness PS2.74). Appended LAST, so no
  // existing diagnostic moves within the array.
  accessibleWcSideWall,
  // Furniture in the clear floor inside an exterior exit (plan-soundness PS2.69), deeper than
  // `W_DOORWAY_BLOCKED`'s landing. Appended LAST so no existing diagnostic moves within the array.
  exitApproachBlocked,
  // A bed drawn under the smallest standard bed (plan-soundness PS2.67). Appended LAST, so no
  // existing diagnostic moves within the array.
  bedUndersized,
  // A wall ending a sliver short of the wall it runs toward (issue #346, G5). Appended LAST, so no
  // existing diagnostic moves within the array.
  wallEndShort,
  // Furniture on a flight or its landing (issue #364, G9). Appended LAST, so no existing diagnostic
  // moves within the array.
  furnitureOnStair,
  // Exterior walls that stand on a room and close nothing (issues #346, #370). Appended LAST, so no
  // existing diagnostic moves within the array.
  exteriorRingOpen,
  // Furniture on a void, a lift shaft or an escalator (checker-reach CR2 group D). Appended LAST, so
  // no existing diagnostic moves within the array.
  furnitureOnVoid,
  // The riser a stair's drawn treads climb on, against its storey (product roadmap RM1.2a, backlog
  // ST.1). Appended LAST, so no existing diagnostic moves within the array.
  stairRiserTooHigh,
  // A room whose label names a catalogued piece it does not hold (product roadmap RM1.2c, ruling
  // RM-D35). Appended LAST, so no existing diagnostic moves within the array.
  labelPieceMissing,
  // A wall-thickness figure `dims auto` leaves undrawn: no station clears the room labels (card AL5,
  // label-crowding). Appended LAST, so no existing diagnostic moves within the array.
  thicknessUnplaced,
  // An exterior door onto the roof of a storey below, with nothing drawn there to stand on (product
  // roadmap RM9.10). Appended LAST, so no existing diagnostic moves within the array.
  exteriorDoorOntoRoof,
  // A dining table in a room with no seat (product roadmap RM9.6, coverage class CV13). Appended
  // LAST, so no existing diagnostic moves within the array.
  tableNoSeat,
  // A flight from the storey below with no void over it on this storey (product roadmap RM9.6,
  // coverage class CV14). Appended LAST, so no existing diagnostic moves within the array.
  stairNoVoid,
  // A sofa or armchair whose front is against a wall (product roadmap RM9.6, coverage class CV08).
  // Appended LAST, so no existing diagnostic moves within the array.
  seatFacingWall,
  // A building's corridor drawn inside the dwelling, so its only way in reads as the balcony
  // (product roadmap RM9.6, coverage class CV16). Appended LAST, so no existing diagnostic moves
  // within the array.
  corridorDrawnInside,
  // A chair or stool on a seat another piece's symbol already draws (showcase card SR7.8). Appended
  // LAST, so no existing diagnostic moves within the array.
  seatDrawnTwice,
  // A hob without the worktop NKBA guideline 17 asks either side of it (product roadmap RM9.6,
  // coverage class CV11). Appended LAST, so no existing diagnostic moves within the array.
  hobNoLanding
];

// src/lint.ts
var LINT_CODE_LAYERS = Object.freeze(
  Object.fromEntries(LINT_RULES.flatMap((r) => r.codes.map((c) => [c, r.layer])))
);
var LINT_CODE_STAGES = /* @__PURE__ */ pure(
  () => Object.freeze(
    Object.fromEntries(
      LINT_RULES.flatMap(
        (r) => r.codes.flatMap((c) => {
          const s = typeof r.stage === "string" ? r.stage : r.stage[c];
          return s === void 0 ? [] : [[c, s]];
        })
      )
    )
  )
);
function lint(source, opts = {}) {
  return lintWithCoverage(source, opts).diagnostics;
}
function lintWithCoverage(source, opts = {}) {
  return lintRun(source, opts, newLintWork());
}
function lintRun(source, opts, work) {
  const profileRules = opts.profile ? LINT_PROFILES[opts.profile] ?? {} : {};
  const rules = resolveRuleset(profileRules, opts.ruleset);
  const bad = validateRuleset(rules);
  if (bad.length > 0) return { diagnostics: bad, coverage: null, layers: LINT_CODE_LAYERS };
  const { ir, levels } = resolvePlan(source, opts);
  if (!ir) return { diagnostics: [], coverage: null, layers: LINT_CODE_LAYERS };
  const out = lintResolved(ir, levels, rules, work);
  stampRuleProfile(
    out.diagnostics,
    opts.profile !== void 0 && Object.hasOwn(LINT_PROFILES, opts.profile) ? opts.profile : null
  );
  return out;
}
function lintStorey(ir, rules, building, notes, work, level) {
  return withNetAreaBudget(() => {
    if (rules.roomAreaMeasure === "net") {
      const bands = storeyNetAreaBands(ir.walls);
      for (const e of ir.elements) if (e.kind === "room") memoRoomNetAreaMm2(e, bands);
    }
    return lintOne(ir, rules, building, notes, work, level);
  });
}
function lintResolved(ir, levels, rules, work) {
  const notes = [];
  const unclassified = [];
  const storeys = lintStoreys(ir, levels, rules.tolMm);
  if (levels.length > 0) {
    const out = storeys.flatMap((st) => {
      unclassified.push(...unclassifiedRooms(st.ir, st.level));
      return lintStorey(st.ir, rules, st.building, notes, work, st.level).map(
        (d) => carry(d, { ...d, level: st.level })
      );
    });
    return {
      diagnostics: reconcileSharedFixes(out, levels),
      coverage: foldCoverage(LINT_RULES, notes, unclassified, levels.length),
      layers: LINT_CODE_LAYERS
    };
  }
  unclassified.push(...unclassifiedRooms(ir));
  return {
    diagnostics: reconcileSharedFixes(lintStorey(ir, rules, storeys[0].building, notes, work), [{ ir }]),
    coverage: foldCoverage(LINT_RULES, notes, unclassified, 1),
    layers: LINT_CODE_LAYERS
  };
}
function lintCoverage(source, opts = {}) {
  return lintWithCoverage(source, opts).coverage;
}
function unclassifiedRooms(ir, level) {
  return ir.elements.filter((e) => e.kind === "room" && roomUses(e).size === 0).map((r) => ({ name: r.label ?? r.id, id: r.id, ...level !== void 0 ? { level } : {} }));
}
var statementKey = (file, span) => `${file ?? ""}:${span.start}:${span.end}`;
function reconcileSharedFixes(diags, storeys) {
  const drawn = /* @__PURE__ */ new Map();
  for (const { ir, level } of storeys) {
    for (const e of ir.elements) {
      if (!e.span) continue;
      const k = statementKey(e._file, e.span);
      const s = drawn.get(k) ?? { ids: [], placements: /* @__PURE__ */ new Set(), placed: false };
      drawn.set(k, s);
      s.ids.push(e.id);
      s.placements.add(`${level ?? ""}:${e._instance ?? ""}`);
      if (e._instance !== void 0) s.placed = true;
    }
  }
  const groups = /* @__PURE__ */ new Map();
  diags.forEach((d, i) => {
    if (!d.span || d.code === void 0) return;
    const s = drawn.get(statementKey(d.file, d.span));
    if (!s?.placed || s.placements.size < 2) return;
    const k = `${d.code}|${statementKey(d.file, d.span)}`;
    const g = groups.get(k);
    if (g) g.push(i);
    else groups.set(k, [i]);
  });
  const out = diags.slice();
  for (const idx of groups.values()) {
    const first = diags[idx[0]];
    if (!idx.some((i) => diags[i].fixes?.length)) continue;
    const s = drawn.get(statementKey(first.file, first.span));
    const editsOf = (d) => JSON.stringify((d.fixes ?? []).map((f) => [f.applicability, f.fixId ?? null, f.file ?? null, f.edits]));
    const perPlacement = ONCE_PER_PLACEMENT_CODES.has(first.code);
    const raisers = perPlacement ? s.placements.size : s.ids.length;
    const allRaise = idx.length === raisers;
    const withFix = idx.filter((i) => diags[i].fixes?.length).length;
    const agree = withFix === idx.length && idx.every((i) => editsOf(diags[i]) === editsOf(first));
    if (allRaise && agree) {
      for (const i of idx.slice(1)) out[i] = carry(diags[i], withoutFixes(diags[i]));
      continue;
    }
    const why = !allRaise ? `only ${idx.length} of the ${raisers} ${perPlacement ? "placed instances" : "elements it draws"} raise ${first.code}` : withFix < idx.length ? `a fix could be derived for only ${withFix} of them` : "they need different edits";
    const hint = `This statement is shared by ${s.placements.size} placed instances (${s.ids.join(", ")}), and ${why}, so no fix is offered: one edit to the shared source cannot be right for all of them. Edit it by hand, or give the instances their own statements.`;
    for (const i of idx) {
      const d = withoutFixes(diags[i]);
      out[i] = carry(diags[i], { ...d, hints: [...d.hints ?? [], hint] });
    }
  }
  return out;
}
function withoutFixes(d) {
  const { fixes: _dropped, ...rest } = d;
  return rest;
}
function lintOne(ir, rules, building, notes, work, level) {
  let current = LINT_RULES[0];
  const ctx = buildLintContext(
    ir,
    rules,
    LINT_RULES,
    building,
    (reason, room, cap2) => notes.push({
      rule: current.name,
      family: current.family,
      reason,
      ...room ? { room } : {},
      ...level !== void 0 ? { level } : {},
      ...cap2 ? { cap: cap2 } : {}
    }),
    work
  );
  const out = [];
  for (const rule of LINT_RULES) {
    current = rule;
    for (const d of rule.check(ctx)) out.push(withFixProvenance(d));
  }
  return out;
}
function withFixProvenance(d) {
  if (d.file === void 0 || !d.fixes) return d;
  return carry(d, { ...d, fixes: d.fixes.map((f) => ({ ...f, file: d.file })) });
}
function carry(from, to) {
  return carryOverprint(from, carryRule(from, to));
}

export {
  FURNISH_TABLE,
  familyOf,
  servedBy,
  servedByPiece,
  coverageLine,
  diagnosticOverprint,
  wcZoneClear,
  isLoungeSeat,
  wallCutsOf,
  seatFrontWall,
  floorGapsOf,
  definingItems,
  useNoun,
  pasteSet,
  LINT_RULES,
  LINT_CODE_LAYERS,
  LINT_CODE_STAGES,
  lint,
  lintWithCoverage,
  lintCoverage
};
//# sourceMappingURL=chunk-VB3TPLW2.js.map