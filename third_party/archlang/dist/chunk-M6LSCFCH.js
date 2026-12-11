// src/diagnostics.ts
var rootKey = (code, span, file, instance) => JSON.stringify([code, span?.start, span?.end, file ?? null, instance ?? null]);
var plainOf = /* @__PURE__ */ new WeakMap();
var rootNote = (code) => `follows from the ${code} here`;
function causeToDomain(list, gone, domainOf) {
  list.forEach((d, i) => {
    const c = d.cause;
    const plain = c && plainOf.get(c);
    if (!c || !plain?.wall) return;
    const k = rootKey(c.code, c.span, c.file, d.instance);
    const root = gone.find((r) => rootKey(r.code, r.span, r.file, r.instance) === k);
    const to = root && domainOf(root);
    if (!to?.code || !to.span || to.instance !== d.instance || !list.includes(to)) return;
    const cause = { code: to.code, span: to.span, ...to.file !== void 0 ? { file: to.file } : {} };
    plainOf.set(cause, plain);
    list[i] = {
      ...d,
      ...d.hints ? { hints: d.hints.map((h) => h.replace(`\`${c.code}\``, `\`${to.code}\``)) } : {},
      ...d.relatedSpans ? {
        relatedSpans: d.relatedSpans.map(
          (r) => r.message === rootNote(c.code) ? { ...r, span: to.span, message: rootNote(to.code) } : r
        )
      } : {},
      cause
    };
  });
}
function rootsFirst(list) {
  if (!list.some((d) => d.cause)) return list;
  const roots = /* @__PURE__ */ new Map();
  for (const d of list) {
    const k = rootKey(d.code, d.span, d.file, d.instance);
    const at = roots.get(k);
    if (at) at.push(d);
    else roots.set(k, [d]);
  }
  const out = /* @__PURE__ */ new Set();
  for (const d of list) {
    const c = d.cause;
    const rs = c && roots.get(rootKey(c.code, c.span, c.file, d.instance));
    if (rs) for (const r of rs) out.add(r);
    out.add(c && !rs ? withoutCause(d, c) : d);
  }
  return [...out];
}
function withoutCause(d, c) {
  const { cause: _c, relatedSpans, ...rest } = d;
  const plain = plainOf.get(c);
  if (plain) rest.hints = plain.hints;
  const kept = relatedSpans?.filter((r) => r.message !== rootNote(c.code));
  return kept?.length ? { ...rest, relatedSpans: kept } : rest;
}
function diag(code, message, span, extra) {
  return {
    severity: code.startsWith("E_") ? "error" : "warning",
    message,
    ...span ? { span } : {},
    code,
    ...extra
  };
}
var lineTables = [];
var LINE_TABLE_MAX = 8;
function lineStartsOf(source) {
  for (const t of lineTables) if (t.src === source) return t.starts;
  let count = 1;
  for (let k = source.indexOf("\n"); k !== -1; k = source.indexOf("\n", k + 1)) count++;
  const starts = new Uint32Array(count);
  let i = 1;
  for (let k = source.indexOf("\n"); k !== -1; k = source.indexOf("\n", k + 1)) starts[i++] = k + 1;
  if (lineTables.length >= LINE_TABLE_MAX) lineTables.pop();
  lineTables.unshift({ src: source, starts });
  return starts;
}
function clearLineTableCache() {
  lineTables.length = 0;
}
function offsetToLineCol(source, offset) {
  const clamped = Math.max(0, Math.min(offset, source.length));
  if (!(clamped > 0)) return { line: 1, col: 1 };
  const o = Math.ceil(clamped);
  const starts = lineStartsOf(source);
  let lo = 0;
  let hi = starts.length - 1;
  while (lo < hi) {
    const mid = lo + hi + 1 >>> 1;
    if (starts[mid] <= o) lo = mid;
    else hi = mid - 1;
  }
  return { line: lo + 1, col: o - starts[lo] + 1 };
}
var MAX_DIAGNOSTICS = 500;
var isMarker = (d) => d.code === "E_DIAGNOSTIC_LIMIT" || d.code === "W_DIAGNOSTIC_LIMIT";
var LIMIT_CODES = /* @__PURE__ */ new Set([
  "E_DRAWING_LIMIT",
  "E_ELEMENT_LIMIT",
  "E_IMPORT_LIMIT",
  "E_KEEP_LIMIT",
  "E_RANGE_LIMIT",
  "E_RATE_LIMITED",
  "E_STEP_LIMIT",
  "E_WHILE_LIMIT"
]);
var isLimitClass = (d) => d.code !== void 0 && LIMIT_CODES.has(d.code);
function capDiagnostics(list, sourceLength, droppedError = false) {
  if (list.length <= MAX_DIAGNOSTICS) return list;
  let ordinary = 0;
  let upstream;
  for (const d of list) {
    if (isMarker(d)) upstream ??= d;
    else if (!isLimitClass(d)) ordinary++;
  }
  if (ordinary <= MAX_DIAGNOSTICS && upstream === void 0) return list;
  const anyError = droppedError || list.some((d) => d.code === "E_DIAGNOSTIC_LIMIT" || d.severity === "error" && !isMarker(d));
  const kept = [];
  let lastOrdinary;
  let count = 0;
  for (const d of list) {
    if (isMarker(d)) continue;
    if (isLimitClass(d)) kept.push(d);
    else if (count < MAX_DIAGNOSTICS) {
      kept.push(d);
      lastOrdinary = d;
      count++;
    }
  }
  let span;
  if (upstream?.span) span = upstream.span;
  else {
    const at = lastOrdinary?.span && lastOrdinary.file === void 0 ? Math.min(Math.max(0, lastOrdinary.span.end), sourceLength) : sourceLength;
    span = { start: at, end: Math.min(at + 1, sourceLength) };
  }
  const message = `More than ${MAX_DIAGNOSTICS} diagnostics; further diagnostics were not collected`;
  const hints = ["fix the first problems reported and compile again"];
  const limit = anyError ? { severity: "error", message, code: "E_DIAGNOSTIC_LIMIT", span, hints } : { severity: "warning", message, code: "W_DIAGNOSTIC_LIMIT", span, hints };
  return [...kept, limit];
}
function lineStart(source, offset) {
  let k = Math.max(0, Math.min(offset, source.length));
  while (k > 0 && source[k - 1] !== "\n") k--;
  return k;
}
function lineEnd(source, offset) {
  let k = Math.max(0, Math.min(offset, source.length));
  while (k < source.length && source[k] !== "\n") k++;
  return k;
}
function formatDiagnostic(source, d) {
  const codeTag = d.code ? `[${d.code}]` : "";
  const header = `${d.severity}${codeTag}: ${d.message}`;
  const lines = [header];
  if (d.span && d.file !== void 0) {
    lines.push(` --> ${d.file} [${d.span.start}..${d.span.end}]`);
    for (const hint of d.hints ?? []) {
      lines.push(` = help: ${hint}`);
    }
  } else if (d.span) {
    const { line, col } = offsetToLineCol(source, d.span.start);
    const ls = lineStart(source, d.span.start);
    const le = lineEnd(source, d.span.start);
    const srcLine = source.slice(ls, le);
    const caretStart = d.span.start - ls;
    const caretEnd = Math.min(d.span.end, le) - ls;
    const caretLen = Math.max(1, caretEnd - caretStart);
    const gutter = String(line);
    const pad = " ".repeat(gutter.length);
    lines.push(`${pad} --> ${line}:${col}`);
    lines.push(`${pad} |`);
    lines.push(`${gutter} | ${srcLine}`);
    lines.push(`${pad} | ${" ".repeat(caretStart)}${"^".repeat(caretLen)}`);
    for (const hint of d.hints ?? []) {
      lines.push(`${pad} = help: ${hint}`);
    }
  } else {
    for (const hint of d.hints ?? []) {
      lines.push(`  = help: ${hint}`);
    }
  }
  for (const rel of d.relatedSpans ?? []) {
    if (rel.file !== void 0) {
      lines.push(` --> ${rel.file} [${rel.span.start}..${rel.span.end}] note: ${rel.message}`);
      continue;
    }
    const { line, col } = offsetToLineCol(source, rel.span.start);
    const ls = lineStart(source, rel.span.start);
    const le = lineEnd(source, rel.span.start);
    const srcLine = source.slice(ls, le);
    const caretStart = rel.span.start - ls;
    const caretLen = Math.max(1, Math.min(rel.span.end, le) - ls - caretStart);
    const gutter = String(line);
    const pad = " ".repeat(gutter.length);
    lines.push(`${pad} --> ${line}:${col}`);
    lines.push(`${gutter} | ${srcLine}`);
    lines.push(`${pad} | ${" ".repeat(caretStart)}${"-".repeat(caretLen)} note: ${rel.message}`);
  }
  return lines.join("\n");
}

export {
  plainOf,
  rootNote,
  causeToDomain,
  rootsFirst,
  diag,
  clearLineTableCache,
  offsetToLineCol,
  MAX_DIAGNOSTICS,
  isLimitClass,
  capDiagnostics,
  formatDiagnostic
};
//# sourceMappingURL=chunk-M6LSCFCH.js.map