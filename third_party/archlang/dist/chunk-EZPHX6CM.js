import {
  BUILTIN_REGISTRY,
  BUILTIN_RUNTIME,
  DEFAULT_THEME,
  DEFAULT_TOL,
  NULL_WORLD,
  PointInterner,
  RENDER_PASSES,
  THEMES,
  VERTEX_EPS,
  buildingArrivals,
  closest,
  createRegistry,
  derivePoche,
  drawBudgetDiagnostic,
  drawScene,
  drawnView,
  emptyBox,
  fmt2,
  fnv1aStream,
  grow,
  hatchPattern,
  historicalNorth,
  inkWidth,
  joinWallSet,
  layerOf,
  layoutChrome,
  levelCaptions,
  lineGaps,
  lineWeightOutOfRange,
  link,
  mergeTheme,
  northBearingDeg,
  offerScene,
  openingCut,
  parse,
  planTheme,
  pointInPolygon,
  polygonSignedArea2,
  rectRing,
  resolveAll,
  roomBox,
  roomRing2 as roomRing,
  sanitizeTheme,
  scaleBarLabel,
  tessellateLoop,
  textLines,
  themeBaseLookup,
  titleRowLines,
  weightWidth,
  xmlText
} from "./chunk-DUM2IPO3.js";
import {
  capDiagnostics,
  offsetToLineCol
} from "./chunk-M6LSCFCH.js";

// src/view/camera.ts
var VIEW_NAMES = ["iso", "axon"];
function isViewName(s) {
  return VIEW_NAMES.includes(s);
}
var SQRT2 = Math.sqrt(2);
var SQRT3 = Math.sqrt(3);
var SQRT6 = Math.sqrt(6);
var ISO = {
  name: "iso",
  project: (x, y, z) => ({ x: (x + y) / SQRT2, y: -(x - y + 2 * z) / SQRT6 }),
  depth: (x, y, z) => (x - y - z) / SQRT3,
  frontSign: 1
};
var COS_PSI = SQRT3 / 2;
var SIN_PSI = -1 / 2;
var AXON = {
  name: "axon",
  project: (x, y, z) => ({ x: x * COS_PSI - y * SIN_PSI, y: x * SIN_PSI + y * COS_PSI - z }),
  depth: (x, y, z) => -(x * SIN_PSI + y * COS_PSI + z) / SQRT2,
  frontSign: 1
};
function cameraFor(view) {
  return view === "iso" ? ISO : AXON;
}
function projectedArea2(pts) {
  return polygonSignedArea2(pts);
}

// src/view/paint.ts
var VIEW_LAYERS = {
  wall: "V-3D-WALL",
  floor: "V-3D-FLOR",
  glaz: "V-3D-GLAZ"
};
var VIEW_LAYER_NAMES = ["V-3D-WALL", "V-3D-FLOR", "V-3D-GLAZ"];
function boundaryDepth(face, cam) {
  const ring = face.loops[0];
  let sx = 0;
  let sy = 0;
  let sz = 0;
  for (const p of ring) {
    sx += p.x;
    sy += p.y;
    sz += p.z;
  }
  const n = ring.length;
  return cam.depth(sx / n, sy / n, sz / n);
}
function orderFaces(faces, cam) {
  const drawn = [];
  for (const face of faces) {
    const loops = face.loops.map((l) => l.map((p) => cam.project(p.x, p.y, p.z)));
    if (face.cullable) {
      const a = projectedArea2(loops[0]);
      if (a === 0 || Math.sign(a) !== cam.frontSign) continue;
    }
    drawn.push({ face, loops, depth: Number(fmt2(boundaryDepth(face, cam))) });
  }
  drawn.sort((p, q) => {
    if (p.depth !== q.depth) return q.depth - p.depth;
    if (p.face.elementId !== q.face.elementId) return p.face.elementId < q.face.elementId ? -1 : 1;
    if (p.face.loopIndex !== q.face.loopIndex) return p.face.loopIndex - q.face.loopIndex;
    return p.face.faceIndex - q.face.faceIndex;
  });
  return drawn;
}
function paintFor(kind, theme, sizes) {
  if (kind === "glaz") {
    return {
      lineWeight: "thin",
      paint: { fill: theme.bg, stroke: theme.windowPane, width: weightWidth("thin", sizes), fillRule: "nonzero" }
    };
  }
  if (kind === "floor") {
    return {
      lineWeight: "thin",
      paint: { fill: theme.roomFill, stroke: theme.wallStroke, width: weightWidth("thin", sizes), fillRule: "nonzero" }
    };
  }
  return {
    lineWeight: "medium",
    paint: {
      fill: theme.bg,
      stroke: theme.wallStroke,
      width: weightWidth("medium", sizes),
      linejoin: "miter",
      fillRule: "nonzero"
    }
  };
}
function paintFaces(drawn, theme, sizes) {
  return drawn.map((d) => ({
    layer: "floor",
    // `region` rather than `polygon` for every face, single-loop ones included: it is the
    // one primitive that carries holes, and using it uniformly means a cap with a
    // courtyard in it and a plain side quad take the same path through all four backends.
    prim: { t: "region", loops: d.loops.map((l) => l.map((p) => ({ x: p.x, y: p.y }))) },
    layerName: VIEW_LAYERS[d.face.kind],
    ...paintFor(d.face.kind, theme, sizes)
  }));
}

// src/view/extrude.ts
var lift = (p, z) => ({ x: p.x, y: p.y, z });
function extrudeLoops(input, z0, z1, kind, elementId, out) {
  if (!(z1 > z0)) return;
  const rings = input.filter((r) => r.length >= 3);
  if (rings.length === 0) return;
  for (let li = 0; li < rings.length; li++) {
    const ring = rings[li];
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i];
      const b = ring[(i + 1) % ring.length];
      if (a.x === b.x && a.y === b.y) continue;
      out.push({
        kind,
        loops: [[lift(a, z0), lift(b, z0), lift(b, z1), lift(a, z1)]],
        cullable: true,
        elementId,
        loopIndex: li,
        faceIndex: i
      });
    }
  }
  out.push({
    kind,
    loops: rings.map((r) => r.map((p) => lift(p, z1))),
    cullable: false,
    elementId,
    loopIndex: rings.length,
    faceIndex: 0
  });
}
var ringOf = (loop) => tessellateLoop(loop);
function extrudeWalls(st, out) {
  const walls = st.ir.elements.filter((e) => e.kind === "wall");
  if (walls.length === 0) return;
  const elev = st.ir.elevation;
  const heights = [];
  for (const w of walls) if (!heights.includes(w.height)) heights.push(w.height);
  for (const h of heights) {
    const subset = walls.filter((w) => w.height === h);
    const joined = joinWallSet(subset, []);
    if (!joined) continue;
    const id = `L${st.index}:walls@${fmt2(h)}`;
    extrudeLoops(joined.result.outline.map(ringOf), elev, elev + h, "wall", id, out);
    for (let ci = 0; ci < joined.cuts.length; ci++) {
      const cut = joined.cuts[ci];
      const op = cut.opening;
      if (!op.kind) continue;
      const w = subset[cut.wall];
      const sill = op.sill ?? 0;
      const head = op.head ?? h;
      const ring = [ringOf(cut.loop)];
      const base = `L${st.index}:${w.id}#${ci}`;
      extrudeLoops(ring, elev, elev + sill, "wall", `${base}s`, out);
      extrudeLoops(ring, elev + head, elev + h, "wall", `${base}h`, out);
      if (op.kind === "window") {
        const glaz = openingCut({ ...w, thickness: w.thickness * GLAZING_FRACTION }, op, new PointInterner());
        if (glaz) extrudeLoops([ringOf(glaz)], elev + sill, elev + head, "glaz", `${base}g`, out);
      }
    }
  }
}
var GLAZING_FRACTION = 0.2;
function extrudeFloors(st, out) {
  const rooms = st.ir.elements.filter((e) => e.kind === "room");
  const voids = st.ir.elements.filter((e) => e.kind === "void");
  const z = st.ir.elevation;
  for (const r of rooms) {
    const ring = roomRing(roomBox(r));
    if (ring.length < 3) continue;
    const sign = Math.sign(polygonSignedArea2(ring));
    const loops = [ring.map((p) => lift(p, z))];
    for (const v of voids) {
      const c = { x: v.at.x + v.size.w / 2, y: v.at.y + v.size.h / 2 };
      if (!pointInPolygon(c.x, c.y, ring)) continue;
      const rect = rectRing({ x: v.at.x, y: v.at.y, w: v.size.w, h: v.size.h });
      if (Math.sign(polygonSignedArea2(rect)) === sign) rect.reverse();
      loops.push(rect.map((p) => lift(p, z)));
    }
    out.push({
      kind: "floor",
      loops,
      cullable: false,
      elementId: `L${st.index}:${r.id}`,
      loopIndex: 0,
      faceIndex: 0
    });
  }
}
function facesOf(storeys) {
  const out = [];
  for (const st of storeys) {
    extrudeFloors(st, out);
    extrudeWalls(st, out);
  }
  return out;
}

// src/view/iso.ts
function toIso(plans, view, opts = {}, runtime = BUILTIN_RUNTIME) {
  const first = plans[0];
  const base = themeBaseLookup(first.themeBase, runtime);
  const themeFromLayer = first.themeFrom ? derivePoche(first.themeFrom) : void 0;
  const theme = sanitizeTheme(mergeTheme(DEFAULT_THEME, base, themeFromLayer, first.theme, opts.theme));
  const storeys = plans.map((ir, index) => ({ ir, index }));
  const cam = cameraFor(view);
  const faces = facesOf(storeys);
  const drawn = orderFaces(faces, cam);
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const d of drawn) {
    for (const loop of d.loops) {
      for (const p of loop) {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      }
    }
  }
  if (!Number.isFinite(minX)) {
    minX = 0;
    minY = 0;
    maxX = 0;
    maxY = 0;
  }
  const bounds = { minX, minY, maxX, maxY };
  const drawW = maxX - minX;
  const drawH = maxY - minY;
  const lw = theme.lineWeight;
  const refDim = Math.max(drawW, drawH, 1);
  const sizes = {
    refDim,
    wallStroke: refDim * 28e-4 * lw,
    thin: refDim * 16e-4 * lw,
    roomFont: refDim * 0.03,
    areaFont: refDim * 0.022,
    dimFont: refDim * 0.02,
    furnFont: refDim * 0.017,
    margin: refDim * 0.17,
    hatchGap: refDim * 0.013
  };
  const nodes = paintFaces(drawn, theme, sizes);
  const m = sizes.margin;
  const chrome = {
    margin: { top: m, right: m, bottom: m, left: m },
    scaleBar: { x0: 0, y0: 0, barLen: 0, hgt: 0, fs: 0 },
    titleBlock: null
  };
  return {
    width: drawW + 2 * m,
    height: drawH + 2 * m,
    bounds,
    nodes,
    theme,
    sizes,
    north: first.north,
    name: first.name,
    hatches: [],
    chrome,
    view,
    ...opts.accessible ? { name: first.accTitle ?? first.name, caption: isoCaption(first, view) } : {}
  };
}
function isoCaption(ir, view) {
  const label = view === "iso" ? "isometric" : "plan-oblique axonometric";
  return `An illustrative ${label} view of ${ir.name}, looking from the south-west and above.`;
}

// src/backends/svg.ts
var pt = (p) => `${fmt2(p.x)},${fmt2(p.y)}`;
function accIdPrefix(accessible) {
  if (typeof accessible !== "object" || accessible === null) return "arch";
  const cleaned = (accessible.idPrefix ?? "").replace(/[^A-Za-z0-9_-]/g, "");
  return cleaned === "" ? "arch" : cleaned;
}
function a11yName(node) {
  const word = cap(node.elementKind ?? "");
  const label = node.elementLabelDerived && node.elementLabel !== void 0 ? cap(node.elementLabel) : node.elementLabel;
  const named = label ?? (node.elementOrdinal !== void 0 ? String(node.elementOrdinal) : void 0);
  const head = named === void 0 ? word : word === "" ? named : `${word} ${named}`;
  return node.elementRoomLabel !== void 0 ? `${head}, ${node.elementRoomLabel}` : head;
}
var cap = (s) => s === "" ? "" : s.charAt(0).toUpperCase() + s.slice(1);
function dashPattern(t, sizes) {
  const u = sizes.thin;
  switch (t) {
    case "continuous":
      return void 0;
    case "dashed":
      return [u * 6, u * 4];
    case "center":
      return [u * 12, u * 3, u * 3, u * 3];
    case "hidden":
      return [u * 3, u * 3];
  }
}
function effWidth(node, sizes) {
  return node.lineWeight ? weightWidth(node.lineWeight, sizes) : node.paint.width ?? 0;
}
function effDash(node, sizes) {
  if (node.lineType && node.lineType !== "continuous") return dashPattern(node.lineType, sizes);
  return node.paint.dash;
}
var dashAttr = (dash) => dash ? ` stroke-dasharray="${dash.map(fmt2).join(" ")}"` : "";
function strokeAttrs(paint, width, dash) {
  if (!paint.stroke) return "";
  let s = ` stroke="${paint.stroke}" stroke-width="${fmt2(width)}"`;
  if (paint.linecap) s += ` stroke-linecap="${paint.linecap}"`;
  s += dashAttr(dash);
  return s;
}
function pathPaint(paint, width, dash) {
  let s = ` fill="${paint.fill ?? "none"}"`;
  if (paint.fillRule) s += ` fill-rule="${paint.fillRule}"`;
  if (paint.stroke) s += ` stroke="${paint.stroke}" stroke-width="${fmt2(width)}"`;
  if (paint.linejoin) s += ` stroke-linejoin="${paint.linejoin}"`;
  if (paint.miterLimit !== void 0) s += ` stroke-miterlimit="${fmt2(paint.miterLimit)}"`;
  s += dashAttr(dash);
  return s;
}
function regionPath(loops) {
  return loops.map((loop) => "M " + loop.map(pt).join(" L ") + " Z").join(" ");
}
function loopsPath(loops) {
  return loops.map(
    (l) => `M ${pt(l.start)}` + l.edges.map((e) => e.t === "line" ? ` L ${pt(e.to)}` : ` A ${fmt2(e.r)} ${fmt2(e.r)} 0 0 ${e.sweep} ${pt(e.to)}`).join("") + " Z"
  ).join(" ");
}
function serialize(node, sizes) {
  const { prim, paint } = node;
  const width = effWidth(node, sizes);
  const dash = effDash(node, sizes);
  switch (prim.t) {
    case "polygon":
      return `<polygon points="${prim.pts.map(pt).join(" ")}" fill="${paint.fill ?? "none"}"${strokeAttrs(paint, width, dash)}/>`;
    case "line":
      return `<line x1="${fmt2(prim.a.x)}" y1="${fmt2(prim.a.y)}" x2="${fmt2(prim.b.x)}" y2="${fmt2(prim.b.y)}" stroke="${paint.stroke ?? "none"}" stroke-width="${fmt2(width)}"${paint.linecap ? ` stroke-linecap="${paint.linecap}"` : ""}${dashAttr(dash)}/>`;
    case "region":
      return `<path d="${regionPath(prim.loops)}"${pathPaint(paint, width, dash)}/>`;
    case "path":
      return `<path d="${loopsPath(prim.loops)}"${pathPaint(paint, width, dash)}/>`;
    case "hatch": {
      if (prim.origin === void 0 && (prim.zoom === void 0 || prim.zoom === 1)) {
        return `<path d="${regionPath(prim.region)}"${pathPaint(paint, width, dash)}/>`;
      }
      const o = prim.origin ?? { x: 0, y: 0 };
      const z = prim.zoom ?? 1;
      const local = prim.region.map((loop) => loop.map((p) => ({ x: (p.x - o.x) / z, y: (p.y - o.y) / z })));
      return `<path d="${regionPath(local)}" transform="translate(${fmt2(o.x)} ${fmt2(o.y)}) scale(${fmt2(z)})"${pathPaint(paint, width, dash)}/>`;
    }
    case "arc":
      return `<path d="M ${pt(prim.start)} A ${fmt2(prim.r)} ${fmt2(prim.r)} 0 0 ${prim.sweep} ${pt(prim.end)}"${pathPaint(paint, width, dash)}/>`;
    case "circle":
      return `<circle cx="${fmt2(prim.center.x)}" cy="${fmt2(prim.center.y)}" r="${fmt2(prim.r)}"${pathPaint(paint, width, dash)}/>`;
    case "text": {
      const weight = prim.weight !== void 0 ? ` font-weight="${prim.weight}"` : "";
      const transform = prim.rotate !== void 0 ? ` transform="rotate(${fmt2(prim.rotate)} ${fmt2(prim.at.x)} ${fmt2(prim.at.y)})"` : "";
      let body = xmlText(prim.value);
      if (prim.block) {
        const gaps = lineGaps(prim.value, prim.block.lines);
        const gap = (i) => gaps?.[i] ? `<tspan font-size="0" xml:space="preserve">${xmlText(gaps[i])}</tspan>` : "";
        body = textLines(prim).map((l, i) => `${gap(i)}<tspan x="${fmt2(l.at.x)}" y="${fmt2(l.at.y)}">${xmlText(l.value)}</tspan>`).join("");
        body += gap(prim.block.lines.length);
      }
      return `<text x="${fmt2(prim.at.x)}" y="${fmt2(prim.at.y)}" font-size="${fmt2(prim.size)}" fill="${paint.fill ?? "none"}" text-anchor="${prim.anchor}" dominant-baseline="${prim.baseline}"${weight}${transform}>${body}</text>`;
    }
  }
}
var KNOCKOUT_ID = "knockout";
var KNOCKOUT_MARGIN_EM = 0.2;
function knockoutBox(prim, line) {
  const m = prim.size * KNOCKOUT_MARGIN_EM;
  const w = inkWidth(line.value, prim.size);
  const shift = prim.anchor === "start" ? w / 2 : prim.anchor === "end" ? -w / 2 : 0;
  const hw = w / 2 + m;
  const hh = prim.size / 2 + m;
  if (prim.rotate === void 0 || prim.rotate === 0) {
    const c2 = { x: line.at.x + shift, y: line.at.y };
    return [
      { x: c2.x - hw, y: c2.y - hh },
      { x: c2.x + hw, y: c2.y - hh },
      { x: c2.x + hw, y: c2.y + hh },
      { x: c2.x - hw, y: c2.y + hh }
    ];
  }
  const th = prim.rotate * Math.PI / 180;
  const u = { x: Math.cos(th), y: Math.sin(th) };
  const v = { x: -u.y, y: u.x };
  const across = line.at.y - prim.at.y;
  const c = { x: prim.at.x + u.x * shift + v.x * across, y: prim.at.y + u.y * shift + v.y * across };
  const at = (a, b) => ({ x: c.x + u.x * a + v.x * b, y: c.y + u.y * a + v.y * b });
  return [at(-hw, -hh), at(hw, -hh), at(hw, hh), at(-hw, hh)];
}
var KNOCKOUT_MAX_HOLES_PER_MASK = 256;
var KNOCKOUT_MAX_HOLES = 4096;
var KNOCKOUT_MAX_WORK = 4e6;
function knockoutMasks(nodes, prefix) {
  const texts = nodes.flatMap((n) => n.layer === "labels" && n.prim.t === "text" ? [n.prim] : []);
  const maskOf = /* @__PURE__ */ new Map();
  if (texts.length === 0) return { defs: "", maskOf };
  const span = emptyBox();
  for (const t of texts) grow(span, t.at);
  const cols = Math.max(1, Math.ceil(Math.sqrt(texts.length)));
  const cell = Math.max((span.maxX - span.minX) / cols, (span.maxY - span.minY) / cols, 1);
  const key = (i, j) => `${i},${j}`;
  const cellOf = (v, lo) => Math.floor((v - lo) / cell);
  const grid = /* @__PURE__ */ new Map();
  texts.forEach((t, i) => {
    const k = key(cellOf(t.at.x, span.minX), cellOf(t.at.y, span.minY));
    const bucket = grid.get(k);
    if (bucket) bucket.push(i);
    else grid.set(k, [i]);
  });
  const found = [];
  let holesUsed = 0;
  let work = 0;
  for (const n of nodes) {
    const hatch = n.prim;
    if (n.layer !== "floor" || hatch.t !== "hatch" || hatch.origin !== void 0 || hatch.zoom !== void 0) continue;
    if (holesUsed >= KNOCKOUT_MAX_HOLES || work >= KNOCKOUT_MAX_WORK) break;
    const ring = emptyBox();
    for (const loop of hatch.region) for (const p of loop) grow(ring, p);
    const box = {
      minX: ring.minX - VERTEX_EPS,
      minY: ring.minY - VERTEX_EPS,
      maxX: ring.maxX + VERTEX_EPS,
      maxY: ring.maxY + VERTEX_EPS
    };
    if (box.maxX < span.minX || box.minX > span.maxX || box.maxY < span.minY || box.minY > span.maxY) continue;
    const inside = (p) => hatch.region.reduce((k, loop) => pointInPolygon(p.x, p.y, loop) ? k + 1 : k, 0) % 2 === 1;
    const [i0, i1] = [
      cellOf(Math.max(box.minX, span.minX), span.minX),
      cellOf(Math.min(box.maxX, span.maxX), span.minX)
    ];
    const [j0, j1] = [
      cellOf(Math.max(box.minY, span.minY), span.minY),
      cellOf(Math.min(box.maxY, span.maxY), span.minY)
    ];
    const room = Math.min(KNOCKOUT_MAX_HOLES_PER_MASK, KNOCKOUT_MAX_HOLES - holesUsed);
    const hits = [];
    let lines = 0;
    let whole = false;
    scan: for (let i = i0; i <= i1; i++) {
      for (let j = j0; j <= j1; j++) {
        work += 1;
        for (const ti of grid.get(key(i, j)) ?? []) {
          work += 1;
          if (work > KNOCKOUT_MAX_WORK) {
            whole = true;
            break scan;
          }
          const at = texts[ti].at;
          if (at.x < box.minX || at.x > box.maxX || at.y < box.minY || at.y > box.maxY || !inside(at)) continue;
          hits.push(ti);
          lines += texts[ti].block?.lines.length ?? 1;
          if (lines > room) {
            whole = true;
            break scan;
          }
        }
      }
    }
    if (whole || hits.length === 0) continue;
    hits.sort((a, b) => a - b);
    const holes = [];
    for (const ti of hits) {
      const prim = texts[ti];
      for (const line of textLines(prim)) holes.push(`M ${knockoutBox(prim, line).map(pt).join(" L ")} Z`);
    }
    holesUsed += holes.length;
    const frame = `x="${fmt2(ring.minX)}" y="${fmt2(ring.minY)}" width="${fmt2(ring.maxX - ring.minX)}" height="${fmt2(ring.maxY - ring.minY)}"`;
    found.push({ node: n, frame, holes: holes.join(" ") });
  }
  if (found.length === 0) return { defs: "", maskOf };
  const h = fnv1aStream();
  found.forEach((f, i) => {
    if (i > 0) h.feed("\n");
    h.feed(f.frame);
    h.feed("|");
    h.feed(f.holes);
  });
  const hash = h.digest().replace(":", "-");
  const defs = found.map((f, i) => {
    const id = `${prefix}-${KNOCKOUT_ID}-${hash}-${i}`;
    maskOf.set(f.node, id);
    return `<mask id="${id}" maskUnits="userSpaceOnUse" ${f.frame}><rect ${f.frame} fill="#ffffff"/><path d="${f.holes}" fill="#000000"/></mask>`;
  });
  return { defs: defs.join(""), maskOf };
}
var sheetMm = (planMm, denom) => planMm / denom;
function renderSvg(scene, opts = {}) {
  const THEME = scene.theme;
  const sizes = scene.sizes;
  const b = scene.bounds;
  const refDim = sizes.refDim;
  const { thin, margin, hatchGap } = sizes;
  const drawW = b.maxX - b.minX;
  const drawH = b.maxY - b.minY;
  const chrome = scene.chrome ?? layoutChrome({
    bounds: b,
    refDim,
    baseMargin: margin,
    nodes: scene.nodes,
    title: scene.title,
    scale: scene.scale
  });
  const m = chrome.margin;
  const page = scene.sheet?.page;
  const vbX = page ? page.x : b.minX - m.left;
  const vbY = page ? page.y : b.minY - m.top;
  const vbW = page ? page.w : drawW + m.left + m.right;
  const vbH = page ? page.h : drawH + m.top + m.bottom;
  const out = [];
  const svgAttrs = opts.width ? `width="${fmt2(opts.width)}" height="${fmt2(opts.width * vbH / vbW)}"` : scene.sheet ? `width="${fmt2(sheetMm(scene.sheet.page.w, scene.sheet.denom))}mm" height="${fmt2(sheetMm(scene.sheet.page.h, scene.sheet.denom))}mm"` : "";
  const titleId = `${accIdPrefix(opts.accessible)}-title`;
  const descId = `${accIdPrefix(opts.accessible)}-desc`;
  const a11yAttrs = opts.accessible ? ` role="img" aria-labelledby="${titleId} ${descId}"` : "";
  out.push(
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" ${svgAttrs} viewBox="${fmt2(vbX)} ${fmt2(vbY)} ${fmt2(vbW)} ${fmt2(vbH)}" font-family="${THEME.font}"${a11yAttrs}>`
  );
  if (opts.accessible) {
    out.push(`<title id="${titleId}">${xmlText(scene.name)}</title>`);
    out.push(`<desc id="${descId}">${xmlText(scene.caption ?? "")}</desc>`);
  }
  const hatchCtx = { fmt: fmt2, gap: hatchGap, thin, base: THEME.pocheBase, line: THEME.pocheHatch };
  const patterns = scene.hatches.map((h) => hatchPattern(h, hatchCtx)).join("");
  const knockout = scene.view ? null : knockoutMasks(scene.nodes, accIdPrefix(opts.accessible));
  out.push(`<defs>${patterns}${knockout?.defs ?? ""}</defs>`);
  out.push(`<rect x="${fmt2(vbX)}" y="${fmt2(vbY)}" width="${fmt2(vbW)}" height="${fmt2(vbH)}" fill="${THEME.bg}"/>`);
  const groups = /* @__PURE__ */ new Map();
  const flat = [];
  for (const pass of RENDER_PASSES) {
    for (const node of scene.nodes) {
      if (node.layer !== pass) continue;
      const lyr = layerOf(node);
      let bucket = flat;
      if (!scene.view) {
        const found = groups.get(lyr);
        if (found) bucket = found;
        else {
          bucket = [];
          groups.set(lyr, bucket);
        }
      }
      let el = serialize(node, sizes);
      const mask = knockout?.maskOf.get(node);
      if (mask !== void 0) el = el.replace(/\/>$/, ` mask="url(#${mask})"/>`);
      if (opts.annotate) {
        const attrs = [];
        if (node.span) attrs.push(`data-span="${node.span.start}:${node.span.end}"`);
        if (node.elementId !== void 0) {
          attrs.push(`data-arch-id="${xmlText(node.elementId)}" data-arch-kind="${xmlText(node.elementKind ?? "")}"`);
          if (node.elementLabel !== void 0) attrs.push(`data-arch-label="${xmlText(node.elementLabel)}"`);
          if (node.elementPrimary) attrs.push(`data-arch-primary=""`);
          if (opts.accessible) {
            if (node.elementPrimary) {
              attrs.push(`role="button" tabindex="-1" aria-label="${xmlText(a11yName(node))}"`);
            } else if (node.prim.t === "text") {
              attrs.push(`aria-hidden="true"`);
            }
          }
        }
        if (attrs.length > 0) el = el.replace(/^<[a-z]+/, (tag) => `${tag} ${attrs.join(" ")}`);
      }
      bucket.push(el);
    }
  }
  if (scene.view) {
    out.push(`<g id="V-3D" inkscape:groupmode="layer" inkscape:label="V-3D">`);
    for (const el of flat) out.push(el);
    out.push("</g>");
  } else {
    for (const [lyr, els] of groups) {
      out.push(`<g id="${lyr}" inkscape:groupmode="layer" inkscape:label="${lyr}">`);
      for (const el of els) out.push(el);
      out.push("</g>");
    }
  }
  if (!scene.view) {
    if (!scene.northHidden) {
      const at = chrome.north ?? historicalNorth(b, margin, refDim);
      out.push(northArrow(scene.north, at, THEME, scene.northLabel ?? "N"));
    }
    if (!chrome.scaleBar.hidden) out.push(scaleBar(chrome.scaleBar, thin, THEME));
    const tb = titleBlock(chrome.titleBlock, thin, THEME);
    if (tb) out.push(tb);
  }
  out.push("</svg>");
  return out.join("\n");
}
function northArrow(north, at, THEME, word) {
  const { cx, cy, r, fs } = at;
  const deg = northBearingDeg(north);
  const tri = `${fmt2(cx)},${fmt2(cy - r)} ${fmt2(cx - r * 0.5)},${fmt2(cy + r * 0.6)} ${fmt2(cx)},${fmt2(cy + r * 0.25)} ${fmt2(cx + r * 0.5)},${fmt2(cy + r * 0.6)}`;
  const rad = deg * Math.PI / 180;
  const nx = Math.sin(rad);
  const ny = -Math.cos(rad);
  const lx = cx + nx * (r + fs * 0.8);
  const ly = cy + ny * (r + fs * 0.8);
  return `<g><polygon points="${tri}" fill="${THEME.annotation}" transform="rotate(${fmt2(deg)} ${fmt2(cx)} ${fmt2(cy)})"/><text x="${fmt2(lx)}" y="${fmt2(ly)}" font-size="${fmt2(fs)}" fill="${THEME.annotation}" text-anchor="middle" dominant-baseline="central">${xmlText(word)}</text></g>`;
}
function scaleBar(s, thin, THEME) {
  const { x0, y0, barLen, hgt, fs } = s;
  const parts = [];
  const half = barLen / 2;
  parts.push(
    `<rect x="${fmt2(x0)}" y="${fmt2(y0)}" width="${fmt2(half)}" height="${fmt2(hgt)}" fill="${THEME.annotation}"/>`
  );
  parts.push(
    `<rect x="${fmt2(x0 + half)}" y="${fmt2(y0)}" width="${fmt2(half)}" height="${fmt2(hgt)}" fill="none" stroke="${THEME.annotation}" stroke-width="${fmt2(thin)}"/>`
  );
  parts.push(
    `<text x="${fmt2(x0)}" y="${fmt2(y0 + hgt + fs)}" font-size="${fmt2(fs)}" fill="${THEME.annotation}" text-anchor="start" dominant-baseline="central">0</text>`
  );
  parts.push(
    `<text x="${fmt2(x0 + barLen)}" y="${fmt2(y0 + hgt + fs)}" font-size="${fmt2(fs)}" fill="${THEME.annotation}" text-anchor="middle" dominant-baseline="central">${scaleBarLabel(s)}</text>`
  );
  return `<g>${parts.join("")}</g>`;
}
function titleBlock(tb, thin, THEME) {
  if (!tb) return null;
  const { x0, y0, w: boxW, h: boxH, rowH, fs, pad, rows } = tb;
  const parts = [];
  parts.push(
    `<rect x="${fmt2(x0)}" y="${fmt2(y0)}" width="${fmt2(boxW)}" height="${fmt2(boxH)}" fill="none" stroke="${THEME.annotation}" stroke-width="${fmt2(thin)}"/>`
  );
  rows.forEach((ln, i) => {
    const ly = titleRowLines(tb, i);
    parts.push(
      `<text x="${fmt2(x0 + pad)}" y="${fmt2(ly.caption)}" font-size="${fmt2(fs * 0.8)}" fill="${THEME.annotationMuted}" dominant-baseline="central">${xmlText(ln.k)}</text>`
    );
    parts.push(
      `<text x="${fmt2(x0 + boxW - pad)}" y="${fmt2(ly.value)}" font-size="${fmt2(fs)}" fill="${THEME.annotation}" text-anchor="end" dominant-baseline="central">${xmlText(ln.v)}</text>`
    );
    if (i > 0)
      parts.push(
        `<line x1="${fmt2(x0)}" y1="${fmt2(y0 + rowH * i)}" x2="${fmt2(x0 + boxW)}" y2="${fmt2(y0 + rowH * i)}" stroke="${THEME.annotation}" stroke-width="${fmt2(thin * 0.5)}"/>`
      );
  });
  return `<g>${parts.join("")}</g>`;
}

// src/pipeline.ts
function toLegacy(source, d) {
  if (!d.span) return { message: d.message };
  const { line, col } = offsetToLineCol(source, d.span.start);
  return { message: d.message, line, col };
}
function unknownThemeDiagnostic(plan, themes) {
  const name = plan.themeBase;
  if (name === void 0 || plan.themeBaseSpan === void 0) return void 0;
  const registered = (themes ?? []).map((t) => t.name);
  if (registered.includes(name)) return void 0;
  const known = [.../* @__PURE__ */ new Set([...registered, ...Object.keys(THEMES)])];
  const near = known.find((k) => k.toLowerCase() === name.toLowerCase()) ?? closest(name, known);
  return {
    severity: "warning",
    code: "W_UNKNOWN_THEME",
    message: `Unknown theme "${name}": it selects nothing, so the plan is drawn in the default theme${near !== null ? ` \u2014 did you mean "${near}"?` : ""}`,
    span: plan.themeBaseSpan,
    hints: [`The known themes: ${known.join(", ")}.`]
  };
}
function apiLineWeightOutOfRange(plan, resolved, opts, runtime) {
  const ir = resolved.ir;
  let from;
  if (opts.theme?.lineWeight !== void 0) from = "from the compile options' `theme`";
  else if (ir.theme?.lineWeight === void 0) {
    const reg = runtime.themes?.find((t) => t.name === ir.themeBase);
    if (reg?.theme.lineWeight !== void 0) from = `from the theme "${reg.name}" in the compile options' \`themes\``;
  }
  if (from === void 0) return void 0;
  const lw = planTheme(ir, opts, runtime).theme.lineWeight;
  const storeys = resolved.levels.length > 0 ? resolved.levels : [{ ir }];
  return lineWeightOutOfRange(storeys, lw, plan.headerSpan, runtime.registry, from);
}
function compileUncachedWithoutErrorCard(source, opts, work) {
  const registry = opts.plugins?.length ? createRegistry(opts.plugins) : BUILTIN_REGISTRY;
  const runtime = { registry, backend: opts.backend, themes: opts.themes };
  const world = opts.world ?? NULL_WORLD;
  const { plan, diagnostics: parseDiags } = parse(source, registry);
  const linked = plan ? link(plan, world, registry) : null;
  const resolved = linked ? resolveAll(linked.plan, registry, world) : null;
  const all = [...parseDiags, ...linked?.diagnostics ?? [], ...resolved?.diagnostics ?? []];
  const pen = plan && resolved ? apiLineWeightOutOfRange(plan, resolved, opts, runtime) : void 0;
  if (pen) all.push(pen);
  const themeWord = plan ? unknownThemeDiagnostic(plan, runtime.themes) : void 0;
  if (themeWord) all.push(themeWord);
  if (plan && resolved && !all.some((d) => d.severity === "error")) {
    const storeys = resolved.levels.length > 0 ? resolved.levels : [{ ir: resolved.ir }];
    const over = drawBudgetDiagnostic(storeys, registry, plan.headerSpan);
    if (over) all.push(over);
  }
  const diagnostics = capDiagnostics(all, source.length);
  const errs = diagnostics.filter((d) => d.severity === "error");
  const errors = errs.map((d) => toLegacy(source, d));
  const warnings = diagnostics.filter((d) => d.severity === "warning").map((d) => toLegacy(source, d));
  let svg = "";
  let scene;
  let pages;
  if (resolved && errs.length === 0) {
    if (opts.view) {
      scene = toIso(
        (resolved.levels.length > 0 ? resolved.levels.map((l) => l.ir) : [resolved.ir]).map(drawnView),
        opts.view,
        opts,
        runtime
      );
      svg = renderSvg(scene, opts);
    } else if (resolved.levels.length > 0) {
      const arrivals = opts.overlays?.includes("circulation") ? buildingArrivals(resolved.levels, DEFAULT_TOL) : null;
      const captions = opts.accessible && resolved.ir.accDescr === void 0 && resolved.levels.length > 1 ? levelCaptions(resolved.levels.map((l) => ({ level: l.level, name: l.name, ir: drawnView(l.ir) }))) : void 0;
      pages = resolved.levels.map((l, i) => {
        const s = drawScene(l.ir, opts, runtime, work, arrivals?.get(l.level) ?? [], captions?.[i]);
        if (!captions) offerScene(l.ir, opts, runtime, s);
        return { level: l.level, ...l.name !== void 0 ? { name: l.name } : {}, svg: renderSvg(s, opts), scene: s };
      });
      scene = pages[0].scene;
      svg = pages[0].svg;
    } else {
      scene = drawScene(resolved.ir, opts, runtime, work);
      offerScene(resolved.ir, opts, runtime, scene);
      svg = renderSvg(scene, opts);
    }
  }
  return { svg, errors, warnings, diagnostics, ast: plan, scene, ...pages ? { pages } : {} };
}

export {
  VIEW_NAMES,
  isViewName,
  cameraFor,
  projectedArea2,
  VIEW_LAYERS,
  VIEW_LAYER_NAMES,
  renderSvg,
  toIso,
  unknownThemeDiagnostic,
  compileUncachedWithoutErrorCard
};
//# sourceMappingURL=chunk-EZPHX6CM.js.map