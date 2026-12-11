import {
  compile
} from "./chunk-UW2M7BWW.js";
import {
  diagnosticToJson
} from "./chunk-6JN564XC.js";
import {
  lint
} from "./chunk-VB3TPLW2.js";
import {
  EXTERIOR_NODE,
  describe,
  describeLevel,
  distToPolygonEdge,
  fmt2,
  kindsWith,
  pointInPolygon,
  resolvePlan,
  roomLabelAnchor,
  roomRing,
  textWidth,
  xmlText
} from "./chunk-DUM2IPO3.js";

// src/cli/review.ts
var REVIEW_SHEET_UNITS = 1600;
var REVIEW_CROP_SCALE = 0.25;
var REVIEW_CROP_MIN_MM = 2400;
var REVIEW_MAX_CROPS = 24;
var CROP_MARGIN_MM = 600;
var PAD = 24;
var TITLE_H = 44;
var LEGEND_FONT = 14;
var LEGEND_LINE = 20;
var TILE_TITLE_H = 26;
var GAP = 24;
var RING = "#d6261c";
var GRAPH = "#1d4ed8";
var ENTRANCE = "#15803d";
var INK = "#1f2933";
var MUTED = "#6b7280";
var PAPER = "#ffffff";
var fmt = fmt2;
var num = (n) => Number(fmt2(n));
var box = (b) => ({ x: num(b.x), y: num(b.y), w: num(b.w), h: num(b.h) });
function primPoints(n) {
  const p = n.prim;
  switch (p.t) {
    case "polygon":
      return p.pts;
    case "line":
      return [p.a, p.b];
    case "region":
      return p.loops.flat();
    case "path":
      return p.loops.flatMap((l) => [l.start, ...l.edges.map((e) => e.to)]);
    case "arc":
    case "circle":
      return [
        { x: p.center.x - p.r, y: p.center.y - p.r },
        { x: p.center.x + p.r, y: p.center.y + p.r }
      ];
    case "hatch":
      return p.region.flat();
    case "text":
      return [];
  }
}
function extentOf(pts) {
  if (pts.length === 0) return null;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const q of pts) {
    if (q.x < minX) minX = q.x;
    if (q.y < minY) minY = q.y;
    if (q.x > maxX) maxX = q.x;
    if (q.y > maxY) maxY = q.y;
  }
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
}
var grow = (b, d) => ({ x: b.x - d, y: b.y - d, w: b.w + 2 * d, h: b.h + 2 * d });
var overlaps = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
function attribute(d, elements) {
  const s = d.span;
  if (!s) return { unringed: { reason: "whole-plan" } };
  let best = [];
  let bestLen = Infinity;
  for (const e of elements) {
    const es = e.span;
    if (!es || e._file !== d.file || es.start > s.start || es.end < s.end) continue;
    const len = es.end - es.start;
    if (len < bestLen) {
      best = [e];
      bestLen = len;
    } else if (len === bestLen) best.push(e);
  }
  if (best.length === 0) return { unringed: { reason: d.file !== void 0 ? "imported" : "no-element" } };
  if (best.length === 1) return { element: best[0] };
  const hints = (d.hints ?? []).join("\n");
  const named = best.filter((e) => hints.includes(`"${e.id}"`));
  if (named.length === 1) return { element: named[0] };
  const quoted = elements.filter(
    (e) => (e.kind === "door" || e.kind === "opening" || e.kind === "window") && hints.includes(`"${e.id}"`)
  );
  if (quoted.length === 1 && best.every((e) => e.kind === "room")) {
    const at = quoted[0].at;
    let near;
    let nearD = Infinity;
    let tie = false;
    for (const e of best) {
      const ring = roomRing(e);
      const dist = pointInPolygon(at.x, at.y, ring) ? 0 : distToPolygonEdge(at, ring);
      if (dist < nearD) {
        near = e;
        nearD = dist;
        tie = false;
      } else if (dist === nearD) tie = true;
    }
    if (near && !tie) return { element: near };
  }
  return { unringed: { reason: "repeated", copies: best.length } };
}
function ringOf(e, drawn, padMm) {
  if (e.kind === "room") {
    const r = e;
    const pts2 = r.circle ? Array.from({ length: 48 }, (_, i) => {
      const a = i / 48 * 2 * Math.PI;
      return { x: r.circle.c.x + r.circle.r * Math.cos(a), y: r.circle.c.y + r.circle.r * Math.sin(a) };
    }) : roomRing(r);
    const widthMm = padMm * 0.6;
    return { t: "outline", pts: pts2, closed: true, widthMm, ext: grow(extentOf(pts2), widthMm / 2) };
  }
  if (e.kind === "wall") {
    const w = e;
    const ext2 = extentOf(w.points);
    if (!ext2) return null;
    return {
      t: "outline",
      pts: w.points,
      closed: w.closed,
      widthMm: w.thickness + 2 * padMm,
      ext: grow(ext2, w.thickness / 2 + padMm)
    };
  }
  if (e.kind === "door" || e.kind === "window" || e.kind === "opening") {
    const o = e;
    const r = o.width / 2 + padMm;
    return { t: "circle", c: o.at, r, ext: grow({ x: o.at.x, y: o.at.y, w: 0, h: 0 }, r) };
  }
  const pts = drawn.get(e.id);
  const ext = pts ? extentOf(pts) : null;
  if (!ext) return null;
  return { t: "rect", ext: grow(ext, padMm) };
}
var CROPPED = new Set(kindsWith("cropped"));
function wrap(text, size, maxW) {
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  const lines = [];
  let cur = "";
  for (const w of words) {
    const next = cur === "" ? w : `${cur} ${w}`;
    if (cur !== "" && textWidth(next, size) > maxW) {
      lines.push(cur);
      cur = w;
    } else cur = next;
  }
  if (cur !== "") lines.push(cur);
  return lines.length > 0 ? lines : [""];
}
function splitSvg(svg) {
  const open = svg.indexOf(">");
  const root = svg.slice(0, open);
  const vb = /viewBox="([^"]+)"/.exec(root)[1].split(/\s+/).map(Number);
  const font = /font-family="([^"]*)"/.exec(root)?.[1] ?? "";
  const close = svg.lastIndexOf("</svg>");
  return { viewBox: vb, font, inner: svg.slice(open + 1, close) };
}
function badge(c, r, label) {
  return `<circle cx="${fmt(c.x)}" cy="${fmt(c.y)}" r="${fmt(r)}" fill="${RING}"/><text x="${fmt(c.x)}" y="${fmt(c.y)}" font-size="${fmt(r * 1.25)}" font-weight="700" fill="${PAPER}" text-anchor="middle" dominant-baseline="central">${xmlText(label)}</text>`;
}
function ringSvg(ring, k) {
  const sw = fmt(3 / k);
  if (ring.t === "circle")
    return `<circle cx="${fmt(ring.c.x)}" cy="${fmt(ring.c.y)}" r="${fmt(ring.r)}" fill="none" stroke="${RING}" stroke-width="${sw}"/>`;
  if (ring.t === "rect") {
    const b = ring.ext;
    return `<rect x="${fmt(b.x)}" y="${fmt(b.y)}" width="${fmt(b.w)}" height="${fmt(b.h)}" rx="${fmt(6 / k)}" fill="none" stroke="${RING}" stroke-width="${sw}"/>`;
  }
  const d = ring.pts.map((p, i) => `${i === 0 ? "M" : "L"}${fmt(p.x)} ${fmt(p.y)}`).join("") + (ring.closed ? "Z" : "");
  return `<path d="${d}" fill="none" stroke="${RING}" stroke-opacity="0.28" stroke-width="${fmt(Math.max(ring.widthMm, 10 / k))}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${RING}" stroke-width="${sw}" stroke-dasharray="${fmt(10 / k)} ${fmt(6 / k)}"/>`;
}
function tagSize(marks, k) {
  const r = 11 / k;
  const font = 12 / k;
  const text = Math.max(...marks.map((m) => textWidth(m.code.replace(/^W_/, ""), font)));
  return { w: 2 * r + r * 0.35 + text + 4 / k, h: marks.length * 2.3 * r };
}
function tagSvg(at, marks, k) {
  const r = 11 / k;
  const font = 12 / k;
  const out = [];
  marks.forEach((m, i) => {
    const c = { x: at.x + r, y: at.y + r + i * 2.3 * r };
    const code = m.code.replace(/^W_/, "");
    const tx = c.x + r * 1.35;
    const tw = textWidth(code, font);
    out.push(
      `<rect x="${fmt(tx - 2 / k)}" y="${fmt(c.y - font * 0.7)}" width="${fmt(tw + 4 / k)}" height="${fmt(font * 1.4)}" fill="${PAPER}" fill-opacity="0.9"/>`,
      badge(c, r, String(m.n)),
      `<text x="${fmt(tx)}" y="${fmt(c.y)}" font-size="${fmt(font)}" font-weight="700" fill="${RING}" dominant-baseline="central">${xmlText(code)}</text>`
    );
  });
  return out.join("");
}
function unringedText(u, partial) {
  switch (u.reason) {
    case "whole-plan":
      return "(the whole plan; nothing to ring)";
    case "imported":
      return "(in an imported file; not placed on this storey)";
    case "no-element":
      return "(names no drawn element)";
    case "not-drawn":
      return partial ? "(the other room is not named by a unique label; not ringed)" : "(not drawn on this storey)";
    case "repeated":
      return `(in a repeated statement, ${u.copies} copies; the warning does not say which${partial ? ", so that room is not ringed" : ""})`;
  }
}
function buildReviewSheet(source, opts = {}) {
  const r = reviewSheetAndWarnings(source, opts);
  return "kind" in r ? r : r.sheet;
}
function reviewSheetAndWarnings(source, opts = {}) {
  const world = opts.world;
  const plain = compile(source, { noCache: true, ...world ? { world } : {} });
  if (plain.diagnostics.some((d) => d.severity === "error") || !plain.scene)
    return { kind: "errors", diagnostics: plain.diagnostics };
  const levels = plain.pages?.map((p) => p.level) ?? [];
  let pageIndex = -1;
  if (levels.length > 0) {
    pageIndex = opts.level === void 0 ? 0 : levels.indexOf(opts.level);
    if (pageIndex < 0) return { kind: "badLevel", levels };
  } else if (opts.level !== void 0) return { kind: "badLevel", levels };
  const level = pageIndex >= 0 ? levels[pageIndex] : void 0;
  const planSvg = pageIndex >= 0 ? plain.pages[pageIndex].svg : plain.svg;
  const levelName = pageIndex >= 0 ? plain.pages[pageIndex].name : void 0;
  const annotated = compile(source, { noCache: true, annotate: true, ...world ? { world } : {} });
  const scene = pageIndex >= 0 ? annotated.pages[pageIndex].scene : annotated.scene;
  const drawn = /* @__PURE__ */ new Map();
  for (const n of scene.nodes) {
    if (n.elementId === void 0) continue;
    const list = drawn.get(n.elementId);
    const pts = primPoints(n);
    if (list) for (const p of pts) list.push(p);
    else drawn.set(n.elementId, [...pts]);
  }
  const resolved = resolvePlan(source, world ? { world } : {});
  const ir = pageIndex >= 0 ? resolved.levels[pageIndex].ir : resolved.ir;
  const elements = ir.elements;
  const rooms = elements.filter((e) => e.kind === "room");
  const onStorey = (d) => level === void 0 || d.level === void 0 || d.level === level;
  const raw = [];
  for (const d of plain.diagnostics) if (d.severity === "warning" && onStorey(d)) raw.push({ d, channel: "compile" });
  for (const d of lint(source, world ? { world } : {}))
    if (d.severity === "warning" && onStorey(d)) raw.push({ d, channel: "lint" });
  const order = raw.map((x, i) => ({ ...x, i }));
  order.sort((a, b) => {
    const sa = a.d.span?.start ?? Number.MAX_SAFE_INTEGER;
    const sb = b.d.span?.start ?? Number.MAX_SAFE_INTEGER;
    if (sa !== sb) return sa - sb;
    const ca = a.d.code ?? "";
    const cb = b.d.code ?? "";
    if (ca !== cb) return ca < cb ? -1 : 1;
    return a.i - b.i;
  });
  const { viewBox, font, inner } = splitSvg(planSvg);
  const [vbX, vbY, vbW, vbH] = viewBox;
  const padMm = Math.max(vbW, vbH) / 120;
  const marks = [];
  const rings = /* @__PURE__ */ new Map();
  const ringFor = (e, mark) => {
    const held = rings.get(e.id);
    if (held) {
      if (!held.marks.includes(mark)) held.marks.push(mark);
      mark.ringed.push({ id: e.id, kind: e.kind, box: box(held.ring.ext) });
      return true;
    }
    const ring = ringOf(e, drawn, padMm);
    if (!ring) return false;
    rings.set(e.id, { ring, element: e, marks: [mark] });
    mark.ringed.push({ id: e.id, kind: e.kind, box: box(ring.ext) });
    return true;
  };
  order.forEach(({ d, channel }, i) => {
    const j = diagnosticToJson(source, d);
    const mark = {
      n: i + 1,
      code: d.code ?? "",
      message: d.message,
      channel,
      ...j.span ? { span: j.span } : {},
      ...j.line !== void 0 ? { line: j.line, col: j.col } : {},
      ...d.file !== void 0 ? { file: d.file } : {},
      ringed: []
    };
    marks.push(mark);
    const a = attribute(d, elements);
    if ("element" in a) {
      if (!ringFor(a.element, mark)) mark.unringed = { reason: "not-drawn" };
    } else mark.unringed = a.unringed;
    if (d.code === "W_ROOM_OVERLAP") {
      const m = /^Rooms "(.*)" and "(.*)" overlap$/.exec(d.message);
      const held = "element" in a ? a.element.id : void 0;
      for (const name2 of m ? [m[1], m[2]] : []) {
        const named = rooms.filter((r) => r.label === name2);
        if (named.length === 1) {
          if (named[0].id !== held) ringFor(named[0], mark);
        } else if (!named.some((r) => r.id === held) && mark.unringed === void 0)
          mark.unringed = named.length > 1 ? { reason: "repeated", copies: named.length } : { reason: "not-drawn" };
      }
    }
  });
  const W = REVIEW_SHEET_UNITS;
  const innerW = W - 2 * PAD;
  let panelW = innerW;
  let panelH = panelW * vbH / vbW;
  if (panelH > innerW) {
    panelH = innerW;
    panelW = panelH * vbW / vbH;
  }
  const panelX = PAD + (innerW - panelW) / 2;
  const panelY = TITLE_H;
  const k = panelW / vbW;
  const out = [];
  let y = panelY + panelH + GAP;
  const doors = elements.filter((e) => e.kind === "door");
  const openings = elements.filter((e) => e.kind === "opening");
  const summary = describe(source, world ? { world } : {});
  const access = (level !== void 0 ? describeLevel(summary, level) : summary).access;
  const nodeAt = new Map(rooms.map((r) => [r.id, roomLabelAnchor(r)]));
  const connAt = new Map([...doors, ...openings].map((c) => [c.id, c.at]));
  const reachable = new Map(access.rooms.map((r) => [r.id, r.reachable]));
  const graph = [];
  const captions = [];
  const gw = fmt(2 / k);
  for (const edge of access.edges) {
    const at = connAt.get(edge.doorId);
    if (!at) continue;
    const ends = edge.between.map((id) => id === EXTERIOR_NODE ? void 0 : nodeAt.get(id));
    const dash = edge.ambiguous ? ` stroke-dasharray="${fmt(6 / k)} ${fmt(5 / k)}"` : "";
    const colour = edge.ambiguous ? MUTED : GRAPH;
    for (const end of ends) {
      if (!end) continue;
      graph.push(
        `<line x1="${fmt(end.x)}" y1="${fmt(end.y)}" x2="${fmt(at.x)}" y2="${fmt(at.y)}" stroke="${colour}" stroke-opacity="0.75" stroke-width="${gw}"${dash}/>`
      );
    }
    const s = 4 / k;
    graph.push(
      `<rect x="${fmt(at.x - s)}" y="${fmt(at.y - s)}" width="${fmt(2 * s)}" height="${fmt(2 * s)}" fill="${colour}"/>`
    );
  }
  const main = access.mainEntrance;
  for (const id of access.entrances) {
    const at = connAt.get(id);
    if (!at) continue;
    const s = 9 / k;
    const caption = main === void 0 ? "ENTRANCE" : main.door === id ? "MAIN ENTRANCE" : main.basis === "tie" && main.candidates.includes(id) ? "ENTRANCE (main: a tie)" : "ENTRANCE";
    graph.push(
      `<polygon points="${fmt(at.x)},${fmt(at.y - s)} ${fmt(at.x + s)},${fmt(at.y)} ${fmt(at.x)},${fmt(at.y + s)} ${fmt(at.x - s)},${fmt(at.y)}" fill="${ENTRANCE}"/>`
    );
    captions.push(
      `<text x="${fmt(at.x + s * 1.3)}" y="${fmt(at.y + s * 1.9)}" font-size="${fmt(11 / k)}" font-weight="700" fill="${ENTRANCE}" stroke="${PAPER}" stroke-width="${fmt(3 / k)}" paint-order="stroke">${caption}</text>`
    );
  }
  for (const r of rooms) {
    const p = nodeAt.get(r.id);
    const ok = reachable.get(r.id) !== false;
    const dash = ok ? "" : ` stroke-dasharray="${fmt(3 / k)} ${fmt(2 / k)}"`;
    graph.push(
      `<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="${fmt(5 / k)}" fill="none" stroke="${PAPER}" stroke-width="${fmt(5 / k)}"/>`,
      `<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="${fmt(5 / k)}" fill="none" stroke="${ok ? GRAPH : MUTED}" stroke-width="${fmt(2 / k)}"${dash}/>`
    );
  }
  const ringMarks = [];
  const tagMarks = [];
  const ringBoxes = [...rings.values()].map((r) => r.ring.ext);
  const placed = [];
  for (const { ring, marks: ms } of rings.values()) {
    ringMarks.push(ringSvg(ring, k));
    const { w, h } = tagSize(ms, k);
    const e = ring.ext;
    const corners = [
      { x: e.x + e.w, y: e.y - h, w, h },
      { x: e.x - w, y: e.y - h, w, h },
      { x: e.x + e.w, y: e.y + e.h, w, h },
      { x: e.x - w, y: e.y + e.h, w, h }
    ];
    const free = corners.find((c) => !ringBoxes.some((b) => overlaps(c, b)) && !placed.some((b) => overlaps(c, b)));
    const at = free ?? corners[0];
    placed.push(at);
    tagMarks.push(tagSvg(at, ms, k));
  }
  const cropped = [...rings.values()].filter((r) => CROPPED.has(r.element.kind));
  const drawnCrops = cropped.slice(0, REVIEW_MAX_CROPS);
  const cropsOmitted = [...new Set(cropped.slice(REVIEW_MAX_CROPS).flatMap((r) => r.marks.map((m) => m.n)))].filter((n) => !drawnCrops.some((c) => c.marks.some((m) => m.n === n))).sort((a, b) => a - b);
  const legend = [];
  const flagged = marks.length;
  legend.push(
    `<text x="${PAD}" y="${fmt(y)}" font-size="16" font-weight="700" fill="${INK}" dominant-baseline="hanging">${flagged === 0 ? "No warnings: nothing is ringed." : `Flagged (${flagged})`}</text>`
  );
  y += 28;
  const ky = y + 9;
  legend.push(
    `<circle cx="${PAD + 11}" cy="${ky}" r="5" fill="none" stroke="${GRAPH}" stroke-width="2"/>`,
    `<circle cx="${PAD + 29}" cy="${ky}" r="5" fill="none" stroke="${MUTED}" stroke-width="2" stroke-dasharray="3 2"/>`,
    `<rect x="${PAD + 43}" y="${ky - 4}" width="8" height="8" fill="${GRAPH}"/>`,
    `<polygon points="${PAD + 67},${ky - 8} ${PAD + 75},${ky} ${PAD + 67},${ky + 8} ${PAD + 59},${ky}" fill="${ENTRANCE}"/>`,
    `<text x="${PAD + 86}" y="${ky}" font-size="${LEGEND_FONT}" fill="${MUTED}" dominant-baseline="central">access graph (describe().access): a room reached from an entrance on this storey; one not reached; a door or opening; an entrance. Red: a ringed element and its numbered warnings.</text>`
  );
  y += LEGEND_LINE + 8;
  const textX = PAD + 34;
  const textW = innerW - 34;
  for (const m of marks) {
    legend.push(badge({ x: PAD + 11, y: y + 9 }, 11, String(m.n)));
    const where = m.unringed ? `<tspan dx="8" font-weight="400" fill="${MUTED}">${xmlText(unringedText(m.unringed, m.ringed.length > 0))}</tspan>` : "";
    legend.push(
      `<text x="${textX}" y="${fmt(y + 9)}" font-size="${LEGEND_FONT}" font-weight="700" fill="${INK}" dominant-baseline="central">${xmlText(m.code)}${where}</text>`
    );
    y += LEGEND_LINE;
    for (const line of wrap(m.message, LEGEND_FONT, textW)) {
      legend.push(
        `<text x="${textX}" y="${fmt(y + 9)}" font-size="${LEGEND_FONT}" fill="${INK}" dominant-baseline="central">${xmlText(line)}</text>`
      );
      y += LEGEND_LINE;
    }
    y += 6;
  }
  const crops = [];
  const tiles = [];
  if (drawnCrops.length > 0) {
    y += GAP - 6;
    const more = cropped.length - drawnCrops.length;
    tiles.push(
      `<text x="${PAD}" y="${fmt(y)}" font-size="16" font-weight="700" fill="${INK}" dominant-baseline="hanging">Close-ups (1 m = ${fmt(REVIEW_CROP_SCALE * 1e3)} units, every tile)${more > 0 ? `<tspan dx="8" font-weight="400" fill="${MUTED}">+${more} close-up${more === 1 ? "" : "s"} not drawn (the first ${REVIEW_MAX_CROPS} in mark order are)</tspan>` : ""}</text>`
    );
    y += 28;
    const maxMm = innerW / REVIEW_CROP_SCALE;
    let x = PAD;
    let rowH = 0;
    for (const { ring, element, marks: ms } of drawnCrops) {
      const e = ring.ext;
      const wMm = Math.min(maxMm, Math.max(REVIEW_CROP_MIN_MM, e.w + 2 * CROP_MARGIN_MM));
      const hMm = Math.min(maxMm, Math.max(REVIEW_CROP_MIN_MM, e.h + 2 * CROP_MARGIN_MM));
      const cx = e.x + e.w / 2;
      const cy = e.y + e.h / 2;
      const win = { x: cx - wMm / 2, y: cy - hMm / 2, w: wMm, h: hMm };
      const tw = wMm * REVIEW_CROP_SCALE;
      const th = hMm * REVIEW_CROP_SCALE;
      if (x > PAD && x + tw > PAD + innerW) {
        x = PAD;
        y += rowH + GAP;
        rowH = 0;
      }
      const ns = ms.map((m) => m.n);
      crops.push({ n: ns, element: { id: element.id, kind: element.kind }, box: box(win) });
      const title = ms.map((m) => `#${m.n} ${m.code}`).join("  ");
      tiles.push(
        `<text x="${fmt(x)}" y="${fmt(y + TILE_TITLE_H / 2)}" font-size="${LEGEND_FONT}" font-weight="700" fill="${RING}" dominant-baseline="central">${xmlText(title)}</text>`,
        `<svg x="${fmt(x)}" y="${fmt(y + TILE_TITLE_H)}" width="${fmt(tw)}" height="${fmt(th)}" viewBox="${fmt(win.x)} ${fmt(win.y)} ${fmt(win.w)} ${fmt(win.h)}">`,
        `<rect x="${fmt(win.x)}" y="${fmt(win.y)}" width="${fmt(win.w)}" height="${fmt(win.h)}" fill="${PAPER}"/>`,
        `<use href="#rv-plan"/>`,
        ringSvg(ring, REVIEW_CROP_SCALE),
        `</svg>`,
        `<rect x="${fmt(x)}" y="${fmt(y + TILE_TITLE_H)}" width="${fmt(tw)}" height="${fmt(th)}" fill="none" stroke="${MUTED}" stroke-width="1"/>`
      );
      x += tw + GAP;
      rowH = Math.max(rowH, TILE_TITLE_H + th);
    }
    y += rowH;
  }
  const H = y + PAD;
  const name = scene.name;
  const storey = level !== void 0 ? ` \xB7 level ${level}${levelName ? ` (${levelName})` : ""}` : "";
  const heading = `Review sheet \xB7 ${name}${storey} \xB7 ${flagged} flagged, ${crops.length} close-up${crops.length === 1 ? "" : "s"}`;
  const widthPx = opts.width !== void 0 && opts.width > 0 ? opts.width : W;
  out.push(
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${fmt(widthPx)}" height="${fmt(widthPx * H / W)}" viewBox="0 0 ${W} ${fmt(H)}" font-family="${font}">`,
    `<rect x="0" y="0" width="${W}" height="${fmt(H)}" fill="${PAPER}"/>`,
    `<text x="${PAD}" y="${TITLE_H / 2}" font-size="18" font-weight="700" fill="${INK}" dominant-baseline="central">${xmlText(heading)}</text>`,
    `<svg x="${fmt(panelX)}" y="${fmt(panelY)}" width="${fmt(panelW)}" height="${fmt(panelH)}" viewBox="${fmt(vbX)} ${fmt(vbY)} ${fmt(vbW)} ${fmt(vbH)}">`,
    `<g id="rv-plan" font-family="${font}">`,
    inner,
    `</g>`,
    `<g id="rv-access-graph">${graph.join("")}</g>`,
    `<g id="rv-rings">${ringMarks.join("")}</g>`,
    `<g id="rv-captions">${captions.join("")}</g>`,
    `<g id="rv-tags">${tagMarks.join("")}</g>`,
    `</svg>`,
    `<rect x="${fmt(panelX)}" y="${fmt(panelY)}" width="${fmt(panelW)}" height="${fmt(panelH)}" fill="none" stroke="${MUTED}" stroke-width="1"/>`,
    `<g id="rv-legend">${legend.join("")}</g>`,
    `<g id="rv-close-ups">${tiles.join("")}</g>`,
    `</svg>`
  );
  return {
    sheet: {
      svg: out.join("\n"),
      marks,
      crops,
      cropsOmitted,
      diagnostics: plain.diagnostics,
      ...level !== void 0 ? { level } : {}
    },
    warnings: order.map((x) => x.d)
  };
}

export {
  REVIEW_SHEET_UNITS,
  REVIEW_CROP_SCALE,
  REVIEW_CROP_MIN_MM,
  REVIEW_MAX_CROPS,
  buildReviewSheet,
  reviewSheetAndWarnings
};
//# sourceMappingURL=chunk-5G2GRSEM.js.map