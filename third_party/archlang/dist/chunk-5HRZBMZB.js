import {
  VIEW_LAYER_NAMES,
  compileUncachedWithoutErrorCard
} from "./chunk-EZPHX6CM.js";
import {
  catalogFix,
  diagnosticFix
} from "./chunk-4U4TRNQU.js";
import {
  FURNISH_TABLE,
  LINT_CODE_LAYERS,
  LINT_RULES,
  definingItems,
  familyOf,
  floorGapsOf,
  isLoungeSeat,
  lint,
  pasteSet,
  seatFrontWall,
  servedBy,
  servedByPiece,
  useNoun,
  wallCutsOf,
  wcZoneClear
} from "./chunk-VB3TPLW2.js";
import {
  ADVISORY_CODE_PROFILES,
  ANCHOR_BACK_EDGES,
  AUTO_SCALE_DENOMINATORS,
  BUILTIN_REGISTRY,
  CLI_NAME,
  DEFAULT_MATERIAL,
  DEFAULT_RULESET,
  DEFAULT_THEME,
  DEFAULT_TOL,
  DIM_TICK,
  DOORWAY_WIDTH_MM,
  FIXTURE_WALL_TOL_MM,
  LINT_PROFILES,
  MODEL_RANGE_MM,
  NEW_WORK_FILL,
  OUTDOOR_LAYERS,
  PAPER_ORIENTATIONS,
  PAPER_SIZES,
  PLAIN_SHEET_TEXT,
  RECT_EDGES,
  ROOM_CONTAINMENT_SLACK_MM,
  TITLE_FIELDS,
  TITLE_FIELD_KEY,
  VOID_RAIL_LAYER,
  anchorRuns,
  anchoredAt,
  arcFromPrimitive,
  arcPointAt,
  arcTessellate,
  arrivalAccess,
  arrivalRuns,
  axesDrawn,
  backCandidateEdges,
  backEdgeForRotate,
  backedEdgeList,
  backingWallForRoomEdge,
  backsOntoWall,
  buildDoorAccessGraph,
  buildLintContext,
  buildingGround,
  canonicalFixture,
  classifyWallSet,
  collidesInPlan,
  computeCirculation,
  concat,
  createRegistry,
  defaultFootprint,
  distToPolygonEdge,
  doorLandingRect,
  doorLeafPen,
  doorLeaves,
  drawingOverrun,
  drawnView,
  dxfPatternName,
  entranceInputs,
  escapeStr,
  exitApproachStrips,
  exprToSource,
  extremeRuns,
  fitsOnSheet,
  fmt2,
  fmt3,
  fmt4,
  fmtSource,
  frontClearanceMm,
  hardline,
  hatchHairlineMm,
  hatchPattern,
  hatchPenMm,
  hatchPeriodMm,
  indent,
  innerFaceOfRoomEdge,
  isAgainstWall,
  isCookingSurface,
  isNumericThemeKey,
  isServiceCounter,
  isShort,
  isSolidFill,
  isWc,
  join,
  keepResultsOf,
  kindsWith,
  layerOf,
  lex,
  lintStoreys,
  measureWcSides,
  minorArcDegrees,
  normal,
  numLiteral,
  onStairZones,
  openRunsOf,
  openingBlock,
  orientationMatters,
  outdoorsOf,
  paperMm,
  parse,
  piecesOf,
  plainText,
  planLegend,
  planTableRows,
  pointInPolygon,
  pointInRoomBox,
  polygonsOverlap,
  printDoc,
  ptStr,
  rectInRing,
  rectInRoomBox,
  rectOverlapAmounts,
  rectRing,
  rectilinear,
  rectsOverlap,
  requiresWall,
  resolvePlan,
  ringParts,
  roomAreaMm2,
  roomBox,
  roomRing,
  roomUses,
  rotateForBackEdge,
  runRect,
  scaleDenominator,
  sectorIntersectsRect,
  segmentsOfWall,
  sheetExtents,
  sheetText,
  siteBlock,
  sizesAtScale,
  stairHeadStr,
  stairPieceStr,
  stairZones,
  statementText,
  storeyStairs,
  styleKeyFor,
  sub,
  textLines,
  textWidth,
  titleRowFits,
  titleRows,
  titleValueFits,
  unit,
  verticalsOf,
  voidPieces,
  walkedFromShafts,
  wallBackedEdges,
  wallIntrusion,
  wallIntrusionDepth,
  wallPhraseOf,
  wallRef,
  wcWorld,
  weightWidth,
  withLosslessLiterals,
  xmlText,
  zoneReads
} from "./chunk-DUM2IPO3.js";
import {
  offsetToLineCol
} from "./chunk-M6LSCFCH.js";

// src/backends/ascii.ts
var UNICODE = { h: "\u2500", v: "\u2502", x: "\u253C", door: "\xB7", window: "=", walls: /* @__PURE__ */ new Set(["\u2500", "\u2502", "\u253C"]) };
var ASCII = { h: "-", v: "|", x: "+", door: "o", window: "=", walls: /* @__PURE__ */ new Set(["-", "|", "+"]) };
var SPACE = " ";
var clamp = (v, lo, hi) => v < lo ? lo : v > hi ? hi : v;
function firstAlnum(s) {
  const m = /[A-Za-z0-9]/.exec(s);
  return m ? m[0].toUpperCase() : "*";
}
var midpoint = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
function sectorCentreline(loop) {
  if (!loop) return [];
  const faces = [[]];
  let from = loop.start;
  for (const e of loop.edges) {
    if (e.t === "line") faces.push([]);
    else {
      const arc = arcFromPrimitive({ center: e.center, r: e.r, start: from, end: e.to, sweep: e.sweep });
      for (let i = 0; i <= 8; i++) faces[faces.length - 1].push(arcPointAt(arc, i / 8));
    }
    from = e.to;
  }
  const [out, back] = faces;
  if (faces.length !== 3 || out.length === 0 || out.length !== back.length) return [];
  back.reverse();
  const mids = out.map((p, i) => midpoint(p, back[i]));
  return mids.slice(1).map((p, i) => [mids[i], p]);
}
function pointsOf(prim) {
  switch (prim.t) {
    case "polygon":
      return prim.pts;
    case "line":
      return [prim.a, prim.b];
    case "region":
      return prim.loops.flat();
    // Its vertices plus each arc's APEX — the drawn curve, never an arc's centre. A path is a
    // closed outline, so the centre is a construction point: a four-centre oval's side arcs
    // (a fixture glyph's WC bowl) are centred OUTSIDE the shape, and boxing them would drag a
    // furniture marker off its symbol. The `arc` case below keeps its centre — a door swing's
    // centre is its hinge, which is drawn. Same rule as `label-placement.ts`'s `primBBox`.
    case "path":
      return prim.loops.flatMap((lp) => {
        const pts = [lp.start];
        let from = lp.start;
        for (const e of lp.edges) {
          if (e.t === "arc") {
            const mx = from.x + e.to.x - 2 * e.center.x;
            const my = from.y + e.to.y - 2 * e.center.y;
            const len = Math.hypot(mx, my);
            if (len > 0) pts.push({ x: e.center.x + mx / len * e.r, y: e.center.y + my / len * e.r });
          }
          pts.push(e.to);
          from = e.to;
        }
        return pts;
      });
    case "hatch":
      return prim.region.flat();
    case "arc":
      return [prim.start, prim.end, prim.center];
    case "circle":
      return [
        { x: prim.center.x - prim.r, y: prim.center.y - prim.r },
        { x: prim.center.x + prim.r, y: prim.center.y + prim.r }
      ];
    case "text":
      return [prim.at];
  }
}
function polylinesOf(prim) {
  switch (prim.t) {
    case "polygon":
      return [{ pts: prim.pts, closed: true }];
    case "region":
      return prim.loops.map((l) => ({ pts: l, closed: true }));
    // One closed polyline per loop. A curved edge rasterizes as its TESSELLATION, the
    // same concession the `arc` case below makes — the ASCII grid has no curve to draw
    // with, and the tessellator is the one in `geometry/arc.ts` so the vertex-count rule
    // is shared rather than re-invented here.
    case "path":
      return prim.loops.map((lp) => {
        const pts = [lp.start];
        let from = lp.start;
        for (const e of lp.edges) {
          if (e.t === "arc") {
            const tess = arcTessellate(
              arcFromPrimitive({ center: e.center, r: e.r, start: from, end: e.to, sweep: e.sweep })
            );
            for (let i = 1; i < tess.length; i++) pts.push(tess[i]);
          } else {
            pts.push(e.to);
          }
          from = e.to;
        }
        if (pts.length > 1) pts.pop();
        return { pts, closed: true };
      });
    case "hatch":
      return prim.region.map((l) => ({ pts: l, closed: true }));
    case "line":
      return [{ pts: [prim.a, prim.b], closed: false }];
    case "arc":
      return [{ pts: arcTessellate(arcFromPrimitive(prim)), closed: false }];
    default:
      return [];
  }
}
function renderAscii(scene, opts = {}) {
  const g = opts.charset === "ascii" ? ASCII : UNICODE;
  const b = scene.bounds;
  const W = Math.max(1, b.maxX - b.minX);
  const H = Math.max(1, b.maxY - b.minY);
  const ROW_CAP = 48;
  let cols = Math.max(1, Math.floor(opts.cols ?? 80));
  let rows = Math.max(1, Math.round(cols * H * 0.5 / W));
  if (rows > ROW_CAP) {
    rows = ROW_CAP;
    cols = Math.max(1, Math.round(rows * W * 2 / H));
  }
  const colOf = (x) => clamp(Math.floor((x - b.minX) * cols / W), 0, cols - 1);
  const rowOf = (y) => clamp(Math.floor((y - b.minY) * rows / H), 0, rows - 1);
  const grid = Array.from({ length: rows }, () => new Array(cols).fill(SPACE));
  const inB = (c, r) => r >= 0 && r < rows && c >= 0 && c < cols;
  const plotWall = (c, r, glyph) => {
    if (!inB(c, r)) return;
    const cur = grid[r][c];
    if (cur === SPACE || cur === glyph) {
      grid[r][c] = glyph;
    } else if (g.walls.has(cur)) {
      grid[r][c] = g.x;
    } else {
      grid[r][c] = glyph;
    }
  };
  const plotOver = (c, r, ch) => {
    if (inB(c, r)) grid[r][c] = ch;
  };
  const line = (c0, r0, c1, r1, plot) => {
    const dx = Math.abs(c1 - c0);
    const dy = Math.abs(r1 - r0);
    const sx = c0 < c1 ? 1 : -1;
    const sy = r0 < r1 ? 1 : -1;
    let err = dx - dy;
    let c = c0;
    let r = r0;
    for (; ; ) {
      plot(c, r);
      if (c === c1 && r === r1) break;
      const e2 = 2 * err;
      if (e2 > -dy) {
        err -= dy;
        c += sx;
      }
      if (e2 < dx) {
        err += dx;
        r += sy;
      }
    }
  };
  const strokeWall = (pts, closed) => {
    const n = pts.length;
    if (n < 2) return;
    const edge = (a, b2) => {
      const c0 = colOf(a.x);
      const r0 = rowOf(a.y);
      const c1 = colOf(b2.x);
      const r1 = rowOf(b2.y);
      const glyph = Math.abs(c1 - c0) >= Math.abs(r1 - r0) ? g.h : g.v;
      line(c0, r0, c1, r1, (c, r) => plotWall(c, r, glyph));
    };
    for (let i = 0; i + 1 < n; i++) edge(pts[i], pts[i + 1]);
    if (closed && n > 2) edge(pts[n - 1], pts[0]);
  };
  for (const node of scene.nodes) {
    if (node.layer !== "wallFill" && node.layer !== "wallFace") continue;
    for (const pl of polylinesOf(node.prim)) strokeWall(pl.pts, pl.closed);
  }
  for (const node of scene.nodes) {
    const ch = node.layer === "doors" || node.layer === "openings" ? g.door : node.layer === "windows" ? g.window : null;
    if (ch === null || node.paint.stroke !== void 0) continue;
    if (node.prim.t === "path") {
      for (const [a2, c2] of sectorCentreline(node.prim.loops[0])) {
        line(colOf(a2.x), rowOf(a2.y), colOf(c2.x), rowOf(c2.y), (cc, rr) => plotOver(cc, rr, ch));
      }
      continue;
    }
    if (node.prim.t !== "polygon") continue;
    const p = node.prim.pts;
    if (p.length < 4) continue;
    const a = midpoint(p[0], p[3]);
    const c = midpoint(p[1], p[2]);
    line(colOf(a.x), rowOf(a.y), colOf(c.x), rowOf(c.y), (cc, rr) => plotOver(cc, rr, ch));
  }
  const furn = /* @__PURE__ */ new Map();
  let anon = 0;
  const isGround = (n) => n.layerName !== void 0 && OUTDOOR_LAYERS.includes(n.layerName);
  for (const node of scene.nodes) {
    if (node.layer !== "furniture") continue;
    if (isGround(node)) continue;
    const key = node.elementId ?? (node.prim.t === "text" ? `#${anon++}` : null);
    if (key === null) continue;
    let grp = furn.get(key);
    if (!grp) {
      grp = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity, idKey: node.elementId };
      furn.set(key, grp);
    }
    for (const pt of pointsOf(node.prim)) {
      if (pt.x < grp.minX) grp.minX = pt.x;
      if (pt.y < grp.minY) grp.minY = pt.y;
      if (pt.x > grp.maxX) grp.maxX = pt.x;
      if (pt.y > grp.maxY) grp.maxY = pt.y;
    }
    if (node.prim.t === "text") grp.label = node.prim.value;
  }
  for (const grp of furn.values()) {
    if (!Number.isFinite(grp.minX)) continue;
    const src = grp.label ?? grp.idKey ?? "";
    const cx = (grp.minX + grp.maxX) / 2;
    const cy = (grp.minY + grp.maxY) / 2;
    plotOver(colOf(cx), rowOf(cy), firstAlnum(src));
  }
  const nameTexts = scene.nodes.filter(
    (n) => n.layer === "labels" && n.prim.t === "text" && n.prim.weight !== void 0 && !isGround(n)
  );
  for (const node of scene.nodes) {
    if (node.layer !== "floor" || node.prim.t !== "polygon" && node.prim.t !== "circle") continue;
    if (isGround(node)) continue;
    const pts = pointsOf(node.prim);
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const p of pts) {
      if (p.x < minX) minX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.x > maxX) maxX = p.x;
      if (p.y > maxY) maxY = p.y;
    }
    const name = nameTexts.find((t) => {
      const at = t.prim.at;
      return at.x >= minX && at.x <= maxX && at.y >= minY && at.y <= maxY;
    })?.prim.value;
    const label = name ?? node.elementId;
    if (!label) continue;
    const c0 = colOf(minX);
    const c1 = colOf(maxX);
    const rowMid = Math.round((rowOf(minY) + rowOf(maxY)) / 2);
    const usable = c1 - c0 - 1;
    if (usable <= 0) continue;
    const chars = Array.from(plainText(label, "?"));
    const text = chars.length > usable ? chars.slice(0, usable) : chars;
    const start = Math.round((c0 + c1) / 2) - Math.floor(text.length / 2);
    for (let i = 0; i < text.length; i++) plotOver(start + i, rowMid, text[i]);
  }
  return grid.map((row) => row.join("").replace(/\s+$/, "")).join("\n") + "\n";
}

// src/export/dxf-patterns.ts
var ACAD_ISO_PATTERNS = {
  ANSI31: [[45, 0, 0, 0, 3.175]],
  ANSI32: [
    [45, 0, 0, 0, 9.525],
    [45, 4.490128, 0, 0, 9.525]
  ],
  ANSI33: [
    [45, 0, 0, 0, 6.35],
    [45, 4.490128, 0, 0, 6.35, 3.175, -1.5875]
  ],
  ANSI37: [
    [45, 0, 0, 0, 3.175],
    [135, 0, 0, 0, 3.175]
  ],
  NET: [
    [0, 0, 0, 0, 3.175],
    [90, 0, 0, 0, 3.175]
  ],
  LINE: [[0, 0, 0, 0, 3.175]],
  DOTS: [[0, 0, 0, 0.79375, 1.5875, 0, -1.5875]],
  CROSS: [
    [0, 0, 0, 6.35, 6.35, 3.175, -9.525],
    [90, 1.5875, -1.5875, 6.35, 6.35, 3.175, -9.525]
  ],
  EARTH: [
    [0, 0, 0, 6.35, 6.35, 6.35, -6.35],
    [0, 0, 2.38125, 6.35, 6.35, 6.35, -6.35],
    [0, 0, 4.7625, 6.35, 6.35, 6.35, -6.35],
    [90, 0.79375, 5.55625, 6.35, 6.35, 6.35, -6.35],
    [90, 3.175, 5.55625, 6.35, 6.35, 6.35, -6.35],
    [90, 5.55625, 5.55625, 6.35, 6.35, 6.35, -6.35]
  ],
  GRASS: [
    [90, 0, 0, 17.960512, 17.960512, 4.7625, -31.158524],
    [45, 0, 0, 0, 25.4, 4.7625, -20.6375],
    [135, 0, 0, 0, 25.4, 4.7625, -20.6375]
  ],
  SWAMP: [
    [0, 0, 0, 12.7, 21.997045, 3.175, -22.225],
    [90, 1.5875, 0, 21.997045, 12.7, 1.5875, -42.40659],
    [90, 1.984375, 0, 21.997045, 12.7, 1.27, -42.72409],
    [90, 1.190625, 0, 21.997045, 12.7, 1.27, -42.72409],
    [60, 2.38125, 0, 12.7, 21.997045, 1.016, -24.384],
    [120, 0.79375, 0, 12.7, 21.997045, 1.016, -24.384]
  ],
  "AR-B816": [
    [0, 0, 0, 0, 203.2],
    [90, 0, 0, 203.2, 203.2, 203.2, -203.2]
  ],
  "AR-HBONE": [
    [45, 0, 0, 101.6, 101.6, 304.8, -101.6],
    [135, 71.842, 71.842, 101.6, -101.6, 304.8, -101.6]
  ],
  "AR-RSHKE": [
    [0, 0, 0, 647.7, 304.8, 152.4, -127, 177.8, -76.2, 228.6, -101.6],
    [0, 152.4, 12.7, 647.7, 304.8, 127, -482.6, 101.6, -152.4],
    [0, 457.2, -19.05, 647.7, 304.8, 76.2, -787.4],
    [90, 0, 0, 304.8, 215.9, 292.1, -927.1],
    [90, 152.4, 0, 304.8, 215.9, 285.75, -933.45],
    [90, 279.4, 0, 304.8, 215.9, 266.7, -952.5],
    [90, 457.2, -19.05, 304.8, 215.9, 292.1, -927.1],
    [90, 533.4, -19.05, 304.8, 215.9, 292.1, -927.1],
    [90, 762, 0, 304.8, 215.9, 279.4, -939.8]
  ],
  "AR-SAND": [
    [37.5, 0, 0, 28.5242, 39.8018, 0, -38.608, 0, -43.18, 0, -41.275],
    [7.5, 0, 0, 53.9242, 65.2018, 0, -20.828, 0, -34.798, 0, -13.335],
    [-32.5, -31.242, 0, 66.6344, 42.6212, 0, -12.7, 0, -45.72, 0, -59.69],
    [-42.5, -31.242, 0, 41.2344, 68.0212, 0, -6.35, 0, -29.972, 0, -34.29]
  ],
  GRAVEL: [
    [228.012788, 18.288, 25.4, 305.850675, 1.887967, 3.417214, -338.304836],
    [184.969741, 16.002, 22.86, -305.854524, 1.100196, 5.864047, -580.540489],
    [132.510447, 10.16, 22.352, -377.594922, 1.56031, 4.134815, -409.347228],
    [267.273689, 0.254, 16.002, -508.633169, 1.208155, 5.340045, -528.664374],
    [292.833654, 0, 10.668, -330.197701, 1.232081, 5.236337, -518.398077],
    [357.273689, 2.032, 5.842, -508.633169, 1.208155, 5.340045, -528.664374],
    [37.69424, 7.366, 5.588, -416.589973, 0.913575, 7.061937, -699.131153],
    [72.255328, 12.954, 9.906, 586.403738, 0.967663, 6.667195, -660.052566],
    [121.429566, 14.986, 16.256, 387.712303, 1.204075, 5.35813, -530.455457],
    [175.236358, 12.192, 20.828, -280.54424, 2.109355, 6.117133, -299.73937],
    [222.397438, 6.096, 21.336, 413.481239, 0.815545, 7.910779, -783.167725],
    [138.814075, 25.4, 15.748, 234.164239, 2.389431, 2.700045, -267.305658],
    [171.469234, 23.368, 17.526, -334.082479, 1.255949, 5.13682, -508.54639],
    [225, 18.288, 18.288, 17.960512, 17.960512, 3.592093, -32.328931],
    [203.198591, 16.51, 21.336, -136.742519, 3.335183, 1.934413, -191.506224],
    [291.801409, 14.732, 20.574, -80.183247, 4.716662, 2.735656, -134.04753],
    [30.963757, 15.748, 18.034, 91.477345, 4.356064, 4.443197, -143.662982],
    [161.565051, 19.558, 20.32, -56.225297, 8.032185, 3.212871, -77.108981],
    [16.38954, 0, 20.574, 265.179911, 1.433405, 4.50088, -445.588267],
    [70.346176, 4.318, 21.844, -297.294468, 1.708589, 3.775989, -373.822157],
    [293.198591, 19.558, 25.4, -136.742519, 3.335183, 3.868801, -189.571836],
    [343.61046, 21.082, 21.844, -265.179911, 1.433405, 4.50088, -445.588267],
    [339.443955, 0, 4.826, -136.750876, 2.972845, 4.340352, -212.677343],
    [294.775141, 4.064, 3.302, -306.904241, 1.774013, 3.636721, -360.035934],
    [66.801409, 19.812, 0, 136.742519, 3.335183, 3.868801, -189.571836],
    [17.354025, 21.336, 3.556, -345.474028, 1.515237, 4.257827, -421.52376],
    [69.443955, 7.366, 0, -136.750876, 2.972845, 2.170176, -214.847519],
    [101.309932, 18.288, 0, 104.608346, 4.98135, 1.295146, -128.21995],
    [165.963757, 18.034, 1.27, -80.085263, 6.160405, 5.236337, -99.490546],
    [186.009006, 12.954, 2.54, -255.263379, 1.329497, 4.85267, -480.413649],
    [303.690068, 15.748, 15.748, -56.35754, 7.044692, 3.663239, -87.917764],
    [353.157227, 17.78, 12.7, 434.776796, 1.008763, 6.395568, -633.160091],
    [60.945396, 24.13, 11.938, -204.766486, 2.467066, 2.615082, -258.893923],
    [90, 25.4, 14.224, 25.4, 25.4, 1.524, -23.876],
    [120.256437, 12.446, 3.302, -204.773185, 1.828332, 3.52867, -349.339408],
    [48.012788, 10.668, 6.35, 305.850675, 1.887967, 6.834429, -334.887622],
    [0, 15.24, 11.43, 25.4, 25.4, 6.604, -18.796],
    [325.304846, 21.844, 11.43, 310.042351, -1.606437, 4.016096, -397.593167],
    [254.054604, 25.146, 9.144, 104.66875, 3.488958, 3.698291, -181.2165],
    [207.645975, 24.13, 5.588, 545.360076, 1.071434, 6.021451, -596.124644],
    [175.426079, 18.796, 2.794, 331.173934, 1.012764, 6.370295, -630.658465]
  ]
};
function dxfPatternDef(material) {
  return ACAD_ISO_PATTERNS[dxfPatternName(material)] ?? [];
}
function patternSpacing(def) {
  let out = 0;
  for (const line of def) out = Math.max(out, Math.abs(line[4]));
  return out;
}
function dxfPatternScale(spec, gap, zoom = 1) {
  return hatchPeriodMm(spec, gap) * zoom / patternSpacing(dxfPatternDef(spec.material));
}
function dxfHatchPenMm(material, thin) {
  const tile = hatchPattern({ material, scale: 1, angle: 0 }, { fmt: String, gap: 1, thin, base: "", line: "" });
  return tile.includes("stroke-width") ? hatchPenMm(material, thin) : hatchHairlineMm(thin);
}
var SVG_LINE_PHASE = {
  deck: [0, 0.5],
  paving: [0.5, 0.5]
};
function dxfPatternPhase(spec, gap, zoom = 1) {
  const phase = SVG_LINE_PHASE[spec.material];
  if (!phase) return { x: 0, y: 0 };
  const period = hatchPeriodMm(spec, gap) * zoom;
  const [u, v] = [phase[0] * period, phase[1] * period];
  const [c, s] = cosSin(spec.angle);
  return { x: u * c - v * s, y: u * s + v * c };
}
var turnOf = (deg) => (deg % 360 + 360) % 360;
function cosSin(deg) {
  const d = turnOf(deg);
  if (d === 0) return [1, 0];
  if (d === 90) return [0, 1];
  if (d === 180) return [-1, 0];
  if (d === 270) return [0, -1];
  const r = d * Math.PI / 180;
  return [Math.cos(r), Math.sin(r)];
}
function dxfPatternLines(material, scale, turn) {
  const [c, s] = cosSin(turn);
  return dxfPatternDef(material).map(([a, x, y, dx, dy, ...dashes]) => {
    const angle = turnOf(a + turn);
    const [ca, sa] = cosSin(angle);
    return {
      angle,
      base: [(x * c - y * s) * scale, (x * s + y * c) * scale],
      offset: [(dx * ca - dy * sa) * scale, (dx * sa + dy * ca) * scale],
      dashes: dashes.map((d) => d * scale)
    };
  });
}
function hatchSegments(lines, loops) {
  const pts = loops.flat();
  if (pts.length === 0) return 0;
  let total = 0;
  for (const line of lines) {
    const [c, s] = cosSin(line.angle);
    const spacing = Math.abs(-s * line.offset[0] + c * line.offset[1]);
    if (!(spacing > 0)) return Number.POSITIVE_INFINITY;
    let aMin = Infinity;
    let aMax = -Infinity;
    let nMin = Infinity;
    let nMax = -Infinity;
    for (const p of pts) {
      const a = p.x * c + p.y * s;
      const n = -p.x * s + p.y * c;
      aMin = Math.min(aMin, a);
      aMax = Math.max(aMax, a);
      nMin = Math.min(nMin, n);
      nMax = Math.max(nMax, n);
    }
    const period = line.dashes.reduce((sum, d) => sum + Math.abs(d), 0);
    const drawn = line.dashes.filter((d) => d >= 0).length;
    const perLine = period > 0 ? Math.max(1, (aMax - aMin) / period * drawn) : 1;
    total += (nMax - nMin) / spacing * perLine;
  }
  return total;
}
var MAX_HATCH_SEGMENTS = 5e4;
function printedHatchSegments(material, scale, turn, loops) {
  const printed2 = (v) => Number(fmt4(v));
  return hatchSegments(
    dxfPatternLines(material, scale, turn).map((l) => ({
      angle: printed2(l.angle),
      base: l.base,
      offset: [printed2(l.offset[0]), printed2(l.offset[1])],
      dashes: l.dashes.map(printed2)
    })),
    loops
  );
}
function hatchDensityStep(material, scale, turn, loops) {
  const fits = (k) => printedHatchSegments(material, scale * k, turn, loops) <= MAX_HATCH_SEGMENTS;
  if (fits(1)) return 1;
  let hi = 2;
  while (!fits(hi) && hi < 2 ** 1e3) hi *= 2;
  if (!fits(hi)) return hi;
  let lo = hi / 2;
  for (; ; ) {
    const mid = Math.floor((lo + hi) / 2);
    if (mid <= lo || mid >= hi) return hi;
    if (fits(mid)) hi = mid;
    else lo = mid;
  }
}

// src/export/dxf.ts
var CAP_HEIGHT = 0.716;
var HANDLE = "\0H";
var OWNER = "\0O";
function dxfUnicode(s) {
  let out = "";
  for (const ch of s) {
    const cp = ch.codePointAt(0);
    if (cp < 128) out += ch;
    else if (cp > 65535) out += "?";
    else out += `\\U+${cp.toString(16).toUpperCase().padStart(4, "0")}`;
  }
  return out;
}
function dxfLineType(t) {
  switch (t) {
    case "dashed":
      return "DASHED";
    case "center":
      return "CENTER";
    case "hidden":
      return "HIDDEN";
    default:
      return void 0;
  }
}
var intoFrame = (deg, turn) => ((deg - turn) % 360 + 360) % 360;
var DxfBuilder = class {
  /**
   * @param used Every layer an entity has referenced, so the LAYER table can declare the
   *   conditional ones. A block's entities add to the file's one set.
   * @param frame The block these entities are written into, when they are not plan coordinates.
   * @param hatchGap The drawing's hatch module (`sizes.hatchGap`), which a pattern HATCH is scaled by.
   */
  constructor(used, frame, hatchGap) {
    this.used = used;
    this.frame = frame;
    this.hatchGap = hatchGap;
  }
  used;
  frame;
  hatchGap;
  out = [];
  /** A plan point as the file has it: y up and, in a block, in the block's frame. The turn is exact. */
  xy(p) {
    const f = this.frame;
    if (!f) return { x: p.x, y: -p.y };
    const dx = p.x - f.at.x;
    const dy = f.at.y - p.y;
    switch (f.turn) {
      case 0:
        return { x: dx, y: dy };
      case 90:
        return { x: dy, y: -dx };
      case 180:
        return { x: -dx, y: -dy };
      case 270:
        return { x: -dy, y: dx };
    }
  }
  /** An angle in the file's degrees, read from the frame the entities are written in. */
  deg(a) {
    return this.frame ? intoFrame(a, this.frame.turn) : a;
  }
  /** group-code / value pair. */
  pair(code, value) {
    this.out.push(String(code), String(value));
  }
  /**
   * Common entity prelude: type, its handle (5) and owner (330), the `AcDbEntity` marker, layer (8),
   * optional linetype (6) and optional lineweight (370; absent is the layer's). The handle and the
   * owner stay {@link HANDLE} and {@link OWNER} until {@link placeEntities} writes the file, so a
   * block's body reads the same wherever it is used.
   */
  begin(type, layer, ltype, lineweight) {
    this.used.add(layer);
    this.pair(0, type);
    this.pair(5, HANDLE);
    this.pair(330, OWNER);
    this.pair(100, "AcDbEntity");
    this.pair(8, layer);
    if (ltype) this.pair(6, ltype);
    if (lineweight !== void 0) this.pair(370, lineweight);
  }
  /** A point as a pair of group codes, `code` and `code + 10`. */
  point(code, p) {
    const q = this.xy(p);
    this.pair(code, fmt4(q.x));
    this.pair(code + 10, fmt4(q.y));
  }
  line(layer, a, b, ltype) {
    this.begin("LINE", layer, ltype);
    this.pair(100, "AcDbLine");
    this.point(10, a);
    this.point(11, b);
  }
  arc(layer, center, radius, startDeg, endDeg, ltype) {
    this.begin("ARC", layer, ltype);
    this.pair(100, "AcDbCircle");
    this.point(10, center);
    this.pair(40, fmt4(radius));
    this.pair(100, "AcDbArc");
    this.pair(50, fmt4(this.deg(startDeg)));
    this.pair(51, fmt4(this.deg(endDeg)));
  }
  /** A native CIRCLE entity (an axis bubble), so CAD sees a circle, not two arcs. */
  circle(layer, center, radius, ltype) {
    this.begin("CIRCLE", layer, ltype);
    this.pair(100, "AcDbCircle");
    this.point(10, center);
    this.pair(40, fmt4(radius));
  }
  /** One reference to a block, standing at `at`, turned by `turn`. */
  insert(layer, name, at, turn) {
    this.begin("INSERT", layer);
    this.pair(100, "AcDbBlockReference");
    this.pair(2, name);
    this.point(10, at);
    if (turn !== 0) this.pair(50, turn);
  }
  /**
   * A rotated linear DIMENSION (type 0). 160 is the type plus bit 32, the block is this dimension's
   * own, and bit 128, the number stands where the drawing put it, so a reader that shows the block
   * and a reader that lays the dimension out again agree on where the number is. `block` holds what
   * the drawing drew. With no `text`, group 1 stays absent and a reader shows its own measure; an
   * empty text is a single space, the format's way to say no number, since "" means the measure.
   */
  dimension(layer, block, part, textAt, style) {
    this.begin("DIMENSION", layer);
    this.pair(100, "AcDbDimension");
    this.pair(2, block);
    this.point(10, part.line);
    this.point(11, textAt);
    this.pair(70, 160);
    if (part.text !== void 0) this.pair(1, dxfUnicode(plainText(part.text)) || " ");
    this.pair(3, style);
    this.pair(100, "AcDbAlignedDimension");
    this.point(13, part.a);
    this.point(14, part.b);
    this.pair(50, fmt4(part.angle));
    this.pair(100, "AcDbRotatedDimension");
  }
  /**
   * A TEXT entity placed the way the Scene placed it. Every Scene text is vertically centred
   * on `at` (`baseline: "central"`) and anchored at its start, middle or end, so the entity
   * carries that justification (72 horizontal, 73 = 2 middle) and `at` as its alignment
   * point (11/21). Without them a CAD program draws every label left-aligned on its
   * baseline from `at`: a centred room name lands half its width to the right, and a
   * right-aligned schedule column runs into the next one. `rotate` is the Scene's
   * clockwise-on-screen angle; DXF angles turn the other way (Y is flipped), hence the sign.
   */
  text(layer, at, height, value, align, ltype) {
    this.begin("TEXT", layer, ltype);
    this.pair(100, "AcDbText");
    this.point(10, at);
    this.pair(40, fmt4(height * CAP_HEIGHT));
    this.pair(1, dxfUnicode(plainText(value)));
    const angle = this.deg(align.rotate ? (-align.rotate % 360 + 360) % 360 : 0);
    if (angle) this.pair(50, fmt4(angle));
    this.pair(72, align.anchor === "start" ? 0 : align.anchor === "middle" ? 1 : 2);
    this.point(11, at);
    this.pair(100, "AcDbText");
    this.pair(73, 2);
  }
  /** Closed loop of points as a chain of LINEs (no LWPOLYLINE). */
  loop(layer, pts, ltype) {
    for (let i = 0; i < pts.length; i++) {
      this.line(layer, pts[i], pts[(i + 1) % pts.length], ltype);
    }
  }
  /**
   * A real HATCH entity (AutoCAD 2000+). Each region loop becomes a closed
   * polyline boundary path; the fill's material names a predefined pattern (group 2).
   * A solid material is a solid fill (70=1) and nothing more. A pattern carries its angle and
   * scale (52/41), its definition lines (78, then 53/43/44/45/46/79/49 per line; see the module
   * comment, "Pattern hatches") and its own lineweight (370).
   * Hatch style 75=0 (odd-parity) so multi-loop regions render holes correctly.
   */
  hatch(layer, loops, fill) {
    const solid = isSolidFill(fill.material);
    this.begin(
      "HATCH",
      layer,
      void 0,
      solid ? void 0 : dxfLineweight(dxfHatchPenMm(fill.material, PAPER_PENS.thin))
    );
    this.pair(100, "AcDbHatch");
    this.pair(10, 0);
    this.pair(20, 0);
    this.pair(30, 0);
    this.pair(210, 0);
    this.pair(220, 0);
    this.pair(230, 1);
    this.pair(2, dxfPatternName(fill.material));
    this.pair(70, solid ? 1 : 0);
    this.pair(71, 0);
    this.pair(91, loops.length);
    for (const loop of loops) {
      this.pair(92, 2);
      this.pair(72, 0);
      this.pair(73, 1);
      this.pair(93, loop.length);
      for (const p of loop) this.point(10, p);
      this.pair(97, 0);
    }
    this.pair(75, 0);
    this.pair(76, 1);
    if (!solid) {
      const turn = this.deg((-fill.angle % 360 + 360) % 360);
      const fileLoops = loops.map(
        (loop) => loop.map((p) => {
          const q = this.xy(p);
          return { x: Number(fmt4(q.x)), y: Number(fmt4(q.y)) };
        })
      );
      const base = dxfPatternScale(fill, this.hatchGap, fill.zoom);
      const scale = base * hatchDensityStep(fill.material, base, turn, fileLoops);
      const at = fill.origin ?? { x: 0, y: 0 };
      const phase = dxfPatternPhase(fill, this.hatchGap, fill.zoom);
      const o = this.xy({ x: at.x + phase.x, y: at.y + phase.y });
      const lines = dxfPatternLines(fill.material, scale, turn).map((l) => ({
        ...l,
        base: [o.x + l.base[0], o.y + l.base[1]]
      }));
      const inRange = (v) => Math.abs(v) <= MODEL_RANGE_MM;
      const fits = Number.isFinite(printedHatchSegments(fill.material, scale, turn, fileLoops)) && inRange(scale) && lines.every((l) => l.base.every(inRange) && l.offset.every(inRange) && l.dashes.every(inRange));
      const written = fits ? lines : [];
      this.pair(52, fmt4(turn));
      this.pair(41, fmt4(scale));
      this.pair(77, 0);
      this.pair(78, written.length);
      for (const l of written) {
        this.pair(53, fmt4(l.angle));
        this.pair(43, fmt4(l.base[0]));
        this.pair(44, fmt4(l.base[1]));
        this.pair(45, fmt4(l.offset[0]));
        this.pair(46, fmt4(l.offset[1]));
        this.pair(79, l.dashes.length);
        for (const d of l.dashes) this.pair(49, fmt4(d));
      }
    }
    this.pair(98, 0);
  }
  toString() {
    return this.out.join("\n") + "\n";
  }
};
var PAPER_PENS = sizesAtScale(1, 1);
function layerPenMm(pen) {
  return pen === "doorLeaf" ? doorLeafPen(PAPER_PENS) : weightWidth(pen, PAPER_PENS);
}
var DXF_LINEWEIGHTS = [
  0,
  5,
  9,
  13,
  15,
  18,
  20,
  25,
  30,
  35,
  40,
  50,
  53,
  60,
  70,
  80,
  90,
  100,
  106,
  120,
  140,
  158,
  200,
  211
];
function dxfLineweight(mm) {
  const h = Math.round(mm * 1e11) / 1e9;
  let best = DXF_LINEWEIGHTS[0];
  for (const v of DXF_LINEWEIGHTS) if (Math.abs(v - h) <= Math.abs(best - h)) best = v;
  return best;
}
var AIA_LAYERS = [
  { name: "A-WALL-EXTR", color: 7, pen: "heavy" },
  { name: "A-WALL-INTR", color: 7, pen: "heavy" },
  // The room boundary: the SVG fills the floor and strokes no outline, so it takes the thin pen.
  { name: "A-FLOR", color: 8, pen: "thin" },
  { name: "A-FLOR-STRS", color: 3, pen: "thin" },
  { name: "A-FLOR-EVTR", color: 3, pen: "thin" },
  // A floor VOID and a BALCONY slab — both floor-plate sublayers.
  { name: "A-FLOR-OVHD", color: 8, pen: "thin" },
  { name: "A-FLOR-BALC", color: 8, pen: "extraThin" },
  { name: "A-GRID", color: 4, pen: "thin" },
  { name: "A-FURN", color: 3, pen: "thin" },
  { name: "A-COLS", color: 1, pen: "thin" },
  { name: "A-DOOR", color: 4, pen: "doorLeaf" },
  { name: "A-GLAZ", color: 5, pen: "thin" },
  { name: "A-ROOF", color: 8, pen: "thin" },
  { name: "A-ANNO-TEXT", color: 6, pen: "thin" },
  { name: "A-ANNO-DIMS", color: 2, pen: "thin" },
  { name: "A-ANNO", color: 8, pen: "thin" },
  // Landscape: planting green, hard landscape grey.
  { name: "L-PLNT", color: 3, pen: "extraThin" },
  { name: "L-SITE", color: 8, pen: "extraThin" },
  // Civil: the property line, in the magenta a lot line conventionally takes.
  { name: "C-PROP", color: 6, pen: "thin" }
];
var VIEW_LAYER_STYLES = {
  "V-3D-WALL": { color: 7, pen: "medium" },
  "V-3D-FLOR": { color: 8, pen: "thin" },
  "V-3D-GLAZ": { color: 5, pen: "thin" }
};
var LTYPES = [
  { name: "CONTINUOUS", desc: "Solid line", pattern: [] },
  { name: "DASHED", desc: "Dashed", pattern: [200, -100] },
  { name: "CENTER", desc: "Center", pattern: [400, -100, 100, -100] },
  { name: "HIDDEN", desc: "Hidden", pattern: [100, -100] }
];
var PLAIN_WALL_LAYER = { name: "A-WALL", color: 7, pen: "heavy" };
var WALL_CLASS_LAYERS = ["A-WALL-EXTR", "A-WALL-INTR"];
var wallLayerOf = (w) => w.category === "exterior" ? WALL_CLASS_LAYERS[0] : WALL_CLASS_LAYERS[1];
var NEW_WALL_LAYER = { name: "A-WALL-NEWW", color: 7, pen: "heavy" };
var DEMO_WALL_LAYER = { name: "A-WALL-DEMO", color: 8, pen: "heavy" };
var RAIL_LAYER = { name: VOID_RAIL_LAYER, color: 8, pen: "extraThin" };
var standingLayerOf = (w) => w.status === "new" ? NEW_WALL_LAYER.name : wallLayerOf(w);
function layerRows(used) {
  const extra = VIEW_LAYER_NAMES.filter((n) => used.has(n)).map((name) => {
    const style = VIEW_LAYER_STYLES[name];
    return { name, color: style?.color ?? 7, pen: style?.pen ?? "thin" };
  });
  const [extr, intr, ...rest] = AIA_LAYERS;
  const remodel = [NEW_WALL_LAYER, DEMO_WALL_LAYER].filter((l) => used.has(l.name));
  const rail = used.has(RAIL_LAYER.name) ? [RAIL_LAYER] : [];
  return [
    ...used.has(PLAIN_WALL_LAYER.name) ? [PLAIN_WALL_LAYER] : [],
    extr,
    intr,
    ...remodel,
    ...rest,
    ...rail,
    ...extra
  ];
}
var DIM_STYLE = "ARCHLANG";
var Handles = class {
  n = 0;
  next() {
    this.n += 1;
    return this.n.toString(16).toUpperCase();
  }
  /** `$HANDSEED`: the next handle free, above every handle written. */
  get seed() {
    return (this.n + 1).toString(16).toUpperCase();
  }
};
var FIXED_OBJECTS = [
  "vportTable",
  "ltypeTable",
  "layerTable",
  "styleTable",
  "viewTable",
  "ucsTable",
  "appidTable",
  "dimstyleTable",
  "blockRecordTable",
  "vportActive",
  "ltypeByBlock",
  "ltypeByLayer",
  "layerZero",
  "styleStandard",
  "appidAcad",
  "dimStandard",
  "modelRecord",
  "paperRecord",
  "rootDict",
  "groupDict",
  "layoutDict",
  "mlineDict",
  "plotStyleDict",
  "plotStyleNormal",
  "modelLayout",
  "paperLayout",
  "mlineStandard"
];
function fixedHandles(h) {
  const out = {};
  for (const k of FIXED_OBJECTS) out[k] = h.next();
  return out;
}
var pairsInto = (out) => (c, v) => out.push(String(c), String(v));
function tableHead(p, name, handle, count) {
  p(0, "TABLE");
  p(2, name);
  p(5, handle);
  p(330, 0);
  p(100, "AcDbSymbolTable");
  p(70, count);
}
function rowHead(p, type, handle, table, subclass) {
  p(0, type);
  p(type === "DIMSTYLE" ? 105 : 5, handle);
  p(330, table);
  p(100, "AcDbSymbolTableRecord");
  p(100, subclass);
}
function classesSection() {
  const out = [];
  const p = pairsInto(out);
  p(0, "SECTION");
  p(2, "CLASSES");
  for (const [dxf, cpp] of [
    ["ACDBDICTIONARYWDFLT", "AcDbDictionaryWithDefault"],
    ["ACDBPLACEHOLDER", "AcDbPlaceHolder"],
    ["LAYOUT", "AcDbLayout"]
  ]) {
    p(0, "CLASS");
    p(1, dxf);
    p(2, cpp);
    p(3, "ObjectDBX Classes");
    p(90, 0);
    p(280, 0);
    p(281, 0);
  }
  p(0, "ENDSEC");
  return out.join("\n") + "\n";
}
function layout(p, handle, owner, name, tab, record) {
  p(0, "LAYOUT");
  p(5, handle);
  p(330, owner);
  p(100, "AcDbPlotSettings");
  p(1, "");
  p(4, "A3");
  p(6, "");
  for (const [c, v] of [
    [40, "7.5"],
    [41, "20"],
    [42, "7.5"],
    [43, "20"],
    [44, "420"],
    [45, "297"],
    [46, "0"],
    [47, "0"],
    [48, "0"],
    [49, "0"],
    [140, "0"],
    [141, "0"],
    [142, "1"],
    [143, "1"]
  ])
    p(c, v);
  p(70, tab === 0 ? 1024 : 0);
  p(72, 1);
  p(73, 0);
  p(74, 5);
  p(7, "");
  p(75, 16);
  p(76, 0);
  p(77, 2);
  p(78, 300);
  p(147, "1");
  p(148, "0");
  p(149, "0");
  p(100, "AcDbLayout");
  p(1, name);
  p(70, 1);
  p(71, tab);
  for (const [c, v] of [
    [10, "0"],
    [20, "0"],
    [11, "420"],
    [21, "297"],
    [12, "0"],
    [22, "0"],
    [32, "0"],
    [14, "1e+20"],
    [24, "1e+20"],
    [34, "1e+20"],
    [15, "-1e+20"],
    [25, "-1e+20"],
    [35, "-1e+20"],
    [146, "0"],
    [13, "0"],
    [23, "0"],
    [33, "0"],
    [16, "1"],
    [26, "0"],
    [36, "0"],
    [17, "0"],
    [27, "1"],
    [37, "0"]
  ])
    p(c, v);
  p(76, 1);
  p(330, record);
}
function objectsSection(ids) {
  const out = [];
  const p = pairsInto(out);
  const dict = (handle, owner, entries, type = "DICTIONARY") => {
    p(0, type);
    p(5, handle);
    p(330, owner);
    p(100, "AcDbDictionary");
    p(281, 1);
    for (const [name, ref] of entries) {
      p(3, name);
      p(350, ref);
    }
  };
  p(0, "SECTION");
  p(2, "OBJECTS");
  dict(ids.rootDict, "0", [
    ["ACAD_GROUP", ids.groupDict],
    ["ACAD_LAYOUT", ids.layoutDict],
    ["ACAD_MLINESTYLE", ids.mlineDict],
    ["ACAD_PLOTSTYLENAME", ids.plotStyleDict]
  ]);
  dict(ids.groupDict, ids.rootDict, []);
  dict(ids.layoutDict, ids.rootDict, [
    ["Model", ids.modelLayout],
    ["Layout1", ids.paperLayout]
  ]);
  dict(ids.mlineDict, ids.rootDict, [["Standard", ids.mlineStandard]]);
  dict(ids.plotStyleDict, ids.rootDict, [["Normal", ids.plotStyleNormal]], "ACDBDICTIONARYWDFLT");
  p(100, "AcDbDictionaryWithDefault");
  p(340, ids.plotStyleNormal);
  p(0, "ACDBPLACEHOLDER");
  p(5, ids.plotStyleNormal);
  p(330, ids.plotStyleDict);
  layout(p, ids.modelLayout, ids.layoutDict, "Model", 0, ids.modelRecord);
  layout(p, ids.paperLayout, ids.layoutDict, "Layout1", 1, ids.paperRecord);
  p(0, "MLINESTYLE");
  p(5, ids.mlineStandard);
  p(102, "{ACAD_REACTORS");
  p(330, ids.mlineDict);
  p(102, "}");
  p(330, ids.mlineDict);
  p(100, "AcDbMlineStyle");
  p(2, "Standard");
  p(70, 0);
  p(3, "");
  p(62, 256);
  p(51, 90);
  p(52, 90);
  p(71, 2);
  for (const offset of ["0.5", "-0.5"]) {
    p(49, offset);
    p(62, 256);
    p(6, "BYLAYER");
  }
  p(0, "ENDSEC");
  return out.join("\n") + "\n";
}
function headerSection(seed, dimStyle) {
  const h = [];
  const p = pairsInto(h);
  p(0, "SECTION");
  p(2, "HEADER");
  p(9, "$ACADVER");
  p(1, "AC1015");
  p(9, "$HANDSEED");
  p(5, seed);
  p(9, "$INSUNITS");
  p(70, 4);
  p(9, "$MEASUREMENT");
  p(70, 1);
  p(9, "$LWDISPLAY");
  p(290, 1);
  if (dimStyle) {
    p(9, "$DIMSTYLE");
    p(2, DIM_STYLE);
    p(9, "$DIMTXT");
    p(40, fmt4(dimStyle.text));
    p(9, "$DIMTSZ");
    p(40, fmt4(dimStyle.tick));
    p(9, "$DIMEXO");
    p(40, 0);
    p(9, "$DIMDEC");
    p(70, 0);
  }
  p(0, "ENDSEC");
  return h.join("\n") + "\n";
}
function tablesSection(ids, rows) {
  const h = [];
  const p = pairsInto(h);
  p(0, "SECTION");
  p(2, "TABLES");
  tableHead(p, "VPORT", ids.vportTable, 1);
  rowHead(p, "VPORT", ids.vportActive, ids.vportTable, "AcDbViewportTableRecord");
  p(2, "*Active");
  p(70, 0);
  for (const [c, v] of [
    [10, "0"],
    [20, "0"],
    [11, "1"],
    [21, "1"],
    [12, "0"],
    [22, "0"],
    [13, "0"],
    [23, "0"],
    [14, "0.5"],
    [24, "0.5"],
    [15, "0.5"],
    [25, "0.5"],
    [16, "0"],
    [26, "0"],
    [36, "1"],
    [17, "0"],
    [27, "0"],
    [37, "0"],
    [40, "1000"],
    [41, "1.34"],
    [42, "50"],
    [43, "0"],
    [44, "0"],
    [50, "0"],
    [51, "0"]
  ])
    p(c, v);
  for (const [c, v] of [
    [71, 0],
    [72, 1e3],
    [73, 1],
    [74, 3],
    [75, 0],
    [76, 0],
    [77, 0],
    [78, 0],
    [281, 0],
    [65, 0]
  ])
    p(c, v);
  p(146, "0");
  p(0, "ENDTAB");
  tableHead(p, "LTYPE", ids.ltypeTable, 2 + LTYPES.length);
  for (const [name, handle] of [
    ["ByBlock", ids.ltypeByBlock],
    ["ByLayer", ids.ltypeByLayer]
  ]) {
    rowHead(p, "LTYPE", handle, ids.ltypeTable, "AcDbLinetypeTableRecord");
    p(2, name);
    p(70, 0);
    p(3, "");
    p(72, 65);
    p(73, 0);
    p(40, 0);
  }
  LTYPES.forEach((lt, i) => {
    rowHead(p, "LTYPE", rows.ltypes[i], ids.ltypeTable, "AcDbLinetypeTableRecord");
    p(2, lt.name);
    p(70, 0);
    p(3, lt.desc);
    p(72, 65);
    p(73, lt.pattern.length);
    p(40, fmt4(lt.pattern.reduce((s, d) => s + Math.abs(d), 0)));
    for (const d of lt.pattern) {
      p(49, fmt4(d));
      p(74, 0);
    }
  });
  p(0, "ENDTAB");
  tableHead(p, "LAYER", ids.layerTable, 1 + rows.layers.length);
  const layerRow = (handle, name, color, lineweight) => {
    rowHead(p, "LAYER", handle, ids.layerTable, "AcDbLayerTableRecord");
    p(2, name);
    p(70, 0);
    p(62, color);
    p(6, "CONTINUOUS");
    p(370, lineweight);
    p(390, ids.plotStyleNormal);
  };
  layerRow(ids.layerZero, "0", 7, -3);
  for (const { layer, handle } of rows.layers) {
    layerRow(handle, layer.name, layer.color, dxfLineweight(layerPenMm(layer.pen)));
  }
  p(0, "ENDTAB");
  tableHead(p, "STYLE", ids.styleTable, 1);
  rowHead(p, "STYLE", ids.styleStandard, ids.styleTable, "AcDbTextStyleTableRecord");
  p(2, "Standard");
  p(70, 0);
  p(40, 0);
  p(41, 1);
  p(50, 0);
  p(71, 0);
  p(42, 2.5);
  p(3, "arial.ttf");
  p(4, "");
  p(0, "ENDTAB");
  tableHead(p, "VIEW", ids.viewTable, 0);
  p(0, "ENDTAB");
  tableHead(p, "UCS", ids.ucsTable, 0);
  p(0, "ENDTAB");
  tableHead(p, "APPID", ids.appidTable, 1);
  rowHead(p, "APPID", ids.appidAcad, ids.appidTable, "AcDbRegAppTableRecord");
  p(2, "ACAD");
  p(70, 0);
  p(0, "ENDTAB");
  tableHead(p, "DIMSTYLE", ids.dimstyleTable, rows.dimStyle ? 2 : 1);
  p(100, "AcDbDimStyleTable");
  rowHead(p, "DIMSTYLE", ids.dimStandard, ids.dimstyleTable, "AcDbDimStyleTableRecord");
  p(2, "Standard");
  p(70, 0);
  if (rows.dimStyle) {
    rowHead(p, "DIMSTYLE", rows.dimStyle.handle, ids.dimstyleTable, "AcDbDimStyleTableRecord");
    p(2, DIM_STYLE);
    p(70, 0);
    p(140, fmt4(rows.dimStyle.sizes.text));
    p(142, fmt4(rows.dimStyle.sizes.tick));
    p(42, 0);
    p(271, 0);
  }
  p(0, "ENDTAB");
  tableHead(p, "BLOCK_RECORD", ids.blockRecordTable, rows.records.length);
  for (const { name, handle } of rows.records) {
    rowHead(p, "BLOCK_RECORD", handle, ids.blockRecordTable, "AcDbBlockTableRecord");
    p(2, name);
    if (handle === ids.modelRecord) p(340, ids.modelLayout);
    else if (handle === ids.paperRecord) p(340, ids.paperLayout);
  }
  p(0, "ENDTAB");
  p(0, "ENDSEC");
  return h.join("\n") + "\n";
}
function placeEntities(text, owner, h) {
  if (!text.includes(HANDLE) && !text.includes(OWNER)) return text;
  return text.split("\n").map((line) => line === HANDLE ? h.next() : line === OWNER ? owner : line).join("\n");
}
var blockName = (stem) => stem.toUpperCase().replaceAll(".", "P").replace(/[^A-Z0-9_-]/g, "_");
var BlockTable = class {
  defs = [];
  nameOf = /* @__PURE__ */ new Map();
  shapes = /* @__PURE__ */ new Map();
  dims = 0;
  /** The name of the block holding `body`, defining it if this is its first use. */
  named(stem, layer, body) {
    const base = blockName(stem);
    const key = `${base}
${layer}
${body}`;
    const known = this.nameOf.get(key);
    if (known !== void 0) return known;
    const shape = (this.shapes.get(base) ?? 0) + 1;
    this.shapes.set(base, shape);
    const name = shape === 1 ? base : `${base}-${shape}`;
    this.nameOf.set(key, name);
    this.defs.push({ name, layer, flags: 0, body });
    return name;
  }
  /** A new anonymous block (flag 1) for one dimension, `*D1`, `*D2`, … */
  dimension(layer, body) {
    const name = `*D${++this.dims}`;
    this.defs.push({ name, layer, flags: 1, body });
    return name;
  }
  /** The two blocks the format reserves, on the format's own layer `0` as AutoCAD writes them, then ours. */
  all() {
    const reserved = (name) => ({ name, layer: "0", flags: 0, body: "" });
    return [reserved("*Model_Space"), reserved("*Paper_Space"), ...this.defs];
  }
  get hasDimension() {
    return this.dims > 0;
  }
  /**
   * The `BLOCKS` section. Each block's base point is its origin; `records` holds each block's
   * record handle, in {@link all}'s order, which its `BLOCK`, its entities and its `ENDBLK` name
   * as their owner.
   */
  section(records, h) {
    const out = [];
    const p = pairsInto(out);
    p(0, "SECTION");
    p(2, "BLOCKS");
    this.all().forEach((d, i) => {
      const record = records[i];
      p(0, "BLOCK");
      p(5, h.next());
      p(330, record);
      p(100, "AcDbEntity");
      p(8, d.layer);
      p(100, "AcDbBlockBegin");
      p(2, d.name);
      p(70, d.flags);
      p(10, 0);
      p(20, 0);
      p(30, 0);
      p(3, d.name);
      p(1, "");
      const body = placeEntities(d.body, record, h).replace(/\n$/, "");
      if (body) out.push(body);
      p(0, "ENDBLK");
      p(5, h.next());
      p(330, record);
      p(100, "AcDbEntity");
      p(8, d.layer);
      p(100, "AcDbBlockEnd");
    });
    p(0, "ENDSEC");
    return out.join("\n") + "\n";
  }
};
function writePart(b, blocks, part, nodes) {
  const layer = layerOf(nodes[0]);
  if (part.t === "block") {
    const body2 = new DxfBuilder(b.used, { at: part.at, turn: part.turn }, b.hatchGap);
    for (const node of nodes) emit(body2, node);
    b.insert(layer, blocks.named(part.name, layer, body2.toString()), part.at, part.turn);
    return;
  }
  const body = new DxfBuilder(b.used, void 0, b.hatchGap);
  for (const node of nodes) emit(body, node);
  const number = nodes.find((n) => n.prim.t === "text")?.prim;
  const textAt = number?.t === "text" ? number.at : part.line;
  const fractional = part.text === void 0 && number?.t === "text" && !/^\d+$/.test(number.value);
  const said = fractional ? { ...part, text: number.value } : part;
  b.dimension(layer, blocks.dimension(layer, body.toString()), said, textAt, DIM_STYLE);
}
function pathLoop(b, layer, lp, lt) {
  let from = lp.start;
  for (const e of lp.edges) {
    if (e.t === "line") b.line(layer, from, e.to, lt);
    else {
      const [a0, a1] = minorArcDegrees(e.center, from, e.to);
      b.arc(layer, e.center, e.r, a0, a1, lt);
    }
    from = e.to;
  }
}
function wallRefiling(scene) {
  const out = /* @__PURE__ */ new Map();
  if (!scene.walls || scene.walls.length === 0) return out;
  if (!scene.nodes.some((n) => n.layerName === void 0 && (n.layer === "wallFill" || n.layer === "wallFace"))) {
    return out;
  }
  const standing = scene.walls.filter((w) => w.status !== "demolish");
  const demolished = scene.walls.filter((w) => w.status === "demolish");
  const classes = standing.some((w) => w.status === "new") ? [...WALL_CLASS_LAYERS, NEW_WALL_LAYER.name] : WALL_CLASS_LAYERS;
  refileSplit(scene, out, classifyWallSet(standing, standingLayerOf, classes), void 0);
  if (demolished.length > 0) {
    refileSplit(
      scene,
      out,
      classifyWallSet(demolished, () => DEMO_WALL_LAYER.name, [DEMO_WALL_LAYER.name]),
      "dashed"
    );
  }
  return out;
}
function refileSplit(scene, out, split, outlineLineType) {
  if (!split) return;
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const outline = split.outline === null ? null : JSON.stringify(split.outline);
  for (const node of scene.nodes) {
    if (node.layerName !== void 0 || out.has(node)) continue;
    const prim = node.prim;
    const lt = dxfLineType(node.lineType);
    if (node.layer === "wallFill" && prim.t === "hatch") {
      const fill = split.fills.find(
        (f) => f.hatch.material === prim.material && f.hatch.scale === prim.scale && f.hatch.angle === prim.angle && same(f.region, prim.region)
      );
      if (!fill) continue;
      const materials = fill.materials;
      out.set(node, (b) => {
        if (materials) {
          for (const m of materials) {
            const plain = m.hatch.material === DEFAULT_MATERIAL || isSolidFill(m.hatch.material);
            for (const c of m.byClass) {
              if (c.region.length === 0) continue;
              b.hatch(c.cls, c.region, plain ? NEW_WORK_FILL : m.hatch);
            }
          }
          return;
        }
        for (const c of fill.byClass) {
          if (c.region.length > 0) b.hatch(c.cls, c.region, prim);
        }
      });
    } else if (
      // A demolished set's dashed outline is drawn on the `wallFill` pass (`toScene`, B3b).
      (node.layer === "wallFace" || node.layer === "wallFill") && prim.t !== "hatch" && node.lineType === outlineLineType && outline !== null && JSON.stringify(prim) === outline
    ) {
      out.set(node, (b) => {
        for (const f of split.faces) for (const run of f.runs) pathLoop(b, f.cls, run, lt);
      });
    }
  }
}
function emit(b, node) {
  const layer = layerOf(node);
  const lt = dxfLineType(node.lineType);
  const prim = node.prim;
  switch (prim.t) {
    case "polygon":
      b.loop(layer, prim.pts, lt);
      break;
    case "line":
      b.line(layer, prim.a, prim.b, lt);
      break;
    case "region":
      for (const lp of prim.loops) b.loop(layer, lp, lt);
      break;
    // A `path` loop becomes the same entities a CAD user would draw by hand: a LINE per
    // straight edge and a native ARC per curved one. Never a faceted POLYLINE — the whole
    // reason the primitive carries arcs is that a curved wall face must stay a real curve
    // in the file a draughtsman opens.
    case "path":
      for (const lp of prim.loops) pathLoop(b, layer, lp, lt);
      break;
    case "hatch":
      b.hatch(layer, prim.region, prim);
      break;
    case "arc": {
      const [a0, a1] = minorArcDegrees(prim.center, prim.start, prim.end);
      b.arc(layer, prim.center, prim.r, a0, a1, lt);
      break;
    }
    case "circle":
      b.circle(layer, prim.center, prim.r, lt);
      break;
    case "text":
      for (const line of textLines(prim)) b.text(layer, line.at, prim.size, line.value, prim, lt);
      break;
  }
}
function toDxf(scene) {
  const b = new DxfBuilder(/* @__PURE__ */ new Set(), void 0, scene.sizes.hatchGap);
  const refiled = wallRefiling(scene);
  const blocks = new BlockTable();
  const partAt = new Map((scene.parts ?? []).map((p) => [p.from, p]));
  b.pair(0, "SECTION");
  b.pair(2, "ENTITIES");
  for (let i = 0; i < scene.nodes.length; i++) {
    const part = partAt.get(i);
    if (part) {
      writePart(b, blocks, part, scene.nodes.slice(part.from, part.to));
      i = part.to - 1;
      continue;
    }
    const node = scene.nodes[i];
    const write = refiled.get(node);
    if (write) write(b);
    else emit(b, node);
  }
  b.pair(0, "ENDSEC");
  const h = new Handles();
  const ids = fixedHandles(h);
  const ltypes = LTYPES.map(() => h.next());
  const records = blocks.all().map(({ name }, i) => ({ name, handle: i === 0 ? ids.modelRecord : i === 1 ? ids.paperRecord : h.next() }));
  const blockSection = blocks.section(
    records.map((r) => r.handle),
    h
  );
  const entities = placeEntities(b.toString(), ids.modelRecord, h);
  const dimSizes = blocks.hasDimension ? { text: scene.sizes.dimFont * CAP_HEIGHT, tick: scene.sizes.refDim * DIM_TICK } : void 0;
  const dimStyle = dimSizes ? { sizes: dimSizes, handle: h.next() } : void 0;
  const layers = layerRows(b.used).map((layer) => ({ layer, handle: h.next() }));
  const tables = tablesSection(ids, { layers, ltypes, records, ...dimStyle ? { dimStyle } : {} });
  const objects = objectsSection(ids);
  return headerSection(h.seed, dimSizes) + classesSection() + tables + blockSection + entities + objects + "0\nEOF\n";
}

// src/fix-apply.ts
var OVERLAP_REASON = "overlaps an earlier fix";
var Data = class {
  original;
  parts;
  constructor(source) {
    this.original = source;
    this.parts = [{ start: 0, end: source.length, state: "initial", text: source }];
  }
  /** Render the current content by concatenating the parts in order. */
  render() {
    if (this.original.length === 0) return "";
    let out = "";
    for (const p of this.parts) out += p.text;
    return out;
  }
  /**
   * Replace the original-source range `[start, end)` with `newText`
   * (an insertion when `start === end`). Throws on an invalid range or on
   * touching bytes an earlier edit already changed — except replacing the exact
   * same range with the exact same text, which is an idempotent no-op success.
   */
  replaceRange(start, end, newText) {
    if (start > end) throw new Error(`invalid range ${start}..${end}: start is past end`);
    if (end > this.original.length)
      throw new Error(`invalid range ${start}..${end}: source is only ${this.original.length} long`);
    const insertOnly = start === end;
    const idx = this.parts.findIndex((p) => p.state !== "inserted" && p.start <= start && p.end >= end);
    if (idx < 0) throw new Error(OVERLAP_REASON);
    const part = this.parts[idx];
    if (part.start === start && part.end === end && part.state === "replaced" && part.text === newText) return;
    if (part.state !== "initial") throw new Error(OVERLAP_REASON);
    const replacement = [];
    if (start > part.start)
      replacement.push({
        start: part.start,
        end: start,
        state: "initial",
        text: this.original.slice(part.start, start)
      });
    replacement.push({ start, end, state: insertOnly ? "inserted" : "replaced", text: newText });
    if (end < part.end)
      replacement.push({ start: end, end: part.end, state: "initial", text: this.original.slice(end, part.end) });
    this.parts = [...this.parts.slice(0, idx), ...replacement, ...this.parts.slice(idx + 1)];
  }
};
var firstEditStart = (s) => s.edits.reduce((min, e) => Math.min(min, e.span.start), Number.POSITIVE_INFINITY);
var APPLY_RANK = {
  "machine-applicable": 0,
  "maybe-incorrect": 1,
  "has-placeholders": Number.POSITIVE_INFINITY,
  unspecified: Number.POSITIVE_INFINITY
};
var editMagnitude = (s) => s.edits.reduce((sum, e) => sum + (e.span.end - e.span.start) + e.newText.length, 0);
function rankFixes(fixes) {
  return fixes.map((fix, index) => ({ fix, index })).sort(
    (a, b) => APPLY_RANK[a.fix.applicability] - APPLY_RANK[b.fix.applicability] || editMagnitude(a.fix) - editMagnitude(b.fix) || firstEditStart(a.fix) - firstEditStart(b.fix) || a.index - b.index
  ).map(({ fix }) => fix);
}
function applyFixes(source, suggestions, opts = {}) {
  const threshold = opts.maxApplicability === "maybe-incorrect" ? 1 : 0;
  const admissible = suggestions.map((suggestion, index) => ({ suggestion, index })).filter(({ suggestion }) => APPLY_RANK[suggestion.applicability] <= threshold);
  admissible.sort((a, b) => firstEditStart(a.suggestion) - firstEditStart(b.suggestion) || a.index - b.index);
  const applied = [];
  const skipped = [];
  for (const { suggestion } of admissible) {
    if (suggestion.file !== void 0) {
      skipped.push({ suggestion, reason: `fix belongs to imported module "${suggestion.file}" \u2014 edit that file` });
      continue;
    }
    const trial = cloneWithReplay(source, applied);
    let ok = true;
    let reason = OVERLAP_REASON;
    for (const edit of orderedEdits(suggestion.edits)) {
      try {
        trial.replaceRange(edit.span.start, edit.span.end, edit.newText);
      } catch (e) {
        ok = false;
        reason = e instanceof Error ? e.message : String(e);
        break;
      }
    }
    if (ok) applied.push(suggestion);
    else skipped.push({ suggestion, reason });
  }
  return { output: cloneWithReplay(source, applied).render(), applied, skipped };
}
function orderedEdits(edits) {
  return [...edits].sort((a, b) => a.span.start - b.span.start || a.span.end - b.span.end);
}
function cloneWithReplay(source, committed) {
  const d = new Data(source);
  for (const s of committed)
    for (const edit of orderedEdits(s.edits)) d.replaceRange(edit.span.start, edit.span.end, edit.newText);
  return d;
}

// src/format.ts
var PRINT_WIDTH = 80;
var quote = (s) => `"${escapeStr(s)}"`;
var quoteValue = (v) => typeof v === "string" ? quote(v) : JSON.stringify(v);
function formatChecked(source) {
  const { plan, diagnostics } = parse(source);
  if (!plan || diagnostics.some((d) => d.severity === "error"))
    return { formatted: source, parsed: false, diagnostics: [...diagnostics] };
  return { formatted: withLosslessLiterals(() => formatPlan(plan, source)), parsed: true, diagnostics: [] };
}
function format(source) {
  return formatChecked(source).formatted;
}
var BLOCK_KINDS = /* @__PURE__ */ new Set(["for", "if", "while", "level", "zone"]);
var holdsComments = (s) => BLOCK_KINDS.has(s.kind) || s.kind === "stair" && s.pieces !== void 0;
function blockDoc(stmts, span, comments, source) {
  const slots = stmts.map((s) => ({
    start: s.span.start,
    end: s.span.end,
    block: holdsComments(s),
    doc: statementDoc(s, comments, source)
  }));
  return slotsDoc(slots, span, comments, source);
}
function slotsDoc(slots, span, comments, source) {
  const inner = comments.filter((c) => c.span.start > span.start && c.span.start < span.end);
  const lines = weaveSlots(slots, inner, source);
  if (lines.length === 0) return "{ }";
  return concat(["{", indent(concat([hardline, join(hardline, lines)])), hardline, "}"]);
}
function stairDoc(s, comments, source) {
  const slots = s.pieces.map((p) => ({ start: p.span.start, end: p.span.end, block: false, doc: stairPieceStr(p) }));
  return concat([stairHeadStr(s), " ", slotsDoc(slots, s.span, comments, source)]);
}
function statementDoc(s, comments, source) {
  switch (s.kind) {
    case "for":
      return concat([`for ${s.varName} in ${exprToSource(s.iter)} `, blockDoc(s.body, s.span, comments, source)]);
    case "while":
      return concat([`while ${exprToSource(s.cond)} `, blockDoc(s.body, s.span, comments, source)]);
    case "if": {
      const parts = [`if ${exprToSource(s.cond)} `, blockDoc(s.then, s.span, comments, source)];
      if (s.else) parts.push(" else ", blockDoc(s.else, s.span, comments, source));
      return concat(parts);
    }
    case "level":
      return concat([
        `level ${numLiteral(s.level)}${s.name !== void 0 ? ` ${quote(s.name)}` : ""}${s.height !== void 0 ? ` height ${exprToSource(s.height)}` : ""}${s.slab !== void 0 ? ` slab ${exprToSource(s.slab)}` : ""}${s.clear !== void 0 ? ` clear ${exprToSource(s.clear)}` : ""} `,
        blockDoc(s.body, s.span, comments, source)
      ]);
    case "zone":
      return concat([
        `zone ${s.id}${s.label !== void 0 ? ` ${quote(s.label)}` : ""} `,
        blockDoc(s.body, s.span, comments, source)
      ]);
    case "error":
      return s.span ? source.slice(s.span.start, s.span.end) : "";
    case "stair":
      if (s.pieces) return stairDoc(s, comments, source);
      return statementText(s);
    default:
      return statementText(s);
  }
}
function importDoc(imp) {
  if (imp.wholeAs !== void 0) return `import ${quote(imp.spec)} as ${imp.wholeAs}`;
  const items = imp.star ? "*" : imp.items.map((it) => it.alias ? `${it.name} as ${it.alias}` : it.name).join(", ");
  return `import ${quote(imp.spec)}: ${items}`;
}
function componentDoc(def, comments, source) {
  return concat([`component ${def.name}(${def.params.join(", ")}) `, blockDoc(def.body, def.span, comments, source)]);
}
function titleDoc(title) {
  const fields = [];
  for (const word of TITLE_FIELDS) {
    const v = title[TITLE_FIELD_KEY[word]];
    if (v === void 0) continue;
    fields.push(`${word} ${quote(v)}`);
  }
  if (fields.length === 0) return "title { }";
  return concat(["title {", indent(concat([hardline, join(hardline, fields)])), hardline, "}"]);
}
function sheetTextDoc(block, comments, source) {
  const { start, end } = block.span;
  const slots = block.entries.map(
    (e) => ({ start: e.span.start, end: e.span.end, block: false, doc: `${e.key} ${quote(e.value)}` })
  );
  const inside = comments.filter((c) => c.span.start > start && c.span.start < end);
  const lines = weaveSlots(slots, inside, source);
  return concat(["sheet text {", indent(concat([hardline, join(hardline, lines)])), hardline, "}"]);
}
function axesDoc(axes) {
  const rows = [];
  if (axes.x.length) rows.push(`x at ${axes.x.map(exprToSource).join(", ")}`);
  if (axes.y.length) rows.push(`y at ${axes.y.map(exprToSource).join(", ")}`);
  if (rows.length === 0) return "axes { }";
  return concat(["axes {", indent(concat([hardline, join(hardline, rows)])), hardline, "}"]);
}
function siteDoc(site) {
  const rows = "street" in site ? [`street ${site.street}`, `hemisphere ${site.hemisphere}`] : site.hemisphere !== void 0 ? [`hemisphere ${site.hemisphere}`] : [];
  if (site.boundary) rows.push(`boundary ${site.boundary.map(ptStr).join(" ")}`);
  if (site.ground !== void 0) rows.push(`ground ${numLiteral(site.ground)}`);
  return concat(["site {", indent(concat([hardline, join(hardline, rows)])), hardline, "}"]);
}
function themeDoc(plan) {
  if (plan.themeFrom !== void 0) return `theme from ${quote(plan.themeFrom)}`;
  const entries = Object.entries(plan.theme ?? {});
  const base = plan.themeBase ? ` ${plan.themeBase}` : "";
  if (entries.length === 0) return base ? `theme${base}` : void 0;
  const lines = entries.map(([k, v]) => `${k}: ${isNumericThemeKey(k) ? numLiteral(v) : quoteValue(v)}`);
  return concat([`theme${base} {`, indent(concat([hardline, join(hardline, lines)])), hardline, "}"]);
}
function styleDoc(kind, st) {
  const lines = Object.entries(st).map(([k, v]) => {
    const friendly = styleKeyFor(kind, k) ?? k;
    return `${friendly}: ${isNumericThemeKey(k) ? numLiteral(v) : quoteValue(v)}`;
  });
  return concat([`style ${kind} {`, indent(concat([hardline, join(hardline, lines)])), hardline, "}"]);
}
var sameLine = (a, b, src) => !src.slice(Math.min(a, b), Math.max(a, b)).includes("\n");
var gapHasBlank = (a, b, src) => b > a && /\r?\n[ \t]*\r?\n/.test(src.slice(a, b));
function weaveSlots(slots, comments, source) {
  const leading = /* @__PURE__ */ new Map();
  const trailing = /* @__PURE__ */ new Map();
  const footer = [];
  const add = (m, i, c) => {
    (m.get(i) ?? m.set(i, []).get(i)).push(c);
  };
  for (const c of comments) {
    if (slots.some((s) => s.block && c.span.start > s.start && c.span.start < s.end)) continue;
    let prev = -1;
    for (let i = 0; i < slots.length; i++) {
      if (slots[i].end <= c.span.start) prev = i;
      else break;
    }
    if (prev >= 0 && sameLine(slots[prev].end, c.span.start, source)) add(trailing, prev, c);
    else {
      const next = slots.findIndex((s) => s.start > c.span.start);
      if (next >= 0) add(leading, next, c);
      else footer.push(c);
    }
  }
  const lines = [];
  slots.forEach((s, i) => {
    const lead = leading.get(i) ?? [];
    const leadStart = lead.length ? lead[0].span.start : s.start;
    if (i > 0 && gapHasBlank(slots[i - 1].end, leadStart, source)) lines.push("");
    for (const c of lead) lines.push(c.text);
    const tr = trailing.get(i) ?? [];
    lines.push(tr.length ? concat([s.doc, "  ", tr.map((t) => t.text).join("  ")]) : s.doc);
  });
  if (footer.length) {
    if (slots.length && gapHasBlank(slots[slots.length - 1].end, footer[0].span.start, source)) lines.push("");
    for (const c of footer) lines.push(c.text);
  }
  return lines;
}
function northStr(n) {
  return typeof n === "object" ? numLiteral(n.deg) : n;
}
function formatPlan(plan, source) {
  const comments = plan.comments ?? [];
  const settings = ["units mm"];
  if (plan.grid !== 0) settings.push(`grid ${numLiteral(plan.grid)}`);
  if (plan.paper) settings.push(`paper ${plan.paper.size} ${plan.paper.orientation}`);
  const hide = plan.hide;
  const hidden = (mark) => hide?.[mark] ? " hidden" : "";
  if (plan.scale) settings.push(`scale ${plan.scale}${hidden("scale")}`);
  else if (hide?.scale) settings.push("scale hidden");
  if (plan.height !== void 0)
    settings.push(`height ${exprToSource(plan.height)}${plan.clear !== void 0 ? ` clear ${exprToSource(plan.clear)}` : ""}`);
  if (plan.datum) settings.push(`datum level ${numLiteral(plan.datum.level)}`);
  settings.push(`north ${northStr(plan.north)}${hidden("north")}`);
  const site = siteBlock(plan);
  if (site) settings.push(siteDoc(site));
  if (plan.autoDims) settings.push(`dims auto ${plan.autoDims}`);
  if (plan.schedule) settings.push(`schedule ${plan.schedule}${plan.scheduleNet ? " net" : ""}`);
  if (plan.openingSchedule) settings.push("schedule openings");
  if (plan.legend) settings.push(plan.legendAll ? "legend all" : "legend");
  if (hide?.title) settings.push("title hidden");
  for (const n of plan.notes ?? []) settings.push(`notes ${quote(n)}`);
  if (plan.accTitle !== void 0) settings.push(`accTitle ${quote(plan.accTitle)}`);
  if (plan.accDescr !== void 0) settings.push(`accDescr ${quote(plan.accDescr)}`);
  const sections = [];
  const theme = themeDoc(plan);
  if (theme) sections.push(theme);
  for (const [kind, st] of Object.entries(plan.styles ?? {}))
    sections.push(styleDoc(kind, st));
  const slots = [];
  for (const imp of plan.imports)
    slots.push({ start: imp.span.start, end: imp.span.end, block: false, doc: importDoc(imp) });
  for (const def of plan.components.values())
    slots.push({ start: def.span.start, end: def.span.end, block: true, doc: componentDoc(def, comments, source) });
  for (const s of plan.body)
    slots.push({
      start: s.span.start,
      end: s.span.end,
      block: holdsComments(s),
      doc: statementDoc(s, comments, source)
    });
  if (plan.title?.span)
    slots.push({ start: plan.title.span.start, end: plan.title.span.end, block: true, doc: titleDoc(plan.title) });
  if (plan.axes?.span)
    slots.push({ start: plan.axes.span.start, end: plan.axes.span.end, block: true, doc: axesDoc(plan.axes) });
  if (plan.sheetText) {
    const { start, end } = plan.sheetText.span;
    slots.push({ start, end, block: true, doc: sheetTextDoc(plan.sheetText, comments, source) });
  }
  slots.sort((a, b) => a.start - b.start);
  const bodyStart = plan.bodyStart ?? 0;
  const bodyComments = comments.filter((c) => c.span.start >= bodyStart);
  const itemLines = weaveSlots(slots, bodyComments, source);
  const bodyParts = [...settings];
  for (const sd of sections) {
    bodyParts.push("");
    bodyParts.push(sd);
  }
  if (itemLines.length) {
    bodyParts.push("");
    bodyParts.push(...itemLines);
  }
  const head = [];
  for (const c of comments.filter((c2) => c2.span.start < bodyStart)) {
    head.push(c.text);
    head.push(hardline);
  }
  head.push(`plan ${quote(plan.name)} {`);
  head.push(indent(concat([hardline, join(hardline, bodyParts)])));
  head.push(hardline, "}", hardline);
  return printDoc(concat(head), PRINT_WIDTH);
}

// src/repair.ts
var SLACK_MM = 30;
var MAX_SNAP_MM = 1200;
var MAX_WALK_DEPTH = 64;
function litNum(e) {
  if (!e) return null;
  if (e.t === "num") return e.value;
  if (e.t === "unary" && e.op === "-" && e.e.t === "num") return -e.e.value;
  if (e.t === "unary" && e.op === "+" && e.e.t === "num") return e.e.value;
  return null;
}
var numExpr = (value) => ({ t: "num", value });
var printed = (v) => Number(fmt3(v));
var snapOut = (v, dir, grid) => grid > 0 ? (dir > 0 ? Math.ceil(v / grid) : Math.floor(v / grid)) * grid : v;
function hitsWall(fr, walls) {
  for (const w of walls)
    for (const s of segmentsOfWall(w)) {
      const hit = wallIntrusion(fr, s);
      if (hit && hit.depth > SLACK_MM) return true;
    }
  return false;
}
function computeWallPush(fr, walls, grid) {
  let best = null;
  let ambiguous = false;
  let angled = null;
  const cx = fr.x + fr.w / 2;
  const cy = fr.y + fr.h / 2;
  for (const w of walls) {
    for (const s of segmentsOfWall(w)) {
      const hit = wallIntrusion(fr, s);
      if (!hit || hit.depth <= SLACK_MM) continue;
      const h2 = s.thickness / 2;
      if (hit.axis === null) {
        if (angled === null) angled = { id: w.id, curved: s.arc !== void 0 };
        continue;
      }
      if (hit.axis === "y") {
        if (cy === hit.center) {
          ambiguous = true;
          continue;
        }
        const newY = cy > hit.center ? snapOut(hit.center + h2, 1, grid) : snapOut(hit.center - h2 - fr.h, -1, grid);
        if (!best || hit.depth > best.depth) best = { depth: hit.depth, dx: 0, dy: newY - fr.y, wallId: w.id };
      } else {
        if (cx === hit.center) {
          ambiguous = true;
          continue;
        }
        const newX = cx > hit.center ? snapOut(hit.center + h2, 1, grid) : snapOut(hit.center - h2 - fr.w, -1, grid);
        if (!best || hit.depth > best.depth) best = { depth: hit.depth, dx: newX - fr.x, dy: 0, wallId: w.id };
      }
    }
  }
  if (best) return { dx: best.dx, dy: best.dy, wallId: best.wallId };
  if (angled !== null) return { angled: angled.id, curved: angled.curved };
  return ambiguous ? "ambiguous" : null;
}
function computeDoorwayPush(fr, landings, walls, grid) {
  let best = null;
  let tie = false;
  for (const L of landings) {
    const { ox, oy } = rectOverlapAmounts(fr, L);
    if (ox <= 1 || oy <= 1) continue;
    const exits = [
      { shift: fr.x + fr.w - L.x, x: snapOut(fr.x - (fr.x + fr.w - L.x), -1, grid), y: fr.y },
      // left
      { shift: L.x + L.w - fr.x, x: snapOut(fr.x + (L.x + L.w - fr.x), 1, grid), y: fr.y },
      // right
      { shift: fr.y + fr.h - L.y, x: fr.x, y: snapOut(fr.y - (fr.y + fr.h - L.y), -1, grid) },
      // up
      { shift: L.y + L.h - fr.y, x: fr.x, y: snapOut(fr.y + (L.y + L.h - fr.y), 1, grid) }
      // down
    ];
    for (const e of exits) {
      if (e.shift <= 0) continue;
      const clean = !hitsWall({ x: e.x, y: e.y, w: fr.w, h: fr.h }, walls);
      const cand = { shift: e.shift, clean, dx: e.x - fr.x, dy: e.y - fr.y };
      const better = cand.clean && !(best?.clean ?? false) || best !== null && cand.clean === best.clean && cand.shift < best.shift - 1e-6;
      const equal = best !== null && cand.clean === best.clean && Math.abs(cand.shift - best.shift) <= 1e-6;
      if (!best || better) {
        best = cand;
        tie = false;
      } else if (equal && (cand.dx !== best.dx || cand.dy !== best.dy)) tie = true;
    }
  }
  if (!best) return null;
  if (tie) return "ambiguous";
  return { dx: best.dx, dy: best.dy };
}
function computeZonesPush(fr, zones, walls, grid) {
  const on = (r) => zones.find((z) => rectsOverlap(r, z));
  if (on(fr) === void 0) return null;
  const dirs = [
    { ux: -1, uy: 0, need: (z) => fr.x + fr.w - z.x },
    { ux: 1, uy: 0, need: (z) => z.x + z.w - fr.x },
    { ux: 0, uy: -1, need: (z) => fr.y + fr.h - z.y },
    { ux: 0, uy: 1, need: (z) => z.y + z.h - fr.y }
  ];
  let best = null;
  let tie = false;
  for (const d of dirs) {
    let at = { x: fr.x, y: fr.y };
    let shift = 0;
    for (let k = 0; k <= zones.length; k++) {
      const hit = on({ x: at.x, y: at.y, w: fr.w, h: fr.h });
      if (hit === void 0) break;
      const need = d.need(hit);
      if (need <= shift) {
        shift = -1;
        break;
      }
      shift = need;
      at = {
        x: d.ux === 0 ? fr.x : snapOut(fr.x + d.ux * need, d.ux, grid),
        y: d.uy === 0 ? fr.y : snapOut(fr.y + d.uy * need, d.uy, grid)
      };
    }
    if (shift <= 0 || on({ x: at.x, y: at.y, w: fr.w, h: fr.h }) !== void 0) continue;
    if (hitsWall({ x: at.x, y: at.y, w: fr.w, h: fr.h }, walls)) continue;
    const cand = { shift: Math.abs(at.x - fr.x) + Math.abs(at.y - fr.y), dx: at.x - fr.x, dy: at.y - fr.y };
    if (!best || cand.shift < best.shift - 1e-6) {
      best = cand;
      tie = false;
    } else if (Math.abs(cand.shift - best.shift) <= 1e-6 && (cand.dx !== best.dx || cand.dy !== best.dy)) tie = true;
  }
  if (!best) return "blocked";
  if (tie) return "ambiguous";
  return { dx: best.dx, dy: best.dy };
}
function compareIds(a, b) {
  const runs = (s) => s.match(/\d+|\D+/g) ?? [];
  const ra = runs(a);
  const rb = runs(b);
  for (let i = 0; i < Math.min(ra.length, rb.length); i++) {
    const x = ra[i];
    const y = rb[i];
    if (x === y) continue;
    const dx = /^\d/.test(x);
    const dy = /^\d/.test(y);
    if (dx && dy) {
      const vx = x.replace(/^0+(?=\d)/, "");
      const vy = y.replace(/^0+(?=\d)/, "");
      if (vx.length !== vy.length) return vx.length - vy.length;
      if (vx !== vy) return vx < vy ? -1 : 1;
      return x.length - y.length;
    }
    return x < y ? -1 : 1;
  }
  return ra.length - rb.length;
}
function wallChoiceOrder(shapeFits, isFree) {
  return (a, b) => {
    const fa = shapeFits(a.edge) ? 0 : 1;
    const fb = shapeFits(b.edge) ? 0 : 1;
    if (fa !== fb) return fa - fb;
    const ga = isFree(a) ? 0 : 1;
    const gb = isFree(b) ? 0 : 1;
    if (ga !== gb) return ga - gb;
    const byId = compareIds(a.wallId, b.wallId);
    if (byId !== 0) return byId;
    if (a.index !== b.index) return a.index - b.index;
    return RECT_EDGES.indexOf(a.edge) - RECT_EDGES.indexOf(b.edge);
  };
}
function chooseWall(near, shapeFits, isFree, walls, sameMove) {
  const sorted = [...near].sort(wallChoiceOrder(shapeFits, isFree));
  const pick = sorted[0];
  const next = sorted.find((c) => !sameMove(c, pick));
  const w = walls.find((x) => x.id === pick.wallId);
  const name = w ? wallPhraseOf(w) : `wall "${pick.wallId}"`;
  const words = next === void 0 ? `took ${name}` : shapeFits(pick.edge) !== shapeFits(next.edge) ? `took ${name}, the only one it can back onto by its size` : isFree(pick) !== isFree(next) ? `took ${name}, the one whose side of the room is free` : pick.wallId !== next.wallId ? `took ${name}, by the smallest wall id` : pick.index !== next.index ? `took the run of ${name} written first in its points` : `took the one on its ${pick.edge} side, by edge order (top, bottom, left, right)`;
  return { pick, words };
}
function computeFloatingSnap(fr, walls, grid, category, isFreeAt = () => true) {
  const cands = [];
  const cx = fr.x + fr.w / 2;
  const cy = fr.y + fr.h / 2;
  for (const w of walls)
    for (const s of segmentsOfWall(w)) {
      const horiz = s.a.y === s.b.y;
      const vert = s.a.x === s.b.x;
      if (horiz === vert) continue;
      const h2 = s.thickness / 2;
      let dist, dx, dy, edge;
      if (horiz) {
        const segLo = Math.min(s.a.x, s.b.x), segHi = Math.max(s.a.x, s.b.x);
        if (Math.min(fr.x + fr.w, segHi) - Math.max(fr.x, segLo) <= 0) continue;
        dy = cy >= s.a.y ? s.a.y + h2 - fr.y : s.a.y - h2 - fr.h - fr.y;
        edge = cy >= s.a.y ? "top" : "bottom";
        dx = 0;
        dist = Math.abs(dy);
      } else {
        const segLo = Math.min(s.a.y, s.b.y), segHi = Math.max(s.a.y, s.b.y);
        if (Math.min(fr.y + fr.h, segHi) - Math.max(fr.y, segLo) <= 0) continue;
        dx = cx >= s.a.x ? s.a.x + h2 - fr.x : s.a.x - h2 - fr.w - fr.x;
        edge = cx >= s.a.x ? "left" : "right";
        dy = 0;
        dist = Math.abs(dx);
      }
      cands.push({ dist, dx, dy, wallId: w.id, index: s.index, edge });
    }
  if (cands.length === 0) return null;
  let min = cands[0].dist;
  for (const c of cands) if (c.dist < min) min = c.dist;
  if (min <= 1) return null;
  if (min > MAX_SNAP_MM) return "too-far";
  void grid;
  const near = cands.filter((c) => Math.abs(c.dist - min) <= 1e-6);
  const first = near[0];
  if (near.every((c) => c.dx === first.dx && c.dy === first.dy)) return { dx: first.dx, dy: first.dy };
  const shape = backCandidateEdges({ w: fr.w, h: fr.h }, defaultFootprint(category));
  const free = new Set(near.filter((c) => isFreeAt({ x: fr.x + c.dx, y: fr.y + c.dy, w: fr.w, h: fr.h })));
  const { pick, words } = chooseWall(
    near,
    (e) => shape.includes(e),
    (c) => free.has(c),
    walls,
    (a, b) => a.dx === b.dx && a.dy === b.dy
  );
  const edges = RECT_EDGES.filter((e) => near.some((c) => c.edge === e));
  return { dx: pick.dx, dy: pick.dy, tie: { edges, words } };
}
function computeSwingPush(fr, swings, walls, grid) {
  const clr = DEFAULT_RULESET.swingClearanceMm;
  const hit = swings.filter((s) => sectorIntersectsRect(s, fr, clr));
  if (hit.length === 0 || grid <= 0) return null;
  const maxR = Math.max(...hit.map((s) => s.radius));
  const bound = 2 * maxR + Math.max(fr.w, fr.h) + 4 * grid;
  let best = null;
  let tie = false;
  for (const [ux, uy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1]
  ]) {
    for (let k = grid; k <= bound; k += grid) {
      const cand = { x: fr.x + ux * k, y: fr.y + uy * k, w: fr.w, h: fr.h };
      if (hit.some((s) => sectorIntersectsRect(s, cand, clr))) continue;
      const c = { shift: k, clean: !hitsWall(cand, walls), dx: ux * k, dy: uy * k };
      const better = c.clean && !(best?.clean ?? false) || best !== null && c.clean === best.clean && c.shift < best.shift - 1e-6;
      const equal = best !== null && c.clean === best.clean && Math.abs(c.shift - best.shift) <= 1e-6;
      if (!best || better) {
        best = c;
        tie = false;
      } else if (equal && (c.dx !== best.dx || c.dy !== best.dy)) tie = true;
      break;
    }
  }
  if (!best) return null;
  if (tie) return "ambiguous";
  return { dx: best.dx, dy: best.dy };
}
function computeWrongRoomPush(fr, room, grid) {
  if (rectInRoomBox(fr, room)) return null;
  const fitX = fr.w <= room.w ? Math.min(Math.max(fr.x, room.x), room.x + room.w - fr.w) : room.x + (room.w - fr.w) / 2;
  const fitY = fr.h <= room.h ? Math.min(Math.max(fr.y, room.y), room.y + room.h - fr.h) : room.y + (room.h - fr.h) / 2;
  const snap = (v, lo, hi) => {
    if (grid <= 0) return v;
    const r = Math.round(v / grid) * grid;
    return Math.min(Math.max(r, lo), hi);
  };
  const newX = snap(fitX, room.x, room.x + Math.max(0, room.w - fr.w));
  const newY = snap(fitY, room.y, room.y + Math.max(0, room.h - fr.h));
  if (newX === fr.x && newY === fr.y) return null;
  return { dx: newX - fr.x, dy: newY - fr.y };
}
function computeOverlapPush(fr, others, grid) {
  let worst = null;
  for (const other of others) {
    const { ox: ox2, oy: oy2 } = rectOverlapAmounts(fr, other.rect);
    if (ox2 <= 1 || oy2 <= 1) continue;
    const area = ox2 * oy2;
    if (!worst || area > worst.area) worst = { id: other.id, o: other.rect, ox: ox2, oy: oy2, area };
  }
  if (!worst) return null;
  const { id, o, ox, oy } = worst;
  const cxF = fr.x + fr.w / 2, cyF = fr.y + fr.h / 2;
  const cxO = o.x + o.w / 2, cyO = o.y + o.h / 2;
  const useX = ox < oy || ox === oy && cxF !== cxO;
  if (useX) {
    if (cxF === cxO) return { ambiguous: true, hitId: id };
    const newX = cxF > cxO ? snapOut(fr.x + ox, 1, grid) : snapOut(fr.x - ox, -1, grid);
    return { dx: newX - fr.x, dy: 0, hitId: id };
  }
  if (cyF === cyO) return { ambiguous: true, hitId: id };
  const newY = cyF > cyO ? snapOut(fr.y + oy, 1, grid) : snapOut(fr.y - oy, -1, grid);
  return { dx: 0, dy: newY - fr.y, hitId: id };
}
function nextFix(fr, ctx) {
  const wall = computeWallPush(fr, ctx.walls, ctx.grid);
  if (wall === "ambiguous")
    return { ambiguous: "is centred on a wall \u2014 move it onto one side, then re-run", problem: "straddles a wall" };
  if (wall && "angled" in wall)
    return {
      ambiguous: wall.curved ? `penetrates the curved wall "${wall.angled}" \u2014 clearing it is a move along that wall's radius, which is neither plan axis; move it by hand` : `penetrates the angled wall "${wall.angled}" \u2014 clearing it is a move along that wall's normal, which is neither plan axis; move it by hand`,
      problem: `penetrates wall "${wall.angled}"`
    };
  if (wall)
    return {
      dx: wall.dx,
      dy: wall.dy,
      reason: `pushed clear of ${wallRef(ctx.walls, wall)}`,
      problem: `penetrates ${wallRef(ctx.walls, wall)}`
    };
  if (ctx.room) {
    const wr = computeWrongRoomPush(fr, ctx.room, ctx.grid);
    if (wr)
      return {
        dx: wr.dx,
        dy: wr.dy,
        reason: "moved into its declared room",
        problem: "sits outside its declared room"
      };
    if (!rectInRoomBox(fr, ctx.room))
      return {
        ambiguous: "is too big for its declared room \u2014 resize it, or correct the `in <roomId>`",
        problem: "sits outside its declared room"
      };
  }
  const over = computeOverlapPush(fr, ctx.earlier, ctx.grid);
  if (over && "ambiguous" in over)
    return {
      ambiguous: `sits exactly on "${over.hitId}" \u2014 separate them manually`,
      problem: `overlaps "${over.hitId}"`
    };
  if (over)
    return {
      dx: over.dx,
      dy: over.dy,
      reason: "separated from an overlapping piece",
      problem: `overlaps "${over.hitId}"`
    };
  const door = computeDoorwayPush(fr, ctx.landings, ctx.walls, ctx.grid);
  if (door === "ambiguous")
    return {
      ambiguous: "sits centred in a doorway \u2014 move it aside manually",
      problem: "blocks the clear approach through a door"
    };
  if (door)
    return {
      dx: door.dx,
      dy: door.dy,
      reason: "cleared the doorway approach",
      problem: "blocks the clear approach through a door"
    };
  const swing = computeSwingPush(fr, ctx.swings, ctx.walls, ctx.grid);
  if (swing === "ambiguous")
    return {
      ambiguous: "sits in a door's swing with no clear way out \u2014 move it manually",
      problem: "sits in a door's swing"
    };
  if (swing)
    return { dx: swing.dx, dy: swing.dy, reason: "moved out of a door's swing", problem: "sits in a door's swing" };
  let stairStuck = null;
  if (ctx.stairs && ctx.stairs.length > 0) {
    const zones = ctx.stairs.filter((z) => zoneReads(z, ctx.category)).map((z) => z.rect);
    const off = computeZonesPush(fr, zones, ctx.walls, ctx.grid);
    if (off === "ambiguous")
      stairStuck = {
        ambiguous: "stands on a stair with two equally short ways off it \u2014 move it aside manually",
        problem: STAIR_PROBLEM
      };
    else if (off === "blocked")
      stairStuck = {
        ambiguous: "stands on a stair, and every axis move off it runs into a wall \u2014 move it by hand",
        problem: STAIR_PROBLEM
      };
    else if (off) return { dx: off.dx, dy: off.dy, reason: STAIR_REASON, problem: STAIR_PROBLEM };
  }
  if (requiresWall(ctx.category) && !isAgainstWall(fr, ctx.walls, DEFAULT_RULESET.fixtureWallTolMm)) {
    const snap = computeFloatingSnap(fr, ctx.walls, ctx.grid, ctx.category, ctx.isFreeAt);
    if (snap === "too-far")
      return stairStuck ?? {
        ambiguous: "floats too far from any wall to snap automatically",
        problem: "is not against a wall"
      };
    if (snap)
      return {
        dx: snap.dx,
        dy: snap.dy,
        reason: snap.tie ? `snapped against the nearest wall (the walls on its ${snap.tie.edges.join("/")} side were equally near; ${snap.tie.words})` : "snapped against the nearest wall",
        problem: "is not against a wall"
      };
  }
  return stairStuck;
}
var STAIR_REASON = "moved off the stair's flight or landing";
var STAIR_PROBLEM = "stands on a stair's flight or landing";
var STAIR_UNDONE = `${STAIR_PROBLEM}, and every way off it that repair found ran into another fault (a wall, a doorway, another piece) \u2014 left in place; move it by hand`;
function orientationVerdict(fr, category, rotate, walls, polyRooms = [], faced = false) {
  if (!orientationMatters(category)) return null;
  const cx = fr.x + fr.w / 2;
  const cy = fr.y + fr.h / 2;
  if (polyRooms.some((r) => r.poly !== void 0 && pointInPolygon(cx, cy, r.poly))) return null;
  const backing = wallBackedEdges(fr, walls, DEFAULT_RULESET.fixtureWallTolMm);
  if (backing[backEdgeForRotate(rotate)] !== null) return null;
  const walled = backedEdgeList(backing);
  if (walled.length === 0) return null;
  const shape = backCandidateEdges({ w: fr.w, h: fr.h }, defaultFootprint(category));
  const targets = walled.filter((e) => shape.includes(e));
  const problem = `has its back to the room (the wall is on its ${walled.join("/")} side)`;
  if (targets.length === 0) {
    const front = backEdgeForRotate(rotate + 180);
    if (!backsOntoWall(category) && !walled.includes(front)) return null;
    return {
      ambiguous: `has its back to the room, and its \`size\` puts its depth along the wall on its ${walled.join(
        "/"
      )} side, so no \`rotate\` backs it onto that wall without squashing its symbol \u2014 swap W and H in \`size\`, then re-run repair`,
      problem
    };
  }
  let target = targets[0];
  if (targets.length > 1) {
    const gap = (e) => {
      const face = innerFaceOfRoomEdge(fr, e, walls, DEFAULT_RULESET.fixtureWallTolMm);
      const at = e === "top" ? fr.y : e === "bottom" ? fr.y + fr.h : e === "left" ? fr.x : fr.x + fr.w;
      return face === null ? Infinity : Math.abs(face - at);
    };
    const gaps = targets.map((e) => ({ e, gap: gap(e) }));
    let min = gaps[0].gap;
    for (const g of gaps) if (g.gap < min) min = g.gap;
    const near = gaps.filter((g) => Math.abs(g.gap - min) <= 1e-6).map(({ e }) => e);
    const choice = (e) => ({ wallId: backing[e].wallId, index: backing[e].index, edge: e });
    const { pick, words } = chooseWall(
      near.map(choice),
      () => true,
      () => true,
      walls,
      (a, b) => a.edge === b.edge
    );
    target = pick.edge;
    const to2 = rotateForBackEdge(target);
    if (to2 === rotate) return null;
    const how = near.length === 1 ? "took the nearest wall face" : `their faces were equally near; ${words}`;
    if (faced) return facedTurn(target, problem);
    return {
      to: to2,
      reason: `turned to put its back against the wall on its ${target} side (walls on its ${targets.join("/")} side; ${how})`,
      problem
    };
  }
  const to = rotateForBackEdge(target);
  if (to === rotate) return null;
  if (faced) return facedTurn(target, problem);
  return {
    to,
    reason: `turned to put its back against the wall on its ${target} side`,
    problem
  };
}
var facedTurn = (target, problem) => ({
  ambiguous: `has its back to the room, and its turn is stated by \`facing\` \u2014 point the \`facing\` at something on its ${target} side, or replace it with \`rotate ${rotateForBackEdge(target)}\``,
  problem
});
function collectSites(plan) {
  const out = [];
  let counter = 0;
  const seen = /* @__PURE__ */ new Set();
  const walk = (body, enc, depth) => {
    if (depth > MAX_WALK_DEPTH) return;
    for (const st of body) {
      switch (st.kind) {
        case "furniture": {
          const f = st;
          out.push({ f, id: f.id || `${f.category}#${++counter}`, enc });
          break;
        }
        case "for":
          walk(st.body, { what: "a `for` statement", line: st.line }, depth + 1);
          break;
        // A storey. Its body is where a multi-storey plan's furniture actually lives, so
        // NOT recursing here would silently skip every piece above the ground floor (the
        // exact class of bug this walk exists to kill). A level is not an expansion
        // construct — one statement is still one drawn piece — so no `Enclosure` is
        // pushed: `repair` can rewrite an `at`/`inset` inside a level in place.
        case "level":
          walk(st.body, enc, depth + 1);
          break;
        // A wing/department grouping. Like a level it is NOT an expansion construct — one
        // statement inside it is still one drawn piece — so no `Enclosure` is pushed and
        // `repair` can rewrite an `at`/`inset` inside a zone in place. Failing to recurse
        // here would silently skip every fixture in a zoned plan, which the repair-coverage
        // postcondition (`test/repair-coverage.test.ts`) forbids.
        case "zone":
          walk(st.body, enc, depth + 1);
          break;
        case "while":
          walk(st.body, { what: "a `while` statement", line: st.line }, depth + 1);
          break;
        case "if": {
          const e = { what: "an `if` statement", line: st.line };
          walk(st.then, e, depth + 1);
          if (st.else) walk(st.else, e, depth + 1);
          break;
        }
        case "instance": {
          const def = plan.components.get(st.name);
          if (def && !seen.has(def)) {
            seen.add(def);
            walk(def.body, { what: `component "${st.name}"`, line: def.line }, depth + 1);
          }
          break;
        }
        // A `place`d instance. Same shape as a bare call — ONE statement can draw N
        // pieces, so the body is walked once and every site inside it is enclosed, which
        // is what turns a would-be rewrite into an `unresolved` entry instead of an edit
        // that silently moves every instance. It is enclosed even for a SINGLE `place`,
        // because the piece's coordinates are the component's local ones while the move
        // repair computed is in plan coordinates: under a `rotate`/`mirror` the two are
        // not the same number, so the honest answer is to say so.
        case "place": {
          const def = plan.components.get(st.name);
          if (def && !seen.has(def)) {
            seen.add(def);
            walk(def.body, { what: `component "${st.name}" (placed as "${st.alias}")`, line: def.line }, depth + 1);
          }
          break;
        }
        default:
          break;
      }
    }
  };
  walk(plan.body, null, 0);
  return out;
}
var spanKey = (s) => s ? `${s.start}:${s.end}` : "";
var instKey = (span, category) => `${spanKey(span)}|${category}`;
function placeModel(place, roomId, room, w, h, inset, walls) {
  const flush = place.flush === true;
  const cx = room.x + room.w / 2;
  const cy = room.y + room.h / 2;
  if (place.mode === "centered") {
    return {
      roomId,
      anchor: null,
      inset,
      flush,
      x: { base: cx - w / 2, coef: 0 },
      y: { base: cy - h / 2, coef: 0 }
    };
  }
  const a = place.anchor;
  const face = (e) => flush && ANCHOR_BACK_EDGES[a].includes(e) ? innerFaceOfRoomEdge(room, e, walls, FIXTURE_WALL_TOL_MM) : null;
  let x;
  if (a === "top-left" || a === "left" || a === "bottom-left") x = { base: face("left") ?? room.x, coef: 1 };
  else if (a === "top-right" || a === "right" || a === "bottom-right")
    x = { base: (face("right") ?? room.x + room.w) - w, coef: -1 };
  else x = { base: cx - w / 2, coef: 0 };
  let y;
  if (a === "top-left" || a === "top" || a === "top-right") y = { base: face("top") ?? room.y, coef: 1 };
  else if (a === "bottom-left" || a === "bottom" || a === "bottom-right")
    y = { base: (face("bottom") ?? room.y + room.h) - h, coef: -1 };
  else y = { base: cy - h / 2, coef: 0 };
  return { roomId, anchor: a, inset, flush, x, y };
}
function insetForTarget(place, target, snap) {
  let want = null;
  const axes = [
    [place.x, target.x],
    [place.y, target.y]
  ];
  for (const [ax, t] of axes) {
    if (ax.coef === 0) continue;
    const i = (t - ax.base) / ax.coef;
    if (want === null) want = i;
    else if (want !== i) return null;
  }
  if (want === null || want < 0) return null;
  for (const [ax, t] of axes) if (snap(ax.base + ax.coef * want) !== t) return null;
  return want;
}
var rectOfPiece = (p) => ({ x: p.cur.x, y: p.cur.y, w: p.w, h: p.h });
var rectOfOccupant = (o) => o.piece ? rectOfPiece(o.piece) : o.rect;
function firstNewPinch(before, after, min) {
  const bRoom = new Map((before?.rooms ?? []).map((r) => [r.roomId, r.bottleneckClearWidthMm]));
  const aRoom = new Map((after?.rooms ?? []).map((r) => [r.roomId, r.bottleneckClearWidthMm]));
  for (const id of /* @__PURE__ */ new Set([...bRoom.keys(), ...aRoom.keys()])) {
    if ((aRoom.get(id) ?? 0) < min && (bRoom.get(id) ?? 0) >= min) return id;
  }
  const key = (rt) => `${rt.fromRoomId}\u2192${rt.toRoomId}`;
  const bRoute = new Map((before?.routes ?? []).map((rt) => [key(rt), rt.bottleneckClearWidthMm]));
  const aRoute = new Map((after?.routes ?? []).map((rt) => [key(rt), rt.bottleneckClearWidthMm]));
  for (const k of /* @__PURE__ */ new Set([...bRoute.keys(), ...aRoute.keys()])) {
    if ((aRoute.get(k) ?? 0) < min && (bRoute.get(k) ?? 0) >= min) return k;
  }
  return null;
}
var isGarageDoor = (d) => d.kind === "door" && d.doorKind === "garage";
function hardConflictsOf(furniture, walls, doors, cased = [], stairs = []) {
  const out = /* @__PURE__ */ new Map();
  const rect = (f) => ({ x: f.at.x, y: f.at.y, w: f.size.w, h: f.size.h });
  for (let i = 0; i < furniture.length; i++)
    for (let j = i + 1; j < furniture.length; j++) {
      const a = furniture[i];
      const b = furniture[j];
      if (!collidesInPlan(a.category, b.category) || !rectsOverlap(rect(a), rect(b))) continue;
      const [p, q] = a.id < b.id ? [a.id, b.id] : [b.id, a.id];
      out.set(`overlap|${p}|${q}`, { refs: [p, q], would: (me) => `overlap "${me === p ? q : p}"` });
    }
  const segs = walls.flatMap((w) => segmentsOfWall(w));
  const openings = walls.flatMap((w) => w.openings);
  for (const f of furniture)
    if (segs.some((s) => wallIntrusionDepth(rect(f), s, openings) > SLACK_MM))
      out.set(`wall|${f.id}`, { refs: [f.id], would: () => "push it into a wall" });
  for (const d of [...doors, ...cased]) {
    const landing = isGarageDoor(d) ? null : doorLandingRect(d, DEFAULT_RULESET.doorwayLandingMm);
    const leaves = d.kind === "door" ? doorLeaves(d) : [];
    const open = d.kind === "opening" && openingBlock(
      d,
      DEFAULT_RULESET.doorwayLandingMm,
      furniture.filter((f) => !isServiceCounter(f.category)).map(rect)
    )?.blocked === false;
    for (const f of furniture) {
      if (landing && !open && !(d.kind === "opening" && isServiceCounter(f.category)) && rectsOverlap(landing, rect(f)))
        out.set(`doorway|${d.id}|${f.id}`, {
          refs: [f.id],
          would: () => `block the clear approach through ${d.kind} "${d.id}"`
        });
      if (leaves.some((swing) => sectorIntersectsRect(swing, rect(f), DEFAULT_RULESET.swingClearanceMm)))
        out.set(`swing|${d.id}|${f.id}`, { refs: [f.id], would: () => `put it in door "${d.id}"'s swing` });
    }
  }
  for (const f of furniture)
    for (const z of stairs)
      if (zoneReads(z, f.category) && rectsOverlap(rect(f), z.rect)) {
        const s = z.sf.v.id;
        out.set(`stair|${s}|${f.id}`, { refs: [f.id], would: () => `put it on stair "${s}"` });
      }
  return out;
}
function stairFloorsOf(ir, levels) {
  const out = /* @__PURE__ */ new Map();
  const storeys = levels.length > 0 ? levels.map((l) => ({ level: l.level, ir: l.ir })) : [{ ir }];
  if (!storeys.some((st) => verticalsOf(st.ir).some((v) => v.kind === "stair"))) return out;
  const buildings = new Map(
    lintStoreys(ir, levels, DEFAULT_RULESET.tolMm).map((s) => [s.level, s.building])
  );
  for (const st of storeys)
    out.set(
      st.level,
      onStairZones(buildLintContext(st.ir, DEFAULT_RULESET, LINT_RULES, buildings.get(st.level)))?.zones ?? []
    );
  return out;
}
function sourceConflicts(source, opts = {}, withStairs = false) {
  const { ir, levels } = resolvePlan(source, opts);
  const conflicts = /* @__PURE__ */ new Map();
  const at = /* @__PURE__ */ new Map();
  const storeys = levels.length > 0 ? levels.map((l) => ({ level: l.level, ir: l.ir })) : ir ? [{ ir }] : [];
  const floors = withStairs && ir ? stairFloorsOf(ir, levels) : /* @__PURE__ */ new Map();
  for (const st of storeys) {
    const level = `${st.level ?? ""}`;
    const furniture = st.ir.elements.filter((e) => e.kind === "furniture");
    for (const f of furniture) at.set(`${level}|${f.id}`, f.at);
    const doors = st.ir.elements.filter((e) => e.kind === "door");
    const cased = st.ir.elements.filter((e) => e.kind === "opening");
    for (const [k, c] of hardConflictsOf(furniture, st.ir.walls, doors, cased, floors.get(st.level) ?? []))
      conflicts.set(`${level}|${k}`, { ...c, level });
  }
  const keeps = ir ? keepResultsOf(ir, levels) : void 0;
  const seen = /* @__PURE__ */ new Map();
  for (const r of keeps ?? []) {
    const base = `${r.level ?? ""}|keep|${r.keep}`;
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    if (r.grade !== "hard" || r.holds) continue;
    const level = `${r.level ?? ""}`;
    conflicts.set(`${base}|${n}`, {
      refs: r.targets,
      level,
      would: () => `break the hard keep \`keep ${r.keep}\` (W_KEEP_VIOLATED)`
    });
  }
  return { conflicts, at };
}
function culpritsOf(before, after) {
  const out = /* @__PURE__ */ new Map();
  for (const [k, c] of [...after.conflicts].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)) {
    if (before.conflicts.has(k)) continue;
    for (const ref of c.refs) {
      const key = `${c.level}|${ref}`;
      const from = before.at.get(key);
      const to = after.at.get(key);
      if (!from || !to || from.x === to.x && from.y === to.y || out.has(key)) continue;
      out.set(
        key,
        `moving it to (${to.x},${to.y}) would ${c.would(ref)}, which the plan does not have now \u2014 left in place; adjust manually`
      );
    }
  }
  return out;
}
function homesOf(source) {
  const { ir, levels } = resolvePlan(source);
  const out = { pieces: /* @__PURE__ */ new Map(), storeys: /* @__PURE__ */ new Map() };
  const storeys = levels.length > 0 ? levels.map((l) => ({ level: l.level, ir: l.ir })) : ir ? [{ ir }] : [];
  for (const st of storeys) {
    const level = `${st.level ?? ""}`;
    out.storeys.set(level, {
      rooms: st.ir.elements.filter((e) => e.kind === "room"),
      walls: st.ir.walls
    });
    for (const e of st.ir.elements) {
      if (e.kind !== "furniture") continue;
      const f = e;
      out.pieces.set(`${level}|${f.id}`, {
        rect: { x: f.at.x, y: f.at.y, w: f.size.w, h: f.size.h },
        level,
        ...f.room !== void 0 ? { room: f.room } : {}
      });
    }
  }
  return out;
}
function onSomeFloor(r, rooms) {
  const m = Math.min(100, r.w / 2, r.h / 2);
  const pts = [
    { x: r.x + r.w / 2, y: r.y + r.h / 2 },
    { x: r.x + m, y: r.y + m },
    { x: r.x + r.w - m, y: r.y + m },
    { x: r.x + m, y: r.y + r.h - m },
    { x: r.x + r.w - m, y: r.y + r.h - m }
  ];
  const on = (p) => rooms.some(
    (room) => room.circle ? (p.x - room.circle.c.x) ** 2 + (p.y - room.circle.c.y) ** 2 <= room.circle.r ** 2 : pointInRoomBox(p, roomBox(room))
  );
  return pts.every(on);
}
function wallCrossed(p, q, walls) {
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  for (const w of walls)
    for (const s of segmentsOfWall(w)) {
      if (s.arc) continue;
      const ex = s.b.x - s.a.x;
      const ey = s.b.y - s.a.y;
      const den = dx * ey - dy * ex;
      if (den === 0) continue;
      const t = ((s.a.x - p.x) * ey - (s.a.y - p.y) * ex) / den;
      const u = ((s.a.x - p.x) * dy - (s.a.y - p.y) * dx) / den;
      if (t <= 0 || t >= 1 || u < 0 || u > 1) continue;
      const x = { x: p.x + t * dx, y: p.y + t * dy };
      const through = w.openings.some(
        (o) => o.kind !== "window" && Math.hypot(x.x - o.at.x, x.y - o.at.y) <= o.width / 2
      );
      if (!through) return w;
    }
  return null;
}
function leftHomeOf(before, after) {
  const out = /* @__PURE__ */ new Map();
  for (const [k, a] of after.pieces) {
    const b = before.pieces.get(k);
    const st = before.storeys.get(a.level);
    if (!b || !st || b.rect.x === a.rect.x && b.rect.y === a.rect.y) continue;
    const to = `moving it to (${a.rect.x},${a.rect.y}) would`;
    if (onSomeFloor(b.rect, st.rooms) && !onSomeFloor(a.rect, st.rooms)) {
      out.set(k, `${to} put it on floor no room covers \u2014 left in place; adjust manually`);
      continue;
    }
    const declared = a.room !== void 0 ? st.rooms.find((r) => r.id === a.room && !r.circle) : void 0;
    if (declared && !rectInRoomBox(b.rect, roomBox(declared)) && rectInRoomBox(a.rect, roomBox(declared))) continue;
    const centre = (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
    const w = wallCrossed(centre(b.rect), centre(a.rect), st.walls);
    if (w) out.set(k, `${to} carry it through ${wallPhraseOf(w)} \u2014 left in place; adjust manually`);
  }
  return out;
}
var MAX_ROUNDS = 24;
function repair(source) {
  const book = /* @__PURE__ */ new Map();
  return settleOrbit(
    source,
    book,
    (src, first) => checkedRun(src, book, first),
    "repair's no-worse runs did not settle"
  );
}
function checkedRun(source, book, record) {
  const before = sourceConflicts(source, {}, true);
  const homes = homesOf(source);
  const pins = /* @__PURE__ */ new Map();
  for (; ; ) {
    const stairFails = /* @__PURE__ */ new Map();
    const r = settleOrbit(
      source,
      book,
      (src, first) => ({ r: repairPass(src, book, record && first, pins, stairFails), settled: false }),
      "repair's passes did not settle"
    );
    let grew = false;
    for (const [k, why] of [
      ...stairFails,
      ...culpritsOf(before, sourceConflicts(r.source, {}, true)),
      ...leftHomeOf(homes, homesOf(r.source))
    ])
      if (!pins.has(k)) {
        pins.set(k, why);
        grew = true;
      }
    if (!grew) return { r, settled: pins.size === 0 };
  }
}
function settleOrbit(source, book, step, unsettled) {
  const rounds = [];
  const seen = /* @__PURE__ */ new Map([[source, -1]]);
  let cur = source;
  let start = 0;
  let end = -1;
  for (let i = 0; i < MAX_ROUNDS; i++) {
    const { r, settled } = step(cur, i === 0);
    rounds.push(r);
    const prev = seen.get(r.source);
    if (prev !== void 0) {
      start = prev + 1;
      end = i;
      break;
    }
    if (settled) {
      start = end = i;
      break;
    }
    seen.set(r.source, i);
    cur = r.source;
  }
  const bounded = end < 0;
  if (bounded) {
    start = 0;
    end = rounds.length - 1;
  }
  let canon = rounds[start].source;
  for (let i = start + 1; i <= end; i++) if (rounds[i].source < canon) canon = rounds[i].source;
  const c = rounds.findIndex((r) => r.source === canon);
  const unresolved = [...rounds[c].unresolved];
  const noted = new Set(unresolved.map((u) => `${u.level ?? ""}|${u.id}|${u.reason}`));
  const push = (n) => {
    const k = `${n.level ?? ""}|${n.id}|${n.reason}`;
    if (noted.has(k)) return;
    noted.add(k);
    unresolved.push(n);
  };
  if (end > start)
    for (const n of cycleNotes(
      rounds.slice(start, end + 1).map((r) => r.source),
      book
    ))
      push(n);
  if (bounded)
    push({
      id: "plan",
      reason: `${unsettled} within ${MAX_ROUNDS} rounds \u2014 the plan keeps the canonical arrangement of the ones they reached; place the pieces reported above by hand`
    });
  return {
    source: canon,
    changes: composeChanges(rounds.slice(0, c + 1)),
    unresolved,
    changed: canon !== source
  };
}
function composeChanges(rounds) {
  const byPiece = /* @__PURE__ */ new Map();
  for (const r of rounds)
    for (const c of r.changes) {
      const key = `${c.level ?? ""}|${c.id}|${c.kind}`;
      const prior = byPiece.get(key);
      if (!prior) {
        byPiece.set(key, { ...c });
        continue;
      }
      prior.to = c.to;
      if (c.kind === "rotated") prior.from = c.to;
      if (c.toRotate !== void 0) prior.toRotate = c.toRotate;
      prior.via = prior.via === "placement" || c.via === "placement" ? "placement" : c.via;
      const said = new Set(prior.reason.split("; "));
      for (const part of c.reason.split("; ")) if (part && !said.has(part)) said.add(part);
      prior.reason = [...said].join("; ");
    }
  return [...byPiece.values()].filter(
    (c) => c.kind === "rotated" ? c.fromRotate !== c.toRotate : c.from.x !== c.to.x || c.from.y !== c.to.y
  );
}
function cycleNotes(members, book) {
  const byPiece = /* @__PURE__ */ new Map();
  for (const src of members) {
    const { ir, levels } = resolvePlan(src);
    const add = (lvl, p) => {
      for (const e of p?.elements ?? []) {
        if (e.kind !== "furniture") continue;
        const f = e;
        const key = `${lvl ?? ""}|${f.id}`;
        const where = `(${f.at.x},${f.at.y})${f.rotate ? ` rotate ${f.rotate}` : ""}`;
        let rec = byPiece.get(key);
        if (!rec) {
          rec = { ...lvl !== void 0 ? { level: lvl } : {}, id: f.id, where: [] };
          byPiece.set(key, rec);
        }
        if (!rec.where.includes(where)) rec.where.push(where);
      }
    };
    if (levels.length > 0) for (const l of levels) add(l.level, l.ir);
    else add(void 0, ir);
  }
  const out = [];
  for (const [key, rec] of byPiece) {
    if (rec.where.length < 2) continue;
    const span = book.get(key);
    out.push({
      id: rec.id,
      reason: `could not be settled \u2014 repair's own passes cycle between ${rec.where.length} positions for it (${rec.where.join(" \u2194 ")}), so no arrangement satisfies every rule here; the plan keeps the canonical one. Move it, resize it, or move what it conflicts with.`,
      ...span ? { span } : {},
      ...rec.level !== void 0 ? { level: rec.level } : {}
    });
  }
  return out;
}
function repairPass(source, book, record, pins, stairFails = /* @__PURE__ */ new Map()) {
  const unresolved = [];
  const noted = /* @__PURE__ */ new Set();
  const note = (id, reason, span, level, seenIds) => {
    const key = `${level ?? ""}|${id}|${reason}`;
    seenIds?.add(id);
    if (!noted.has(key)) {
      noted.add(key);
      unresolved.push({ id, reason, ...span ? { span } : {}, ...level !== void 0 ? { level } : {} });
    }
  };
  const parsed = parse(source);
  if (!parsed.plan || parsed.diagnostics.some((d) => d.severity === "error")) {
    note("plan", `the source does not parse \u2014 fix the syntax errors first (\`${CLI_NAME} compile --json\`)`);
    return { source, changes: [], unresolved, changed: false };
  }
  const plan = structuredClone(parsed.plan);
  const { ir, levels } = resolvePlan(source);
  if (!ir) {
    note("plan", `the plan does not resolve \u2014 fix the errors first (\`${CLI_NAME} validate\`), then re-run repair`);
    return { source, changes: [], unresolved, changed: false };
  }
  const storeys = levels.length > 0 ? levels.map((l) => ({ level: l.level, ir: l.ir })) : [{ ir }];
  const inputs = levels.map((l) => ({ level: l.level, ir: l.ir }));
  const arrivals = levels.length > 0 ? (() => {
    const ground = buildingGround(inputs, DEFAULT_TOL);
    return arrivalRuns(inputs, ground.grounded, ground.roomReach);
  })() : /* @__PURE__ */ new Map();
  const floors = stairFloorsOf(ir, levels);
  const changes = [];
  for (const st of storeys) {
    const stairs = floors.get(st.level) ?? [];
    const seenIds = /* @__PURE__ */ new Set();
    changes.push(
      ...repairStorey(
        st.ir,
        plan,
        st.level,
        (id, reason, span) => note(id, reason, span, st.level, seenIds),
        seenIds,
        book,
        record,
        st.level !== void 0 ? arrivals.get(st.level) ?? [] : [],
        pins,
        stairs,
        stairFails
      )
    );
  }
  const out = changes.length ? formatPlan(plan, source) : source;
  return { source: out, changes, unresolved, changed: changes.length > 0 };
}
function repairStorey(ir, plan, level, note, notedIds, book, record, arrivals = [], pins = /* @__PURE__ */ new Map(), stairs = [], stairFails = /* @__PURE__ */ new Map()) {
  const spanKeyFor = (id) => `${level ?? ""}|${id}`;
  const spanOf = (id, own) => record ? own : book.get(spanKeyFor(id)) ?? own;
  const walls = ir.walls;
  const doors = ir.elements.filter((e) => e.kind === "door");
  const doorLandings = doors.filter((d) => !isGarageDoor(d)).map((d) => doorLandingRect(d, DEFAULT_RULESET.doorwayLandingMm)).filter((l) => l !== null);
  const counted = ir.elements.filter((e) => e.kind === "furniture" && !isServiceCounter(e.category)).map((f) => ({ x: f.at.x, y: f.at.y, w: f.size.w, h: f.size.h }));
  const openingLandings = ir.elements.filter((e) => e.kind === "opening").filter(
    (o) => o.width <= DOORWAY_WIDTH_MM || openingBlock(o, DEFAULT_RULESET.doorwayLandingMm, counted)?.blocked !== false
  ).map((o) => doorLandingRect(o, DEFAULT_RULESET.doorwayLandingMm)).filter((l) => l !== null);
  const landingsFor = (category) => isServiceCounter(category) ? doorLandings : [...doorLandings, ...openingLandings];
  const swings = doors.flatMap((d) => doorLeaves(d));
  const roomRects = new Map(
    ir.elements.filter((e) => e.kind === "room").map((r) => [r.id, { x: r.at.x, y: r.at.y, w: r.size.w, h: r.size.h }])
  );
  const polyRoomIds = new Set(
    ir.elements.filter((e) => e.kind === "room" && e.poly !== void 0).map((r) => r.id)
  );
  const grid = plan.grid;
  const irFurniture = ir.elements.filter((e) => e.kind === "furniture");
  const byStatement = /* @__PURE__ */ new Map();
  for (const rf of irFurniture) {
    const k = instKey(rf.span, rf.category);
    const list = byStatement.get(k);
    if (list) list.push(rf);
    else byStatement.set(k, [rf]);
  }
  const sites = collectSites(plan);
  const siteOfKey = /* @__PURE__ */ new Map();
  const ambiguousKeys = /* @__PURE__ */ new Set();
  for (const s of sites) {
    const k = instKey(s.f.span, s.f.category);
    if (siteOfKey.has(k)) ambiguousKeys.add(k);
    else siteOfKey.set(k, s);
  }
  const pieces = [];
  const occupants = [];
  irFurniture.forEach((rf, ord) => {
    const k = instKey(rf.span, rf.category);
    const site = siteOfKey.get(k);
    const instances = byStatement.get(k) ?? [];
    const room = rf.room ? roomRects.get(rf.room) : void 0;
    const base = {
      ord,
      id: rf.id,
      ref: rf.id,
      category: rf.category,
      ...rf.span ? { span: rf.span } : {},
      rect: { x: rf.at.x, y: rf.at.y, w: rf.size.w, h: rf.size.h },
      rotate: rf.rotate ?? 0,
      ...room ? { room } : {}
    };
    if (record && rf.span) {
      book.set(spanKeyFor(rf.id), rf.span);
      if (site) book.set(spanKeyFor(site.id), rf.span);
    }
    const blocked = (() => {
      if (rf.room !== void 0 && polyRoomIds.has(rf.room))
        return `its declared room "${rf.room}" is a polygon (\`room polygon \u2026\`), whose floor is not a rectangle \u2014 repair has no containing push for that shape; move the piece by hand`;
      if (!site || ambiguousKeys.has(k))
        return "repair could not tie it back to a single statement in this file (an imported or duplicated statement) \u2014 adjust the source it comes from";
      const f2 = site.f;
      if (instances.length > 1) {
        const where = site.enc ? `${site.enc.what} at line ${site.enc.line}` : `line ${f2.line}`;
        const ids = instances.map((i) => i.id).join(", ");
        return `its placement is scripted \u2014 ${where} expands to ${instances.length} pieces (${ids}), so one statement cannot carry one piece's own position or rotation; edit the source`;
      }
      if (f2.against)
        return `it is anchored with \`against wall ${f2.against.wall}\`, so the wall decides where it sits \u2014 change the \`offset\`/\`side\`, or move what it conflicts with`;
      if (f2.place) {
        if (f2.place.mode === "anchor" && f2.place.inset !== void 0 && litNum(f2.place.inset) === null)
          return "its `inset` is an expression, so rewriting it would discard that arithmetic \u2014 adjust the source";
        return null;
      }
      if (!f2.at) return "it has no position clause repair understands \u2014 adjust the source";
      if (litNum(f2.at.x) === null || litNum(f2.at.y) === null)
        return "its coordinates are expressions, so rewriting them would discard that arithmetic \u2014 adjust the source";
      return null;
    })();
    if (blocked !== null || !site) {
      occupants.push({ ...base, blocked: blocked ?? "it is not a statement repair can rewrite" });
      return;
    }
    const f = site.f;
    const p = {
      site,
      f,
      id: site.id,
      ord,
      orig: { x: rf.at.x, y: rf.at.y },
      cur: { x: rf.at.x, y: rf.at.y },
      w: rf.size.w,
      h: rf.size.h,
      rotate: rf.rotate ?? 0,
      // A turn `facing` derives is not written out: the clause stays and keeps deriving it, and a
      // `rotate` beside it would state the turn twice (`E_FACING_CONFLICT`).
      rotateDerived: f.rotate === void 0 && f.facing === void 0 && rf.rotate !== void 0,
      ...room ? { room } : {},
      ...f.place ? {
        place: placeModel(
          f.place,
          rf.room ?? "",
          roomRects.get(rf.room ?? "") ?? base.rect,
          rf.size.w,
          rf.size.h,
          (f.place.mode === "anchor" ? litNum(f.place.inset) : 0) ?? 0,
          walls
        )
      } : {},
      trail: [`${rf.at.x},${rf.at.y}`],
      reasons: [],
      stuck: false
    };
    const pin = pins.get(spanKeyFor(rf.id));
    if (pin !== void 0) {
      p.stuck = true;
      note(p.id, pin, spanOf(p.id, f.span));
    }
    pieces.push(p);
    occupants.push({ ...base, id: site.id, piece: p });
  });
  const minPathClear = DEFAULT_RULESET.minPathClearWidthMm;
  const roomEls = ir.elements.filter((e) => e.kind === "room");
  const polyRoomEls = roomEls.filter((r) => r.poly !== void 0);
  const openingEls = ir.elements.filter((e) => e.kind === "opening");
  const access = arrivalAccess(
    buildDoorAccessGraph(
      roomEls,
      doors,
      DEFAULT_TOL,
      void 0,
      openingEls,
      openRunsOf(ir, DEFAULT_TOL),
      outdoorsOf(ir)
    ),
    entranceInputs(ir, new Map(roomEls.map((r) => [r.id, roomBox(r)])))
  );
  const staticFurniture = occupants.filter((o) => !o.piece).map((o) => irFurniture[o.ord]);
  const guardActive = access.hasEntrance || arrivals.length > 0;
  const labelOf = new Map(roomEls.map((r) => [r.id, r.label ?? r.id]));
  const circWith = (overrideIdx, pos) => {
    const dyn = pieces.map((p, i) => {
      const at = i === overrideIdx ? pos : p.cur;
      return {
        kind: "furniture",
        id: p.id,
        category: p.f.category,
        at: { x: at.x, y: at.y },
        size: { w: p.w, h: p.h }
      };
    });
    return computeCirculation(
      roomEls,
      walls,
      doors,
      openingEls,
      [...staticFurniture, ...dyn],
      // The storey's own arrivals, given only where no door from the ground is (PS0.3).
      walkedFromShafts(access, arrivals, roomEls, ir),
      DEFAULT_TOL,
      void 0,
      verticalsOf(ir),
      ir.elements.filter((e) => e.kind === "void").flatMap(voidPieces),
      arrivals
    );
  };
  let beforeCirc = guardActive ? circWith(-1, { x: 0, y: 0 }) : null;
  const earlierThan = (ord, category) => occupants.filter((o) => o.ord < ord && collidesInPlan(category, o.category)).map((o) => ({ id: o.ref, rect: rectOfOccupant(o) }));
  const homeOf = (p) => {
    const rooms = roomEls.filter((r) => !r.circle);
    const declared = irFurniture[p.ord].room;
    const c = { x: p.orig.x + p.w / 2, y: p.orig.y + p.h / 2 };
    const at = declared !== void 0 ? rooms.find((r) => r.id === declared) : rooms.find((r) => pointInRoomBox(c, roomBox(r)));
    return at ? roomBox(at) : void 0;
  };
  const freeFor = (p) => (r) => {
    const home = homeOf(p);
    return occupants.every(
      (o) => o.ord === p.ord || !collidesInPlan(p.f.category, o.category) || !rectsOverlap(r, rectOfOccupant(o))
    ) && (home === void 0 || rectInRoomBox(r, home));
  };
  const onStair = (p) => stairs.some((z) => zoneReads(z, p.f.category) && rectsOverlap(rectOfPiece(p), z.rect));
  const MAX_PASSES = Math.min(64, pieces.length * 6 + 8);
  for (let pass = 0; pass < MAX_PASSES; pass++) {
    let moved = false;
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i];
      if (p.stuck) continue;
      const fr = rectOfPiece(p);
      const fix = nextFix(fr, {
        category: p.f.category,
        ...p.room ? { room: p.room } : {},
        earlier: earlierThan(p.ord, p.f.category),
        walls,
        landings: landingsFor(p.f.category),
        swings,
        grid,
        stairs,
        isFreeAt: freeFor(p)
      });
      if (fix === null) continue;
      if ("ambiguous" in fix) {
        note(p.id, fix.ambiguous, spanOf(p.id, p.f.span));
        p.stuck = true;
        continue;
      }
      const next = { x: p.cur.x + fix.dx, y: p.cur.y + fix.dy };
      const key = `${next.x},${next.y}`;
      const back = p.trail.indexOf(key);
      if (back >= 0) {
        const cycle = p.trail.slice(back).map((k) => {
          const [x, y] = k.split(",");
          return { x: Number(x), y: Number(y) };
        });
        let canon = cycle[0];
        for (const c of cycle) if (c.x < canon.x || c.x === canon.x && c.y < canon.y) canon = c;
        if (canon.x !== p.cur.x || canon.y !== p.cur.y) {
          p.cur = canon;
          moved = true;
        }
        const cycleNote = `can't be placed without conflict \u2014 it cycles between ${cycle.length} positions (${cycle.map((c) => `(${c.x},${c.y})`).join(" \u2194 ")}); parked on the lowest of them, adjust manually`;
        if (p.reasons.includes(STAIR_REASON)) p.heldNote = cycleNote;
        else note(p.id, cycleNote, spanOf(p.id, p.f.span));
        p.stuck = true;
        continue;
      }
      if (guardActive) {
        const after = circWith(i, next);
        const pinched = firstNewPinch(beforeCirc, after, minPathClear);
        if (pinched !== null) {
          const label = labelOf.get(pinched) ?? pinched;
          note(
            p.id,
            `would pinch the walk to "${label}" below ${minPathClear} mm \u2014 left in place; adjust manually`,
            spanOf(p.id, p.f.span)
          );
          p.stuck = true;
          continue;
        }
        beforeCirc = after;
      }
      p.cur = next;
      p.trail.push(key);
      if (!p.reasons.includes(fix.reason)) p.reasons.push(fix.reason);
      moved = true;
    }
    if (!moved) break;
  }
  for (const p of pieces) {
    if (!p.reasons.includes(STAIR_REASON) || !onStair(p)) {
      if (p.heldNote !== void 0) note(p.id, p.heldNote, spanOf(p.id, p.f.span));
      continue;
    }
    stairFails.set(spanKeyFor(irFurniture[p.ord].id), STAIR_UNDONE);
    p.cur = { ...p.orig };
    p.reasons = [];
    note(p.id, STAIR_UNDONE, spanOf(p.id, p.f.span));
  }
  const snap = (v) => grid > 0 ? Math.round(v / grid) * grid : v;
  const writes = pieces.map((p) => p.cur.x === p.orig.x && p.cur.y === p.orig.y ? null : planWrite(p, snap));
  pieces.forEach((p, i) => {
    const w = writes[i];
    if (w) p.cur = w.target;
  });
  for (const p of pieces) {
    if (p.f.rotate !== void 0 && litNum(p.f.rotate) === null) continue;
    const verdict = orientationVerdict(
      rectOfPiece(p),
      p.f.category,
      p.rotate,
      walls,
      polyRoomEls,
      p.f.facing !== void 0
    );
    if (verdict === null) continue;
    if ("ambiguous" in verdict) {
      note(p.id, verdict.ambiguous, spanOf(p.id, p.f.span));
      continue;
    }
    p.turn = { from: p.rotate, to: verdict.to, reason: verdict.reason };
  }
  const movedSeats = pieces.filter(
    (p) => !p.turn && (p.cur.x !== p.orig.x || p.cur.y !== p.orig.y) && isLoungeSeat(p.f.category)
  );
  if (movedSeats.length > 0) {
    const seatSegs = walls.flatMap((w) => segmentsOfWall(w));
    const seatCuts = wallCutsOf(ir.elements);
    for (const p of movedSeats) {
      const seat = {
        category: p.f.category,
        at: p.cur,
        size: { w: p.w, h: p.h },
        rotate: p.rotate,
        ...irFurniture[p.ord]._mirror ? { _mirror: true } : {}
      };
      const wall = seatFrontWall(seat, seatSegs, seatCuts);
      if (wall === null) continue;
      const fault = `has its front against ${wallRef(walls, wall)} where repair moved it, with no floor in front to sit down from`;
      const to = (p.rotate + 180) % 360;
      const why = canonicalFixture(p.f.category) === "sofa_l" ? "an L-sofa's fronts are inside its box, and half a turn would move its open quadrant; turn or move it by hand" : hitsWall(rectOfPiece(p), walls) ? "it still stands in a wall where repair left it; move it by hand" : p.f.rotate !== void 0 && litNum(p.f.rotate) === null ? "its `rotate` is an expression, which repair does not rewrite; turn it by hand" : p.f.facing !== void 0 ? "its turn is stated by `facing`; face it at a piece in the room, or move it by hand" : seatFrontWall({ ...seat, rotate: to }, seatSegs, seatCuts) !== null ? "half a turn would put its front on another wall; move it by hand" : null;
      if (why !== null) {
        note(p.id, `${fault} \u2014 ${why}`, spanOf(p.id, p.f.span));
        continue;
      }
      p.turn = { from: p.rotate, to, reason: `turned so its back is on ${wallRef(walls, wall)}` };
    }
  }
  const changes = [];
  const changedIds = /* @__PURE__ */ new Set();
  for (let i = 0; i < pieces.length; i++) {
    const p = pieces[i];
    const w = writes[i];
    const sp = spanOf(p.id, p.f.span);
    if (w && (p.cur.x !== p.orig.x || p.cur.y !== p.orig.y)) {
      applyWrite(p, w);
      changes.push({
        id: p.id,
        category: p.f.category,
        kind: "moved",
        from: p.orig,
        to: p.cur,
        via: w.via,
        ...sp ? { span: sp } : {},
        reason: [...p.reasons, ...w.extra].join("; "),
        ...level !== void 0 ? { level } : {}
      });
      changedIds.add(p.id);
    }
    if (p.turn) {
      p.f.rotate = numExpr(p.turn.to);
      changes.push({
        id: p.id,
        category: p.f.category,
        kind: "rotated",
        from: p.cur,
        to: p.cur,
        fromRotate: p.turn.from,
        toRotate: p.turn.to,
        via: "rotate",
        ...sp ? { span: sp } : {},
        reason: p.turn.reason,
        ...level !== void 0 ? { level } : {}
      });
      changedIds.add(p.id);
    }
  }
  for (const o of occupants) {
    if (o.piece && changedIds.has(o.id)) continue;
    if (notedIds.has(o.id)) continue;
    const fr = rectOfOccupant(o);
    const why = o.blocked;
    const say = (v) => why === void 0 ? v.ambiguous ?? `${v.problem} \u2014 repair's fixpoint ended before it could be placed; adjust manually` : `${v.problem} \u2014 ${why}`;
    const fix = nextFix(fr, {
      category: o.category,
      ...o.room ? { room: o.room } : {},
      earlier: earlierThan(o.ord, o.category),
      walls,
      landings: landingsFor(o.category),
      swings,
      grid,
      stairs
    });
    if (fix !== null) {
      note(o.id, say(fix), spanOf(o.id, o.span));
      continue;
    }
    const verdict = orientationVerdict(
      fr,
      o.category,
      o.rotate,
      walls,
      polyRoomEls,
      irFurniture[o.ord]._facing !== void 0
    );
    if (verdict === null) continue;
    note(o.id, say(verdict), spanOf(o.id, o.span));
  }
  return changes;
}
function planWrite(p, snap) {
  if (p.place && p.f.place && p.f.place.mode === "anchor") {
    const i = insetForTarget(p.place, p.cur, (v) => v);
    if (i !== null) {
      const ri = printed(i);
      const axis = (ax) => ax.coef === 0 ? ax.base : ax.base + ax.coef * ri;
      return {
        target: { x: axis(p.place.x), y: axis(p.place.y) },
        via: "inset",
        inset: ri,
        extra: [
          `re-expressed as \`inset ${fmt3(ri)}\`${p.place.flush ? " from the wall face" : ""} (was ${p.place.inset})`
        ]
      };
    }
  }
  const target = { x: printed(snap(p.cur.x)), y: printed(snap(p.cur.y)) };
  if (!p.place || !p.f.place) return { target, via: "at", extra: [] };
  const place = p.f.place;
  const clause = place.mode === "centered" ? "centered" : `anchor ${place.anchor}`;
  return {
    target,
    via: "placement",
    extra: [
      `\`in ${p.place.roomId} ${clause}\` could not express the move as an \`inset\`, so it became an absolute \`at\``
    ]
  };
}
function applyWrite(p, w) {
  const place = p.f.place;
  if (w.via === "inset") {
    if (place?.mode === "anchor") place.inset = numExpr(w.inset);
    return;
  }
  if (w.via === "placement") {
    p.f.place = void 0;
    p.f.room = p.place.roomId;
    if (p.rotateDerived && p.f.rotate === void 0) {
      p.f.rotate = numExpr(p.rotate);
      w.extra.push(`the anchor-derived \`rotate ${p.rotate}\` is now written out`);
    }
  }
  p.f.at = { x: numExpr(p.cur.x), y: numExpr(p.cur.y) };
}

// src/furnish.ts
var DETAIL = {
  wardrobe: { front: 600, tall: true },
  sofa: { middle: true },
  coffee_table: { gap: 400 },
  desk: { middle: true },
  office_chair: { gap: 100, faces: true },
  counter: { run: true, spill: true, landing: true },
  worktop: { run: true, spill: true, landing: true },
  stove: { run: true },
  fridge: { run: true, tall: true },
  shower: { tall: true }
};
var spills = (item, category = item.category) => item.required && DETAIL[category]?.spill === true;
var MAX_PIECES_PER_ROOM = 8;
var MAX_CHECKS_PER_PIECE = 3;
var MAX_PIECE_CHECKS_PER_ROOM = 13;
var MAX_SET_CHECKS_PER_ROOM = 4;
var MAX_UPGRADE_CHECKS_PER_ROOM = 1;
var MAX_CHECKS_PER_ROOM = MAX_PIECE_CHECKS_PER_ROOM + MAX_UPGRADE_CHECKS_PER_ROOM + MAX_SET_CHECKS_PER_ROOM;
var MAX_ROOM_AREA_M2 = 100;
var JUDGED_BY_PIECES = "W_ROOM_MISSING_DEFINING";
var NAMED_NOT_GATED = "W_HOB_NO_LANDING";
var RULESETS = [
  DEFAULT_RULESET,
  ...Object.entries(LINT_PROFILES).filter(([name]) => !ADVISORY_CODE_PROFILES.includes(name)).map(([, p]) => ({ ...DEFAULT_RULESET, ...p }))
];
var LANDING_MM = Math.max(...RULESETS.map((r) => r.doorwayLandingMm));
var EXIT_PUSH = RULESETS.map((r) => r.exitApproachMm).filter((n) => n !== null);
var EXIT_MM = EXIT_PUSH.length ? {
  push: Math.max(...EXIT_PUSH),
  pull: Math.max(
    ...RULESETS.flatMap((r) => r.exitApproachMm === null ? [] : [r.exitApproachPullMm ?? r.exitApproachMm])
  )
} : null;
var SWING_MM = Math.max(...RULESETS.map((r) => r.swingClearanceMm));
var WC_SIDE_MM = Math.max(...RULESETS.map((r) => r.wcSideClearanceMm ?? 0));
var ON_EDGE_MM = 200;
var OFF_WALL_MM = 600;
var EPS = 0.5;
var NOT_GATED_DRAFTING = new Set(
  Object.entries(LINT_CODE_LAYERS).filter(([, layer]) => layer === "drafting").map(([code]) => code)
);
function gainedCodes(before, after) {
  const out = /* @__PURE__ */ new Set();
  const more = (was, now) => {
    for (const [code, n] of now) if (!NOT_GATED_DRAFTING.has(code) && n > (was?.get(code) ?? 0)) out.add(code);
  };
  more(before.codes, after.codes);
  for (const [profile, now] of after.profiles ?? []) more(before.profiles?.get(profile), now);
  for (const [storey, now] of after.storeys ?? []) more(before.storeys?.get(storey), now);
  return [...out].sort();
}
var CONFLICT_CODE = {
  overlap: "W_FURNITURE_OVERLAP",
  wall: "W_FURNITURE_WALL_COLLISION",
  doorway: "W_DOORWAY_BLOCKED",
  swing: "W_SWING_OBSTRUCTED"
};
var IDENT = /^[A-Za-z_][A-Za-z0-9_]*$/;
function furnishStage(source, env, codesOf2, opts = {}) {
  const none = (unresolved2, checks2 = 0, rooms2 = 0) => ({
    source,
    changes: [],
    unresolved: unresolved2,
    changed: false,
    checks: checks2,
    rooms: rooms2,
    inserts: []
  });
  const registry = env.plugins?.length ? createRegistry(env.plugins) : BUILTIN_REGISTRY;
  let before = codesOf2(source);
  const { plan } = parse(source, registry);
  const resolved = resolvePlan(source, env);
  if (before.errors || !plan || !resolved.ir || plan.bodyStart === void 0)
    return none([
      { stage: "furnish", reason: "the plan does not compile \u2014 fix its errors first; nothing was changed" }
    ]);
  const storeys = storeysOf(resolved.ir, resolved.levels);
  const levelOf = /* @__PURE__ */ new Map();
  for (const st of storeys)
    if (st.level !== void 0) {
      for (const e of st.ir.elements) if (e.kind === "room") levelOf.set(e, st.level);
    }
  const said = (room) => {
    const level = levelOf.get(room);
    return level === void 0 ? `"${room.id}"` : `"${room.id}" (level ${level})`;
  };
  const bodyOf = (room) => levelOf.has(room) ? "its `level` block" : "the plan body";
  const unresolved = [];
  const note = (room, reason, codes, scope) => {
    const level = levelOf.get(room);
    unresolved.push({
      stage: "furnish",
      room: room.id,
      ...level !== void 0 ? { level } : {},
      reason,
      ...codes && codes.length > 0 ? { codes } : {},
      ...scope ? { scope } : {},
      ...room.span ? { span: room.span } : {}
    });
  };
  const code = (words) => words.map((c) => `\`${c}\``).join(", ");
  const nameOf = (room) => {
    const level = levelOf.get(room);
    const name = room._idAuthored === true ? `"${room.id}"` : `the room "${room.label ?? room.id}"`;
    return level === void 0 ? name : `${name} (level ${level})`;
  };
  const partly = (r) => {
    const { room } = r;
    const where = nameOf(room);
    const what = "strayed" in r ? `holds no piece on its floor \u2014 ${code(r.strayed)} ${r.strayed.length === 1 ? "is" : "are"} declared \`in ${room.id}\` but ${r.strayed.length === 1 ? "stands" : "stand"} outside it (\`W_FIXTURE_WRONG_ROOM\`)` : `holds furniture but not every piece its use requires \u2014 ${r.missing.map((m) => `${m.use}: ${code(m.categories)}`).join("; ")} missing`;
    const reason = room._instance !== void 0 ? `${where} ${what}; ${instanceAdvice(room, bodyOf(room))}` : roomAreaMm2(room) / 1e6 > MAX_ROOM_AREA_M2 ? `${where} ${what}; it is larger than ${MAX_ROOM_AREA_M2} m\xB2, which the furnish table does not cover; finish fills only empty dwelling rooms` : `${where} ${what}; finish fills only empty rooms`;
    note(room, reason);
  };
  const unlisted = (room) => {
    const uses = [...roomUses(room)];
    const why = uses.length === 0 ? `neither \`uses\` nor its label or id names a use; give it \`uses\` with one of ${code(Object.keys(FURNISH_TABLE))} if finish should furnish it` : `${uses.length === 1 ? `its use ${code(uses)} has` : `its uses ${code(uses)} have`} no row there; add furniture yourself only if it should hold some`;
    const reason = `${nameOf(room)} is outside the furnish table and was left empty \u2014 ${why}`;
    note(room, reason, void 0, "outside-table");
  };
  const fills = storeys.map((st) => roomsByFill(st.ir));
  const rooms = fills.reduce((n, f) => n + f.empty.length, 0);
  const reported = () => {
    for (const f of fills) for (const p of f.reported) partly(p);
    for (const f of fills) for (const room of f.unlisted) unlisted(room);
    return unresolved;
  };
  if (rooms === 0) return none(reported());
  const runs = [];
  let run;
  const changes = [];
  const render = (extra) => {
    const data = new Data(source);
    for (const r of runs) {
      const lines = r === run ? [...r.lines, ...extra] : r.lines;
      if (lines.length > 0) data.replaceRange(r.at, r.at, r.wrap(lines));
    }
    return data.render();
  };
  let conflicts = new Set(sourceConflicts(source, env).conflicts.keys());
  let checks = 0;
  let measured = before;
  const refusal = (candidate) => {
    checks++;
    const after = codesOf2(candidate);
    measured = after;
    const gained = gainedCodes(before, after).filter((c) => c !== JUDGED_BY_PIECES && c !== NAMED_NOT_GATED);
    if (gained.length > 0) return gained;
    if (after.errors) return ["E_PARSE"];
    for (const k of sourceConflicts(candidate, env).conflicts.keys())
      if (!conflicts.has(k)) return [CONFLICT_CODE[k.split("|")[1] ?? ""] ?? "W_FURNITURE_OVERLAP"];
    return null;
  };
  const accept = (room, uses, placed) => {
    const texts = placed.map((p) => p.text);
    const out = render(texts);
    const was = before;
    before = codesOf2(out);
    if (gainedCodes(was, before).includes(NAMED_NOT_GATED))
      note(
        room,
        `the hob in ${said(room)} lacks the landing worktop NKBA guideline 17 asks on one side or both \u2014 no layout furnish tries stands enough counter against each side, so the room keeps its first layout, and \`${NAMED_NOT_GATED}\` says what to add`,
        [NAMED_NOT_GATED]
      );
    conflicts = new Set(sourceConflicts(out, env).conflicts.keys());
    run.lines.push(...texts);
    const level = levelOf.get(room);
    for (const text of texts)
      changes.push({
        stage: "furnish",
        kind: "added",
        statement: "furniture",
        text,
        span: { start: run.at, end: run.at },
        room: room.id,
        ...level !== void 0 ? { level } : {},
        reason: `"${room.id}" (${uses.join(", ")}${level !== void 0 ? `, level ${level}` : ""}) held no furniture`
      });
  };
  for (const [i, st] of storeys.entries()) {
    const todo = fills[i].empty;
    if (todo.length === 0) continue;
    run = { ...blockOf(source, plan, st.level), lines: [] };
    runs.push(run);
    const ir = st.ir;
    const walls = ir.walls;
    const segs = walls.flatMap((w) => segmentsOfWall(w));
    const doors = ir.elements.filter((e) => e.kind === "door");
    const openings = ir.elements.filter((e) => e.kind === "opening");
    const passages = [...doors, ...openings];
    const wcSrc = { wallSegs: segs, doors, openings };
    const windows = ir.elements.filter((e) => e.kind === "window");
    const lintCtx = buildLintContext(ir, DEFAULT_RULESET, LINT_RULES, st.building);
    const exits = EXIT_MM ? exitApproachStrips(lintCtx, EXIT_MM.push, EXIT_MM.pull) : [];
    const stairs = [
      ...stairZones(storeyStairs(lintCtx) ?? { stairs: [], left: 0 }).map((z) => z.rect),
      ...flightsThrough(storeys, i)
    ];
    const gaps = floorGaps(st);
    const ids = /* @__PURE__ */ new Map();
    for (const e of ir.elements) if (e.kind === "room") ids.set(e.id, (ids.get(e.id) ?? 0) + 1);
    for (const room of todo) {
      const uses = usesOf(room);
      if (room.circle || room.poly && !rectilinear(room.poly)) {
        note(
          room,
          `${said(room)} is a ${room.circle ? "circular" : "polygon"} room \u2014 the furnish stage places furniture in rectangular and rectilinear rooms only, and never derives a position from a bounding box`
        );
        continue;
      }
      if (room._idAuthored !== true || room._instance !== void 0 || !IDENT.test(room.id) || ids.get(room.id) !== 1) {
        note(
          room,
          room._instance !== void 0 ? `${said(room)} was not furnished \u2014 ${instanceAdvice(room, bodyOf(room))}` : `the room "${room.label ?? room.id}"${levelOf.has(room) ? ` (level ${levelOf.get(room)})` : ""} has no \`id=\` of its own to place furniture \`in\` \u2014 give it one`
        );
        continue;
      }
      if (roomAreaMm2(room) / 1e6 > MAX_ROOM_AREA_M2) {
        note(
          room,
          `${said(room)} is larger than ${MAX_ROOM_AREA_M2} m\xB2 \u2014 the furnish table describes dwelling rooms, so the room was left as it is`
        );
        continue;
      }
      const groups = groupsFor(uses);
      const siteOf = (zone) => new Site(
        room,
        walls,
        segs,
        passages,
        doors,
        exits.filter((x) => x.room === room.id),
        stairs,
        gaps,
        windows,
        zone
      );
      const site = siteOf(null);
      let budget = MAX_PIECE_CHECKS_PER_ROOM;
      const together = () => {
        if (!uses.every((u) => u === "bath" || u === "wc")) return false;
        const set = wetSet(site, groups, wcSrc, (texts) => refusal(render(texts)) === null);
        if (set === null) return false;
        accept(room, uses, set);
        return true;
      };
      const nowhere = (item, use) => site.walled === 0 && item.place !== "centre" ? `${said(room)} has no wall behind any of its edges to stand the required \`${item.category}\` against` : `no position for the ${item.category === "counter" ? `worktop (\`counter\`, ${(item.sizes ?? []).map(([a]) => a).join(", ")} mm along)` : `required \`${item.category}\``} in ${said(room)} clears its walls, its doors${site.nearStair ? ", its stair" : ""}${site.nearGap ? ", the voids and shafts on its floor" : ""} and the pieces before it${site.named === 0 && item.place === "wall" && (FURNISH_TABLE[use] ?? []).some((i2) => DETAIL[i2.category]?.run === true) ? unnamedWalls(site, use) : ""}`;
      const leftOut = (dropped2) => {
        for (const d of dropped2)
          note(
            room,
            d.codes ? `the ${d.use} pieces were left out of ${said(room)} \u2014 they would raise ${d.codes.join(", ")}, which the plan does not have now (the required \`${d.item.category}\` has no position that avoids it)` : `the ${d.use} pieces were left out of ${said(room)} \u2014 ${nowhere(d.item, d.use)}`,
            d.codes ?? void 0
          );
      };
      const hinted = (room2, placed, use, item) => {
        if (budget === 0) return null;
        const src = render(placed.map((p) => p.text));
        const now = resolvePlan(src, env);
        const ir2 = st.level === void 0 ? now.ir : now.levels.find((l) => l.level === st.level)?.ir;
        const here = ir2?.elements.find((e) => e.kind === "room" && e.id === room2.id);
        if (!ir2 || !here) return null;
        const paste = pasteSet(buildLintContext(ir2, DEFAULT_RULESET, LINT_RULES, st.building), here, [item]);
        const text = "stmts" in paste ? paste.stmts[0] : void 0;
        if (text === void 0 || text.includes(" at (")) return null;
        budget--;
        if (refusal(render([...placed.map((p) => p.text), text])) !== null) return null;
        return {
          item,
          use,
          text,
          rect: { x: 0, y: 0, w: 0, h: 0 },
          strip: null,
          edge: null,
          middle: false,
          against: false,
          lo: 0,
          hi: 0,
          depth: 0
        };
      };
      const settle = (room2, uses2, placed, leftOutNotes) => {
        const families = new Set(placed.flatMap((p) => servedBy(p.text.split(" ")[1] ?? "")));
        const holds = (i2) => [i2.category, ...i2.or ?? []].some((w) => families.has(familyOf(w)));
        const lacking = [];
        for (const use of [...new Set(placed.map((p) => p.use))])
          for (const item of definingItems(use))
            if (!holds(item)) {
              const extra = hinted(room2, placed, use, item);
              if (extra) placed = [...placed, extra];
              else lacking.push({ use, item });
            }
        if (lacking.length === 0) {
          accept(room2, uses2, placed);
          leftOutNotes();
          return;
        }
        const out = new Set(lacking.map((l) => l.use));
        const remaining = placed.filter((p) => !out.has(p.use));
        const words = (i2) => [i2.category, ...i2.or ?? []].map((w) => `\`${w}\``).join(" or ");
        const why = (l) => `furnish found no position for its ${words(l.item)}, the piece that defines a ${useNoun(l.use)} (\`${JUDGED_BY_PIECES}\`)`;
        let keep = remaining.length > 0 && budget > 0;
        if (keep) {
          budget--;
          keep = refusal(render(remaining.map((p) => p.text))) === null;
        }
        if (!keep) {
          if (together()) return;
          note(room2, `${said(room2)} was left empty \u2014 ${lacking.map(why).join("; ")}`, [JUDGED_BY_PIECES]);
          return;
        }
        accept(room2, uses2, remaining);
        leftOutNotes();
        for (const l of lacking)
          note(room2, `the ${l.use} pieces were left out of ${said(room2)} \u2014 ${why(l)}`, [JUDGED_BY_PIECES]);
      };
      let upgrades = MAX_UPGRADE_CHECKS_PER_ROOM;
      const upgradeOf = (first2, accepted, landless = false) => {
        const uses2 = new Set(first2.map((p) => p.use));
        const families = new Set(first2.flatMap((p) => servedBy(wordOf(p))));
        const held = (i2) => [i2.category, ...i2.or ?? []].some((w) => families.has(familyOf(w)));
        if (opts.upgrade === false || upgrades === 0 || ![...uses2].every((u) => definingItems(u).every(held)))
          return null;
        const zone = wcWorld([], wcSrc);
        const kitchens = groups.filter((g) => uses2.has(g.use) && landingItems(g.items) !== null);
        if (kitchens.length === 0 && !intruded(first2, zone)) return null;
        const up = siteOf(zone);
        const count = (set) => {
          const m = /* @__PURE__ */ new Map();
          for (const p of set) m.set(wordOf(p), (m.get(wordOf(p)) ?? 0) + 1);
          return m;
        };
        const held1 = count(first2);
        const complete = (got, landed) => {
          const now = count(got);
          const most = MAX_PIECES_PER_ROOM + (landless && landed ? 1 : 0);
          if (got.length > most || [...held1].some(([w, n]) => (now.get(w) ?? 0) < n)) return null;
          return { got, landed };
        };
        const wanted = (items, trim, second) => trim ? items.filter((i2) => i2.required || i2 === second || held(i2)) : [...items];
        const lay = (trim) => {
          const got = [];
          const seconds = [];
          for (const g of groups) {
            if (!uses2.has(g.use)) continue;
            const land = landingItems(g.items);
            if (land) seconds.push(land.second);
            const items = wanted(land?.items ?? g.items, trim, land?.second);
            for (const [i2, item] of items.entries()) {
              const [c] = up.candidates(item, g.use, got, runAfter(items, i2), land ? items.slice(i2 + 1) : []);
              if (c) got.push(c);
              else if (item.required) return null;
            }
          }
          return complete(
            got,
            seconds.some((s) => got.some((p) => p.item === s))
          );
        };
        const layRunFirst = () => {
          const got = [];
          for (const g of groups) {
            if (!uses2.has(g.use)) continue;
            const land = landingItems(g.items);
            if (!land) {
              const items2 = wanted(g.items, true);
              for (const [i2, item] of items2.entries()) {
                const [c] = up.candidates(item, g.use, got, runAfter(items2, i2));
                if (c) got.push(c);
                else if (item.required) return null;
              }
              continue;
            }
            const items = wanted(runFirstOrder(land.items), true, land.second);
            const needed = (item) => item.required || item === land.second;
            let done = null;
            for (const start of up.candidates(items[0], g.use, got, items.slice(1, HOB_RUN))) {
              const mine = [start];
              for (const [i2, item] of items.entries()) {
                if (i2 === 0) continue;
                const row = [...got, ...mine];
                const after = i2 < HOB_RUN - 1 ? items.slice(i2 + 1, HOB_RUN) : runAfter(items, i2);
                const [c] = up.candidates(item, g.use, row, after);
                const p = c ?? (DETAIL[item.category]?.run ? void 0 : up.abutting(item, g.use, row)[0]);
                if (p) mine.push(p);
                else if (needed(item)) break;
              }
              if (items.every((item) => !needed(item) || mine.some((p) => p.item === item))) {
                done = mine;
                break;
              }
            }
            if (done === null) return null;
            got.push(...done);
          }
          return complete(got, true);
        };
        const ways = [];
        const own = lay(false);
        if (own !== null && (own.landed || intruded(first2, zone))) ways.push(own.got);
        if (landless && kitchens.length > 0) {
          const same = (a, b) => a.length === b.length && a.every((p, i2) => p.text === b[i2].text);
          for (const way of [lay(true), layRunFirst()])
            if (way?.landed && !ways.some((w) => same(w, way.got))) ways.push(way.got);
        }
        for (const [k, got] of ways.entries()) {
          if (k === 0) upgrades--;
          else if (budget > 0) budget--;
          else break;
          if (refusal(render(got.map((p) => p.text))) === null && !exceeds(measured, accepted)) return got;
        }
        return null;
      };
      const first = [];
      const absent = [];
      for (const g of groups) {
        const mine = [];
        let missing = null;
        for (const [i2, item] of g.items.entries()) {
          const [c] = site.candidates(item, g.use, [...first, ...mine], followers(g.items, i2));
          if (c) mine.push(c);
          else if (item.required) {
            missing = item;
            break;
          }
        }
        if (missing) absent.push({ use: g.use, item: missing, codes: null });
        else first.push(...mine);
      }
      if (first.length === 0) {
        if (together()) continue;
        if (absent[0]) note(room, `${nowhere(absent[0].item, absent[0].use)} \u2014 the room was left empty`);
        continue;
      }
      budget--;
      let blocking = refusal(render(first.map((p) => p.text)));
      if (blocking === null) {
        settle(
          room,
          uses,
          upgradeOf(first, measured, gainedCodes(before, measured).includes(NAMED_NOT_GATED)) ?? first,
          () => leftOut(absent)
        );
        continue;
      }
      const kept = [];
      const dropped = [];
      let took = null;
      for (const g of groups) {
        const mine = [];
        let failed = null;
        let why = null;
        for (const [i2, item] of g.items.entries()) {
          let ok = false;
          let tries = MAX_CHECKS_PER_PIECE;
          for (const c of site.candidates(item, g.use, [...kept, ...mine], followers(g.items, i2))) {
            if (tries === 0 || budget === 0) break;
            tries--;
            budget--;
            const refused = refusal(render([...kept, ...mine, c].map((p) => p.text)));
            if (refused === null) {
              mine.push(c);
              took = { codes: measured, pieces: kept.length + mine.length };
              ok = true;
              break;
            }
            why = refused;
            blocking = refused;
          }
          if (!ok && item.required) {
            failed = item;
            break;
          }
        }
        if (failed) dropped.push({ use: g.use, item: failed, codes: why });
        else kept.push(...mine);
      }
      if (kept.length === 0) {
        if (together()) continue;
        const failed = dropped[0]?.item;
        note(
          room,
          `furnishing ${said(room)} would raise ${blocking.join(", ")}, which the plan does not have now${failed ? ` (the required \`${failed.category}\` has no position that avoids it)` : ""} \u2014 the room was left empty`,
          blocking
        );
        continue;
      }
      let codes = took !== null && took.pieces === kept.length ? took.codes : null;
      if (codes === null && budget > 0 && groups.some((g) => landingItems(g.items) !== null)) {
        budget--;
        if (refusal(render(kept.map((p) => p.text))) === null) codes = measured;
      }
      const upgraded = codes !== null && gainedCodes(before, codes).includes(NAMED_NOT_GATED) ? upgradeOf(kept, codes, true) : null;
      settle(room, uses, upgraded ?? kept, () => leftOut(dropped));
    }
  }
  const written = runs.filter((r) => r.lines.length > 0);
  if (written.length === 0) return none(reported(), checks, rooms);
  return {
    source: render([]),
    changes,
    unresolved: reported(),
    changed: true,
    checks,
    rooms,
    inserts: written.map((r) => ({ at: r.at, text: r.wrap(r.lines) }))
  };
}
var instanceAdvice = (room, body) => `it belongs to a placed component instance, which finish leaves to you: furnish the component, or write \`furniture \u2026 in ${room.id}\` in ${body}`;
function storeysOf(ir, levels) {
  if (levels.length === 0) return [{ ir }];
  return lintStoreys(ir, levels, DEFAULT_RULESET.tolMm).map((st) => ({
    ir: st.ir,
    level: st.level,
    ...st.building ? { building: st.building } : {}
  }));
}
function flightsThrough(storeys, i) {
  const going = (st, dir) => (st ? verticalsOf(st.ir) : []).flatMap((v) => v.kind !== "elevator" && v.dir === dir ? piecesOf(v) : []);
  return [...going(storeys[i - 1], "up"), ...going(storeys[i + 1], "down")];
}
function floorGaps(st) {
  return floorGapsOf(st.ir.elements).map((g) => g.rect);
}
function usesOf(room) {
  const weight = (u) => (FURNISH_TABLE[u] ?? []).filter((i) => i.required).reduce((sum, i) => {
    const [along, depth] = footprints(i.category, i)[0] ?? [0, 0];
    return sum + along * depth;
  }, 0);
  return [...roomUses(room)].filter((u) => (FURNISH_TABLE[u]?.length ?? 0) > 0).map((u, i) => ({
    u,
    i,
    w: weight(u),
    free: (FURNISH_TABLE[u] ?? []).some((x) => x.place === "wall") ? 0 : 1
  })).sort((a, b) => a.free - b.free || b.w - a.w || a.i - b.i).map((x) => x.u);
}
function groupsFor(uses) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const use of uses) {
    const items = [];
    for (const item of FURNISH_TABLE[use] ?? []) {
      if (seen.has(item.category) || seen.size >= MAX_PIECES_PER_ROOM) continue;
      seen.add(item.category);
      items.push(item);
    }
    if (items.length > 0) out.push({ use, items });
  }
  return out;
}
var followers = (items, i) => items.slice(i + 1).filter((f) => f.required && DETAIL[f.category]?.run === true && !DETAIL[f.category]?.spill);
var runAfter = (items, i) => {
  const rest = items.slice(i + 1);
  const cut = rest.findIndex((f) => spills(f));
  return (cut < 0 ? rest : rest.slice(0, cut)).filter((f) => f.required && DETAIL[f.category]?.run === true);
};
function landingItems(items) {
  const hob = items.findIndex((i) => isCookingSurface(i.category));
  const land = items.findIndex((i, k) => k > hob && i.required && DETAIL[i.category]?.landing === true);
  if (hob < 0 || land < 0) return null;
  const second = { ...items[land], required: false };
  const out = items.filter((_, k) => k !== land);
  out.splice(hob, 0, items[land]);
  out.splice(hob + 2, 0, second);
  return { items: out, second };
}
var HOB_RUN = 3;
function runFirstOrder(items) {
  const at = items.findIndex((i) => isCookingSurface(i.category)) - 1;
  return [...items.slice(at, at + HOB_RUN), ...items.slice(0, at), ...items.slice(at + HOB_RUN)];
}
var wordOf = (p) => p.text.split(" ")[1] ?? p.item.category;
var pieceOf = (p) => ({
  category: wordOf(p),
  at: { x: p.rect.x, y: p.rect.y },
  size: { w: p.rect.w, h: p.rect.h },
  rotate: p.edge === null ? 0 : rotateForBackEdge(p.edge)
});
function intruded(set, walls) {
  const pieces = set.map(pieceOf);
  return pieces.some(
    (f, i) => isWc(f.category) && !wcZoneClear(
      f,
      pieces.filter((_, j) => j !== i),
      walls
    )
  );
}
function exceeds(after, ref) {
  const more = (now, was) => [...now].some(([c, n]) => n > (was?.get(c) ?? 0));
  return after.errors || more(after.codes, ref.codes) || [...after.profiles ?? []].some(([k, m]) => more(m, ref.profiles?.get(k))) || [...after.storeys ?? []].some(([k, m]) => more(m, ref.storeys?.get(k)));
}
function wetSet(site, groups, wcSrc, accepts) {
  const items = groups.flatMap((g) => g.items.map((item) => ({ item, use: g.use })));
  const head = items[0];
  if (head === void 0 || !isWc(head.item.category)) return null;
  const positions = (item, use, set) => {
    const out = /* @__PURE__ */ new Map();
    for (const p of [...site.candidates(item, use, set), ...site.abutting(item, use, set)])
      if (!out.has(p.text)) out.set(p.text, p);
    return [...out.values()];
  };
  const complete = (i, set) => {
    const next = items[i];
    if (next === void 0) return set;
    for (const c of positions(next.item, next.use, set)) {
      const row = [...set, c];
      if (!wcSidesClear(row, wcSrc)) continue;
      const done = complete(i + 1, row);
      if (done) return done;
    }
    return null;
  };
  let checks = MAX_SET_CHECKS_PER_ROOM;
  for (const pan of positions(head.item, head.use, [])) {
    if (checks === 0) break;
    if (!wcSidesClear([pan], wcSrc)) continue;
    const set = complete(1, [pan]);
    if (set === null) continue;
    checks--;
    if (accepts(set.map((p) => p.text))) return set;
  }
  return null;
}
function wcSidesClear(set, src) {
  const pieces = set.map(pieceOf);
  const world = wcWorld(pieces, src);
  return pieces.every((f, i) => {
    if (!isWc(f.category)) return true;
    const m = measureWcSides(set[i].rect, f.rotate, WC_SIDE_MM, world, f);
    return m === null || !m.sides.some((s) => isShort(s, m.depth));
  });
}
function footprints(category, item) {
  if (item.sizes && category === item.category) return item.sizes;
  const fp = defaultFootprint(category);
  return fp ? [[fp.along, fp.depth]] : item.sizes ?? [];
}
function standsIn(foot, floor, eps = 1) {
  if (polygonsOverlap(rectRing(foot), floor, eps)) return true;
  const c = { x: foot.x + foot.w / 2, y: foot.y + foot.h / 2 };
  return distToPolygonEdge(c, floor) > eps && pointInPolygon(c.x, c.y, floor);
}
var footOf = (f) => ({ x: f.at.x, y: f.at.y, w: f.size.w, h: f.size.h });
function beyondBand(f) {
  const m = Math.min(ROOM_CONTAINMENT_SLACK_MM, f.size.w / 2, f.size.h / 2);
  return { x: f.at.x + m, y: f.at.y + m, w: f.size.w - 2 * m, h: f.size.h - 2 * m };
}
function roomsByFill(ir) {
  const furniture = ir.elements.filter((e) => e.kind === "furniture");
  const rooms = new Set(ir.elements.filter((e) => e.kind === "room").map((e) => e.id));
  const empty = [];
  const reported = [];
  const unlisted = [];
  for (const e of ir.elements) {
    if (e.kind !== "room" || e._unplaced) continue;
    const uses = usesOf(e);
    const floor = roomRing(e);
    const declaredHere = (f) => f.room === e.id;
    const held = furniture.filter(
      (f) => f.room === void 0 || !rooms.has(f.room) ? standsIn(footOf(f), floor) : declaredHere(f) ? standsIn(footOf(f), floor) : standsIn(beyondBand(f), floor, 0)
    );
    if (held.length === 0) {
      const strayed = furniture.filter(declaredHere);
      if (strayed.length > 0) reported.push({ room: e, strayed: [...new Set(strayed.map((f) => f.category))] });
      else (uses.length === 0 ? unlisted : empty).push(e);
      continue;
    }
    if (uses.length === 0) continue;
    const families = new Set(held.flatMap(servedByPiece));
    const holds = (i) => [i.category, ...i.or ?? []].some((w) => families.has(familyOf(w)));
    const missing = [];
    for (const use of uses) {
      const categories = (FURNISH_TABLE[use] ?? []).filter((i) => i.required && !holds(i)).map((i) => i.category);
      if (categories.length > 0) missing.push({ use, categories });
    }
    if (missing.length > 0) reported.push({ room: e, missing });
  }
  return { empty, reported, unlisted };
}
var EDGES = ["top", "right", "bottom", "left"];
var OPPOSITE = { top: "bottom", bottom: "top", left: "right", right: "left" };
var ANCHORS = {
  top: ["top-left", "top", "top-right"],
  bottom: ["bottom-left", "bottom", "bottom-right"],
  left: ["top-left", "left", "bottom-left"],
  right: ["top-right", "right", "bottom-right"]
};
var Site = class {
  constructor(room, walls, segs, passages, doors, exits, stairs, gaps, windows, zone = null) {
    this.room = room;
    this.passages = passages;
    this.doors = doors;
    this.exits = exits;
    this.stairs = stairs;
    this.gaps = gaps;
    this.zone = zone;
    const rect = { x: room.at.x, y: room.at.y, w: room.size.w, h: room.size.h };
    const x1 = rect.x + rect.w;
    const y1 = rect.y + rect.h;
    const ring = room.poly;
    this.ring = ring;
    const scanned = ring ? walls.filter((w) => w.status !== "demolish") : walls;
    const scannedSegs = ring ? scanned.flatMap((w) => segmentsOfWall(w)) : segs;
    this.faceOf = (run, edge) => innerFaceOfRoomEdge(runRect(run), edge, scanned, FIXTURE_WALL_TOL_MM, scannedSegs);
    this.bands = ring ? scannedSegs.flatMap(wallBand) : [];
    const sides = ring ? {
      top: extremeRuns(ring, "top"),
      bottom: extremeRuns(ring, "bottom"),
      left: extremeRuns(ring, "left"),
      right: extremeRuns(ring, "right")
    } : null;
    const scanOf = (edge) => {
      const runs = sides?.[edge];
      if (!runs) return rect;
      return runs.length === 1 ? runRect(runs[0]) : null;
    };
    const backing = (edge) => {
      const scan = scanOf(edge);
      if (scan === null) return null;
      const seg = backingWallForRoomEdge(scan, edge, scanned, FIXTURE_WALL_TOL_MM, scannedSegs);
      const face = innerFaceOfRoomEdge(scan, edge, scanned, FIXTURE_WALL_TOL_MM, scannedSegs);
      return seg && face !== null ? { seg, face } : null;
    };
    const back = { top: backing("top"), right: backing("right"), bottom: backing("bottom"), left: backing("left") };
    this.clear = {
      x0: back.left?.face ?? rect.x,
      y0: back.top?.face ?? rect.y,
      x1: back.right?.face ?? x1,
      y1: back.bottom?.face ?? y1
    };
    const floor = {
      x: this.clear.x0,
      y: this.clear.y0,
      w: this.clear.x1 - this.clear.x0,
      h: this.clear.y1 - this.clear.y0
    };
    this.floors = ring ? (ringParts(ring) ?? []).map((p) => ({ x: p.x0, y: p.y0, w: p.x1 - p.x0, h: p.y1 - p.y0 })) : [floor];
    this.nearStair = stairs.some((z) => this.floors.some((f) => rectsOverlap(z, f)));
    this.nearGap = gaps.some((z) => this.floors.some((f) => rectsOverlap(z, f)));
    const onEdge = (p, edge) => {
      const horizontal = edge === "top" || edge === "bottom";
      const fixed = edge === "top" ? rect.y : edge === "bottom" ? y1 : edge === "left" ? rect.x : x1;
      const runs = sides?.[edge];
      const [off, along, lo, hi] = runs ? [horizontal ? p.y - fixed : p.x - fixed, horizontal ? p.x : p.y, runs[0].lo, runs[runs.length - 1].hi] : horizontal ? [p.y - fixed, p.x, rect.x, x1] : [p.x - fixed, p.y, rect.y, y1];
      return Math.abs(off) <= ON_EDGE_MM && along >= lo - EPS && along <= hi + EPS ? along : null;
    };
    const all = EDGES.map((edge) => {
      const horizontal = edge === "top" || edge === "bottom";
      const seg = back[edge]?.seg ?? null;
      const run = sides?.[edge].length === 1 ? sides[edge][0] : void 0;
      const [lo, hi] = run ? clearRun(run, ring, this.faceOf) : horizontal ? [this.clear.x0, this.clear.x1] : [this.clear.y0, this.clear.y1];
      const [a, b] = seg ? horizontal ? [seg.a.x, seg.b.x] : [seg.a.y, seg.b.y] : [lo, hi];
      const spans = (els) => els.flatMap((el) => {
        const at = onEdge(el.at, edge);
        return at === null ? [] : [[at - el.width / 2, at + el.width / 2]];
      });
      return {
        edge,
        horizontal,
        seg,
        ref: seg ? wallRef2(seg, walls, edge) : null,
        lo,
        hi,
        segLo: Math.max(lo, Math.min(a, b)),
        segHi: Math.min(hi, Math.max(a, b)),
        mid: run ? (run.lo + run.hi) / 2 : horizontal ? rect.x + rect.w / 2 : rect.y + rect.h / 2,
        windows: spans(windows),
        doors: spans(passages).length
      };
    });
    this.all = all;
    this.walled = all.filter((e) => e.seg !== null).length;
    this.named = all.filter((e) => e.ref !== null).length;
    this.edges = all.filter((e) => e.seg !== null).map((e, i) => ({ e, i })).sort(
      (p, q) => Math.min(p.e.doors, 1) - Math.min(q.e.doors, 1) || Math.min(p.e.windows.length, 1) - Math.min(q.e.windows.length, 1) || q.e.hi - q.e.lo - (p.e.hi - p.e.lo) || p.i - q.i
    ).map((p) => p.e);
    const behind = this.edges.map((e) => ({ e, wall: walls.find((w) => w.id === e.seg.wallId) }));
    this.derived = behind.flatMap(
      ({ e, wall }) => wall?._derived !== void 0 ? [{ edge: e.edge, wall, doors: e.doors }] : []
    );
    this.handWritten = behind.filter(({ wall }) => wall !== void 0 && wall._derived === void 0).length;
  }
  room;
  passages;
  doors;
  exits;
  stairs;
  gaps;
  zone;
  clear;
  edges;
  all;
  /** The room's floor as rectangles: its one clear rectangle, or a ring's parts. */
  floors;
  /** A polygon's ring; absent on a rectangle, whose path reads none of the members below. */
  ring;
  /** The bands of the straight walls of the storey, which a piece on a polygon's floor keeps off. */
  bands;
  /** The inner face of the wall behind a polygon's run, as `flush` resolves it. */
  faceOf;
  /** How many of the four edges have a wall behind them. */
  walled;
  /** How many of those walls a statement can name: an authored `id=` no other wall shares. */
  named;
  /** Each edge with a wall behind it that a `walls from rooms` statement derived, in the order the
   *  stage tries the edges ({@link Site.edges}), with that wall and how many doors and openings
   *  stand on the edge. No statement can name such a wall: it has no author-facing id (ADR 0028 §3). */
  derived;
  /** How many of its edges have an authored wall behind them (one the source writes). */
  handWritten;
  /** Does a flight or a landing claim some of this room's floor? */
  nearStair;
  /** Does a void or a shaft take some of this room's floor? */
  nearGap;
  /**
   * Every position for `item` that clears the room's geometry and `placed`, in the fixed
   * order. A `run` piece stands next to the last wall piece of its OWN use and nowhere else,
   * so a use's run is one unbroken row; a piece with `after` is offered only where each of
   * those can then join the run.
   */
  candidates(item, use, placed, after = [], prefer = []) {
    const out = [];
    for (const category of [item.category, ...item.or ?? []]) {
      const detail = DETAIL[category] ?? {};
      for (const [along, depth] of footprints(category, item)) {
        const here = [];
        const late = [];
        const offer = (made, windowOn) => {
          if (!made) return;
          const p = { ...made, use };
          if (!this.fits(p, placed)) return;
          if (!(windowOn && this.glazed(p))) here.push(p);
          else if (!detail.tall && !isCookingSurface(category)) late.push(p);
        };
        if (item.place === "centre") {
          const wide = this.clear.x1 - this.clear.x0 >= this.clear.y1 - this.clear.y0;
          for (const turned of wide ? [false, true] : [true, false])
            offer(this.centred(item, category, along, depth, turned), false);
          for (const e of this.edges) offer(this.anchored(item, category, e, 1, along, depth, OFF_WALL_MM), false);
        } else if (item.place === "front") {
          const behind = placed[placed.length - 1];
          const e = behind?.middle ? this.edges.find((x) => x.edge === behind.edge) : void 0;
          if (behind && e)
            offer(this.anchored(item, category, e, 1, along, depth, behind.depth + (detail.gap ?? 0)), true);
        } else {
          const mate = detail.run ? [...placed].reverse().find((q) => q.item.place === "wall" && q.use === use) : void 0;
          const next = mate?.against ? this.edges.find((x) => x.edge === mate.edge) : void 0;
          if (mate) {
            if (next) {
              offer(this.against(item, category, next, mate.hi + along / 2, along, depth), true);
              offer(this.against(item, category, next, mate.lo - along / 2, along, depth), true);
            }
          }
          if (mate && spills(item, category)) {
            out.push(...here.splice(0), ...late.splice(0));
          }
          if (!mate || spills(item, category)) {
            const at = (e, slot) => {
              if (item.place !== "wall" || !e.ref) {
                offer(this.anchored(item, category, e, slot, along, depth, 0), true);
                return;
              }
              const off = isWc(category) ? Math.max(along / 2, WC_SIDE_MM) : along / 2;
              const c = slot === 0 ? e.segLo + off : slot === 2 ? e.segHi - off : (e.segLo + e.segHi) / 2;
              offer(this.against(item, category, e, c, along, depth), true);
            };
            if (detail.middle) for (const e of this.edges) at(e, 1);
            for (const e of this.edges)
              for (const slot of detail.middle ? [0, 2] : [0, 2, 1]) at(e, slot);
          }
        }
        out.push(...here, ...late);
      }
    }
    if (after.length === 0 && prefer.length === 0) return out;
    const follows = (c, list) => {
      const row = [...placed, c];
      for (const f of list) {
        const [n] = this.candidates(f, use, row);
        if (!n) return false;
        row.push(n);
      }
      return true;
    };
    const kept = out.filter((c) => follows(c, after));
    const yes = prefer.length === 0 ? kept : kept.filter((c) => follows(c, prefer));
    return yes.length === kept.length ? kept : [...yes, ...kept.filter((c) => !yes.includes(c))];
  }
  /**
   * The positions of a services fixture along each wall a statement can name where it abuts
   * something already decided: one end against the end of a placed piece or of its front
   * strip, or against the end of a door's approach on this room's floor (PS2.45). The stage's
   * corners and wall middles never stand a basin in the gap between a door's approach and the
   * floor kept in front of a pan, which is often the one place a small WC room has for it.
   * Filtered by {@link fits} and, for a tall piece, by {@link glazed} as {@link candidates}
   * filters; a piece under a window is offered after every other. At most
   * `2 × (approaches + 2 × placed)` positions per wall, per word and footprint. Only the
   * set search ({@link wetSet}) asks for these, so the piece-by-piece run is as it was.
   */
  abutting(item, use, placed) {
    if (item.place !== "wall") return [];
    const ends = [
      ...placed.flatMap((q) => q.strip ? [q.rect, q.strip] : [q.rect]),
      ...this.passages.flatMap((d) => {
        const r = doorLandingRect(d, LANDING_MM);
        return r && this.floors.some((f) => rectsOverlap(r, f)) ? [r] : [];
      }),
      ...this.exits.map((x) => x.strip)
    ];
    const here = [];
    const late = [];
    for (const category of [item.category, ...item.or ?? []])
      for (const [along, depth] of footprints(category, item))
        for (const e of this.edges) {
          if (!e.ref) continue;
          const at = ends.flatMap((o) => {
            const [lo, hi] = e.horizontal ? [o.x, o.x + o.w] : [o.y, o.y + o.h];
            return [lo - along / 2, hi + along / 2];
          });
          for (const centre of [...new Set(at)].sort((a, b) => a - b)) {
            const made = this.against(item, category, e, centre, along, depth);
            if (!made) continue;
            const p = { ...made, use };
            if (!this.fits(p, placed)) continue;
            if (!this.glazed(p)) here.push(p);
            else if (!DETAIL[category]?.tall && !isCookingSurface(category)) late.push(p);
          }
        }
    return [...here, ...late];
  }
  /** Is the piece against a wall under a window — the wall behind it, or the one beside a corner? */
  glazed(p) {
    const r = p.rect;
    const c = this.clear;
    return this.all.some((e) => {
      const off = e.edge === "top" ? r.y - c.y0 : e.edge === "bottom" ? c.y1 - (r.y + r.h) : e.edge === "left" ? r.x - c.x0 : c.x1 - (r.x + r.w);
      if (p.edge !== e.edge && Math.abs(off) > 1) return false;
      const [lo, hi] = e.horizontal ? [r.x, r.x + r.w] : [r.y, r.y + r.h];
      return e.windows.some(([a, b]) => Math.min(b, hi) - Math.max(a, lo) > 1);
    });
  }
  /** `against wall <id> offset <mm>`: a services fixture centred at `c` along the edge. */
  against(item, category, e, c, along, depth) {
    const ref = e.ref;
    if (!ref || !e.seg) return null;
    const offset = Math.round((c - ref.from) * ref.sign);
    const centre = ref.from + offset * ref.sign;
    if (centre - along / 2 < e.segLo - EPS || centre + along / 2 > e.segHi + EPS) return null;
    const line = e.horizontal ? e.seg.a.y : e.seg.a.x;
    const inward = e.edge === "top" || e.edge === "left" ? 1 : -1;
    const near = line + inward * e.seg.thickness / 2;
    const rect = this.rectAt(e, centre - along / 2, inward > 0 ? near : near - depth, along, depth);
    const fp = defaultFootprint(category);
    const sized = fp && (fp.along !== along || fp.depth !== depth) ? ` size ${fmtSource(along)}x${fmtSource(depth)}` : "";
    const text = [
      `furniture ${category} against wall ${ref.id}`,
      ...ref.segment !== null ? [`segment ${ref.segment}`] : [],
      `offset ${fmtSource(offset)} side ${ref.side}${sized} in ${this.room.id}`
    ].join(" ");
    return this.piece(item, category, text, rect, e.edge, false, true, centre - along / 2, along, depth);
  }
  /** `in <room> anchor <corner or edge> flush [inset]`: slot 0/2 are the corners, 1 the middle. */
  anchored(item, category, e, slot, along, depth, inset) {
    const rect = this.ring ? this.onRing(e, slot, along, depth, inset) : this.onClear(e, slot, along, depth, inset);
    if (rect === null) return null;
    const start = e.horizontal ? rect.x : rect.y;
    const faces = DETAIL[category]?.faces === true;
    const text = [
      `furniture ${category} in ${this.room.id} anchor ${ANCHORS[e.edge][slot]} flush`,
      ...inset > 0 ? [`inset ${fmtSource(inset)}`] : [],
      `size ${fmtSource(rect.w)}x${fmtSource(rect.h)}`,
      `rotate ${rotateForBackEdge(faces ? OPPOSITE[e.edge] : e.edge)}`
    ].join(" ");
    return this.piece(item, category, text, rect, e.edge, slot === 1, false, start, along, inset + depth);
  }
  /** Where `anchor <that slot of e> flush` puts a piece in a rectangular room. */
  onClear(e, slot, along, depth, inset) {
    const start = slot === 0 ? e.lo : slot === 2 ? e.hi - along : e.mid - along / 2;
    const face = e.edge === "top" ? this.clear.y0 : e.edge === "bottom" ? this.clear.y1 : e.edge === "left" ? this.clear.x0 : this.clear.x1;
    const inward = e.edge === "top" || e.edge === "left" ? 1 : -1;
    const near = inward > 0 ? face + inset : face - inset - depth;
    return this.rectAt(e, start, near, along, depth);
  }
  /**
   * Where `anchor <that slot of e> flush` puts a piece on a polygon: the footprint the compiler
   * resolves, by its own arithmetic, or null when no such anchor stands on the ring (a corner in
   * the notch of an L). The inset is the anchor's, on both its edges.
   */
  onRing(e, slot, along, depth, inset) {
    const runs = anchorRuns(this.ring, ANCHORS[e.edge][slot]);
    if (typeof runs === "string") return null;
    const [w, h] = e.horizontal ? [along, depth] : [depth, along];
    return { ...anchoredAt(runs, w, h, inset, (edge) => this.faceOf(runs[edge], edge)), w, h };
  }
  /** `in <room> anchor center`: the long side along the room's long side unless `turned`. Null on
   *  a polygon, where the middle of the outline may not be floor and no anchor reads it. */
  centred(item, category, along, depth, turned) {
    if (this.ring) return null;
    const [w, h] = turned ? [depth, along] : [along, depth];
    const r = this.room;
    const rect = { x: r.at.x + r.size.w / 2 - w / 2, y: r.at.y + r.size.h / 2 - h / 2, w, h };
    const text = `furniture ${category} in ${r.id} anchor center size ${fmtSource(w)}x${fmtSource(h)} rotate ${turned ? 90 : 0}`;
    return { item, text, rect, strip: null, edge: null, middle: false, against: false, lo: 0, hi: 0, depth: 0 };
  }
  rectAt(e, start, near, along, depth) {
    return e.horizontal ? { x: start, y: near, w: along, h: depth } : { x: near, y: start, w: depth, h: along };
  }
  piece(item, category, text, rect, edge, middle, against, lo, along, depth) {
    const clear = Math.max(frontClearanceMm(category), DETAIL[category]?.front ?? 0);
    const strip = clear <= 0 ? null : edge === "top" ? { x: rect.x, y: rect.y + rect.h, w: rect.w, h: clear } : edge === "bottom" ? { x: rect.x, y: rect.y - clear, w: rect.w, h: clear } : edge === "left" ? { x: rect.x + rect.w, y: rect.y, w: clear, h: rect.h } : { x: rect.x - clear, y: rect.y, w: clear, h: rect.h };
    return { item, text, rect, strip, edge, middle, against, lo, hi: lo + along, depth };
  }
  /** Is the piece on the room's clear floor, off every door's approach and swing, off every flight
   *  and landing (its front strip as well: that is floor it is used from), and clear of `placed`?
   *  Inside an exterior exit it may stand only where the clear stretch `W_EXIT_APPROACH_BLOCKED`
   *  asks is left with every piece placed (counting a rug, which the rule does not: stricter). */
  fits(p, placed) {
    const c = this.clear;
    const { ring, bands } = this;
    const inside = (r) => ring ? rectInRing(r, ring) && !bands.some((b) => rectsOverlap(b, r)) : r.x >= c.x0 - EPS && r.y >= c.y0 - EPS && r.x + r.w <= c.x1 + EPS && r.y + r.h <= c.y1 + EPS;
    if (p.rect.w <= 0 || p.rect.h <= 0 || !inside(p.rect) || p.strip && !inside(p.strip)) return false;
    const taken = (z) => rectsOverlap(z, p.rect) || p.strip !== null && rectsOverlap(z, p.strip);
    if (this.stairs.some(taken) || this.gaps.some(taken)) return false;
    const behind = p.item.place === "front" ? placed[placed.length - 1] : void 0;
    for (const q of placed) {
      if (rectsOverlap(p.rect, q.rect)) return false;
      if (q !== behind && q.strip && rectsOverlap(p.rect, q.strip)) return false;
      if (p.strip && rectsOverlap(p.strip, q.rect)) return false;
    }
    for (const d of this.passages) {
      const landing = doorLandingRect(d, LANDING_MM);
      if (landing && rectsOverlap(landing, p.rect)) return false;
    }
    for (const d of this.doors)
      for (const swing of doorLeaves(d)) if (sectorIntersectsRect(swing, p.rect, SWING_MM)) return false;
    for (const x of this.exits) {
      if (!rectsOverlap(x.strip, p.rect)) continue;
      const hit = [p.rect, ...placed.map((q) => q.rect)].filter((r) => rectsOverlap(x.strip, r));
      const block = openingBlock(x.door, x.depth, hit);
      if (block && block.stretch < Math.min(x.door.width, DOORWAY_WIDTH_MM)) return false;
    }
    return this.zone === null || wcZoneClear(pieceOf(p), placed.map(pieceOf), this.zone);
  }
};
function wallBand(s) {
  if (s.arc) return [];
  const half = s.thickness / 2;
  if (s.a.y === s.b.y)
    return [{ x: Math.min(s.a.x, s.b.x), y: s.a.y - half, w: Math.abs(s.b.x - s.a.x), h: s.thickness }];
  if (s.a.x === s.b.x)
    return [{ x: s.a.x - half, y: Math.min(s.a.y, s.b.y), w: s.thickness, h: Math.abs(s.b.y - s.a.y) }];
  return [];
}
function clearRun(run, ring, faceOf) {
  const cut = (v, edge) => {
    const [x, y] = run.vertical ? [run.c, v] : [v, run.c];
    const i = ring.findIndex((p) => p.x === x && p.y === y);
    const near = [ring[(i + ring.length - 1) % ring.length], ring[(i + 1) % ring.length]];
    const turn = near.find((q) => run.vertical ? q.y === y && q.x !== x : q.x === x && q.y !== y);
    if (!turn) return v;
    const [p0, p1] = run.vertical ? [x, turn.x] : [y, turn.y];
    return faceOf({ vertical: !run.vertical, c: v, lo: Math.min(p0, p1), hi: Math.max(p0, p1) }, edge) ?? v;
  };
  return run.vertical ? [cut(run.lo, "top"), cut(run.hi, "bottom")] : [cut(run.lo, "left"), cut(run.hi, "right")];
}
function unnamedWalls(site, use) {
  const run = `the ${use} run stands its pieces side by side, which only \`against wall \u2026 offset\` can write`;
  if (site.derived.length === 0)
    return `, and no wall behind it has an \`id=\` of its own for \`against wall\` to name: ${run}`;
  const lead = `, and no wall behind it has a name for \`against wall\` to write: ${run}; \`walls from rooms\` names none of the walls it derives`;
  const byHand = site.handWritten > 0 ? "give a wall written by hand an `id=`" : null;
  const why = ({ wall }) => {
    const d = wall._derived;
    if (d.open !== void 0)
      return "is opened by an `open between` (an authored wall there is refused, `E_WALL_BETWEEN_OPEN`)";
    return d.ring === "inner" ? "is a courtyard's ring" : null;
  };
  const typeable = site.derived.filter((b) => why(b) === null);
  const pick = typeable.find((b) => b.doors === 0) ?? typeable[0];
  if (pick === void 0) {
    const reasons = [...new Set(site.derived.map((b) => why(b)))];
    return `${lead}, and each one behind the room ${reasons.join(" or ")}${byHand ? `: ${byHand}` : ""}`;
  }
  const w = pick.wall;
  const pair = w._derived.between;
  const head = `\`wall id=<name> ${w.category} thickness ${fmtSource(w.thickness)}${w.status !== void 0 ? ` status ${w.status}` : ""}`;
  const quoted = pair !== void 0 ? `${head} between ${pair[0]} and ${pair[1]}\`` : `${head} around [<rooms>]\` listing every room the outline goes round`;
  return `${lead}, so write the one behind the room's ${pick.edge} edge yourself, as ${quoted}, which takes over the span \`walls from rooms\` derived there${byHand ? `, or ${byHand}` : ""}`;
}
function wallRef2(seg, walls, edge) {
  const wall = walls.find((w) => w.id === seg.wallId);
  if (wall?._idAuthored !== true || wall._instance !== void 0 || !IDENT.test(wall.id)) return null;
  if (walls.filter((w) => w.id === wall.id || w.category === wall.id).length !== 1) return null;
  const d = unit(sub(seg.b, seg.a));
  const left = normal(d);
  const inward = edge === "top" ? { x: 0, y: 1 } : edge === "bottom" ? { x: 0, y: -1 } : edge === "left" ? { x: 1, y: 0 } : { x: -1, y: 0 };
  const horizontal = edge === "top" || edge === "bottom";
  return {
    id: wall.id,
    segment: segmentsOfWall(wall).length > 1 ? seg.index : null,
    side: left.x * inward.x + left.y * inward.y > 0 ? "left" : "right",
    from: horizontal ? seg.a.x : seg.a.y,
    sign: (horizontal ? d.x : d.y) > 0 ? 1 : -1
  };
}
var BLANK = /^[ \t]*$/;
var BLANK_OR_COMMENT = /^[ \t]*(#.*)?$/;
var SHELL_KINDS = new Set(kindsWith("shell"));
function blockOf(source, plan, level) {
  if (level === void 0) return insertionPoint(source, plan.body, plan.bodyStart);
  const node = plan.body.find((s) => s.kind === "level" && s.level === level);
  const header = node.span.start;
  const open = lex(source).tokens.find((t) => t.type === "lcurly" && t.start >= header);
  return insertionPoint(source, node.body, open.end, true);
}
function insertionPoint(source, body, bodyStart, storey = false) {
  const eol = source.includes("\r\n") ? "\r\n" : "\n";
  const lineStart = (at) => source.lastIndexOf("\n", at - 1) + 1;
  const lineEnd = (at) => {
    const i = source.indexOf("\n", at);
    if (i < 0) return source.length;
    return i > 0 && source[i - 1] === "\r" ? i - 1 : i;
  };
  const last = (kinds) => {
    let best = null;
    for (const s of body) {
      const span = s.span;
      if (span && kinds(s.kind) && (!best || span.end > best.end)) best = span;
    }
    return best;
  };
  const after = last((k) => k === "furniture") ?? last((k) => SHELL_KINDS.has(k));
  if (after && BLANK_OR_COMMENT.test(source.slice(after.end, lineEnd(after.end)))) {
    const lead2 = source.slice(lineStart(after.start), after.start);
    const indent3 = BLANK.test(lead2) ? lead2 : "  ";
    return { at: lineEnd(after.end), wrap: (lines) => lines.map((l) => `${eol}${indent3}${l}`).join("") };
  }
  const toks = lex(source).tokens;
  const open = toks.findIndex((t) => t.type === "lcurly" && t.end === bodyStart);
  let depth = 0;
  let close = source.length;
  for (const t of toks.slice(open + 1)) {
    if (t.type === "lcurly") depth++;
    else if (t.type === "rcurly" && depth-- === 0) {
      close = t.start;
      break;
    }
  }
  const outer = /^[ \t]*/.exec(source.slice(lineStart(bodyStart)))[0];
  const indent2 = `${outer}  `;
  if (BLANK.test(source.slice(lineStart(close), close)) && lineStart(close) > 0) {
    const at = lineStart(close);
    return { at, wrap: (lines) => lines.map((l) => `${indent2}${l}${eol}`).join("") };
  }
  const lead = source.slice(lineStart(close), close);
  const blanks = lead.length - lead.trimEnd().length;
  const pad = blanks === 0 || storey ? outer.slice(blanks) : "";
  return {
    at: close - blanks,
    wrap: (lines) => `${lines.map((l) => `${eol}${indent2}${l}`).join("")}${eol}${pad}`
  };
}

// src/backends/error-svg.ts
var PAD_X = 28;
var PAD_Y = 24;
var TITLE_FS = 20;
var SUB_FS = 13;
var CODE_FS = 13;
var MSG_FS = 14;
var FIX_FS = 13;
var MSG_LH = 19;
var FIX_LH = 18;
var CHIP_LINE_H = 22;
var ROW_PAD = 12;
var ROW_GAP = 12;
var ACCENT_W = 4;
var ROW_INNER_X = 16;
var ERROR_ACCENT = "#d64545";
var WARN_ACCENT = "#c9922e";
function wrapText(text, maxChars) {
  if (maxChars <= 0 || text.length <= maxChars) return [text];
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  const lines = [];
  let cur = "";
  for (const w of words) {
    let word = w;
    while (word.length > maxChars) {
      if (cur !== "") {
        lines.push(cur);
        cur = "";
      }
      lines.push(word.slice(0, maxChars));
      word = word.slice(maxChars);
    }
    if (cur === "") cur = word;
    else if (cur.length + 1 + word.length <= maxChars) cur += " " + word;
    else {
      lines.push(cur);
      cur = word;
    }
  }
  if (cur !== "") lines.push(cur);
  return lines.length > 0 ? lines : [""];
}
function charBudget(pxWidth, fontSize) {
  return Math.max(1, Math.floor(pxWidth / (fontSize * 0.55)));
}
function renderCompileErrorSvg(source, diagnostics) {
  return renderErrorCard(source, diagnostics, {}, catalogFix);
}
function renderErrorCard(source, diagnostics, opts, fixOf) {
  const theme = opts.theme ?? DEFAULT_THEME;
  const W = opts.width ?? 800;
  const maxRows = opts.maxRows ?? 20;
  const nErrors = diagnostics.filter((d) => d.severity === "error").length;
  const nWarnings = diagnostics.length - nErrors;
  const contentW = W - PAD_X * 2;
  const textW = contentW - ACCENT_W - ROW_INNER_X * 2;
  const msgBudget = charBudget(textW, MSG_FS);
  const fixBudget = charBudget(textW - 34, FIX_FS);
  const cardBg = theme.roomFill;
  const border = theme.annotationMuted;
  const titleColor = theme.roomLabel;
  const muted = theme.annotationMuted;
  const bodyColor = theme.roomLabel;
  const chipBg = theme.pocheBase;
  const chipText = theme.wallStroke;
  const rowBg = theme.bg;
  const shown = diagnostics.slice(0, maxRows);
  const overflow = diagnostics.length - shown.length;
  const rows = shown.map((d) => {
    const at = d.span && d.file === void 0 ? offsetToLineCol(source, d.span.start) : void 0;
    const fix = diagnosticFix(d, fixOf);
    const accent = d.severity === "error" ? ERROR_ACCENT : WARN_ACCENT;
    const location = at ? `line ${at.line}:${at.col}` : "";
    const msgLines = wrapText(d.message, msgBudget);
    const fixLines = fix ? wrapText(`Fix: ${fix}`, fixBudget) : [];
    const bodyH = msgLines.length * MSG_LH + (fixLines.length > 0 ? 6 + fixLines.length * FIX_LH : 0);
    const height = ROW_PAD + CHIP_LINE_H + 4 + bodyH + ROW_PAD;
    return { accent, severity: d.severity, code: d.code || "", location, msgLines, fixLines, height };
  });
  const headerH = PAD_Y + TITLE_FS + 8 + SUB_FS + 16;
  const rowsH = rows.reduce((s, r) => s + r.height, 0) + Math.max(0, rows.length - 1) * ROW_GAP;
  const overflowH = overflow > 0 ? ROW_GAP + SUB_FS + 4 : 0;
  const H = headerH + (rows.length > 0 ? ROW_GAP : 0) + rowsH + overflowH + PAD_Y;
  const out = [];
  out.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${fmt2(W)}" height="${fmt2(H)}" viewBox="0 0 ${fmt2(W)} ${fmt2(H)}" font-family="${theme.font}">`
  );
  out.push(`<rect x="0" y="0" width="${fmt2(W)}" height="${fmt2(H)}" fill="${cardBg}"/>`);
  out.push(
    `<rect x="0.5" y="0.5" width="${fmt2(W - 1)}" height="${fmt2(H - 1)}" fill="none" stroke="${border}" stroke-width="1"/>`
  );
  const titleY = PAD_Y + TITLE_FS;
  out.push(
    `<rect x="${fmt2(PAD_X)}" y="${fmt2(PAD_Y + 2)}" width="4" height="${fmt2(TITLE_FS)}" fill="${ERROR_ACCENT}"/>`
  );
  out.push(
    `<text x="${fmt2(PAD_X + 14)}" y="${fmt2(titleY)}" font-size="${fmt2(TITLE_FS)}" font-weight="700" fill="${titleColor}">ArchLang \u2014 could not render</text>`
  );
  const counts = `${nErrors} error${nErrors === 1 ? "" : "s"}` + (nWarnings > 0 ? ` \xB7 ${nWarnings} warning${nWarnings === 1 ? "" : "s"}` : "");
  out.push(
    `<text x="${fmt2(PAD_X + 14)}" y="${fmt2(titleY + 8 + SUB_FS)}" font-size="${fmt2(SUB_FS)}" fill="${muted}">${xmlText(counts)}</text>`
  );
  let y = headerH + (rows.length > 0 ? ROW_GAP : 0);
  for (const r of rows) {
    const x = PAD_X;
    out.push(
      `<rect x="${fmt2(x)}" y="${fmt2(y)}" width="${fmt2(contentW)}" height="${fmt2(r.height)}" fill="${rowBg}" stroke="${border}" stroke-width="1"/>`
    );
    out.push(
      `<rect x="${fmt2(x)}" y="${fmt2(y)}" width="${fmt2(ACCENT_W)}" height="${fmt2(r.height)}" fill="${r.accent}"/>`
    );
    const tx = x + ACCENT_W + ROW_INNER_X;
    const chipLineY = y + ROW_PAD + CODE_FS;
    let cx = tx;
    const sevLabel = r.severity.toUpperCase();
    out.push(
      `<text x="${fmt2(cx)}" y="${fmt2(chipLineY)}" font-size="${fmt2(CODE_FS)}" font-weight="700" fill="${r.accent}">${xmlText(sevLabel)}</text>`
    );
    cx += textWidth(sevLabel, CODE_FS) + 12;
    if (r.code) {
      const chipW = textWidth(r.code, CODE_FS) + 14;
      out.push(
        `<rect x="${fmt2(cx)}" y="${fmt2(chipLineY - CODE_FS)}" width="${fmt2(chipW)}" height="${fmt2(CODE_FS + 8)}" rx="3" fill="${chipBg}"/>`
      );
      out.push(
        `<text x="${fmt2(cx + 7)}" y="${fmt2(chipLineY - 1)}" font-size="${fmt2(CODE_FS)}" font-family="ui-monospace, Menlo, Consolas, monospace" fill="${chipText}">${xmlText(r.code)}</text>`
      );
      cx += chipW + 12;
    }
    if (r.location) {
      out.push(
        `<text x="${fmt2(cx)}" y="${fmt2(chipLineY)}" font-size="${fmt2(SUB_FS)}" fill="${muted}">${xmlText(r.location)}</text>`
      );
    }
    let ly = y + ROW_PAD + CHIP_LINE_H + 4 + MSG_FS;
    for (const line of r.msgLines) {
      out.push(
        `<text x="${fmt2(tx)}" y="${fmt2(ly)}" font-size="${fmt2(MSG_FS)}" fill="${bodyColor}">${xmlText(line)}</text>`
      );
      ly += MSG_LH;
    }
    if (r.fixLines.length > 0) {
      ly += 6 - MSG_LH + FIX_FS;
      for (const line of r.fixLines) {
        out.push(`<text x="${fmt2(tx)}" y="${fmt2(ly)}" font-size="${fmt2(FIX_FS)}" fill="${muted}">${xmlText(line)}</text>`);
        ly += FIX_LH;
      }
    }
    y += r.height + ROW_GAP;
  }
  if (overflow > 0) {
    out.push(
      `<text x="${fmt2(PAD_X)}" y="${fmt2(y + SUB_FS)}" font-size="${fmt2(SUB_FS)}" fill="${muted}">+${overflow} more diagnostic${overflow === 1 ? "" : "s"}</text>`
    );
  }
  out.push("</svg>");
  return out.join("\n");
}

// src/compile-uncached.ts
function compileUncached(source, opts, work) {
  const result2 = compileUncachedWithoutErrorCard(source, opts, work);
  if (result2.errors.length > 0 && opts.onError === "svg") {
    result2.svg = renderCompileErrorSvg(source, result2.diagnostics);
  }
  return result2;
}

// src/finish.ts
var FINISH_STAGES = ["sheet", "furnish"];
var FINISH_STAGES_AVAILABLE = ["sheet", "furnish"];
var FINISH_STAGE_ORDER = ["furnish", "sheet"];
var SHORT_FACADE_MM = 60;
var USUAL_SIZES = PAPER_SIZES.filter((s) => s !== "A0");
var untouched = (source, unresolved) => ({
  source,
  changes: [],
  unresolved,
  changed: false,
  ops: []
});
function mapBack(pos, ops) {
  let delta = 0;
  for (const [start, end, bytes] of [...ops].sort((p, q) => p[0] - q[0] || p[1] - q[1])) {
    const at = start + delta;
    if (pos < at) break;
    if (pos < at + bytes.length) return start;
    if (pos === at + bytes.length && bytes.length > 0) return end;
    delta += bytes.length - (end - start);
  }
  return pos - delta;
}
function finish(source, opts = {}) {
  if (opts.only !== void 0 && !FINISH_STAGES_AVAILABLE.includes(opts.only)) {
    return result(
      untouched(source, [
        {
          stage: opts.only,
          reason: `the \`${opts.only}\` stage is not available \u2014 this version runs: ${FINISH_STAGES_AVAILABLE.join(", ")}`
        }
      ])
    );
  }
  const env = {
    ...opts.world ? { world: opts.world } : {},
    ...opts.plugins ? { plugins: opts.plugins } : {}
  };
  const memo = /* @__PURE__ */ new Map();
  const stages = opts.only !== void 0 ? [opts.only] : FINISH_STAGE_ORDER;
  const last = stages[stages.length - 1];
  if (codesOf(source, env, memo).errors)
    return result(
      untouched(source, [
        { stage: last, reason: "the plan does not compile \u2014 fix its errors first; nothing was changed" }
      ])
    );
  const run = (stage, src) => {
    if (stage === "sheet") return sheetStage(src, env, opts.reissue === true, (s) => codesOf(s, env, memo));
    const r = furnishStage(src, env, (s) => codesOf(s, env, memo));
    return {
      source: r.source,
      changes: r.changes,
      unresolved: r.unresolved,
      changed: r.changed,
      ops: r.inserts.map(({ at, text }) => [at, at, text])
    };
  };
  const history = [];
  const original = (span) => {
    let { start, end } = span;
    for (let i = history.length - 1; i >= 0; i--) {
      start = mapBack(start, history[i]);
      end = mapBack(end, history[i]);
    }
    return { start, end: Math.max(start, end) };
  };
  let current = source;
  const changes = [];
  const unresolved = [];
  for (const stage of stages) {
    const r = run(stage, current);
    for (const n of r.unresolved) unresolved.push(n.span ? { ...n, span: original(n.span) } : n);
    if (!r.changed) continue;
    for (const c of r.changes) changes.push({ ...c, span: original(c.span) });
    history.push(r.ops);
    current = r.source;
  }
  if (changes.length === 0) return result(untouched(source, unresolved));
  const unsettled = stages.find((stage) => run(stage, current).changed);
  if (unsettled !== void 0)
    return result(
      untouched(source, [
        ...unresolved,
        {
          stage: unsettled,
          reason: `the \`${unsettled}\` stage did not settle on its own result \u2014 nothing was changed`
        }
      ])
    );
  return { source: current, changes, unresolved, changed: true };
}
var result = ({ source, changes, unresolved, changed }) => ({
  source,
  changes,
  unresolved,
  changed
});
function stricterProfileNames(profiles) {
  return Object.keys(profiles).filter((p) => Object.keys(profiles[p]).some((k) => k !== "assumeDwelling"));
}
var STRICTER_PROFILES = stricterProfileNames(LINT_PROFILES).filter(
  (p) => !ADVISORY_CODE_PROFILES.includes(p)
);
function codesOf(source, env, memo) {
  const hit = memo.get(source);
  if (hit) return hit;
  const compiled = compileUncached(source, env);
  const storeys = /* @__PURE__ */ new Map();
  const count = (diags, ruleset = "") => {
    const m = /* @__PURE__ */ new Map();
    for (const d of diags) {
      m.set(d.code ?? "", (m.get(d.code ?? "") ?? 0) + 1);
      if (d.level === void 0) continue;
      const key = `${ruleset}|${d.level}`;
      const s = storeys.get(key) ?? /* @__PURE__ */ new Map();
      storeys.set(key, s);
      s.set(d.code ?? "", (s.get(d.code ?? "") ?? 0) + 1);
    }
    return m;
  };
  const codes = count([...compiled.diagnostics, ...lint(source, env)]);
  const errors = compiled.diagnostics.some((d) => d.severity === "error");
  const profiles = /* @__PURE__ */ new Map();
  if (!errors)
    for (const profile of STRICTER_PROFILES) profiles.set(profile, count(lint(source, { ...env, profile }), profile));
  const out = { errors, codes, profiles, ...storeys.size > 0 ? { storeys } : {} };
  memo.set(source, out);
  return out;
}
function measure(plans, multiStorey, registry) {
  const storeys = plans.map(drawnView);
  const building = { w: 0, h: 0 };
  const drawn = [];
  for (const ir of storeys) {
    const e = sheetExtents(
      ir.elements,
      ir.walls,
      ir.siteBoundary,
      registry,
      ir.sheetText,
      ir.autoDims ?? "all",
      ir.axes
    );
    building.w = Math.max(building.w, e.building.w);
    building.h = Math.max(building.h, e.building.h);
    drawn.push(e.drawn);
  }
  return { building, drawnAt: (denom) => drawn.map((d) => d(denom)), storeys, multiStorey };
}
function tableRows(m, schedule, legend) {
  let rows = 0;
  for (const ir of m.storeys)
    rows = Math.max(
      rows,
      planTableRows({
        schedule: schedule ? "rooms" : void 0,
        legend,
        // A `legend all` the plan writes; the `legend` this stage adds is the plain one.
        legendAll: ir.legendAll,
        rooms: ir.elements.filter((e) => e.kind === "room"),
        zones: ir.zones,
        walls: ir.walls,
        furniture: ir.elements.filter((e) => e.kind === "furniture"),
        outdoor: ir.elements.filter((e) => e.kind === "outdoor"),
        // Authored tables the drawing will carry in the same band, counted as `resolve()` counts them.
        openingSchedule: ir.openingSchedule,
        elements: ir.elements,
        notes: ir.notes
      })
    );
  return rows;
}
function legendDraws(m) {
  return m.storeys.some(
    (ir) => planLegend({
      rooms: ir.elements.filter((e) => e.kind === "room"),
      walls: ir.walls,
      furniture: ir.elements.filter((e) => e.kind === "furniture"),
      outdoor: ir.elements.filter((e) => e.kind === "outdoor"),
      elements: ir.elements
    }) !== null
  );
}
function stringLiteral(s) {
  const text = `"${escapeStr(s)}"`;
  const { tokens, errors } = lex(text);
  const [tok, end] = tokens;
  return errors.length === 0 && tok?.type === "string" && tok.value === s && end?.type === "eof" ? text : null;
}
var CUT_MARK = "\u2026";
var TRAILING = /* @__PURE__ */ new Set([" ", "	", ",", ";", ":", "(", "-", "\u2013", "\u2014", "/", "&"]);
var MARK = /^\p{M}$/u;
var ZWJ = 8205;
var isRegional = (c) => c >= 127462 && c <= 127487;
var isExtender = (c) => c >= 65024 && c <= 65039 || c >= 917760 && c <= 917999 || c >= 127995 && c <= 127999 || c >= 917536 && c <= 917631;
function graphemeBoundaries(chars) {
  const out = [true];
  let regionals = 0;
  for (let k = 1; k < chars.length; k++) {
    const next = chars[k];
    const c = next.codePointAt(0);
    const before = chars[k - 1].codePointAt(0);
    regionals = isRegional(before) ? regionals + 1 : 0;
    out.push(
      !(MARK.test(next) || isExtender(c) || c === ZWJ || before === ZWJ) && !(isRegional(c) && regionals % 2 === 1)
    );
  }
  out.push(true);
  return out;
}
function fittedProject(name, caption) {
  const fits = (v) => titleValueFits(v) && (caption === null || titleRowFits(caption, v));
  if (fits(name)) return name;
  const chars = Array.from(name);
  const boundary = graphemeBoundaries(chars);
  const ends = (n) => boundary[n] && !TRAILING.has(chars[n - 1]);
  const kept = (k) => {
    let n = k;
    while (n > 0 && !ends(n)) n--;
    return n;
  };
  const cut = (k) => {
    const n = kept(k);
    return n === 0 ? null : `${chars.slice(0, n).join("")}${CUT_MARK}`;
  };
  const ok = (k) => {
    const v = cut(k);
    return v !== null && fits(v);
  };
  let lo = 1;
  while (lo < chars.length && !ends(lo)) lo++;
  if (lo >= chars.length || !ok(lo)) return null;
  let hi = chars.length - 1;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (ok(mid)) lo = mid;
    else hi = mid - 1;
  }
  if (chars[lo] !== " " && chars[lo] !== "	") {
    let j = lo;
    while (j > 0 && chars[j - 1] !== " " && chars[j - 1] !== "	") j--;
    const words = kept(j);
    if (j > 0 && words > 0 && 2 * words >= kept(lo)) lo = j;
  }
  return cut(lo);
}
function sheetStage(source, env, reissue, codes) {
  const registry = env.plugins?.length ? createRegistry(env.plugins) : BUILTIN_REGISTRY;
  const before = codes(source);
  const { plan } = parse(source, registry);
  const resolved = resolvePlan(source, env);
  if (before.errors || !plan || !resolved.ir || plan.bodyStart === void 0) {
    return untouched(source, [
      { stage: "sheet", reason: "the plan does not compile \u2014 fix its errors first; nothing was changed" }
    ]);
  }
  const multiStorey = resolved.levels.length > 0;
  const m = measure(multiStorey ? resolved.levels.map((l) => l.ir) : [resolved.ir], multiStorey, registry);
  const unresolved = [];
  const handDims = m.storeys.some((ir) => ir.elements.some((e) => e.kind === "dim"));
  const hasRooms = m.storeys.some((ir) => ir.elements.some((e) => e.kind === "room"));
  const name = plan.name.trim();
  const written = plan.sheetText ? sheetText(plan.sheetText.entries).word("project") : null;
  const caption = written !== null && written !== PLAIN_SHEET_TEXT.word("project") ? written : null;
  const shown = name === "" ? null : fittedProject(plan.name, caption);
  const project = shown === null ? null : stringLiteral(shown);
  const want = {
    dims: plan.autoDims === void 0 && !handDims,
    title: plan.title === void 0 && !plan.hide?.title && name !== "" && project !== null,
    schedule: plan.schedule === void 0 && hasRooms,
    // Only a `legend` that draws a row: a plain one with nothing to list draws no table.
    legend: plan.legend !== true && legendDraws(m)
  };
  if (plan.autoDims === void 0 && handDims)
    unresolved.push({
      stage: "sheet",
      statement: "dims",
      reason: "the plan has hand-written `dim` lines, so `dims auto` was not added \u2014 add it yourself if you want both"
    });
  if (plan.title === void 0 && !plan.hide?.title && name === "")
    unresolved.push({
      stage: "sheet",
      statement: "title",
      reason: "the plan has no name to put in a title block \u2014 name the plan, or write the `title` yourself"
    });
  if (plan.title === void 0 && !plan.hide?.title && name !== "" && shown === null)
    unresolved.push({
      stage: "sheet",
      statement: "title",
      reason: caption === null ? "the plan's name is wider than the title block's project row and has nothing to keep when shortened \u2014 write the `title` yourself" : `no part of the plan's name fits the title block's project row beside the caption \`sheet text\` writes for it ("${caption}"), so no title block was added \u2014 shorten that caption, or write the \`title\` yourself`
    });
  else if (plan.title === void 0 && !plan.hide?.title && name !== "" && project === null)
    unresolved.push({
      stage: "sheet",
      statement: "title",
      reason: "the plan's name cannot be written back as a string literal \u2014 write the `title` yourself"
    });
  const has = {
    dims: plan.autoDims !== void 0,
    title: plan.title !== void 0,
    schedule: plan.schedule !== void 0,
    legend: plan.legend === true
  };
  const newTitle = { project: shown ?? plan.name, line: 0 };
  const fits = (paper2, denom2, add2) => {
    const { w, h } = paperMm(paper2.size, paper2.orientation);
    const title = plan.title ?? (add2.title ? newTitle : void 0);
    const input = {
      autoDims: plan.autoDims ?? add2.dims,
      // The same placeholder scale `resolve()` passes: a sheet always carries a SCALE row.
      titleRows: plan.hide?.title ? 0 : titleRows(title, "1:1", m.multiStorey ? { level: 0 } : void 0).length,
      ...plan.hide?.scale ? { scaleBarHidden: true } : {},
      ...axesDrawn(m.storeys.flatMap((ir) => ir.axes ?? [])),
      tableRows: tableRows(m, has.schedule || add2.schedule, has.legend || add2.legend)
    };
    const building = { ...input, extent: m.building };
    return fitsOnSheet(w, h, denom2, building) && !drawingOverrun(w, h, denom2, building, m.drawnAt(denom2));
  };
  const smallestSheet = (denom2, add2, sizes) => {
    for (const size of sizes)
      for (const orientation of PAPER_ORIENTATIONS)
        if (fits({ size, orientation }, denom2, add2)) return { size, orientation };
    return null;
  };
  const chooseSheet = (add2) => {
    for (const sizes of [USUAL_SIZES, ["A0"]])
      for (const denom2 of AUTO_SCALE_DENOMINATORS) {
        const paper2 = smallestSheet(denom2, add2, sizes);
        if (paper2) return { paper: paper2, denom: denom2 };
      }
    return null;
  };
  const finestScale = (paper2, add2) => AUTO_SCALE_DENOMINATORS.find((d) => fits(paper2, d, add2)) ?? null;
  const none = { dims: false, title: false, schedule: false, legend: false };
  const tiers = [want, { ...want, schedule: false, legend: false }, { ...none, title: want.title }, none];
  const authoredDenom = scaleDenominator(plan.scale);
  let add = want;
  let paper;
  let denom;
  let operative = authoredDenom ?? void 0;
  const noSheet = "no sheet up to A0 holds the drawing at 1:500";
  const rerun = "rerun with `--reissue` to let finish choose the sheet";
  if (plan.scale !== void 0 && authoredDenom === null) {
    unresolved.push({
      stage: "sheet",
      statement: "scale",
      reason: `\`scale ${plan.scale}\` is not a usable scale, so no sheet was chosen`,
      ...plan.scaleSpan ? { span: plan.scaleSpan } : {}
    });
  } else if (!plan.paper && authoredDenom === null) {
    const pick = chooseSheet(want);
    if (pick) ({ paper, denom } = pick);
    else
      unresolved.push({
        stage: "sheet",
        statement: "paper",
        reason: `${noSheet} \u2014 \`paper\` and \`scale\` were not added`
      });
  } else if (!plan.paper && authoredDenom !== null) {
    const at = smallestSheet(authoredDenom, want, USUAL_SIZES) ?? smallestSheet(authoredDenom, want, ["A0"]);
    if (at) paper = at;
    else {
      const pick = reissue ? chooseSheet(want) : null;
      if (pick) ({ paper, denom } = pick);
      else
        unresolved.push({
          stage: "sheet",
          statement: "paper",
          reason: `no sheet up to A0 holds the drawing at the authored \`scale ${plan.scale}\` \u2014 \`paper\` was not added${reissue ? "" : `; ${rerun}`}`,
          ...plan.scaleSpan ? { span: plan.scaleSpan } : {}
        });
    }
  } else if (plan.paper) {
    const authored = plan.paper;
    const at = (t) => authoredDenom !== null ? fits(authored, authoredDenom, t) ? authoredDenom : null : finestScale(authored, t);
    const candidates = reissue ? tiers.slice(0, 1) : tiers;
    const tier = candidates.find((t) => at(t) !== null);
    if (tier) {
      add = tier;
      if (authoredDenom === null) denom = at(tier);
      for (const [statement, text] of [
        ["dims", "dims auto"],
        ["title", "title"],
        ["schedule", "schedule rooms"],
        ["legend", "legend"]
      ])
        if (want[statement] && !tier[statement])
          unresolved.push({
            stage: "sheet",
            statement,
            reason: `\`${text}\` was not added \u2014 with it the drawing does not fit the authored \`paper ${authored.size} ${authored.orientation}\`; ${rerun}`,
            ...plan.paperSpan ? { span: plan.paperSpan } : {}
          });
    } else if (reissue) {
      const kept2 = authoredDenom !== null ? smallestSheet(authoredDenom, want, USUAL_SIZES) ?? smallestSheet(authoredDenom, want, ["A0"]) : null;
      const pick = kept2 ? { paper: kept2, denom: void 0 } : chooseSheet(want);
      if (pick) ({ paper, denom } = pick);
      else {
        add = none;
        unresolved.push({ stage: "sheet", statement: "paper", reason: `${noSheet} \u2014 the sheet was left as authored` });
      }
    } else {
      add = none;
      unresolved.push({
        stage: "sheet",
        statement: "paper",
        reason: `the drawing does not fit the authored \`paper ${authored.size} ${authored.orientation}\`${plan.scale ? ` at \`scale ${plan.scale}\`` : ""}, so nothing was added; ${rerun}`,
        ...plan.paperSpan ? { span: plan.paperSpan } : {}
      });
    }
  }
  if (denom !== void 0) operative = denom;
  const paperText = paper ? `paper ${paper.size} ${paper.orientation}` : "";
  const scaleText = denom !== void 0 ? `scale 1:${denom}` : "";
  const sheetWhy = () => {
    const all = m.drawnAt(operative);
    const [w, h] = ["w", "h"].map((k) => Math.max(0, ...all.map((d) => d[k])));
    return `the finest standard scale that fits the smallest sheet: the drawing measures ${fmt3(w)}\xD7${fmt3(h)} mm`;
  };
  const short = Math.min(m.building.w, m.building.h);
  const dimsAt = (sheet) => {
    const at = sheet ? operative : authoredDenom ?? void 0;
    return at !== void 0 && short / at < SHORT_FACADE_MM ? {
      mode: "overall",
      reason: `the plan has no dimensions; the short facade is under ${SHORT_FACADE_MM} mm on paper at 1:${at}, so only the overall chain is drawn`
    } : { mode: "all", reason: "the plan has no dimensions" };
  };
  const write = (pick) => {
    const edits = new Edits(source, plan);
    if (pick.sheet) {
      if (paper && plan.paper && plan.paperSpan) {
        if (paper.size !== plan.paper.size || paper.orientation !== plan.paper.orientation)
          edits.replace("paper", plan.paperSpan, paperText, "the drawing does not fit the authored sheet (`reissue`)");
      } else if (paper)
        edits.addPaper(
          paperText,
          denom !== void 0 ? sheetWhy() : `the smallest sheet that holds the drawing at \`scale ${plan.scale}\``
        );
      if (denom !== void 0 && plan.scale !== void 0 && plan.scaleSpan) {
        if (denom !== authoredDenom)
          edits.replace(
            "scale",
            plan.scaleSpan,
            scaleText,
            "the drawing does not fit any sheet at the authored scale (`reissue`)"
          );
      } else if (denom !== void 0)
        edits.addScale(
          scaleText,
          plan.paper && !paper ? `the finest standard scale at which the drawing fits the authored \`paper ${plan.paper.size} ${plan.paper.orientation}\`` : sheetWhy()
        );
    }
    if (pick.dims) edits.addSetting("dims", `dims auto ${pick.dims.mode}`, pick.dims.reason);
    if (pick.schedule) edits.addSetting("schedule", "schedule rooms", "the sheet has no room schedule");
    if (pick.legend)
      edits.addSetting(
        "legend",
        "legend",
        "the sheet has no legend for the hatches, wall status or window kinds it draws"
      );
    if (pick.title)
      edits.addTitle(
        `title { project ${project} }`,
        shown === plan.name ? "the sheet has no title block; the project is the plan's own name" : "the sheet has no title block; the project is the plan's own name, shortened to what its row holds (the title block neither wraps nor shrinks a value)"
      );
    return edits;
  };
  let was;
  const tried = /* @__PURE__ */ new Map();
  const check = (edits) => {
    let out;
    try {
      out = edits.render();
    } catch {
      return { ok: false, why: "the edits could not be placed in the source", codes: [] };
    }
    const hit = tried.get(out);
    if (hit) return hit;
    const verdict = (() => {
      const after = codes(out);
      if (after.errors) return { ok: false, why: "the finished plan would not compile", codes: [] };
      const gained = gainedCodes(before, after);
      if (gained.length > 0)
        return {
          ok: false,
          why: `the finished plan would raise ${gained.join(", ")}, which the plan does not have now`,
          codes: gained
        };
      const wroteSheet = edits.changes.some((c) => c.statement === "paper" || c.statement === "scale");
      if (wroteSheet && (after.codes.has("W_SCALE_OVERFLOW") || after.codes.has("W_DRAWING_OVERFLOW")))
        return { ok: false, why: "the chosen sheet would still overflow", codes: [] };
      was ??= sourceConflicts(source, env).conflicts;
      for (const k of sourceConflicts(out, env).conflicts.keys())
        if (!was.has(k))
          return {
            ok: false,
            why: "the finished plan would have a furniture conflict the plan does not have now",
            codes: []
          };
      return { ok: true, out };
    })();
    tried.set(out, verdict);
    return verdict;
  };
  const done = (edits, out, left2) => ({
    source: out,
    changes: edits.changes,
    unresolved: [...unresolved, ...left2],
    changed: true,
    ops: edits.ops
  });
  const leftOut = (statement, tries, instead = "") => {
    const found = [...new Set(tries.flatMap(([, r]) => r.codes))].sort();
    return {
      stage: "sheet",
      statement,
      ...found.length > 0 ? { codes: found } : {},
      reason: `${tries.map(([text, r]) => `\`${text}\` was not added \u2014 with it ${r.why}`).join("; ")}${instead}`
    };
  };
  const OVERALL_INSTEAD = "; `dims auto overall` was added instead";
  const overallAfter = (refused) => ({
    mode: "overall",
    reason: `the plan has no dimensions; \`dims auto all\` was refused (${refused.codes.join(", ") || refused.why}), so only the overall chain is drawn`
  });
  const full = {
    sheet: paper !== void 0 || denom !== void 0,
    dims: add.dims ? dimsAt(true) : null,
    schedule: add.schedule,
    legend: add.legend,
    title: add.title
  };
  const whole = write(full);
  if (whole.changes.length === 0) return untouched(source, unresolved);
  const first = check(whole);
  if (first.ok) return done(whole, first.out, []);
  if (full.dims) {
    const tries = [[`dims auto ${full.dims.mode}`, first]];
    if (full.dims.mode === "all") {
      const edits2 = write({ ...full, dims: overallAfter(first) });
      const v2 = check(edits2);
      if (v2.ok) return done(edits2, v2.out, [leftOut("dims", tries, OVERALL_INSTEAD)]);
      tries.push(["dims auto overall", v2]);
    }
    const edits = write({ ...full, dims: null });
    if (edits.changes.length === 0) return untouched(source, [...unresolved, leftOut("dims", tries)]);
    const v = check(edits);
    if (v.ok) return done(edits, v.out, [leftOut("dims", tries)]);
  }
  let kept = { sheet: false, dims: null, schedule: false, legend: false, title: false };
  let best = null;
  const left = [];
  const attempt = (pick) => {
    const edits = write(pick);
    if (edits.changes.length === (best?.edits.changes.length ?? 0)) return null;
    const v = check(edits);
    if (v.ok) {
      kept = pick;
      best = { edits, out: v.out };
    }
    return v;
  };
  if (full.sheet) {
    const v = attempt({ ...kept, sheet: true });
    if (v && !v.ok)
      left.push(
        leftOut(paper ? "paper" : "scale", [[[paperText, scaleText].filter((t) => t !== "").join("` / `"), v]])
      );
  }
  for (const [statement, text] of [
    ["title", "title"],
    ["schedule", "schedule rooms"],
    ["legend", "legend"]
  ]) {
    if (!full[statement]) continue;
    const v = attempt({ ...kept, [statement]: true });
    if (v && !v.ok) left.push(leftOut(statement, [[text, v]]));
  }
  if (full.dims) {
    const natural = dimsAt(kept.sheet);
    const tries = [];
    const v = attempt({ ...kept, dims: natural });
    if (v && !v.ok) {
      tries.push([`dims auto ${natural.mode}`, v]);
      if (natural.mode === "all") {
        const w = attempt({ ...kept, dims: overallAfter(v) });
        if (w && !w.ok) tries.push(["dims auto overall", w]);
      }
    }
    if (tries.length > 0) left.push(leftOut("dims", tries, kept.dims ? OVERALL_INSTEAD : ""));
  }
  const settled = best;
  if (settled) return done(settled.edits, settled.out, left);
  return untouched(source, [
    ...unresolved,
    { stage: "sheet", reason: `${first.why} \u2014 the sheet stage was rolled back and nothing was changed` }
  ]);
}
var SETTING_WORDS = /* @__PURE__ */ new Set([
  "units",
  "grid",
  "paper",
  "scale",
  "height",
  "north",
  "site",
  "dims",
  "schedule",
  "legend"
]);
var BLANK2 = /^[ \t]*$/;
var BLANK_OR_COMMENT2 = /^[ \t]*(#.*)?$/;
var Edits = class {
  constructor(source, plan) {
    this.source = source;
    this.plan = plan;
    this.eol = source.includes("\r\n") ? "\r\n" : "\n";
    const toks = lex(source).tokens;
    const open = toks.findIndex((t) => t.type === "lcurly" && t.end === plan.bodyStart);
    const body = toks.slice(open + 1);
    const brace = plan.bodyStart;
    this.outer = /^[ \t]*/.exec(source.slice(this.lineStart(brace)))[0];
    let depth = 0;
    let last = null;
    let inRun = true;
    let prevLine = toks[open]?.line;
    let indent2 = null;
    let close = null;
    for (const t of body) {
      if (t.type === "eof") break;
      if (t.type === "rcurly" && depth === 0) {
        close = t;
        break;
      }
      const startsLine = t.line !== prevLine;
      if (startsLine && depth === 0 && indent2 === null) indent2 = this.indentAt(t.start);
      const startsStatement = startsLine || t === body[0];
      if (inRun && depth === 0 && startsStatement && !(t.type === "ident" && SETTING_WORDS.has(t.value))) {
        inRun = false;
      }
      if (inRun) last = t;
      if (t.type === "lcurly") depth++;
      else if (t.type === "rcurly") depth--;
      prevLine = t.line;
    }
    this.indent = indent2 ?? `${this.outer}  `;
    if (last && close && close.line === last.line) last = null;
    const rest = source.slice(brace, this.lineEnd(brace));
    if (last) this.header = { at: this.lineEnd(last.end), end: this.lineEnd(last.end), beside: false };
    else if (BLANK_OR_COMMENT2.test(rest))
      this.header = { at: this.lineEnd(brace), end: this.lineEnd(brace), beside: false };
    else this.header = { at: brace, end: brace + (rest.length - rest.trimStart().length), beside: true };
    if (!close) this.closing = null;
    else {
      const before = source.slice(this.lineStart(close.start), close.start);
      this.closing = {
        at: close.start,
        blanks: close.start - (before.length - before.trimEnd().length),
        alone: BLANK2.test(before)
      };
    }
  }
  source;
  plan;
  changes = [];
  /** The edits `render` applied, against the original source. */
  ops = [];
  /** Replacements and the two inserts that sit beside an authored statement. */
  spliced = [];
  settings = [];
  title = null;
  eol;
  /** The indentation of the plan's own line, which its closing brace shares. */
  outer;
  indent;
  /**
   * Where the settings go: after a line (the leading settings, or the brace line when
   * nothing but a comment follows the brace), or `beside` the brace — then they replace the
   * blanks between it and whatever shares its line, and push that down a line.
   */
  header;
  /** The closing brace: its offset, and where the blanks before it on its line begin. */
  closing;
  /** Apply the recorded edits and return the new source. */
  render() {
    const { eol, indent: indent2, outer, header, closing } = this;
    const ops = [...this.spliced];
    const settings = this.settings.map((t) => `${eol}${indent2}${t}`).join("");
    const title = this.title;
    if (closing && this.emptyBody()) {
      if (settings !== "" || title !== null)
        ops.push([
          header.at,
          closing.at,
          `${settings}${title !== null ? `${eol}${indent2}${title}` : ""}${eol}${outer}`
        ]);
    } else {
      if (settings !== "") ops.push([header.at, header.end, header.beside ? `${settings}${eol}${indent2}` : settings]);
      if (title !== null && closing) {
        const start = this.lineStart(closing.at);
        if (closing.alone) ops.push([start, start, `${indent2}${title}${eol}`]);
        else ops.push([closing.blanks, closing.at, `${eol}${indent2}${title}${eol}${outer}`]);
      }
    }
    this.ops = ops;
    const data = new Data(this.source);
    for (const [start, end, bytes] of ops) if (start === end) data.replaceRange(start, end, bytes);
    for (const [start, end, bytes] of ops) if (start !== end) data.replaceRange(start, end, bytes);
    return data.render();
  }
  /** Does nothing but blanks stand between the two braces, on one line? */
  emptyBody() {
    return this.closing !== null && BLANK2.test(this.source.slice(this.plan.bodyStart, this.closing.at));
  }
  replace(statement, span, text, reason) {
    this.spliced.push([span.start, span.end, text]);
    this.changes.push({
      stage: "sheet",
      kind: "replaced",
      statement,
      text,
      from: this.source.slice(span.start, span.end),
      span,
      reason
    });
  }
  /** `paper` reads as the line above the `scale` it makes operative. */
  addPaper(text, reason) {
    const s = this.plan.scaleSpan;
    if (s && BLANK2.test(this.source.slice(this.lineStart(s.start), s.start))) {
      const at = this.lineStart(s.start);
      this.spliced.push([at, at, `${this.source.slice(at, s.start)}${text}${this.eol}`]);
      this.added("paper", at, text, reason);
      return;
    }
    this.addSetting("paper", text, reason);
  }
  /** `scale` reads as the line below its `paper`. */
  addScale(text, reason) {
    const p = this.plan.paperSpan;
    if (p && BLANK_OR_COMMENT2.test(this.source.slice(p.end, this.lineEnd(p.end)))) {
      const lead = this.source.slice(this.lineStart(p.start), p.start);
      const at = this.lineEnd(p.end);
      if (!this.header.beside && at === this.header.at) this.settings.unshift(text);
      else this.spliced.push([at, at, `${this.eol}${BLANK2.test(lead) ? lead : this.indent}${text}`]);
      this.added("scale", at, text, reason);
      return;
    }
    this.addSetting("scale", text, reason);
  }
  /** A one-line setting, after the plan's leading settings. */
  addSetting(statement, text, reason) {
    this.settings.push(text);
    this.added(statement, this.header.at, text, reason);
  }
  /** The title block, as the plan's last statement. */
  addTitle(text, reason) {
    if (!this.closing) return;
    this.title = text;
    this.added("title", this.closing.at, text, reason);
  }
  added(statement, at, text, reason) {
    this.changes.push({ stage: "sheet", kind: "added", statement, text, span: { start: at, end: at }, reason });
  }
  lineStart(at) {
    return this.source.lastIndexOf("\n", at - 1) + 1;
  }
  /** The offset of the line's end, before its `\n` or `\r\n`. */
  lineEnd(at) {
    const i = this.source.indexOf("\n", at);
    if (i < 0) return this.source.length;
    return i > 0 && this.source[i - 1] === "\r" ? i - 1 : i;
  }
  /** The indentation of the line `at` is on, when `at` is its first non-blank. */
  indentAt(at) {
    const lead = this.source.slice(this.lineStart(at), at);
    return BLANK2.test(lead) ? lead : "  ";
  }
};

export {
  renderAscii,
  toDxf,
  rankFixes,
  applyFixes,
  formatChecked,
  format,
  repair,
  renderErrorCard,
  compileUncached,
  FINISH_STAGES,
  FINISH_STAGES_AVAILABLE,
  FINISH_STAGE_ORDER,
  finish
};
/*!
 * The pattern definitions in ACAD_ISO_PATTERNS are taken from ezdxf (https://github.com/mozman/ezdxf),
 * `ezdxf/tools/_iso_pattern.py` of ezdxf 1.4.5, which carries this licence:
 *
 * MIT License
 *
 * Copyright (c) 2020 Manfred Moitzi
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
//# sourceMappingURL=chunk-5HRZBMZB.js.map