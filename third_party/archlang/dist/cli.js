#!/usr/bin/env node
import {
  buildReviewSheet
} from "./chunk-5G2GRSEM.js";
import {
  AUTHORING_STAGES,
  CONTEXT_BUNDLE_KB,
  CONTEXT_LEVELS,
  ERROR_CATALOG,
  ERROR_CODES,
  EXPORT_FORMATS,
  MANIFEST_COMMAND_NAMES,
  MODULE_CAP_BYTES,
  PNG_PREVIEW_WIDTH,
  TASTE_PROFILE_NAMES,
  applyLetOverride,
  atStage,
  buildManifest,
  cell,
  compile,
  completion,
  diagnosticRule,
  diagnosticStage,
  diagnosticsSummary,
  effectiveRuleset,
  explain,
  extractArchBlocks,
  feedbackForResult,
  impact,
  intentFromJson,
  isAuthoringStage,
  isOptionalDepError,
  kindsOf,
  lintFindings,
  nextDiagnostic,
  openPlan3dToArch,
  parseLockList,
  plural,
  renderPng,
  renderPngFromSvg,
  reroll,
  rewriteMarkdown,
  suggestTopology,
  takeoffCsv,
  takeoffStoreys,
  taste,
  toPdf,
  unifiedDiff,
  utf8ByteLength,
  validateIntent,
  validateSummary,
  violationStage,
  withThemeWord
} from "./chunk-UW2M7BWW.js";
import {
  FINISH_STAGES,
  FINISH_STAGES_AVAILABLE,
  applyFixes,
  finish,
  formatChecked,
  rankFixes,
  renderAscii,
  repair,
  toDxf
} from "./chunk-5HRZBMZB.js";
import "./chunk-K5SD5DBV.js";
import {
  VIEW_NAMES,
  isViewName
} from "./chunk-EZPHX6CM.js";
import {
  diagnosticToJson
} from "./chunk-6JN564XC.js";
import {
  diagnosticFix
} from "./chunk-4U4TRNQU.js";
import {
  coverageLine,
  diagnosticOverprint,
  lint
} from "./chunk-VB3TPLW2.js";
import {
  CLI_NAME,
  DESCRIBE_FACTS,
  LINT_PROFILE_NAMES,
  MAX_WASTE_PCT,
  REL_DIRS,
  THEMES,
  astToJson,
  checkGraph,
  closest,
  describe,
  describeLevel,
  exprToSource,
  fmt2,
  fmt3,
  fmtWritten,
  keepResultsOf,
  keepValidateRow,
  makeVirtualWorld,
  parse,
  planFromJson,
  planToJson,
  resolvePlan,
  whileSpanKey
} from "./chunk-DUM2IPO3.js";
import {
  formatDiagnostic,
  offsetToLineCol
} from "./chunk-M6LSCFCH.js";
import {
  PLAYGROUND_LIB_DIR,
  linkResult,
  playgroundLibs
} from "./chunk-JDA76QLM.js";
import "./chunk-YLXFPVNT.js";

// src/cli/io.ts
import { readFileSync, existsSync, mkdirSync, realpathSync, statSync, writeFileSync } from "fs";
import { resolve as resolvePath, dirname, isAbsolute, relative, sep } from "path";
import { fileURLToPath } from "url";

// src/cli/help.ts
function findCommand(m, name) {
  return m.commands.find((c) => c.name === name || (c.aliases?.includes(name) ?? false)) ?? null;
}
function flagSignature(f) {
  const name = f.alias ? `${f.flag}, ${f.alias}` : f.flag;
  return `${name}${f.arg ? ` ${f.arg}` : ""}`;
}
function wrap(text, width) {
  const lines = [];
  let line3 = "";
  for (const word of text.split(/\s+/)) {
    if (line3 && line3.length + 1 + word.length > width) {
      lines.push(line3);
      line3 = word;
    } else line3 = line3 ? `${line3} ${word}` : word;
  }
  if (line3) lines.push(line3);
  return lines.length > 0 ? lines : [""];
}
function flagTable(flags, indent = "  ") {
  const rows = flags.map((f) => [flagSignature(f), f.description]);
  const gutter = Math.max(...rows.map(([sig]) => sig.length));
  const out = [];
  for (const [sig, description] of rows) {
    const pad = " ".repeat(gutter - sig.length);
    const hang = " ".repeat(indent.length + gutter + 2);
    const [first = "", ...rest] = wrap(description, Math.max(40, 96 - hang.length));
    out.push(`${indent}${sig}${pad}  ${first}`);
    for (const l of rest) out.push(`${hang}${l}`);
  }
  return out;
}
function inputOperand(c) {
  if (c.input === "none") return "";
  return c.input.replace(/\s*\(.*\)\s*$/, "").trim();
}
function usageLine(c) {
  return [CLI_NAME, c.name, inputOperand(c), c.flags.length > 0 ? "[flags]" : ""].filter(Boolean).join(" ");
}
var exitCodeLine = (m) => `Exit codes: ${Object.entries(m.exitCodes).map(([code, meaning]) => `${code} ${meaning}`).join(" \xB7 ")}`;
var formatLine = (m) => `Formats (-f): ${m.formats.map((f, i) => {
  const dep = f.zeroDep ? "zero-dep" : `optional ${f.optionalDep}`;
  return `${f.id} (${i === 0 ? `default, ${dep}` : dep})`;
}).join(" \xB7 ")}`;
function renderCommandHelp(m, c) {
  const aliases = c.aliases?.length ? ` (alias: ${c.aliases.join(", ")})` : "";
  const out = [
    `Usage:`,
    `  ${usageLine(c)}${aliases}`,
    "",
    ...wrap(c.summary, 96).map((l) => `  ${l}`),
    "",
    `Input:  ${c.input}`,
    `Output: ${c.output}`,
    ""
  ];
  if (c.flags.length > 0) {
    out.push("Flags:", ...flagTable([...c.flags, { flag: "--help", alias: "-h", description: "print this help" }]), "");
  }
  out.push("Examples:");
  for (const e of c.examples) out.push(`  # ${e.note}`, `  $ ${e.cmd}`, "");
  out.push(exitCodeLine(m));
  return out.join("\n") + "\n";
}
function renderTopHelp(m) {
  const rows = m.commands.map((c) => [[c.name, ...c.aliases ?? []].join(", "), c.summary]);
  const gutter = Math.max(...rows.map(([verb]) => verb.length));
  const out = [
    `${CLI_NAME} v${m.version}`,
    m.description,
    "",
    "Usage:",
    `  ${CLI_NAME} <command> [input] [flags]`,
    `  ${CLI_NAME} <command> --help      flags and worked examples for one command`,
    `  ${CLI_NAME} --version             print the version`,
    "",
    "No global install: npx -y @chanmeng666/archlang <command>. `arch` is an alias of archlang,",
    "but coreutils owns `arch` on Linux, macOS and Git Bash, so scripts should call archlang.",
    "",
    "Commands:"
  ];
  for (const [verb, summary] of rows) {
    const hang = " ".repeat(2 + gutter + 2);
    const [first = "", ...rest] = wrap(summary, Math.max(40, 96 - hang.length));
    out.push(`  ${verb}${" ".repeat(gutter - verb.length)}  ${first}`);
    for (const l of rest) out.push(`${hang}${l}`);
  }
  out.push(
    "",
    "Global flags:",
    ...flagTable(m.globalFlags),
    "",
    "Input '-' reads source from stdin.   Output '-' writes the artifact to stdout.",
    "Every command takes --json: the result on stdout, human messages on stderr \u2014 so an agent",
    "pipes stdout straight into a parser. Every JSON diagnostic carries its catalog `fix`.",
    exitCodeLine(m),
    formatLine(m)
  );
  return out.join("\n") + "\n";
}

// src/cli/io.ts
var FORMAT_IDS = new Set(EXPORT_FORMATS.map((f) => f.id));
var FORMAT_LIST = `${EXPORT_FORMATS.slice(0, -1).map((f) => f.id).join(", ")}, or ${EXPORT_FORMATS[EXPORT_FORMATS.length - 1].id}`;
var EXIT = { OK: 0, INTERNAL: 1, USER: 2, USAGE: 3, STALE: 4 };
var RESIDENT = /* @__PURE__ */ Symbol("resident");
function nodeIo() {
  return {
    stdout: { write: (chunk) => void process.stdout.write(chunk) },
    stderr: { write: (chunk) => void process.stderr.write(chunk) },
    readStdin: () => readFileSync(0),
    cwd: () => process.cwd(),
    env: process.env
  };
}
var HERE = dirname(fileURLToPath(import.meta.url));
var FLAG_KEYS = {
  "--out": { key: "o", kind: "string" },
  "-o": { key: "o", kind: "string" },
  "--width": { key: "width", kind: "number" },
  "-w": { key: "width", kind: "number" },
  "--format": { key: "format", kind: "string" },
  "-f": { key: "format", kind: "string" },
  "--jobs": { key: "jobs", kind: "number" },
  "-j": { key: "jobs", kind: "number" },
  "--scale": { key: "scale", kind: "number" },
  "-s": { key: "scale", kind: "number" },
  "--cols": { key: "cols", kind: "number" },
  "--level": { key: "level", kind: "number", perCommand: { context: { key: "contextLevel", kind: "string" } } },
  "--at": { key: "at", kind: "number" },
  "--charset": { key: "charset", kind: "string" },
  "--profile": { key: "profile", kind: "string" },
  "--overlay": { key: "overlay", kind: "string" },
  "--room": { key: "room", kind: "string" },
  "--zone": { key: "zone", kind: "string" },
  "--select": { key: "select", kind: "string" },
  "--facts": { key: "facts", kind: "string" },
  "--waste": { key: "waste", kind: "number" },
  "--code": { key: "code", kind: "string" },
  "--severity": { key: "severity", kind: "string" },
  "--section": { key: "section", kind: "string" },
  "--set": { key: "set", kind: "string" },
  "--against": { key: "against", kind: "string" },
  "--lock": { key: "lock", kind: "string" },
  "--view": { key: "view", kind: "string" },
  "--theme": { key: "theme", kind: "string" },
  "--graph": { key: "graph", kind: "string" },
  "--intent": { key: "intent", kind: "string" },
  "--brief": { key: "brief", kind: "string" },
  "--taste": { key: "taste", kind: "string" },
  "--stage": { key: "stage", kind: "string" },
  "--only": { key: "only", kind: "string" },
  "--reissue": { key: "reissue", kind: "boolean" },
  "--expected-hash": { key: "expectedHash", kind: "string" },
  "--import-root": { key: "importRoot", kind: "string" },
  "--from-json": { key: "fromJson", kind: "boolean" },
  "--from": { key: "from", kind: "string" },
  "--feedback": { key: "feedback", kind: "boolean" },
  "--ascii": { key: "ascii", kind: "boolean" },
  "--review": { key: "review", kind: "boolean" },
  "--install": { key: "install", kind: "boolean" },
  "--unsafe": { key: "unsafe", kind: "boolean" },
  "--dry-run": { key: "dryRun", kind: "boolean" },
  "--backup": { key: "backup", kind: "boolean" },
  "--write": { key: "write", kind: "boolean" },
  "--json": { key: "json", kind: "boolean" },
  "--quiet": { key: "quiet", kind: "boolean" },
  "-q": { key: "quiet", kind: "boolean" },
  "--force": { key: "force", kind: "boolean" },
  "--error-svg": { key: "errorSvg", kind: "boolean" },
  "--accessible": { key: "accessible", kind: "boolean" },
  "--acc-id-prefix": { key: "accIdPrefix", kind: "string" },
  "--strict": { key: "strict", kind: "boolean" },
  "--fail-on-warning": { key: "strict", kind: "boolean" },
  "--rules": { key: "rules", kind: "boolean" }
};
var HELP_FLAGS = ["--help", "-h"];
var flagNames = (flags) => flags.flatMap((f) => f.alias ? [f.flag, f.alias] : [f.flag]);
var GLOBAL_FLAG_NAMES = flagNames(buildManifest("0.0.0").globalFlags);
function allowedFlags(command) {
  return [.../* @__PURE__ */ new Set([...flagNames(command.flags), ...GLOBAL_FLAG_NAMES, ...HELP_FLAGS])];
}
function parseArgs(argv, command) {
  const allowed = command ? new Set(allowedFlags(command)) : null;
  const res = { _: [] };
  const bag = res;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (HELP_FLAGS.includes(a)) {
      res.help = true;
      continue;
    }
    const eq = a.startsWith("--") ? a.indexOf("=") : -1;
    const name = eq > 0 ? a.slice(0, eq) : a;
    const base = FLAG_KEYS[name];
    const spec = base && command ? base.perCommand?.[command.name] ?? base : base;
    if (spec && (!allowed || allowed.has(name)) && !(eq > 0 && spec.kind === "boolean")) {
      if (spec.kind === "boolean") bag[spec.key] = true;
      else {
        const raw = eq > 0 ? a.slice(eq + 1) : argv[++i];
        if (spec.kind === "number" && raw?.trim() === "") {
          res.unknownFlags = [...res.unknownFlags ?? [], `${name}=`];
          continue;
        }
        bag[spec.key] = spec.kind === "number" ? Number(raw) : spec === base ? raw : raw ?? "";
      }
      continue;
    }
    if (a !== "-" && a.startsWith("-")) {
      res.unknownFlags = [...res.unknownFlags ?? [], a];
    } else res._.push(a);
  }
  return res;
}
function readVersion() {
  for (const rel of ["../package.json", "../../package.json"]) {
    const p = resolvePath(HERE, rel);
    if (existsSync(p)) {
      try {
        return JSON.parse(readFileSync(p, "utf8")).version ?? "0.0.0";
      } catch {
      }
    }
  }
  return "0.0.0";
}
var VERSION = readVersion();
function readInput(io, path) {
  return path === "-" ? io.readStdin().toString("utf8") : readFileSync(resolvePath(path), "utf8");
}
var importRootFlag;
function setImportRoot(dir) {
  if (dir === void 0) {
    importRootFlag = void 0;
    return null;
  }
  try {
    if (dir !== "" && statSync(dir).isDirectory()) {
      importRootFlag = resolvePath(dir);
      return null;
    }
  } catch {
  }
  return `--import-root "${dir}" is not a directory`;
}
function isWithin(root, child) {
  const rel = relative(root, child);
  if (rel === "") return true;
  return rel !== ".." && !rel.startsWith("../") && !rel.startsWith("..\\") && !isAbsolute(rel);
}
var realOrNull = (p) => {
  try {
    return realpathSync(p);
  } catch {
    return null;
  }
};
function nearestRealAncestor(p) {
  for (let at = dirname(p); ; at = dirname(at)) {
    const real = realOrNull(at);
    if (real !== null) return real;
    if (dirname(at) === at) return null;
  }
}
function makeNodeWorld(baseDir, root) {
  const rootLexical = resolvePath(root ?? importRootFlag ?? process.cwd());
  const roots = [rootLexical, resolvePath(baseDir)].flatMap((r) => {
    const real = realOrNull(r);
    return real === null ? [] : [{ lexical: r, real }];
  });
  const refusals = /* @__PURE__ */ new Map();
  const outside = (path) => ({
    code: "E_IMPORT_OUTSIDE_ROOT",
    message: `Imported module "${path}" is outside the import root (the working directory, or --import-root) and the plan's own directory; pass --import-root <dir> naming a directory that contains it`
  });
  const notArch = (path) => ({
    code: "E_IMPORT_NOT_ARCH",
    message: `Imported module "${path}" is not an .arch file`
  });
  const inRoot = (abs) => roots.some((r) => isWithin(r.lexical, abs) || isWithin(r.real, abs));
  const inRealRoot = (real) => roots.some((r) => isWithin(r.real, real));
  const isArch = (p) => /\.arch$/i.test(p);
  const attempt = (path) => {
    if (path.includes("\0")) return null;
    const abs = resolvePath(baseDir, path);
    if (!inRoot(abs)) return outside(path);
    if (!isArch(abs)) return notArch(path);
    const real = realOrNull(abs);
    if (real === null) {
      const ancestor = nearestRealAncestor(abs);
      return ancestor !== null && inRealRoot(ancestor) ? null : outside(path);
    }
    if (!inRealRoot(real)) return outside(path);
    if (!isArch(real)) return notArch(path);
    const st = statSync(real);
    if (!st.isFile()) return null;
    const tooLarge = () => ({
      code: "E_IMPORT_TOO_LARGE",
      message: `Imported module "${path}" is larger than ${String(MODULE_CAP_BYTES)} bytes`
    });
    if (st.size > MODULE_CAP_BYTES) return tooLarge();
    const text = readFileSync(real, "utf8");
    return utf8ByteLength(text) > MODULE_CAP_BYTES ? tooLarge() : text;
  };
  return {
    read(path) {
      let r;
      try {
        r = attempt(path);
      } catch {
        r = null;
      }
      if (typeof r === "string") {
        refusals.delete(path);
        return r;
      }
      if (r) refusals.set(path, r);
      else refusals.delete(path);
      return null;
    },
    refusal: (path) => refusals.get(path),
    now: () => /* @__PURE__ */ new Date()
  };
}
var baseDirOf = (io, input) => input === "-" ? io.cwd() : dirname(resolvePath(input));
function emitJson(io, obj) {
  io.stdout.write(JSON.stringify(obj, null, 2) + "\n");
}
function catalogFixLine(d) {
  const fix = diagnosticFix(d, (code) => code ? ERROR_CATALOG[code]?.fix : void 0);
  return fix ? `
  = fix: ${fix}` : "";
}
function emitDiagnosticsHuman(io, source, diags, quiet) {
  if (quiet) return;
  for (const d of diags) io.stderr.write(`${formatDiagnostic(source, d)}${catalogFixLine(d)}

`);
}
var hasErrors = (diags) => diags.some((d) => d.severity === "error");
var isRecord = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
function sourceFromJson(jsonText) {
  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch (e) {
    return { error: [{ severity: "error", code: "E_JSON_SCHEMA", message: `invalid JSON: ${e.message}` }] };
  }
  const { source, diagnostics } = planFromJson(parsed);
  if (source === void 0 || hasErrors(diagnostics)) return { error: diagnostics, generated: source };
  return { source };
}
function defaultOut(input, format) {
  if (input === "-") return `out.${format}`;
  return resolvePath(input).replace(/\.arch$/i, "") + "." + format;
}
function levelTarget(target, level) {
  const i = target.lastIndexOf(".");
  const slash = Math.max(target.lastIndexOf("/"), target.lastIndexOf("\\"));
  if (i <= slash) return `${target}.L${level}`;
  return `${target.slice(0, i)}.L${level}${target.slice(i)}`;
}
var LEVEL_TOKEN = "{level}";
function storeyTarget(target, level) {
  return target.includes(LEVEL_TOKEN) ? target.replaceAll(LEVEL_TOKEN, String(level)) : levelTarget(target, level);
}
function stdoutMultiPage(io, command, levels) {
  return usageErrorFor(
    io,
    command,
    `\`-o -\` streams a single drawing, but this plan has ${levels.length} levels (${levels.join(", ")}) and renders one file per level \u2014 add \`--level <n>\` to stream one storey, or give \`-o <file>\` to write <stem>.L<level> files`
  );
}
function unknownLevel(io, command, want, levels) {
  if (levels.length === 0) {
    return usageErrorFor(
      io,
      command,
      `--level ${want} was given but this plan declares no \`level\` blocks (it is single-storey) \u2014 drop --level`
    );
  }
  return usageErrorFor(io, command, `unknown --level ${want} (plan has ${levels.join(", ")})`);
}
function formatOfOutput(out) {
  const ext = out?.match(/\.([a-z]+)$/i)?.[1]?.toLowerCase();
  return ext && FORMAT_IDS.has(ext) ? ext : void 0;
}
function parseFormat(args) {
  const fmt = (args.format ?? "svg").toLowerCase();
  return FORMAT_IDS.has(fmt) ? fmt : null;
}
function resolveView(io, args, format, command) {
  if (args.view === void 0) return {};
  const name = args.view;
  if (!isViewName(name)) {
    const hint = closest(name, [...VIEW_NAMES]);
    return {
      code: usageErrorFor(
        io,
        command,
        `unknown view "${name}" \u2014 expected one of: ${VIEW_NAMES.join(", ")}` + (hint === null ? "" : ` (did you mean "${hint}"?)`)
      )
    };
  }
  if (format === "txt") {
    return {
      code: usageErrorFor(
        io,
        command,
        "--view cannot be combined with -f txt \u2014 the ASCII backend draws a PLAN, not a projection (use svg, pdf, png or dxf)"
      )
    };
  }
  if (format === "json") {
    return {
      code: usageErrorFor(
        io,
        command,
        "--view cannot be combined with -f json \u2014 Plan JSON is the plan's model, not a drawing of it (drop --view)"
      )
    };
  }
  if (args.level !== void 0) {
    return {
      code: usageErrorFor(
        io,
        command,
        `--view draws ONE picture of the whole building, with every storey stacked, so --level ${args.level} has nothing to narrow \u2014 drop one of the two (\`--level\` alone renders that storey's PLAN)`
      )
    };
  }
  if (args.overlay !== void 0) {
    return {
      code: usageErrorFor(
        io,
        command,
        `--view cannot be combined with --overlay ${args.overlay} \u2014 an overlay draws a MEASUREMENT (routes, bottlenecks) and nothing measured is drawn on a projection`
      )
    };
  }
  if (!args.quiet)
    io.stderr.write("note: --view is deprecated \u2014 illustrative only; removed in 2.0 (ArchLang draws plans)\n");
  return { view: name };
}
function resolveTheme(io, args, format, command) {
  if (args.theme === void 0) return {};
  const name = args.theme;
  const names = Object.keys(THEMES);
  if (!Object.hasOwn(THEMES, name)) {
    const hint = closest(name, names);
    return {
      code: usageErrorFor(
        io,
        command,
        `unknown theme "${name}" \u2014 expected one of: ${names.join(", ")}` + (hint === null ? "" : ` (did you mean "${hint}"?)`)
      )
    };
  }
  if (format === "json" || format === "txt" || format === "dxf") {
    const why = format === "json" ? "Plan JSON is the plan's model, not a drawing of it" : format === "txt" ? "the text renderer draws characters, not colours" : "DXF colours its entities by fixed layer, not by theme";
    return {
      code: usageErrorFor(io, command, `--theme cannot be combined with -f ${format} \u2014 ${why} (use svg, pdf or png)`)
    };
  }
  return { theme: THEMES[name] };
}
function refuseJsonDrawingFlags(io, args, format, command) {
  if (format !== "json") return void 0;
  const given = [
    args.accessible ? "--accessible" : void 0,
    args.overlay !== void 0 ? "--overlay" : void 0,
    args.width !== void 0 ? "--width" : void 0,
    args.scale !== void 0 ? "--scale" : void 0
  ].filter((f) => f !== void 0);
  if (given.length === 0) return void 0;
  return usageErrorFor(
    io,
    command,
    `${given.join(", ")} cannot be combined with -f json \u2014 ${given.length === 1 ? "it changes" : "they change"} a drawing, and Plan JSON is the plan's model, not a drawing of it (drop ${given.length === 1 ? "it" : "them"})`
  );
}
var asciiCharset = (args) => args.charset === "ascii" ? "ascii" : "unicode";
function usageError(io, msg) {
  io.stderr.write(`error: ${msg}
`);
  return EXIT.USAGE;
}
function usageErrorFor(io, command, msg) {
  const code = usageError(io, msg);
  const c = findCommand(buildManifest(VERSION), command);
  if (c) io.stderr.write(`usage: ${usageLine(c)}   (try \`${CLI_NAME} ${c.name} --help\`)
`);
  return code;
}
function stdoutJsonConflict(io, command) {
  return usageErrorFor(
    io,
    command,
    "`-o -` (stream to stdout) conflicts with --json (the JSON envelope owns stdout) \u2014 drop --json or give `-o <file>`"
  );
}
function endsInSeparator(target) {
  return target.endsWith("/") || sep === "\\" && target.endsWith("\\");
}
var separatorRefusal = (target) => `cannot write ${target}: it ends in a path separator, so it names a directory, and -o names a file`;
function ensureOutputDir(target) {
  if (endsInSeparator(target)) return separatorRefusal(target);
  const path = resolvePath(target);
  const dir = dirname(path);
  try {
    mkdirSync(dir, { recursive: true });
  } catch (e) {
    return `cannot create the output directory ${dir}: ${e.message}`;
  }
  let isDir = false;
  try {
    isDir = statSync(path).isDirectory();
  } catch {
  }
  if (isDir) return `cannot write ${path}: it is a directory, and the output is a file \u2014 name a file inside it`;
  return void 0;
}
function writeOutput(target, data) {
  const why = ensureOutputDir(target);
  if (why !== void 0) throw new Error(why);
  writeFileSync(resolvePath(target), data);
}
function writeBack(o) {
  const stop = o.read.recheck();
  if (stop !== void 0) return { code: stop };
  let backup;
  if (o.backup) {
    const path = resolvePath(o.target);
    if (existsSync(path)) {
      try {
        writeFileSync(`${path}.bak`, readFileSync(path, "utf8"), "utf8");
        backup = `${o.target}.bak`;
      } catch (e) {
        return { code: ioError(o.io, e.message, o.args.json) };
      }
    }
  }
  try {
    writeOutput(o.target, o.bytes);
  } catch (e) {
    return { code: ioError(o.io, e.message, o.args.json) };
  }
  return backup === void 0 ? {} : { backup };
}
function ioError(io, msg, json, extra) {
  if (json) emitJson(io, { ok: false, error: msg, ...extra });
  else io.stderr.write(`error: ${msg}
`);
  return EXIT.INTERNAL;
}
function withSource(io, args, run) {
  const input = args._[0];
  if (!input) return usageError(io, "missing input file (use a path or `-` for stdin)");
  let source;
  try {
    source = readInput(io, input);
  } catch {
    return ioError(io, `cannot read ${input}`, args.json);
  }
  return run(source, input);
}

// src/cli/commands-render.ts
import { statSync as statSync2 } from "fs";
import { resolve as resolvePath3, dirname as dirname2, basename } from "path";
import { cpus } from "os";

// src/cli/serialize.ts
import { writeFileSync as writeFileSync2, existsSync as existsSync2 } from "fs";
import { resolve as resolvePath2 } from "path";
import { spawnSync } from "child_process";
function detectPackageManager(io) {
  const ua = io.env.npm_config_user_agent ?? "";
  if (ua.startsWith("pnpm")) return "pnpm";
  if (ua.startsWith("yarn")) return "yarn";
  if (existsSync2(resolvePath2(io.cwd(), "pnpm-lock.yaml"))) return "pnpm";
  if (existsSync2(resolvePath2(io.cwd(), "yarn.lock"))) return "yarn";
  return "npm";
}
function autoInstall(io, pkg, quiet) {
  const pm = detectPackageManager(io);
  const cmdArgs = pm === "yarn" ? ["add", pkg] : ["install", pkg];
  if (!quiet) process.stderr.write(`installing ${pkg} via ${pm} \u2026 (use SVG/DXF to avoid this)
`);
  const r = spawnSync(pm, cmdArgs, {
    stdio: quiet ? "ignore" : "inherit",
    cwd: io.cwd(),
    env: { ...io.env },
    shell: process.platform === "win32"
  });
  if (r.status !== 0) throw new Error(`auto-install of ${pkg} failed (run manually: ${pm} ${cmdArgs.join(" ")})`);
}
async function runWithInstall(io, fn, pkg, args) {
  try {
    return await fn();
  } catch (e) {
    if (args.install && isOptionalDepError(e)) {
      autoInstall(io, pkg, args.quiet);
      return await fn();
    }
    throw e;
  }
}
async function serialize(io, scene, svg, format, args, warnings = []) {
  const onDiagnostic = (d) => {
    if (!warnings.some((w) => w.code === d.code && w.message === d.message)) warnings.push(d);
  };
  switch (format) {
    case "svg":
      return svg;
    case "dxf":
      return toDxf(scene);
    case "txt":
      return renderAscii(scene, { cols: args.cols, charset: asciiCharset(args) });
    case "pdf":
      return runWithInstall(io, () => toPdf(scene, { onDiagnostic }), "pdfkit", args);
    case "png":
      return runWithInstall(
        io,
        () => renderPng(scene, { width: args.width, scale: args.scale, onDiagnostic }),
        "@resvg/resvg-js",
        args
      );
    // Internal invariant, not a user-source error: a caller that bypassed `renderArtifact` would
    // otherwise write SVG bytes under a `.json` name.
    case "json":
      throw new Error("internal: -f json is projected from the source, not serialized from a Scene");
    default: {
      const unhandled = format;
      throw new Error(`internal: no serializer for format ${String(unhandled)}`);
    }
  }
}
var planJsonText = (json) => `${JSON.stringify(json, null, 2)}
`;
var DROPPED_WORDS = {
  "poche hatch": ["hatch scale or angle on `poche` walls", "wall's hatch setting", "walls' hatch settings"],
  circle: ["circular rooms", "circular room", "circular rooms"],
  "label at": ["room label positions", "`label \u2026 at` position", "`label \u2026 at` positions"],
  "column order": [
    "order between columns and furniture",
    "column written before furniture",
    "columns written before furniture"
  ],
  "outdoor order": [
    "order between rooms and outdoor surfaces",
    "outdoor surface written before a room",
    "outdoor surfaces written before a room"
  ],
  "fence order": [
    "order between fences and furniture or columns",
    "fence written before furniture or a column",
    "fences written before furniture or a column"
  ],
  // `droppedNotes` words this one's note itself: the ids are carried, their being unwritten is not.
  "auto id": ["record that an id was not written", "auto id", "auto ids"],
  stair: ["stairs", "stair", "stairs"],
  elevator: ["elevators", "elevator", "elevators"],
  escalator: ["escalators", "escalator", "escalators"],
  roof: ["roofs", "roof", "roofs"],
  void: ["voids", "void", "voids"],
  section: ["section marks", "section mark", "section marks"],
  place: ["placed instances", "`place`d instance", "`place`d instances"],
  zone: ["zones", "zone", "zones"],
  level: ["level numbers or names", "level", "levels"],
  axes: ["axes", "axis", "axes"],
  "site boundary": ["site boundaries", "site boundary", "site boundaries"],
  "site ground": ["site ground levels", "site ground level", "site ground levels"],
  "site hemisphere": ["hemisphere on a site without a street", "site hemisphere", "site hemispheres"],
  datum: ["datums", "`datum` line", "`datum` lines"],
  "schedule rooms": ["schedules", "`schedule rooms` statement", "`schedule rooms` statements"],
  "schedule openings": ["schedules", "`schedule openings` statement", "`schedule openings` statements"],
  legend: ["legends", "legend", "legends"],
  hidden: ["hidden sheet marks", "`hidden` mark", "`hidden` marks"],
  notes: ["sheet notes", "sheet note", "sheet notes"],
  "sheet text": ["sheet words", "sheet word", "sheet words"],
  "clear height": ["clear heights", "clear height", "clear heights"],
  "decimal mark": ["decimal marks", "decimal mark", "decimal marks"],
  theme: ["themes", "theme", "themes"],
  style: ["styles", "`style` block", "`style` blocks"],
  accTitle: ["accessible titles", "`accTitle`", "`accTitle`s"],
  accDescr: ["accessible descriptions", "`accDescr`", "`accDescr`s"]
};
var NOTE_IDS = 5;
var idList = (ids) => ids.length > NOTE_IDS ? `${ids.slice(0, NOTE_IDS).join(", ")} and ${fmt3(ids.length - NOTE_IDS)} more` : ids.join(", ");
var isCarried = (clause) => clause === "floor" || clause === "outdoor" || clause === "fence";
function droppedNotes(rows) {
  const clauses = [...new Set(rows.map((r) => r.clause))];
  return clauses.flatMap((clause) => {
    if (clause === "keep") return [];
    if (isCarried(clause))
      throw new Error(`internal: Plan JSON carries \`${clause}\` (RM3.1), so planToJson must not report it as dropped`);
    const of = rows.filter((r) => r.clause === clause);
    const count = of.reduce((n, r) => n + r.count, 0);
    const ids = [...new Set(of.flatMap((r) => r.ids ?? []))];
    const texts = of.flatMap((r) => r.text !== void 0 ? [`\`${r.text}\``] : []);
    const [lacks, one, many] = DROPPED_WORDS[clause];
    const counted = `${fmt3(count)} ${count === 1 ? one : many}`;
    const named = ids.length > 0 ? `: ${idList(ids)}` : "";
    if (clause === "auto id")
      return [
        `note: Plan JSON writes every id, so ids the plan did not write come back as written ids; this export writes ${counted}${named} (the .arch source still leaves ${count === 1 ? "it" : "them"} unwritten)`
      ];
    const told = clause === "circle" ? `writes ${counted} as ${count === 1 ? "a 48-sided polygon" : "48-sided polygons"}${named}` : `leaves out ${texts.length > 0 ? texts.join(", ") : `${counted}${named}`}`;
    return [
      `note: Plan JSON carries no ${lacks}; this export ${told} (the .arch source still holds ${count === 1 ? "it" : "them"})`
    ];
  });
}
function planJsonArtifact(source, world, page, levels, diagnostics) {
  const { json, pages, diagnostics: projected, droppedKeeps, dropped } = planToJson(source, { world });
  const report2 = (level) => {
    const rows = (dropped ?? []).filter((d) => level === void 0 || d.level === void 0 || d.level === level);
    if (rows.length === 0) return {};
    const keeps = droppedKeeps !== void 0 ? [
      `note: Plan JSON carries no keeps; this export leaves out the plan's ${fmt3(droppedKeeps)} keep${droppedKeeps === 1 ? "" : "s"} (the .arch source still holds ${droppedKeeps === 1 ? "it" : "them"})`
    ] : [];
    return { notes: [...keeps, ...droppedNotes(rows)], dropped: rows };
  };
  if (!json) {
    const refused = projected.filter((d) => d.code === "E_JSON_DERIVED_IN_INSTANCE");
    if (refused.length > 0) return { diagnostics: [...diagnostics, ...refused], levels };
    return { diagnostics, levels, error: "Plan JSON projection failed" };
  }
  if (pages && pages.length > 0) {
    if (page === "all") {
      const out = pages.map((p) => ({
        level: p.level,
        ...p.name !== void 0 ? { name: p.name } : {},
        bytes: planJsonText(p.json)
      }));
      return { pages: out, levels, diagnostics, ...report2() };
    }
    const want = page === "first" ? pages[0] : pages.find((p) => p.level === page.level);
    if (!want) return { diagnostics, levels, badLevel: true };
    return { bytes: planJsonText(want.json), levels, diagnostics, ...report2(want.level) };
  }
  if (typeof page === "object") return { diagnostics, levels, badLevel: true };
  return { bytes: planJsonText(json), levels, diagnostics, ...report2() };
}
async function renderArtifact(source, format, args, baseDir, page = "first", view, io = nodeIo()) {
  const world = makeNodeWorld(baseDir);
  const { svg, diagnostics, scene, pages } = compile(source, {
    width: args.width,
    noCache: true,
    world,
    // `--overlay circulation` draws the opt-in diagnostic overlay; unknown names are ignored.
    ...args.overlay === "circulation" ? { overlays: ["circulation"] } : {},
    // `--error-svg`: a broken plan yields a self-describing error card in `svg`
    // (instead of ""), so the branch below can serialize it. Off → svg stays "".
    ...args.errorSvg ? { onError: "svg" } : {},
    // `--accessible`: stamp <title>/<desc>/role/aria into the SVG (SVG-only; a raster
    // format simply drops the metadata). Default output is byte-identical.
    // `--acc-id-prefix` only refines the metadata `--accessible` emits; on its own there
    // is no <title> for it to name, so it is deliberately inert rather than implying the
    // other flag.
    ...args.accessible ? { accessible: args.accIdPrefix !== void 0 ? { idPrefix: args.accIdPrefix } : true } : {},
    // The text renderer (`-f txt` / `preview --ascii`) needs the opt-in annotate
    // metadata (elementId/elementKind) to place furniture markers — the only way to
    // recover a fixture's identity from the geometry-only Scene. Other formats never
    // set it, so their output stays byte-identical.
    ...format === "txt" || args.ascii ? { annotate: true } : {},
    // `--view iso|axon`: the illustrative axonometric. Validated by the command
    // before it gets here, and absent on every ordinary render — so the compile options,
    // and therefore the bytes, are what they were.
    ...view ? { view } : {},
    // `--theme <name>`: the named theme as `CompileOptions.theme`, which wins over the source's
    // `theme` key by key (`planTheme`, `src/scene-build.ts`). The commands validated the name
    // (`resolveTheme`); absent, no option is passed and the bytes are what they were.
    ...args.theme !== void 0 && Object.hasOwn(THEMES, args.theme) ? { theme: THEMES[args.theme] } : {}
  });
  const levels = pages?.map((p) => p.level) ?? [];
  if (hasErrors(diagnostics) || !scene) {
    if (args.errorSvg && svg && (format === "svg" || format === "png")) {
      try {
        const bytes = format === "png" ? await runWithInstall(
          io,
          () => renderPngFromSvg(svg, { width: args.width, scale: args.scale }),
          "@resvg/resvg-js",
          args
        ) : svg;
        return { bytes, diagnostics, levels };
      } catch (e) {
        const message = e.message;
        if (isOptionalDepError(e)) {
          const dep = { severity: "error", code: "E_PNG_DEPENDENCY", message };
          return { diagnostics: [...diagnostics, dep], levels, error: message, errorCode: "E_PNG_DEPENDENCY" };
        }
        return { diagnostics, levels, error: message };
      }
    }
    return { diagnostics, levels };
  }
  if (format === "json") return planJsonArtifact(source, world, page, levels, diagnostics);
  try {
    const warnings = [];
    const withWarnings = () => warnings.length > 0 ? [...diagnostics, ...warnings] : diagnostics;
    if (pages && pages.length > 0) {
      if (page === "all") {
        const out = [];
        for (const p of pages) {
          out.push({
            level: p.level,
            ...p.name !== void 0 ? { name: p.name } : {},
            bytes: await serialize(io, p.scene, p.svg, format, args, warnings)
          });
        }
        return { pages: out, levels, diagnostics: withWarnings() };
      }
      const want = page === "first" ? pages[0] : pages.find((p) => p.level === page.level);
      if (!want) return { diagnostics, levels, badLevel: true };
      const bytes2 = await serialize(io, want.scene, want.svg, format, args, warnings);
      return { bytes: bytes2, levels, diagnostics: withWarnings() };
    }
    if (typeof page === "object") return { diagnostics, levels, badLevel: true };
    const bytes = await serialize(io, scene, svg, format, args, warnings);
    return { bytes, levels, diagnostics: withWarnings() };
  } catch (e) {
    const message = e.message;
    if (isOptionalDepError(e)) {
      const dep = { severity: "error", code: "E_PNG_DEPENDENCY", message };
      return { diagnostics: [...diagnostics, dep], levels, error: message, errorCode: "E_PNG_DEPENDENCY" };
    }
    return { diagnostics, levels, error: message };
  }
}
async function compileToFile(io, input, format, args, targetPath) {
  let source;
  try {
    source = readInput(io, input);
  } catch {
    return { input, ok: false, format, error: `cannot read ${input}`, diagnostics: [], source: "" };
  }
  const r = await renderArtifact(source, format, args, baseDirOf(io, input), "first", void 0, io);
  if (r.error || r.bytes === void 0) {
    return { input, ok: false, format, error: r.error, errorCode: r.errorCode, diagnostics: r.diagnostics, source };
  }
  const error = ensureOutputDir(targetPath);
  if (error !== void 0) return { input, ok: false, format, error, diagnostics: r.diagnostics, source };
  try {
    writeFileSync2(resolvePath2(targetPath), r.bytes);
  } catch (e) {
    return { input, ok: false, format, error: e.message, diagnostics: r.diagnostics, source };
  }
  const bytes = typeof r.bytes === "string" ? Buffer.byteLength(r.bytes) : r.bytes.length;
  return {
    input,
    ok: true,
    format,
    output: resolvePath2(targetPath),
    bytes,
    diagnostics: r.diagnostics,
    source,
    ...r.notes ? { notes: r.notes } : {},
    ...r.dropped ? { dropped: r.dropped } : {}
  };
}
function perFileJson(r) {
  const o = { input: r.input, ok: r.ok, format: r.format };
  if (r.output) o.output = r.output;
  if (r.bytes !== void 0) o.bytes = r.bytes;
  o.diagnostics = r.diagnostics.map((d) => diagnosticToJson(r.source, d));
  if (r.dropped) o.dropped = r.dropped;
  if (r.error) o.error = r.error;
  if (r.errorCode) {
    o.code = r.errorCode;
    const fix = ERROR_CATALOG[r.errorCode]?.fix;
    if (fix) o.fix = fix;
  }
  return o;
}
function aggregateExit(results) {
  if (results.some((r) => !r.ok && !r.error)) return EXIT.USER;
  if (results.some((r) => !r.ok)) return EXIT.INTERNAL;
  return EXIT.OK;
}
async function runPool(tasks, limit) {
  const results = new Array(tasks.length);
  let next = 0;
  const worker = async () => {
    while (next < tasks.length) {
      const i = next++;
      results[i] = await tasks[i]();
    }
  };
  const n = Math.max(1, Math.min(limit, tasks.length || 1));
  await Promise.all(Array.from({ length: n }, () => worker()));
  return results;
}

// src/cli/commands-render.ts
var byteLen = (b) => typeof b === "string" ? Buffer.byteLength(b) : b.length;
var pageSelect = (args, whenAbsent) => args.level !== void 0 ? { level: args.level } : whenAbsent;
var jsonNamesNoFile = (args) => args.json === true && args.o === void 0;
async function cmdCompile(args, io) {
  const input = args._[0];
  if (!input) return usageError(io, "missing input file (use a path or `-` for stdin)");
  const format = parseFormat({ ...args, format: args.format ?? formatOfOutput(args.o) });
  if (!format) return usageError(io, `unknown format "${args.format}" (use ${FORMAT_LIST})`);
  const jsonRefusal = refuseJsonDrawingFlags(io, args, format, "compile");
  if (jsonRefusal !== void 0) return jsonRefusal;
  const th = resolveTheme(io, args, format, "compile");
  if ("code" in th) return th.code;
  if (args.json && args.o === "-") return stdoutJsonConflict(io, "compile");
  if (args.o !== void 0 && args.o !== "-" && endsInSeparator(args.o))
    return ioError(io, separatorRefusal(args.o), args.json, { format });
  let source;
  try {
    source = readInput(io, input);
  } catch {
    return ioError(io, `cannot read ${input}`, args.json, { format });
  }
  if (args.fromJson) {
    const conv = sourceFromJson(source);
    if ("error" in conv) {
      const projSrc = conv.generated ?? source;
      if (args.json) {
        emitJson(io, { ok: false, format, diagnostics: conv.error.map((d) => diagnosticToJson(projSrc, d)) });
      } else {
        emitDiagnosticsHuman(io, projSrc, conv.error, args.quiet);
        if (!args.quiet) io.stderr.write("\u2717 plan JSON is invalid\n");
      }
      return EXIT.USER;
    }
    source = conv.source;
  }
  const rv = resolveView(io, args, format, "compile");
  if ("code" in rv) return rv.code;
  const r = await renderArtifact(source, format, args, baseDirOf(io, input), pageSelect(args, "all"), rv.view, io);
  if (r.badLevel) return unknownLevel(io, "compile", args.level, r.levels);
  if (r.error) {
    if (args.json) {
      const o = { ok: false, format, error: r.error };
      if (r.errorCode) {
        o.code = r.errorCode;
        const fix = ERROR_CATALOG[r.errorCode]?.fix;
        if (fix) o.fix = fix;
      }
      emitJson(io, o);
      return EXIT.INTERNAL;
    }
    return ioError(io, r.error, false, { format });
  }
  const errored = hasErrors(r.diagnostics);
  const noted = (code) => {
    if (code === EXIT.OK && !args.quiet) for (const n of r.notes ?? []) io.stderr.write(`${n}
`);
    return code;
  };
  if (r.pages) {
    if (args.o === "-") return stdoutMultiPage(io, "compile", r.levels);
    return noted(await writePages(io, r.pages, r.diagnostics, source, input, format, args, r.dropped));
  }
  if (r.bytes === void 0) {
    const diagnostics2 = r.diagnostics;
    if (args.json) {
      emitJson(io, { ok: false, format, diagnostics: diagnostics2.map((d) => diagnosticToJson(source, d)) });
    } else {
      emitDiagnosticsHuman(io, source, diagnostics2, args.quiet);
      const n = diagnostics2.filter((d) => d.severity === "error").length;
      if (!args.quiet) io.stderr.write(`\u2717 compilation failed (${n} error${n === 1 ? "" : "s"})
`);
    }
    return EXIT.USER;
  }
  const bytes = r.bytes;
  const diagnostics = r.diagnostics;
  const noWrite = jsonNamesNoFile(args);
  if (args.level === void 0 && args.o?.includes("{level}"))
    return usageErrorFor(
      io,
      "compile",
      "`{level}` in -o names a storey's file, and this compile writes one drawing of no storey (no `level` blocks, or --view): name the file"
    );
  const out = args.o ?? defaultOut(input, format);
  const target = args.level !== void 0 && out.includes("{level}") ? storeyTarget(out, args.level) : out;
  if (errored) {
    if (noWrite) {
    } else if (target === "-") {
      io.stdout.write(bytes);
    } else {
      try {
        writeOutput(target, bytes);
      } catch (e) {
        return ioError(io, e.message, args.json, { format });
      }
    }
    if (args.json) {
      const o = {
        ok: false,
        format,
        diagnostics: diagnostics.map((d) => diagnosticToJson(source, d))
      };
      if (noWrite) {
        o.written = false;
        o.bytes = byteLen(bytes);
      } else if (target !== "-") {
        o.output = resolvePath3(target);
        o.bytes = byteLen(bytes);
      }
      emitJson(io, o);
    } else {
      emitDiagnosticsHuman(io, source, diagnostics, args.quiet);
      const n = diagnostics.filter((d) => d.severity === "error").length;
      if (!args.quiet && target !== "-")
        io.stderr.write(`\u2717 compilation failed (${n} error${n === 1 ? "" : "s"}); wrote error card \u2192 ${target}
`);
    }
    return EXIT.USER;
  }
  if (!noWrite) {
    if (target === "-") {
      io.stdout.write(bytes);
      return noted(EXIT.OK);
    }
    try {
      writeOutput(target, bytes);
    } catch (e) {
      return ioError(io, e.message, args.json, { format });
    }
  }
  const warnings = diagnostics.filter((d) => d.severity === "warning");
  if (args.json) {
    const s = describe(source, { world: makeNodeWorld(baseDirOf(io, input)) });
    const { ok: _ok, diagnostics: _d, ...summary } = s;
    emitJson(io, {
      ok: true,
      format,
      // `written: false` takes `output`'s slot when the invocation named no file.
      ...noWrite ? { written: false } : { output: resolvePath3(target) },
      bytes: byteLen(bytes),
      diagnostics: warnings.map((d) => diagnosticToJson(source, d)),
      ...r.dropped ? { dropped: r.dropped } : {},
      summary
    });
  } else {
    emitDiagnosticsHuman(io, source, warnings, args.quiet);
    const len = typeof bytes === "string" ? Buffer.byteLength(bytes) : bytes.length;
    if (!args.quiet) io.stdout.write(`\u2713 ${input} \u2192 ${target} (${len} bytes, ${format.toUpperCase()})
`);
  }
  return noted(EXIT.OK);
}
function writePages(io, pages, diagnostics, source, input, format, args, dropped) {
  const noWrite = jsonNamesNoFile(args);
  const base = args.o ?? defaultOut(input, format);
  const written = [];
  for (const p of pages) {
    const target = storeyTarget(base, p.level);
    if (!noWrite) {
      try {
        writeOutput(target, p.bytes);
      } catch (e) {
        return ioError(io, e.message, args.json, { format });
      }
    }
    written.push({
      level: p.level,
      ...p.name !== void 0 ? { name: p.name } : {},
      ...noWrite ? {} : { output: resolvePath3(target) },
      bytes: byteLen(p.bytes)
    });
  }
  const warnings = diagnostics.filter((d) => d.severity === "warning");
  if (args.json) {
    const s = describe(source, { world: makeNodeWorld(baseDirOf(io, input)) });
    const { ok: _ok, diagnostics: _d, ...summary } = s;
    emitJson(io, {
      ok: true,
      format,
      // `written: false` takes `outputs[]`'s slot when the invocation named no file.
      ...noWrite ? { written: false } : { outputs: written.map((w) => w.output) },
      pages: written,
      diagnostics: warnings.map((d) => diagnosticToJson(source, d)),
      ...dropped ? { dropped } : {},
      summary
    });
  } else {
    emitDiagnosticsHuman(io, source, warnings, args.quiet);
    if (!args.quiet) {
      for (const w of written) {
        io.stdout.write(
          `\u2713 ${input} \u2192 ${w.output} (level ${w.level}, ${w.bytes} bytes, ${format.toUpperCase()})
`
        );
      }
    }
  }
  return EXIT.OK;
}
async function cmdWatch(args, io) {
  const input = args._[0];
  if (!input || input === "-") return usageError(io, "watch needs a file path");
  if (args.theme !== void 0) {
    const wf = parseFormat({ ...args, format: args.format ?? formatOfOutput(args.o) });
    if (wf) {
      const th = resolveTheme(io, args, wf, "watch");
      if ("code" in th) return th.code;
    }
  }
  await cmdCompile(args, io);
  watchPath(resolvePath3(input), 300, () => {
    void cmdCompile(args, io).catch((e) => {
      io.stderr.write(`\u2717 recompile failed: ${e instanceof Error ? e.message : String(e)}
`);
    });
  });
  io.stderr.write(`watching ${input} \u2026 (Ctrl+C to stop)
`);
  return RESIDENT;
}
var nodeWatchIO = {
  stat: (path) => {
    try {
      const s = statSync2(path, { bigint: true });
      return `${s.dev}:${s.ino}:${s.mode}:${s.size}:${s.mtimeNs}:${s.ctimeNs}`;
    } catch {
      return void 0;
    }
  },
  every: (ms, tick) => {
    const t = setInterval(tick, ms);
    return () => clearInterval(t);
  }
};
function watchPath(path, intervalMs, onChange, io = nodeWatchIO) {
  let last = io.stat(path);
  return io.every(intervalMs, () => {
    const now = io.stat(path);
    if (now === last) return;
    last = now;
    onChange();
  });
}
async function cmdPreviewAscii(io, args, input) {
  const format = "txt";
  const rv = resolveView(io, args, format, "preview");
  if ("code" in rv) return rv.code;
  const th = resolveTheme(io, args, format, "preview");
  if ("code" in th) return th.code;
  let source;
  try {
    source = readInput(io, input);
  } catch {
    return ioError(io, `cannot read ${input}`, args.json, { format });
  }
  const r = await renderArtifact(source, format, args, baseDirOf(io, input), pageSelect(args, "first"), void 0, io);
  if (r.badLevel) return unknownLevel(io, "preview", args.level, r.levels);
  if (r.bytes === void 0) {
    if (args.json)
      emitJson(io, { ok: false, format, diagnostics: r.diagnostics.map((d) => diagnosticToJson(source, d)) });
    else {
      emitDiagnosticsHuman(io, source, r.diagnostics, args.quiet);
      if (!args.quiet) io.stderr.write("\u2717 compilation failed\n");
    }
    return EXIT.USER;
  }
  const ascii = typeof r.bytes === "string" ? r.bytes : Buffer.from(r.bytes).toString("utf8");
  const warnings = r.diagnostics.filter((d) => d.severity === "warning");
  if (args.json) {
    emitJson(io, { ok: true, format, ascii, diagnostics: warnings.map((d) => diagnosticToJson(source, d)) });
  } else {
    io.stdout.write(ascii);
  }
  return EXIT.OK;
}
async function cmdPreview(args, io, preread) {
  const input = args._[0];
  if (!input) return usageError(io, "preview needs an input file (use a path or `-` for stdin)");
  if (args.review) {
    const clash = args.ascii ? "--ascii" : args.view !== void 0 ? "--view" : args.overlay !== void 0 ? "--overlay" : args.theme !== void 0 ? "--theme" : void 0;
    if (clash)
      return usageErrorFor(
        io,
        "preview",
        `--review cannot be combined with ${clash} \u2014 the review sheet is a PNG of the plan with its own access-graph overlay`
      );
    return cmdPreviewReview(io, args, input);
  }
  if (args.ascii) return cmdPreviewAscii(io, args, input);
  const format = "png";
  if (args.json && args.o === "-") return stdoutJsonConflict(io, "preview");
  const rv = resolveView(io, args, format, "preview");
  if ("code" in rv) return rv.code;
  const th = resolveTheme(io, args, format, "preview");
  if ("code" in th) return th.code;
  if (args.width === void 0 && (args.scale === void 0 || !(args.scale > 0))) args.width = PNG_PREVIEW_WIDTH;
  if (args.scale === void 0 || !(args.scale > 0)) args.scale = 1;
  let source;
  try {
    source = preread ?? readInput(io, input);
  } catch {
    return ioError(io, `cannot read ${input}`, args.json, { format });
  }
  const r = await renderArtifact(source, format, args, baseDirOf(io, input), pageSelect(args, "first"), rv.view, io);
  if (r.badLevel) return unknownLevel(io, "preview", args.level, r.levels);
  if (r.error) {
    if (args.json) {
      const o = { ok: false, format, error: r.error };
      if (r.errorCode) {
        o.code = r.errorCode;
        const fix = ERROR_CATALOG[r.errorCode]?.fix;
        if (fix) o.fix = fix;
      }
      emitJson(io, o);
      return EXIT.INTERNAL;
    }
    return ioError(io, r.error, false, { format });
  }
  if (r.bytes === void 0) {
    if (args.json)
      emitJson(io, { ok: false, format, diagnostics: r.diagnostics.map((d) => diagnosticToJson(source, d)) });
    else {
      emitDiagnosticsHuman(io, source, r.diagnostics, args.quiet);
      if (!args.quiet) io.stderr.write("\u2717 compilation failed\n");
    }
    return EXIT.USER;
  }
  const errored = hasErrors(r.diagnostics);
  const target = args.o ?? defaultOut(input, format);
  if (errored) {
    if (target === "-") {
      io.stdout.write(r.bytes);
    } else {
      try {
        writeOutput(target, r.bytes);
      } catch (e) {
        return ioError(io, e.message, args.json, { format });
      }
    }
    if (args.json) {
      const o = {
        ok: false,
        format,
        diagnostics: r.diagnostics.map((d) => diagnosticToJson(source, d))
      };
      if (target !== "-") {
        o.output = resolvePath3(target);
        o.bytes = typeof r.bytes === "string" ? Buffer.byteLength(r.bytes) : r.bytes.length;
      }
      emitJson(io, o);
    } else {
      emitDiagnosticsHuman(io, source, r.diagnostics, args.quiet);
      if (!args.quiet && target !== "-") io.stderr.write(`\u2717 compilation failed; wrote error card \u2192 ${target}
`);
    }
    return EXIT.USER;
  }
  if (target === "-") {
    io.stdout.write(r.bytes);
    return EXIT.OK;
  }
  try {
    writeOutput(target, r.bytes);
  } catch (e) {
    return ioError(io, e.message, args.json, { format });
  }
  const bytes = typeof r.bytes === "string" ? Buffer.byteLength(r.bytes) : r.bytes.length;
  const warnings = r.diagnostics.filter((d) => d.severity === "warning");
  if (args.json) {
    emitJson(io, {
      ok: true,
      format,
      output: resolvePath3(target),
      bytes,
      width: args.width ?? null,
      scale: args.scale,
      diagnostics: warnings.map((d) => diagnosticToJson(source, d))
    });
  } else {
    emitDiagnosticsHuman(io, source, warnings, args.quiet);
    if (!args.quiet)
      io.stdout.write(
        `\u2713 ${input} \u2192 ${target} (${bytes} bytes, PNG${args.width ? ` ${args.width}px` : ""}@${args.scale}x)
`
      );
  }
  return EXIT.OK;
}
async function cmdPreviewReview(io, args, input) {
  const format = "png";
  if (args.json && args.o === "-") return stdoutJsonConflict(io, "preview");
  let source;
  try {
    source = readInput(io, input);
  } catch {
    return ioError(io, `cannot read ${input}`, args.json, { format });
  }
  const world = makeNodeWorld(baseDirOf(io, input));
  const width = args.width !== void 0 && args.width > 0 ? args.width : void 0;
  const sheet = buildReviewSheet(source, {
    world,
    ...args.level !== void 0 ? { level: args.level } : {},
    ...width !== void 0 ? { width } : {}
  });
  const target = args.o ?? defaultOut(input, format).replace(/\.png$/, ".review.png");
  if ("kind" in sheet) {
    if (sheet.kind === "badLevel") return unknownLevel(io, "preview", args.level, sheet.levels);
    return cmdPreview({ ...args, review: false, o: target }, io, source);
  }
  const scale = args.scale !== void 0 && args.scale > 0 ? args.scale : 1;
  const warnings = [];
  let bytes;
  try {
    bytes = await runWithInstall(
      io,
      () => renderPngFromSvg(sheet.svg, {
        scale,
        onDiagnostic: (d) => {
          if (!warnings.some((w) => w.code === d.code && w.message === d.message)) warnings.push(d);
        }
      }),
      "@resvg/resvg-js",
      args
    );
  } catch (e) {
    const message = e.message;
    if (isOptionalDepError(e)) {
      if (args.json) {
        const fix = ERROR_CATALOG.E_PNG_DEPENDENCY?.fix;
        emitJson(io, { ok: false, format, error: message, code: "E_PNG_DEPENDENCY", ...fix ? { fix } : {} });
        return EXIT.INTERNAL;
      }
    }
    return ioError(io, message, args.json, { format });
  }
  if (target === "-") {
    io.stdout.write(bytes);
    return EXIT.OK;
  }
  try {
    writeOutput(target, bytes);
  } catch (e) {
    return ioError(io, e.message, args.json, { format });
  }
  const ringed = sheet.marks.filter((m) => m.ringed.length > 0).length;
  const reported = [...sheet.diagnostics, ...warnings].filter((d) => d.severity === "warning");
  if (args.json) {
    emitJson(io, {
      ok: true,
      format,
      review: true,
      output: resolvePath3(target),
      bytes: bytes.length,
      width: width ?? null,
      scale,
      ...sheet.level !== void 0 ? { level: sheet.level } : {},
      rings: ringed,
      marks: sheet.marks,
      crops: sheet.crops,
      cropsOmitted: sheet.cropsOmitted,
      diagnostics: reported.map((d) => diagnosticToJson(source, d))
    });
  } else {
    emitDiagnosticsHuman(io, source, reported, args.quiet);
    if (!args.quiet)
      io.stdout.write(
        `\u2713 ${input} \u2192 ${target} (review sheet: ${sheet.marks.length} flagged, ${ringed} ringed, ${sheet.crops.length} close-up${sheet.crops.length === 1 ? "" : "s"}; ${bytes.length} bytes)
`
      );
  }
  return EXIT.OK;
}
async function cmdBatch(args, io) {
  const inputs = args._;
  if (inputs.length === 0) return usageError(io, "batch needs at least one input file");
  const format = parseFormat(args);
  if (!format) return usageError(io, `unknown format "${args.format}" (use ${FORMAT_LIST})`);
  const jsonRefusal = refuseJsonDrawingFlags(io, args, format, "batch");
  if (jsonRefusal !== void 0) return jsonRefusal;
  const th = resolveTheme(io, args, format, "batch");
  if ("code" in th) return th.code;
  if (args.o === "-")
    return usageErrorFor(
      io,
      "batch",
      "`-o -` is not a batch target: -o takes an output DIRECTORY and batch writes one file per input \u2014 give a directory, or omit -o to write alongside each input"
    );
  const outDir = args.o;
  const targetFor = (input) => outDir ? resolvePath3(outDir, basename(input).replace(/\.arch$/i, "") + "." + format) : defaultOut(input, format);
  const claimed = /* @__PURE__ */ new Map();
  for (const input of inputs) {
    const target = resolvePath3(targetFor(input));
    const key = target.toLowerCase();
    const first = claimed.get(key);
    if (first !== void 0)
      return usageErrorFor(
        io,
        "batch",
        `${first} and ${input} would both write ${target}, and the second would replace the first \u2014 rename one of them, or render them in separate batch runs with different -o directories`
      );
    claimed.set(key, input);
  }
  const jobs = args.jobs && args.jobs > 0 ? args.jobs : Math.min(cpus().length, inputs.length);
  const results = await runPool(
    inputs.map((input) => () => compileToFile(io, input, format, args, targetFor(input))),
    jobs
  );
  if (args.json) {
    emitJson(io, { ok: results.every((r) => r.ok), results: results.map(perFileJson) });
  } else if (!args.quiet) {
    for (const r of results) {
      if (r.ok) io.stdout.write(`\u2713 ${r.input} \u2192 ${r.output} (${r.bytes} bytes, ${format.toUpperCase()})
`);
      else io.stderr.write(`\u2717 ${r.input}: ${r.error ?? "compilation failed"}
`);
    }
  }
  if (!args.quiet) {
    for (const r of results) if (r.ok) for (const n of r.notes ?? []) io.stderr.write(`${n}
`);
  }
  return aggregateExit(results);
}
function blockAlt(index) {
  return `Floor plan ${index + 1}`;
}
async function cmdMd(args, io) {
  const input = args._[0];
  if (!input) return usageError(io, "md needs a Markdown file");
  const format = parseFormat(args);
  if (!format) return usageError(io, `unknown format "${args.format}" (use ${FORMAT_LIST})`);
  if (format !== "svg" && format !== "png") return usageError(io, `md supports -f svg or png (got "${format}")`);
  const th = resolveTheme(io, args, format, "md");
  if ("code" in th) return th.code;
  if (args.json && args.o === "-") return stdoutJsonConflict(io, "md");
  let md;
  try {
    md = readInput(io, input);
  } catch {
    return ioError(io, `cannot read ${input}`, args.json);
  }
  const target = args.o ?? (input === "-" ? "out.md" : resolvePath3(input).replace(/\.md$/i, "") + ".out.md");
  if (target !== "-" && endsInSeparator(target)) return ioError(io, separatorRefusal(target), args.json);
  const outAbs = target === "-" ? resolvePath3("out.md") : resolvePath3(target);
  const outDir = dirname2(outAbs);
  const outBase = basename(outAbs).replace(/\.[^.]+$/, "");
  const baseDir = baseDirOf(io, input);
  const blocks = extractArchBlocks(md);
  const replacements = [];
  const images = [];
  for (const b of blocks) {
    const imgName = `${outBase}-${b.index + 1}.${format}`;
    const r = await renderArtifact(b.source, format, args, baseDir, "first", void 0, io);
    if (r.error || r.bytes === void 0) {
      images.push({
        input: `block ${b.index + 1}`,
        ok: false,
        format,
        error: r.error,
        errorCode: r.errorCode,
        diagnostics: r.diagnostics,
        source: b.source
      });
      replacements[b.index] = void 0;
      continue;
    }
    try {
      writeOutput(resolvePath3(outDir, imgName), r.bytes);
    } catch (e) {
      images.push({
        input: `block ${b.index + 1}`,
        ok: false,
        format,
        error: e.message,
        diagnostics: r.diagnostics,
        source: b.source
      });
      replacements[b.index] = void 0;
      continue;
    }
    const bytes = typeof r.bytes === "string" ? Buffer.byteLength(r.bytes) : r.bytes.length;
    images.push({
      input: `block ${b.index + 1}`,
      ok: !hasErrors(r.diagnostics),
      format,
      output: resolvePath3(outDir, imgName),
      bytes,
      diagnostics: r.diagnostics,
      source: b.source
    });
    replacements[b.index] = `![${blockAlt(b.index)}](${imgName})`;
  }
  const rewritten = rewriteMarkdown(md, blocks, replacements);
  if (target === "-") {
    io.stdout.write(rewritten);
  } else {
    try {
      writeOutput(outAbs, rewritten);
    } catch (e) {
      return ioError(io, e.message, args.json);
    }
  }
  if (args.json) {
    emitJson(io, {
      ok: images.every((i) => i.ok),
      output: target === "-" ? null : outAbs,
      blocks: blocks.length,
      images: images.map(perFileJson)
    });
  } else if (!args.quiet) {
    const rendered = images.filter((i) => i.ok).length;
    io.stdout.write(
      `\u2713 ${input} \u2192 ${target} (${blocks.length} block${blocks.length === 1 ? "" : "s"}, ${rendered} rendered)
`
    );
  }
  return aggregateExit(images);
}

// src/cli/commands-analyze.ts
import { readFileSync as readFileSync2 } from "fs";
import { resolve as resolvePath4 } from "path";
var WITH_RULE = { rule: diagnosticRule, overprint: diagnosticOverprint };
var csv = (v) => v.split(",").map((s) => s.trim()).filter((s) => s.length > 0);
var ECHO_CAP = 20;
function echoList(items) {
  const shown = items.slice(0, ECHO_CAP);
  const more = items.length - shown.length;
  return `${shown.join(", ")}${more > 0 ? `, \u2026 (+${more} more)` : ""}`;
}
function didYouMean(name, candidates) {
  const c = closest(name, [...candidates]);
  return c === null ? "" : ` (did you mean "${c}"?)`;
}
var DESCRIBE_ENVELOPE = ["ok", "plan", "units", "diagnostics"];
var DESCRIBE_KEYS = [
  ...DESCRIBE_ENVELOPE,
  "caption",
  "accTitle",
  "accDescr",
  "scale",
  "sheet",
  "bbox",
  "bbox_outer",
  "axes",
  "site",
  // The lot of a `site` with no `street` (RM-D144), which has no `site` key.
  "lot",
  "instances",
  "rooms",
  "doors",
  "windows",
  "openings",
  "furniture",
  "verticals",
  "voids",
  // `walls from rooms` (ADR 0028 §6): present only on a storey that derived a wall.
  "derived_walls",
  // The plan's section marks (RM6.1): present only on a plan that marks one.
  "sections",
  // The vertical datum. Conditional like `voids` — present only when the plan
  // authored a height clause — and therefore exactly the shape that let `voids` ship
  // UNSELECTABLE with the drift test green, so the set-equality fixture below now writes a
  // `height` (see `test/cli-narrow.test.ts`).
  //
  // It is NOT in `PER_STOREY_OPTIONAL_KEYS`: the gate is whole-PLAN, so when the block
  // exists it exists on every storey and a `--level N` spread always overwrites it with
  // that storey's own numbers. There is never a stale one left standing.
  "heights",
  "access",
  "circulation",
  "totals",
  "input_graph",
  "freedom",
  "schedule",
  "zones",
  "levels",
  "vertical",
  // Opt-in: present only under `--facts`, so selectable only alongside it.
  "symmetry",
  "syntax",
  "depends",
  "clearances",
  "quantities",
  "stairs"
];
function wasteError(w) {
  return Number.isFinite(w) && w >= 0 && w <= MAX_WASTE_PCT ? null : `--waste takes a percentage from 0 to ${MAX_WASTE_PCT} (e.g. --waste 10)`;
}
var bump = (bucket, key) => {
  const b = bucket;
  b.total = (b.total ?? 0) + 1;
  b[key] = (b[key] ?? 0) + 1;
};
function recountFreedom(elements) {
  const f = {
    rooms: { total: 0, absolute: 0, relational: 0, strip: 0 },
    openings: { total: 0, attached: 0, absolute: 0 },
    furniture: { total: 0, anchored: 0, againstWall: 0, absolute: 0 },
    elements
  };
  for (const el of elements) {
    if (el.kind === "room") bump(f.rooms, el.placement);
    else if (el.kind === "furniture") bump(f.furniture, el.placement === "against-wall" ? "againstWall" : el.placement);
    else bump(f.openings, el.placement);
  }
  return f;
}
function narrowToRooms(s, ids) {
  const keep = new Set(ids);
  const touches = (spaces) => spaces.some((x) => keep.has(x));
  const rooms = s.rooms.filter((r) => keep.has(r.id));
  const doors = s.doors.filter((d) => touches(d.between));
  const windows = s.windows.filter((w) => w.room !== null && keep.has(w.room));
  const openings = s.openings.filter((o) => touches(o.between));
  const furniture = s.furniture.filter((f) => f.room !== void 0 && keep.has(f.room));
  const kept = /* @__PURE__ */ new Set([
    ...rooms.map((r) => `room:${r.id}`),
    ...doors.map((d) => `door:${d.id}`),
    ...windows.map((w) => `window:${w.id}`),
    ...openings.map((o) => `opening:${o.id}`),
    ...furniture.map((f) => `furniture:${f.id}`)
  ]);
  const connectorIds = /* @__PURE__ */ new Set([...doors.map((d) => d.id), ...openings.map((o) => o.id)]);
  return {
    ...s,
    rooms,
    doors,
    windows,
    openings,
    furniture,
    access: {
      ...s.access,
      entrances: s.access.entrances.filter((id) => connectorIds.has(id)),
      edges: s.access.edges.filter((e) => touches(e.between)),
      rooms: s.access.rooms.filter((r) => keep.has(r.id))
    },
    circulation: s.circulation === null ? null : {
      ...s.circulation,
      rooms: s.circulation.rooms.filter((r) => keep.has(r.roomId)),
      routes: s.circulation.routes.filter((r) => keep.has(r.fromRoomId) || keep.has(r.toRoomId))
    },
    input_graph: Object.fromEntries(Object.entries(s.input_graph).filter(([id]) => keep.has(id))),
    freedom: recountFreedom(s.freedom.elements.filter((el) => kept.has(`${el.kind}:${el.id}`)))
  };
}
function narrowToZones(s, paths) {
  const want = new Set(paths);
  const inSelection = (p) => want.has(p) || paths.some((sel) => p.startsWith(`${sel}.`));
  const roomIds = [...new Set((s.zones ?? []).filter((z) => want.has(z.path)).flatMap((z) => z.rooms))];
  return { ...narrowToRooms(s, roomIds), zones: (s.zones ?? []).filter((z) => inSelection(z.path)) };
}
function selectKeys(obj, keys) {
  const want = /* @__PURE__ */ new Set([...DESCRIBE_ENVELOPE, ...keys]);
  const out = {};
  for (const [k, v] of Object.entries(obj)) if (want.has(k)) out[k] = v;
  return out;
}
function cmdDescribe(args, io) {
  const selected = args.select === void 0 ? null : csv(args.select);
  if (selected) {
    for (const k of selected) {
      if (!DESCRIBE_KEYS.includes(k)) {
        return usageError(
          io,
          `unknown --select key "${k}"${didYouMean(k, DESCRIBE_KEYS)} (available: ${echoList(DESCRIBE_KEYS)})`
        );
      }
    }
  }
  const wantRooms = args.room === void 0 ? null : csv(args.room);
  const wantZones = args.zone === void 0 ? null : csv(args.zone);
  const facts = args.facts === void 0 ? [] : csv(args.facts);
  for (const f of facts) {
    if (!DESCRIBE_FACTS.includes(f)) {
      return usageError(
        io,
        `unknown --facts name "${f}"${didYouMean(f, DESCRIBE_FACTS)} (available: ${echoList(DESCRIBE_FACTS)})`
      );
    }
  }
  for (const k of selected ?? []) {
    if (DESCRIBE_FACTS.includes(k) && !facts.includes(k)) {
      return usageError(io, `--select ${k} needs the fact computed: add --facts ${k}`);
    }
  }
  if (args.waste !== void 0) {
    if (!facts.includes("quantities"))
      return usageError(io, "--waste needs the quantities fact: add --facts quantities");
    const bad = wasteError(args.waste);
    if (bad) return usageError(io, bad);
  }
  return withSource(io, args, (source, input) => {
    const full = describe(source, {
      world: makeNodeWorld(baseDirOf(io, input)),
      ...facts.length > 0 ? { facts } : {},
      ...args.waste !== void 0 ? { wastePct: args.waste } : {}
    });
    let summary = full;
    let filtered = false;
    if (args.level !== void 0 && full.ok) {
      const have = (full.levels ?? []).map((l) => l.level);
      if (!have.includes(args.level)) {
        return usageError(
          io,
          have.length === 0 ? `--level ${args.level} was given but this plan declares no \`level\` blocks (it is single-storey) \u2014 drop --level` : `unknown --level ${args.level} (plan has ${echoList(have.map(String))})`
        );
      }
      summary = describeLevel(full, args.level);
      filtered = true;
    }
    if (wantZones && summary.ok) {
      const have = (summary.zones ?? []).map((z) => z.path);
      for (const p of wantZones) {
        if (!have.includes(p)) {
          return usageError(
            io,
            have.length === 0 ? `--zone ${p} was given but this plan declares no \`zone\` blocks \u2014 drop --zone` : `unknown zone "${p}"${didYouMean(p, have)} (plan has ${have.length}: ${echoList(have)})`
          );
        }
      }
      summary = narrowToZones(summary, wantZones);
      filtered = true;
    }
    if (wantRooms && summary.ok) {
      const have = summary.rooms.map((r) => r.id);
      for (const id of wantRooms) {
        if (!have.includes(id)) {
          return usageError(
            io,
            `unknown room "${id}"${didYouMean(id, have)} (plan has ${have.length}: ${echoList(have)})`
          );
        }
      }
      summary = narrowToRooms(summary, wantRooms);
      filtered = true;
    }
    if (args.json) {
      const base = {
        ...summary,
        diagnostics: summary.diagnostics.map((d) => diagnosticToJson(source, d))
      };
      const shaped = selected ? selectKeys(base, selected) : base;
      emitJson(
        io,
        filtered ? {
          ...shaped,
          filtered: true,
          ...wantZones ? { selected_zones: wantZones } : {},
          ...wantRooms ? { selected_rooms: wantRooms } : {},
          ...args.level !== void 0 ? { selected_level: args.level } : {}
        } : shaped
      );
    } else if (!summary.ok) {
      emitDiagnosticsHuman(io, source, summary.diagnostics, args.quiet);
      if (!args.quiet) io.stderr.write("\u2717 could not describe (plan has errors)\n");
    } else {
      const storey = args.level !== void 0 ? ` [level ${args.level}]` : "";
      const levels = full.levels ?? [];
      const roomsArea = (rooms, m2) => `${rooms} room(s), ${m2} m\xB2`;
      const inView = levels.find((l) => l.level === (args.level ?? levels[0]?.level));
      const head = levels.length > 1 && inView ? `${summary.plan} \u2014 ${levels.length} levels, ${roomsArea(
        levels.reduce((n, l) => n + l.totals.rooms, 0),
        full.totals.floor_area_all_levels_m2
      )}; level ${inView.level}${inView.name !== void 0 ? ` "${inView.name}"` : ""}: ` : `${summary.plan}${storey} \u2014 `;
      const lines = [
        `${head}${roomsArea(summary.totals.rooms, summary.totals.floor_area_m2)}${filtered ? ` (showing ${summary.rooms.length})` : ""}`,
        ...summary.rooms.map(
          (r) => `  ${r.id}${r.label ? ` "${r.label}"` : ""}: ${r.area_m2} m\xB2${r.adjacent.length ? ` \u2014 adj: ${r.adjacent.join(", ")}` : ""}`
        ),
        ...factLines(summary)
      ];
      io.stdout.write(lines.join("\n") + "\n");
    }
    return summary.ok ? EXIT.OK : EXIT.USER;
  });
}
function factLines(s) {
  const out = [];
  if (s.symmetry) {
    const g = (l) => l === null ? "\u2014" : `${l.group}${l.axis ? ` ${l.axis}` : ""}${l.axes ? ` ${l.axes.join("/")}` : ""}`;
    const { shell, rooms, full } = s.symmetry.layers;
    out.push(`symmetry: shell ${g(shell)} \xB7 rooms ${g(rooms)} \xB7 full ${g(full)}; repeats ${s.symmetry.repeats.length}`);
  }
  if (s.syntax) out.push(`syntax: k=${s.syntax.k} cycleRank=${s.syntax.cycleRank}`);
  if (s.depends) {
    const linked = s.depends.elements.filter(
      (e) => e.on.length > 0 || e.params.length > 0 || e.axes.length > 0 || e.hostWallId !== void 0
    ).length;
    out.push(
      `depends: ${linked} of ${s.depends.elements.length} element(s) depend on another id, a name, an axis or a host wall; ${s.depends.derived_walls.length} derived wall(s) (--json for the lists)`
    );
  }
  if (s.clearances) {
    const c = s.clearances;
    out.push(
      `clearances: ${c.wcs.length} WC(s), ${c.tall_units.length} tall unit(s), ${c.low_units ? `${c.low_units.length} low unit(s) against a floor-length window, ` : ""}${c.hobs.length} hob(s), ${c.doorways.length} doorway(s), ${c.stairs === null ? "stairs not measured (budget)" : `${c.stairs.length} stair(s)`} measured (--json for the figures)`
    );
  }
  if (s.quantities) {
    const q = s.quantities;
    const centre = q.walls.reduce((n, w) => n + w.length_centreline_mm, 0);
    out.push(
      `quantities: ${q.walls.length} wall categor${q.walls.length === 1 ? "y" : "ies"}, ${fmt2(centre)} mm of wall centreline, ${q.rooms.length} room(s), ${q.doors.reduce((n, d) => n + d.count, 0)} door(s), ${q.windows.reduce((n, w) => n + w.count, 0)} window(s) (--json or \`${CLI_NAME} takeoff\` for the figures)`
    );
  }
  if (s.stairs) {
    const winders = s.stairs.reduce((n, st) => n + st.landings.filter((l) => l.winders !== void 0).length, 0);
    out.push(
      `stairs: ${s.stairs.length} stair(s), ${s.stairs.reduce((n, st) => n + st.risers, 0)} riser(s) drawn${winders > 0 ? `, ${winders} winder landing(s)` : ""} (--json for the figures)`
    );
  }
  return out;
}
var TAKEOFF_FORMATS = ["csv", "md"];
function mdTable(cols, rows) {
  const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\|/g, "\\|");
  return [
    `| ${cols.join(" | ")} |`,
    `| ${cols.map(() => "---").join(" | ")} |`,
    ...rows.map((r) => `| ${cols.map((c) => esc(cell(r[c]))).join(" | ")} |`)
  ];
}
var columnsOf = (rows) => [...new Set(rows.flatMap((r) => Object.keys(r)))];
function takeoffMd(plan, storeys) {
  const out = [
    `# Takeoff: ${plan}`,
    "",
    "Geometric quantities measured from the plan; each column's convention is in its name."
  ];
  for (const { title, q } of storeys) {
    const h = title ? `## ${title}: ` : "## ";
    out.push("", `${h}walls`, "", ...mdTable(columnsOf(q.walls), q.walls));
    if (q.faces_omitted) out.push("", `Face lengths omitted: ${q.faces_omitted}.`);
    out.push("", `${h}rooms`, "", ...mdTable(columnsOf(q.rooms), q.rooms));
    const floor = {
      floor_area_net_m2: q.floor_area_net_m2,
      ...q.waste_pct !== void 0 ? { waste_pct: q.waste_pct } : {},
      ...q.floor_area_with_waste_m2 !== void 0 ? { floor_area_with_waste_m2: q.floor_area_with_waste_m2 } : {}
    };
    out.push("", `${h}floor`, "", ...mdTable(Object.keys(floor), [floor]));
    out.push(
      "",
      `${h}doors`,
      "",
      ...mdTable(["kind", "width_mm", "count"], q.doors)
    );
    out.push(
      "",
      `${h}windows`,
      "",
      ...mdTable(["width_mm", "count"], q.windows)
    );
  }
  return `${out.join("\n")}
`;
}
function cmdTakeoff(args, io) {
  const format = args.format ?? "md";
  if (args.json && args.format !== void 0)
    return usageErrorFor(
      io,
      "takeoff",
      "--json writes the quantities as JSON; --format picks a table \u2014 give one of them"
    );
  if (!TAKEOFF_FORMATS.includes(format))
    return usageErrorFor(
      io,
      "takeoff",
      `unknown --format "${format}"${didYouMean(format, TAKEOFF_FORMATS)} (available: ${TAKEOFF_FORMATS.join(", ")})`
    );
  if (args.waste !== void 0) {
    const bad = wasteError(args.waste);
    if (bad) return usageErrorFor(io, "takeoff", bad);
  }
  return withSource(io, args, (source, input) => {
    const s = describe(source, {
      world: makeNodeWorld(baseDirOf(io, input)),
      facts: ["quantities"],
      ...args.waste !== void 0 ? { wastePct: args.waste } : {}
    });
    if (!s.ok || !s.quantities) {
      if (args.json)
        emitJson(io, { ok: false, plan: s.plan, diagnostics: s.diagnostics.map((d) => diagnosticToJson(source, d)) });
      else {
        emitDiagnosticsHuman(io, source, s.diagnostics, args.quiet);
        if (!args.quiet) io.stderr.write("\u2717 could not take off (plan has errors)\n");
      }
      return EXIT.USER;
    }
    const storeys = takeoffStoreys(s);
    if (args.json) {
      emitJson(io, {
        ok: true,
        plan: s.plan,
        units: s.units,
        quantities: s.quantities,
        ...s.levels ? {
          levels: storeys.map((st) => ({
            level: st.level,
            ...st.name !== void 0 ? { name: st.name } : {},
            quantities: st.q
          }))
        } : {},
        diagnostics: s.diagnostics.map((d) => diagnosticToJson(source, d))
      });
    } else if (format === "csv") {
      io.stdout.write(takeoffCsv(s));
    } else {
      io.stdout.write(
        takeoffMd(
          s.plan,
          storeys.map((st) => ({
            ...st.level !== void 0 ? { title: `Level ${st.level}${st.name ? ` (${st.name})` : ""}` } : {},
            q: st.q
          }))
        )
      );
    }
    return EXIT.OK;
  });
}
var filterActive = (f) => f.codes !== void 0 || f.severity !== void 0;
var applyDiagFilter = (diags, f) => diags.filter(
  (d) => (f.codes === void 0 || d.code !== void 0 && f.codes.has(d.code)) && (f.severity === void 0 || d.severity === f.severity)
);
function parseDiagFilter(io, args) {
  const f = {};
  if (args.code !== void 0) {
    const codes = csv(args.code).map((c) => c.toUpperCase());
    for (const c of codes) {
      if (!ERROR_CODES.includes(c)) {
        return {
          exit: usageError(
            io,
            `unknown diagnostic code "${c}"${didYouMean(c, ERROR_CODES)} \u2014 see \`${CLI_NAME} explain <CODE>\` or \`${CLI_NAME} manifest --json\` for all ${ERROR_CODES.length}`
          )
        };
      }
    }
    f.codes = new Set(codes);
  }
  if (args.severity !== void 0) {
    if (args.severity !== "error" && args.severity !== "warning") {
      return { exit: usageError(io, `unknown --severity "${args.severity}" (available: error, warning)`) };
    }
    f.severity = args.severity;
  }
  return f;
}
function report(io, source, diags, args, filter = {}, coverage, next, keeps, staged) {
  const e = diags.filter((d) => d.severity === "error").length;
  const w = diags.length - e;
  const ok = e === 0 && (!args.strict || w === 0);
  const active = filterActive(filter);
  const shown = active ? applyDiagFilter(diags, filter) : diags;
  const summary = stagedSummary(diagnosticsSummary(diags), staged);
  if (args.json) {
    emitJson(io, {
      // First, so a reader who cuts the output short still sees the count and the codes.
      summary,
      ok,
      strict: args.strict ?? false,
      ...active ? { filtered: true, total_diagnostics: diags.length } : {},
      diagnostics: shown.map((d) => withStage(diagnosticToJson(source, d, WITH_RULE), staged?.stageOf(d))),
      ...coverage ? { coverage } : {},
      // PS7.1: only under `--stage`, before `keeps` and `next`.
      ...staged?.at ? { at_stage: atStageJson(staged.at) } : {},
      // ADR 0033: the plan's keeps, only when it declares one, before `next`.
      ...keeps ? { keeps: keeps.map(keepValidateRow) } : {},
      // `validate` only (PS5.3): appended LAST, so every byte before it is what it was.
      ...next !== void 0 ? { next } : {}
    });
  } else {
    if ((diags.length || staged?.at) && !args.quiet) {
      const shownNote = active ? `  (display filter: showing ${shown.length} of ${diags.length} diagnostics)
` : "";
      io.stderr.write(`${summary}
${shownNote}
`);
    }
    emitDiagnosticsHuman(io, source, shown, args.quiet);
    if (!args.quiet) {
      if (active) io.stderr.write(`  (display filter: showing ${shown.length} of ${diags.length} diagnostics)
`);
      const skipped = coverage ? coverageLine(coverage) : null;
      if (skipped) io.stderr.write(`  ${skipped}
`);
      if (next) io.stderr.write(`${nextLine(source, next)}
`);
      if (staged?.at) io.stderr.write(`${stageLine(staged.at)}
`);
      if (ok) io.stdout.write(`\u2713 ok${w ? ` (${w} warning${w === 1 ? "" : "s"})` : ""}
`);
      else if (e === 0) io.stdout.write(`\u2717 ${w} warning${w === 1 ? "" : "s"} (--strict)
`);
      else io.stdout.write(`\u2717 ${e} error${e === 1 ? "" : "s"}, ${w} warning${w === 1 ? "" : "s"}
`);
    }
  }
  return ok ? EXIT.OK : EXIT.USER;
}
function withStage(j, stage) {
  return stage === void 0 ? j : { ...j, stage };
}
function stagedSummary(line3, staged) {
  const at = staged?.at;
  if (!at) return line3;
  const held = at.held ? ` (${plural(at.held, "later-stage finding")} held back)` : "";
  return `stage ${at.stage}: ${line3}${held}`;
}
var atStageJson = (at) => ({
  stage: at.stage,
  held_back: at.held,
  clean: at.clean,
  ...at.intent ? { intent: at.intent } : {}
});
function stageLine(at) {
  const after = AUTHORING_STAGES[AUTHORING_STAGES.indexOf(at.stage) + 1];
  const held = at.held ? `; ${plural(at.held, "later-stage finding")} held back` : "";
  if (!at.clean && after === void 0 && at.north) {
    return `  (stage ${at.stage} is the last: the north hint is informational; write \`north <dir>\` or \`north hidden\` to answer it)`;
  }
  if (!at.clean) return `  (stage ${at.stage}: fix what it shows before advancing${held})`;
  return after === void 0 ? `  (stage ${at.stage} is clean, and it is the last)` : `  (stage ${at.stage} is clean: advance to --stage ${after}${held})`;
}
var northUnstated = (stage, plan) => stage === "drafting" && plan !== void 0 && plan.northSpan === void 0;
var NORTH_HINT = {
  tier: "info",
  code: null,
  message: "The plan writes no `north`, so the sheet's north arrow assumes the top of the page is north.",
  hint: "Write `north up` (or `down`, `left`, `right`, or a bearing in degrees) to say which way north is, or `north hidden` to draw no arrow."
};
function draftingNext(input, unstated) {
  const found = nextDiagnostic(input);
  if (!unstated) return found;
  const { taste: _taste, ...rest } = input;
  const gating = nextDiagnostic(rest);
  return gating === null || gating.tier === "info" ? NORTH_HINT : found;
}
function stageAt(stage, held, input, unstated) {
  const north = draftingNext(input, unstated) === NORTH_HINT;
  return { stage, held, clean: isClean(input) && !north, north };
}
function isClean(input) {
  const { taste: _taste, ...rest } = input;
  return nextDiagnostic(rest) === null;
}
function nextLine(source, n) {
  let where = "";
  if (n.file !== void 0) where = ` in ${n.file}`;
  else if (n.span) {
    const { line: line3, col } = offsetToLineCol(source, n.span[0]);
    where = ` at ${line3}:${col}`;
  }
  const head = `next (${n.tier}): ${n.code === null ? "" : `${n.code}${where}: `}${n.message}`;
  return n.hint ? `${head}
  = help: ${n.hint}` : head;
}
function cmdValidate(args, io) {
  if (args.profile !== void 0 && !LINT_PROFILE_NAMES.includes(args.profile)) {
    return usageError(
      io,
      `unknown lint profile "${args.profile}"${didYouMean(args.profile, LINT_PROFILE_NAMES)} (available: ${echoList(LINT_PROFILE_NAMES)})`
    );
  }
  if (args.taste !== void 0 && !TASTE_PROFILE_NAMES.includes(args.taste)) {
    return usageError(
      io,
      `unknown taste profile "${args.taste}"${didYouMean(args.taste, TASTE_PROFILE_NAMES)} (available: ${echoList(TASTE_PROFILE_NAMES)})`
    );
  }
  if (Object.hasOwn(args, "stage") && (args.stage === void 0 || args.stage === "")) {
    return usageError(io, `--stage needs a value: ${echoList(AUTHORING_STAGES)}`);
  }
  if (args.stage !== void 0 && !isAuthoringStage(args.stage)) {
    return usageError(
      io,
      `unknown stage "${args.stage}"${didYouMean(args.stage, AUTHORING_STAGES)} (available: ${echoList(AUTHORING_STAGES)})`
    );
  }
  const stage = args.stage;
  const filter = parseDiagFilter(io, args);
  if (isCheckError(filter)) return filter.exit;
  return withSource(io, args, (source, input) => {
    const world = makeNodeWorld(baseDirOf(io, input));
    const resolved = resolvePlan(source, { world });
    const { ir, levels } = resolved;
    const diagnostics = withThemeWord(source, resolved.diagnostics);
    const keeps = ir ? keepResultsOf(ir, levels) : void 0;
    const lintDiags = lint(source, { world });
    const profileLint = args.profile !== void 0 ? lint(source, { world, profile: args.profile }) : void 0;
    const diags = [...diagnostics, ...profileLint ?? lintDiags];
    const tasteReport = args.taste !== void 0 && !diagnostics.some((d) => d.severity === "error") ? taste(source, { profile: args.taste, world }) : void 0;
    const nextInput = {
      diagnostics,
      lint: lintDiags,
      ...keeps ? { keeps } : {},
      ...profileLint ? { profileLint } : {},
      ...tasteReport ? { taste: tasteReport } : {}
    };
    const kindOf = kindsOf(levels.length > 0 ? levels.map((l) => l.ir) : ir ? [ir] : []);
    const stageOf = (d) => diagnosticStage(d, keeps, kindOf);
    if (args.graph !== void 0 || args.intent !== void 0)
      return reportWithChecks(io, source, diags, args, world, filter, nextInput, keeps, {
        stage,
        stageOf,
        kindOf,
        plan: resolved.plan
      });
    if (stage === void 0)
      return report(io, source, diags, args, filter, void 0, nextDiagnostic(nextInput), keeps, { stageOf });
    const view = atStage(stage, diags, nextInput, kindOf);
    const unstated = northUnstated(stage, resolved.plan);
    const next = draftingNext(view.input, unstated);
    const at = stageAt(stage, view.held, view.input, unstated);
    return report(io, source, view.diagnostics, args, filter, void 0, next, keeps, {
      stageOf,
      at
    });
  });
}
var isCheckError = (v) => isRecord(v) && typeof v.exit === "number";
function loadGraphCheck(io, source, graphPath, args, world) {
  let graphText;
  try {
    graphText = readFileSync2(resolvePath4(graphPath), "utf8");
  } catch {
    return { exit: ioError(io, `cannot read graph file ${graphPath}`, args.json) };
  }
  let raw;
  try {
    raw = JSON.parse(graphText);
  } catch (e) {
    return { exit: usageError(io, `invalid --graph JSON: ${e.message}`) };
  }
  const intentRaw = isRecord(raw) && isRecord(raw.input_graph) ? raw.input_graph : raw;
  if (!isRecord(intentRaw)) {
    return {
      exit: usageError(io, "--graph must be an adjacency object { room: [neighbours] } (optionally under input_graph)")
    };
  }
  const intent = {};
  for (const [k, v] of Object.entries(intentRaw)) {
    intent[k] = Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  }
  return checkGraph(source, intent, { world });
}
function loadIntent(io, intentPath, flag, args) {
  let text;
  try {
    text = readFileSync2(resolvePath4(intentPath), "utf8");
  } catch {
    return { exit: ioError(io, `cannot read intent file ${intentPath}`, args.json) };
  }
  let raw;
  try {
    raw = JSON.parse(text);
  } catch (e) {
    return { exit: usageError(io, `invalid ${flag} JSON: ${e.message}`) };
  }
  const { intent, errors } = intentFromJson(raw);
  if (intent === null) return { exit: usageError(io, `invalid ${flag}: ${errors.join("; ")}`) };
  return intent;
}
var violationJson = (v) => ({
  code: v.code,
  message: v.message,
  gate: v.gate,
  // `E_INTENT_INFEASIBLE` only, appended after the other keys, so every other violation prints
  // the same bytes as before.
  ...v.conflicts ? { conflicts: v.conflicts } : {}
});
var measuresJson = (r) => r.measures ? { measures: r.measures } : {};
function measureLine(m) {
  const unit = m.unit === "m2" ? " m\xB2" : " mm";
  const sign = (n) => n > 0 ? `+${fmt2(n)}` : n < 0 ? `\u2212${fmt2(-n)}` : "0";
  const body = m.measured && m.residual ? `${m.measured.map(fmt2).join(" \xD7 ")}${unit}${m.turned ? " (turned)" : ""}, residual ${m.residual.map(sign).join(" \xD7 ")}${unit}` : `unmeasured (${m.level !== void 0 ? `level ${m.level}: ` : ""}${m.reason})`;
  return `  measure ${m.path}: ${m.what} ${body} \xB7 ${m.pass ? "ok" : "miss"}
`;
}
function reportWithChecks(io, source, diags, args, world, filter, nextInput, keeps, stages) {
  const loaded = args.graph !== void 0 ? loadGraphCheck(io, source, args.graph, args, world) : void 0;
  if (isCheckError(loaded)) return loaded.exit;
  let graph = loaded;
  let intentResult;
  if (args.intent !== void 0) {
    const it = loadIntent(io, args.intent, "--intent", args);
    if (isCheckError(it)) return it.exit;
    intentResult = validateIntent(source, it, { world });
  }
  let at;
  if (stages.stage !== void 0) {
    const view = atStage(
      stages.stage,
      diags,
      { ...nextInput, ...intentResult ? { intent: intentResult } : {}, ...graph ? { graph } : {} },
      stages.kindOf
    );
    diags = view.diagnostics;
    nextInput = view.input;
    intentResult = view.input.intent;
    graph = view.input.graph;
    at = {
      ...stageAt(stages.stage, view.held, view.input, northUnstated(stages.stage, stages.plan)),
      ...view.intent ? { intent: view.intent } : {}
    };
  }
  const feedback = intentResult && args.feedback ? feedbackForResult(intentResult) : void 0;
  const e = diags.filter((d) => d.severity === "error").length;
  const w = diags.length - e;
  const diagsOk = e === 0 && (!args.strict || w === 0);
  const graphOk = graph ? graph.ok : true;
  const intentOk = intentResult ? intentResult.ok : true;
  const ok = diagsOk && graphOk && intentOk;
  const active = filterActive(filter);
  const shown = active ? applyDiagFilter(diags, filter) : diags;
  const next = draftingNext(
    { ...nextInput, ...intentResult ? { intent: intentResult } : {}, ...graph ? { graph } : {} },
    northUnstated(stages.stage, stages.plan)
  );
  const summary = stagedSummary(validateSummary(diags, ok), { stageOf: stages.stageOf, at });
  if (args.json) {
    const o = {
      summary,
      ok,
      strict: args.strict ?? false,
      ...active ? { filtered: true, total_diagnostics: diags.length } : {},
      diagnostics: shown.map((d) => withStage(diagnosticToJson(source, d, WITH_RULE), stages.stageOf(d)))
    };
    if (graph) {
      o.graph = {
        ok: graph.ok,
        missing_rooms: graph.missing_rooms,
        missing_connections: graph.missing_connections,
        extra_connections: graph.extra_connections
      };
    }
    if (intentResult) {
      const block = {
        ok: intentResult.ok,
        satisfied: intentResult.satisfied,
        total: intentResult.total,
        subscores: intentResult.subscores,
        violations: intentResult.violations.map((v) => withStage(violationJson(v), violationStage(v))),
        ...measuresJson(intentResult)
      };
      if (feedback) block.feedback = feedback;
      o.intent = block;
    }
    if (at) o.at_stage = atStageJson(at);
    if (keeps) o.keeps = keeps.map(keepValidateRow);
    o.next = next;
    emitJson(io, o);
  } else {
    if ((diags.length || at) && !args.quiet) {
      const shownNote = active ? `  (display filter: showing ${shown.length} of ${diags.length} diagnostics)
` : "";
      io.stderr.write(`${summary}
${shownNote}
`);
    }
    emitDiagnosticsHuman(io, source, shown, args.quiet);
    if (!args.quiet) {
      if (active) io.stderr.write(`  (display filter: showing ${shown.length} of ${diags.length} diagnostics)
`);
      if (graph) {
        for (const rm of graph.missing_rooms) io.stderr.write(`  graph: room "${rm}" not found in plan
`);
        for (const [a, b] of graph.missing_connections) io.stderr.write(`  graph: missing connection ${a} \u2014 ${b}
`);
        for (const [a, b] of graph.extra_connections) io.stderr.write(`  graph: unexpected connection ${a} \u2014 ${b}
`);
      }
      if (intentResult) {
        for (const m of intentResult.measures ?? []) io.stderr.write(measureLine(m));
        for (const v of intentResult.violations) io.stderr.write(`  ${v.code}: ${v.message}
`);
        if (feedback) for (const f of feedback) io.stderr.write(`  ${f}
`);
      }
      if (next) io.stderr.write(`${nextLine(source, next)}
`);
      if (at) io.stderr.write(`${stageLine(at)}
`);
      if (ok) {
        const extras = [];
        if (graph) extras.push("graph matches");
        if (intentResult) extras.push("intent satisfied");
        io.stdout.write(
          `\u2713 ok${w ? ` (${w} warning${w === 1 ? "" : "s"})` : ""}${extras.length ? `, ${extras.join(", ")}` : ""}
`
        );
      } else {
        const parts = [];
        if (e) parts.push(`${e} error${e === 1 ? "" : "s"}`);
        if (w) parts.push(`${w} warning${w === 1 ? "" : "s"}`);
        if (graph && !graph.ok) parts.push("graph mismatch");
        if (intentResult && !intentResult.ok) parts.push("intent violated");
        io.stdout.write(`\u2717 ${parts.join(", ")}
`);
      }
    }
  }
  return ok ? EXIT.OK : EXIT.USER;
}
function cmdScore(args, io) {
  if (args.taste !== void 0 && args.brief !== void 0)
    return usageError(io, "score takes one of --brief <intent.json> and --taste <profile>, not both");
  if (args.taste !== void 0) return cmdScoreTaste(io, args, args.taste);
  if (args.brief === void 0) return usageError(io, "score needs --brief <intent.json> or --taste <profile>");
  return withSource(io, args, (source, input) => {
    const it = loadIntent(io, args.brief, "--brief", args);
    if (isCheckError(it)) return it.exit;
    const result = validateIntent(source, it, { world: makeNodeWorld(baseDirOf(io, input)) });
    const score = result.total === 0 ? 1 : Math.round(result.satisfied / result.total * 1e4) / 1e4;
    if (args.json) {
      emitJson(io, {
        ok: result.ok,
        satisfied: result.satisfied,
        total: result.total,
        score,
        subscores: result.subscores,
        violations: result.violations.map(violationJson),
        ...measuresJson(result)
      });
    } else if (!args.quiet) {
      const pct = Math.round(score * 100);
      io.stdout.write(`score ${result.satisfied}/${result.total} (${pct}%) \xB7 ${result.ok ? "ok" : "gated"}
`);
      for (const v of result.violations) io.stderr.write(`  ${v.code}: ${v.message}
`);
    }
    return EXIT.OK;
  });
}
function cmdScoreTaste(io, args, profile) {
  if (!TASTE_PROFILE_NAMES.includes(profile)) {
    return usageError(
      io,
      `unknown taste profile "${profile}"${didYouMean(profile, TASTE_PROFILE_NAMES)} (available: ${echoList(TASTE_PROFILE_NAMES)})`
    );
  }
  return withSource(io, args, (source, input) => {
    const world = makeNodeWorld(baseDirOf(io, input));
    const { diagnostics } = resolvePlan(source, { world });
    const errs = diagnostics.filter((d) => d.severity === "error");
    if (errs.length) return report(io, source, errs, args);
    const r = taste(source, { profile, world });
    if (args.json) emitJson(io, r);
    else if (!args.quiet) printTaste(io, r);
    return EXIT.OK;
  });
}
function printTaste(io, r) {
  const w = r.coverage.weight;
  const score = r.score === null ? "not assessable" : `${r.score}${r.capped ? ` (capped; uncapped ${r.uncapped})` : ""}`;
  io.stdout.write(`taste ${r.profile}: ${score} \xB7 judged ${w.assessable}/${w.total} of the weight
`);
  if (!r.validity.pass)
    io.stderr.write(
      `  validity: ${r.validity.warnings} warning${r.validity.warnings === 1 ? "" : "s"} (${r.validity.codes.join(", ")}) cap the score at 0.5
`
    );
  if (r.validity.drafting.warnings > 0)
    io.stderr.write(`  drafting (does not cap): ${r.validity.drafting.codes.join(", ")}
`);
  if (r.advisory.length > 0)
    io.stderr.write(
      `  advisory, ${r.profile} only (does not cap): ${r.advisory.map((a) => `${a.code} \xD7${a.warnings}`).join(", ")} (see \`lint --profile ${r.profile}\`)
`
    );
  for (const c of r.criteria) {
    const head = `${c.id} ${c.name} ${c.score === null ? "\u2014" : c.score}${c.advice ? ` ${c.advice}` : ""}`;
    io.stderr.write(`  ${head}: ${c.message}
`);
  }
}
function cmdLint(args, io) {
  if (args.profile !== void 0 && !LINT_PROFILE_NAMES.includes(args.profile)) {
    return usageError(
      io,
      `unknown lint profile "${args.profile}"${didYouMean(args.profile, LINT_PROFILE_NAMES)} (available: ${echoList(LINT_PROFILE_NAMES)})`
    );
  }
  if (args.rules) return cmdLintRules(args, io);
  const filter = parseDiagFilter(io, args);
  if (isCheckError(filter)) return filter.exit;
  return withSource(io, args, (source, input) => {
    const world = makeNodeWorld(baseDirOf(io, input));
    const { diagnostics: diags, coverage } = lintFindings(source, { world, profile: args.profile });
    return report(io, source, diags, args, filter, coverage);
  });
}
function cmdLintRules(args, io) {
  const plan = args._.length > 0 ? `the plan ${args._[0]}` : void 0;
  const extra = [
    plan,
    args.code !== void 0 ? "--code" : void 0,
    args.severity !== void 0 ? "--severity" : void 0,
    args.strict ? "--strict" : void 0,
    args.importRoot !== void 0 ? "--import-root" : void 0
  ].filter((x) => x !== void 0);
  if (extra.length > 0)
    return usageErrorFor(io, "lint", `--rules prints the ruleset and lints nothing; drop ${extra.join(", ")}`);
  const r = effectiveRuleset(args.profile);
  if (args.json) {
    emitJson(io, r);
    return 0;
  }
  const shown = (row) => typeof row.value === "number" ? fmtWritten(row.value) : row.value === null ? `null (${row.note ?? "no value"})` : String(row.value);
  io.stdout.write(`lint rules: ${r.profile ?? "default ruleset"} (${r.advisory})
`);
  for (const row of r.rules) {
    const unit = row.units === "mm" || row.units === "m2" ? row.units : null;
    const value = `${shown(row)}${unit !== null && row.value !== null ? ` ${unit}` : ""}`;
    const where = row.document !== null ? ` \xB7 ${row.document}${row.clause !== null ? ` ${row.clause}` : ""}` : "";
    const edition = row.edition !== null ? ` (${row.edition})` : "";
    io.stdout.write(`  ${row.key} = ${value} [${row.verification}, ${row.from}]${where}${edition}
`);
  }
  return 0;
}
function cmdImpact(args, io) {
  const hasSet = args.set !== void 0;
  const hasAgainst = args.against !== void 0;
  if (hasSet === hasAgainst)
    return usageErrorFor(io, "impact", "impact needs exactly one of --set NAME=value and --against <old.arch>");
  let setName = "";
  let setValue = "";
  if (hasSet) {
    const eq = args.set.indexOf("=");
    setName = eq > 0 ? args.set.slice(0, eq).trim() : "";
    setValue = eq > 0 ? args.set.slice(eq + 1).trim() : "";
    if (setName === "" || setValue === "")
      return usageErrorFor(io, "impact", `--set takes NAME=value (e.g. --set W=4500), got "${args.set}"`);
  }
  const lock = args.lock !== void 0 ? parseLockList(args.lock) : void 0;
  if (lock && lock.length === 0)
    return usageErrorFor(
      io,
      "impact",
      `--lock takes ids separated by commas (e.g. --lock entry,w1), got "${args.lock}"`
    );
  return withSource(io, args, (source, input) => {
    const world = makeNodeWorld(baseDirOf(io, input));
    let before = source;
    let after = source;
    let set;
    if (hasSet) {
      const o = applyLetOverride(source, setName, setValue);
      if (!o.ok) {
        if (args.json) emitJson(io, { ok: false, diagnostics: o.diagnostics.map((d) => diagnosticToJson(source, d)) });
        else emitDiagnosticsHuman(io, source, o.diagnostics, args.quiet);
        return EXIT.USER;
      }
      after = o.source;
      set = { name: o.name, before: o.before, after: o.after };
    } else {
      try {
        before = readInput(io, args.against);
      } catch {
        return ioError(io, `cannot read ${args.against}`, args.json);
      }
    }
    const beforeWorld = hasAgainst ? makeNodeWorld(baseDirOf(io, args.against)) : world;
    for (const side of [before, after]) {
      const parseErrors = parse(side).diagnostics.filter((d) => d.severity === "error");
      if (parseErrors.length === 0) continue;
      if (args.json) emitJson(io, { ok: false, diagnostics: parseErrors.map((d) => diagnosticToJson(side, d)) });
      else emitDiagnosticsHuman(io, side, parseErrors, args.quiet);
      return EXIT.USER;
    }
    const report2 = impact(before, after, { world, beforeWorld, ...lock ? { lock } : {} });
    const { ok, ...rest } = report2;
    if (args.json) emitJson(io, { ok, ...set ? { set } : {}, ...rest });
    else if (!args.quiet) {
      const head = set ? `${set.name}: ${set.before} \u2192 ${set.after}` : `${args.against} \u2192 ${input}`;
      const where = (s, text, file) => {
        if (!s) return "(none)";
        if (s.file !== void 0) return `${s.file} [${s.span[0]}, ${s.span[1]})`;
        const { line: line3, col } = offsetToLineCol(text, s.span[0]);
        return `${file}:${line3}:${col}`;
      };
      const beforeFile = hasAgainst ? args.against : input;
      const afterFile = set ? `${input} (with --set)` : input;
      const spans = (report2.lock?.violations ?? []).map(
        (v) => `  ${v.id}: ${where(v.before, before, beforeFile)} \u2192 ${where(v.after, after, afterFile)}`
      );
      const lines = [head, ...report2.summary];
      if (spans.length > 0) lines.push("Locked elements that changed, before \u2192 after:", ...spans);
      io.stdout.write(`${lines.join("\n")}
`);
    }
    return report2.lock && !report2.lock.ok ? EXIT.USER : EXIT.OK;
  });
}

// src/cli/commands-author.ts
import { resolve as resolvePath6 } from "path";

// src/while-fix.ts
function referencesName(node, name) {
  if (node === null || typeof node !== "object") return false;
  if (Array.isArray(node)) return node.some((n) => referencesName(n, name));
  const obj = node;
  if (obj.t === "ref" && obj.name === name) return true;
  for (const k in obj) {
    if (Object.hasOwn(obj, k) && referencesName(obj[k], name)) return true;
  }
  return false;
}
function collectAssigns(node, out) {
  if (node === null || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const n of node) collectAssigns(n, out);
    return;
  }
  const obj = node;
  if (obj.kind === "assign") out.push(obj);
  for (const k in obj) {
    if (Object.hasOwn(obj, k)) collectAssigns(obj[k], out);
  }
}
function isIncrementByOne(e, name) {
  return e.t === "bin" && e.op === "+" && e.l.t === "ref" && e.l.name === name && e.r.t === "num" && e.r.value === 1;
}
function canonicalShapeAt(body, i) {
  const w = body[i];
  if (w?.kind !== "while") return null;
  const cond = w.cond;
  if (cond.t !== "bin" || cond.op !== "<" || cond.l.t !== "ref" || !cond.span) return null;
  const name = cond.l.name;
  const b = cond.r;
  const prev = body[i - 1];
  if (prev?.kind !== "let" || prev.name !== name) return null;
  if (prev.value.t === "fnlit") return null;
  const a = prev.value;
  const wbody = w.body;
  if (wbody.length < 2) return null;
  const last = wbody[wbody.length - 1];
  if (last?.kind !== "assign" || last.name !== name) return null;
  if (!isIncrementByOne(last.value, name)) return null;
  const assigns = [];
  collectAssigns(wbody, assigns);
  if (assigns.some((asn) => asn !== last)) return null;
  if (referencesName(b, name)) return null;
  for (let j = i + 1; j < body.length; j++) {
    if (referencesName(body[j], name)) return null;
  }
  try {
    exprToSource(a);
    exprToSource(b);
  } catch {
    return null;
  }
  return { letStmt: prev, whileStmt: w, cond, name, a, b };
}
function collectSites(body, insideComponent, out) {
  for (let i = 0; i < body.length; i++) {
    const stmt = body[i];
    if (stmt.kind === "while") {
      out.push({ body, index: i, whileStmt: stmt, insideComponent });
      collectSites(stmt.body, insideComponent, out);
    } else if (stmt.kind === "if") {
      collectSites(stmt.then, insideComponent, out);
      if (stmt.else) collectSites(stmt.else, insideComponent, out);
    } else if (stmt.kind === "for" || stmt.kind === "zone" || stmt.kind === "level") {
      collectSites(stmt.body, insideComponent, out);
    }
  }
}
function collectWhileSites(plan) {
  const out = [];
  collectSites(plan.body, false, out);
  for (const def of plan.components.values()) collectSites(def.body, true, out);
  return out;
}
function commentsIn(comments, from, to) {
  return comments.filter((c) => c.span.start >= from && c.span.start < to).sort((x, y) => x.span.start - y.span.start);
}
function lineEndOf(source, offset) {
  const nl = source.indexOf("\n", offset);
  return nl === -1 ? source.length : nl;
}
function buildCandidateEdit(shape, source, comments) {
  const { letStmt, whileStmt, cond, name, a, b } = shape;
  const braceIdx = source.indexOf("{", cond.span.end);
  if (braceIdx < 0) return null;
  const bodyStmts = whileStmt.body;
  const increment = bodyStmts[bodyStmts.length - 1];
  if (commentsIn(comments, increment.span.end, lineEndOf(source, increment.span.end)).length > 0) return null;
  const closeIdx = whileStmt.span.end - 1;
  if (!source.slice(increment.span.end, closeIdx).includes("\n")) return null;
  const braceLineEnd = lineEndOf(source, braceIdx + 1);
  const trailingBrace = commentsIn(comments, braceIdx + 1, braceLineEnd);
  const innerStart = trailingBrace.length > 0 ? trailingBrace[trailingBrace.length - 1].span.end : braceIdx + 1;
  const carried = [
    ...commentsIn(comments, letStmt.span.end, whileStmt.span.start),
    ...commentsIn(comments, cond.span.end, braceIdx),
    ...trailingBrace
  ].sort((x, y) => x.span.start - y.span.start);
  const eol = source.includes("\r\n") ? "\r\n" : "\n";
  const indent = baseIndentOf(source, letStmt.span.start);
  const carriedLines = carried.map((c) => `${eol}${indent}  ${c.text}`).join("");
  const inner = source.slice(innerStart, increment.span.start).replace(/[ \t]*$/, "");
  let closeLineStart = closeIdx;
  while (closeLineStart > 0 && source[closeLineStart - 1] !== "\n") closeLineStart--;
  const closeIndent = source.slice(closeLineStart, closeIdx);
  const header = `for ${name} in ${exprToSource(a)}..${exprToSource(b)} {`;
  const newText = `${header}${carriedLines}${inner}${closeIndent}}`;
  return { span: { start: letStmt.span.start, end: whileStmt.span.end }, newText };
}
function baseIndentOf(source, offset) {
  let start = offset;
  while (start > 0 && source[start - 1] !== "\n") start--;
  return /^[ \t]*/.exec(source.slice(start, offset))?.[0] ?? "";
}
function diagnosticKeys(ds) {
  return ds.map((d) => `${d.code ?? ""}\0${d.message}`).sort();
}
function keysMinusOne(ds, code, span) {
  let removed = false;
  const keys = [];
  for (const d of ds) {
    if (!removed && d.code === code && d.span && d.span.start === span.start && d.span.end === span.end) {
      removed = true;
      continue;
    }
    keys.push(`${d.code ?? ""}\0${d.message}`);
  }
  return keys.sort();
}
function proveWhileFixes(source, opts = {}, precomputed) {
  const original = precomputed?.compile ?? compile(source, { ...opts, noCache: true });
  if (!original.ast || original.diagnostics.some((d) => d.severity === "error")) return [];
  const whileDiags = original.diagnostics.filter(
    (d) => d.code === "W_WHILE_DEPRECATED" && d.file === void 0 && d.span
  );
  if (whileDiags.length === 0) return [];
  const analysis = resolvePlan(source, opts);
  const irs = analysis.levels.length > 0 ? analysis.levels.map((l) => l.ir) : analysis.ir ? [analysis.ir] : [];
  const executed = /* @__PURE__ */ new Set();
  for (const ir of irs) for (const k of ir._executedWhileSpans ?? []) executed.add(k);
  const plan = original.ast;
  const comments = plan.comments ?? [];
  const sites = collectWhileSites(plan);
  const origPages = original.pages ? original.pages.map((p) => p.svg) : [original.svg];
  const origDesc = describe(source, opts);
  const origLint = precomputed?.lint ?? lint(source, opts);
  const out = [];
  for (const d of whileDiags) {
    const site = sites.find((s) => s.whileStmt.span.start === d.span.start && s.whileStmt.span.end === d.span.end);
    if (!site) continue;
    if (!executed.has(whileSpanKey(site.whileStmt, void 0))) continue;
    const shape = canonicalShapeAt(site.body, site.index);
    if (!shape) continue;
    const edit = buildCandidateEdit(shape, source, comments);
    if (!edit) continue;
    const candidateSource = source.slice(0, edit.span.start) + edit.newText + source.slice(edit.span.end);
    const twin = compile(candidateSource, { ...opts, noCache: true });
    if (twin.diagnostics.some((x) => x.severity === "error")) continue;
    const twinPages = twin.pages ? twin.pages.map((p) => p.svg) : [twin.svg];
    if (twinPages.length !== origPages.length || twinPages.some((s, i) => s !== origPages[i])) continue;
    const twinDesc = describe(candidateSource, opts);
    const origDescKeys = keysMinusOne(origDesc.diagnostics, "W_WHILE_DEPRECATED", d.span);
    const twinDescKeys = diagnosticKeys(twinDesc.diagnostics);
    if (JSON.stringify(origDescKeys) !== JSON.stringify(twinDescKeys)) continue;
    const stripDesc = (s) => ({ ...s, diagnostics: void 0 });
    if (JSON.stringify(stripDesc(origDesc)) !== JSON.stringify(stripDesc(twinDesc))) continue;
    const twinLintKeys = diagnosticKeys(lint(candidateSource, opts));
    if (JSON.stringify(diagnosticKeys(origLint)) !== JSON.stringify(twinLintKeys)) continue;
    out.push({
      span: { start: d.span.start, end: d.span.end },
      fix: {
        title: `rewrite the counted \`while\` loop over "${shape.name}" as \`for\``,
        applicability: site.insideComponent ? "maybe-incorrect" : "machine-applicable",
        fixId: "while-to-for",
        edits: [edit]
      }
    });
  }
  return out;
}

// src/cli/source-hash.ts
import { createHash } from "crypto";
import { readFileSync as readFileSync3 } from "fs";
import { resolve as resolvePath5 } from "path";
function sha256Hex(data) {
  return createHash("sha256").update(data).digest("hex");
}
var writeGuardSeam = {};
var HEX64 = /^[0-9a-f]{64}$/i;
var short = (hash) => `${hash.slice(0, 12)}\u2026`;
function staleSource(io, args, input, expected, actual, read, when) {
  const name = input === "-" ? "stdin" : input;
  const message = when === "read" ? `${name} is not the revision --expected-hash names: expected sha256 ${short(expected)}, the bytes read hash to ${short(actual)}; nothing was computed or written` : `${name} changed while the command ran: expected sha256 ${short(expected)}, the file now hashes to ${short(actual)}; nothing was written`;
  const d = { severity: "error", code: "E_STALE_SOURCE", message };
  if (args.json)
    emitJson(io, {
      ok: false,
      code: "E_STALE_SOURCE",
      error: message,
      expected_hash: expected,
      actual_hash: actual,
      source_hash: read,
      diagnostics: [diagnosticToJson("", d)]
    });
  else emitDiagnosticsHuman(io, "", [d], args.quiet);
  return EXIT.STALE;
}
function readGuarded(io, args, command, input) {
  let expected;
  if (args.expectedHash !== void 0 || Object.hasOwn(args, "expectedHash")) {
    if (input === "-")
      return {
        code: usageErrorFor(
          io,
          command,
          "--expected-hash guards a file read and rewritten by path, and stdin (`-`) is not one \u2014 pass the file's path instead"
        )
      };
    const raw = args.expectedHash ?? "";
    if (!HEX64.test(raw))
      return {
        code: usageErrorFor(
          io,
          command,
          `--expected-hash takes the SHA-256 of the input file's bytes as 64 hex digits (the \`source_hash\` a --json run reports), got "${raw}"`
        )
      };
    expected = raw.toLowerCase();
  }
  let bytes;
  try {
    bytes = input === "-" ? io.readStdin() : readFileSync3(resolvePath5(input));
  } catch {
    return { code: ioError(io, `cannot read ${input}`, args.json) };
  }
  const hash = sha256Hex(bytes);
  if (expected !== void 0 && expected !== hash)
    return { code: staleSource(io, args, input, expected, hash, hash, "read") };
  const recheck = () => {
    if (expected === void 0 || input === "-") return void 0;
    const path = resolvePath5(input);
    writeGuardSeam.beforeRecheck?.(path);
    let now;
    try {
      now = sha256Hex(readFileSync3(path));
    } catch {
      return ioError(io, `cannot re-read ${input} before writing; nothing was written`, args.json);
    }
    return now === expected ? void 0 : staleSource(io, args, input, expected, now, hash, "write");
  };
  return { source: bytes.toString("utf8"), hash, recheck };
}
function withGuardedSource(io, args, command, run) {
  const input = args._[0];
  if (!input) return usageError(io, "missing input file (use a path or `-` for stdin)");
  const read = readGuarded(io, args, command, input);
  return "code" in read ? read.code : run(read, input);
}

// src/cli/commands-author.ts
function cmdAst(args, io) {
  return withSource(io, args, (source) => {
    const { plan, diagnostics } = parse(source);
    const ast = plan ? astToJson(plan) : void 0;
    const errored = hasErrors(diagnostics);
    if (args.json) {
      const o = { ok: !errored };
      if (ast !== void 0) o.ast = ast;
      o.diagnostics = diagnostics.map((d) => diagnosticToJson(source, d));
      emitJson(io, o);
    } else {
      if (diagnostics.length) emitDiagnosticsHuman(io, source, diagnostics, args.quiet);
      if (ast !== void 0) io.stdout.write(JSON.stringify(ast, null, 2) + "\n");
    }
    return errored ? EXIT.USER : EXIT.OK;
  });
}
function cmdComplete(args, io) {
  if (args.at === void 0 || !Number.isFinite(args.at) || args.at < 0) {
    return usageError(io, "complete needs --at <byteOffset> (a non-negative integer)");
  }
  const offset = Math.trunc(args.at);
  return withSource(io, args, (source) => {
    const items = completion(source, offset);
    if (args.json) {
      emitJson(io, { ok: true, items });
    } else if (!args.quiet) {
      for (const it of items) {
        io.stdout.write(`${it.label}	${it.kind}${it.detail ? `	${it.detail}` : ""}
`);
      }
    }
    return EXIT.OK;
  });
}
function cmdFmt(args, io) {
  return withGuardedSource(io, args, "fmt", (read, input) => {
    const { source } = read;
    const { formatted, parsed, diagnostics } = formatChecked(source);
    const changed = formatted !== source;
    const refusal = parsed ? {} : { diagnostics: diagnostics.map((d) => diagnosticToJson(source, d)) };
    const note = () => {
      if (parsed || args.quiet) return;
      const n = diagnostics.filter((d) => d.severity === "error").length;
      io.stderr.write(
        `\u2717 ${input === "-" ? "stdin" : input} not formatted: ${n} parse error${n === 1 ? "" : "s"}, the source is unchanged (\`archlang validate\` lists them)
`
      );
    };
    if (args.write && input !== "-") {
      if (changed) {
        const w = writeBack({ io, args, read, target: resolvePath6(input), bytes: formatted });
        if ("code" in w) return w.code;
      }
      if (args.json)
        emitJson(io, {
          ok: parsed,
          parsed,
          changed,
          output: resolvePath6(input),
          source_hash: read.hash,
          ...changed ? { written_hash: sha256Hex(formatted) } : {},
          ...refusal
        });
      else if (!parsed) note();
      else if (!args.quiet) io.stdout.write(`\u2713 ${input} formatted${changed ? "" : " (no changes)"}
`);
    } else if (args.json) {
      emitJson(io, {
        ok: parsed,
        parsed,
        changed,
        formatted,
        source_hash: read.hash,
        output_hash: sha256Hex(formatted),
        ...refusal
      });
    } else {
      io.stdout.write(formatted);
      note();
    }
    return parsed ? EXIT.OK : EXIT.USER;
  });
}
function cmdRepair(args, io) {
  return withGuardedSource(io, args, "repair", (read, input) => {
    const { source } = read;
    const r = repair(source);
    if (args.json) {
      emitJson(io, {
        ok: true,
        changed: r.changed,
        changes: r.changes,
        unresolved: r.unresolved,
        source: r.source,
        source_hash: read.hash,
        output_hash: sha256Hex(r.source)
      });
      return EXIT.OK;
    }
    const target = args.o;
    if (target && target !== "-") {
      const w = writeBack({ io, args, read, target, bytes: r.source });
      if ("code" in w) return w.code;
      if (!args.quiet)
        io.stderr.write(`\u2713 ${input} \u2192 ${target} (${r.changes.length} change${r.changes.length === 1 ? "" : "s"})
`);
    } else {
      io.stdout.write(r.source);
    }
    if (!args.quiet) {
      for (const c of r.changes) {
        const clause = c.via && c.via !== "at" && c.via !== "rotate" ? ` [${c.via}]` : "";
        const what = c.kind === "rotated" ? `rotated ${c.id} ${c.fromRotate ?? 0}\xB0 \u2192 ${c.toRotate ?? 0}\xB0` : `moved ${c.id}${clause} (${c.from.x},${c.from.y}) \u2192 (${c.to.x},${c.to.y})`;
        io.stderr.write(`  ${what} \u2014 ${c.reason}
`);
      }
      for (const u of r.unresolved) io.stderr.write(`  \u26A0 ${u.id}: ${u.reason}
`);
      if (!r.changed)
        io.stderr.write(
          r.unresolved.length > 0 ? `  (no changes \u2014 ${r.unresolved.length} problem${r.unresolved.length === 1 ? "" : "s"} repair declined to guess at; see above)
` : "  (no changes \u2014 nothing to repair)\n"
        );
    }
    return EXIT.OK;
  });
}
async function cmdFix(args, io) {
  const input = args._[0];
  if (!input) return usageError(io, "fix needs an input file (use a path or `-` for stdin)");
  const read = readGuarded(io, args, "fix", input);
  if ("code" in read) return read.code;
  const { source } = read;
  const world = makeNodeWorld(baseDirOf(io, input));
  const maxApplicability = args.unsafe ? "maybe-incorrect" : "machine-applicable";
  const MAX_PASSES = 4;
  const diagsOf = (src) => {
    const compiled = compile(src, { noCache: true, world });
    const linted = lint(src, { world });
    const ds = [...compiled.diagnostics, ...linted];
    if (!ds.some((d) => d.code === "W_WHILE_DEPRECATED" && d.file === void 0)) return ds;
    const proven = proveWhileFixes(src, { world }, { compile: compiled, lint: linted });
    if (proven.length === 0) return ds;
    return ds.map((d) => {
      if (d.code !== "W_WHILE_DEPRECATED" || !d.span) return d;
      const p = proven.find((x) => x.span.start === d.span.start && x.span.end === d.span.end);
      return p ? { ...d, fixes: [p.fix] } : d;
    });
  };
  const compiledDiagsOf = (src) => compile(src, { noCache: true, world }).diagnostics;
  const brokenKeeps = (ds) => ds.filter((d) => d.code === "W_KEEP_VIOLATED").length;
  const applied = [];
  const skipped = [];
  const changeLog = [];
  let current = source;
  let passes = 0;
  let stopReason;
  for (let pass = 0; pass < MAX_PASSES; pass++) {
    const diagnostics = diagsOf(current);
    const fixes = [];
    const codeOf = /* @__PURE__ */ new Map();
    for (const d of diagnostics) {
      const [chosen] = rankFixes(d.fixes ?? []);
      if (!chosen) continue;
      fixes.push(chosen);
      codeOf.set(chosen, d.code);
    }
    if (fixes.length === 0) break;
    const report2 = applyFixes(current, fixes, { maxApplicability });
    for (const s of report2.skipped) skipped.push({ code: codeOf.get(s.suggestion), reason: s.reason });
    if (report2.applied.length === 0) break;
    const errBefore = diagnostics.filter((d) => d.severity === "error").length;
    const after = compiledDiagsOf(report2.output);
    const errAfter = after.filter((d) => d.severity === "error").length;
    if (errAfter > errBefore && !args.force) {
      stopReason = `pass ${pass + 1} would raise the error count ${errBefore} \u2192 ${errAfter}; rolled back (use --force to keep it)`;
      break;
    }
    const keepsBefore = brokenKeeps(diagnostics);
    const keepsAfter = brokenKeeps(after);
    if (keepsAfter > keepsBefore && !args.force) {
      stopReason = `pass ${pass + 1} would break a hard keep (W_KEEP_VIOLATED ${keepsBefore} \u2192 ${keepsAfter}); rolled back (use --force to keep it)`;
      break;
    }
    current = report2.output;
    passes++;
    for (const f of report2.applied) {
      applied.push({ code: codeOf.get(f), title: f.title, applicability: f.applicability });
      changeLog.push(`applied ${codeOf.get(f) ? `[${codeOf.get(f)}] ` : ""}${f.title}`);
    }
  }
  const finalDiags = diagsOf(current);
  const unresolved = [
    ...new Set(
      finalDiags.filter((d) => d.severity === "error" || d.fixes?.length).flatMap((d) => d.code ? [d.code] : [])
    )
  ];
  const ok = finalDiags.every((d) => d.severity !== "error");
  const target = args.o ?? (input === "-" ? "-" : input);
  const changed = current !== source;
  const wrote = changed && !args.dryRun;
  const diff = changed ? unifiedDiff(source, current, `a/${input === "-" ? "stdin" : input}`, `b/${target === "-" ? "stdout" : target}`) : "";
  let backup;
  if (wrote && target !== "-") {
    const w = writeBack({ io, args, read, target, bytes: current, backup: args.backup });
    if ("code" in w) return w.code;
    backup = w.backup;
  }
  if (args.json) {
    const out = { ok, passes, applied, skipped, unresolved, wrote, target };
    if (backup) out.backup = backup;
    if (diff) out.diff = diff;
    out.source_hash = read.hash;
    if (wrote && target !== "-") out.written_hash = sha256Hex(current);
    out.output_hash = sha256Hex(current);
    emitJson(io, out);
  } else {
    if (target === "-" && !args.dryRun) io.stdout.write(current);
    if (!args.quiet) {
      if (diff) io.stderr.write(diff);
      for (const c of changeLog) io.stderr.write(`  ${c}
`);
      for (const s of skipped) io.stderr.write(`  skipped${s.code ? ` [${s.code}]` : ""}: ${s.reason}
`);
      if (stopReason) io.stderr.write(`  \u26A0 ${stopReason}
`);
      if (backup) io.stderr.write(`  backup: ${backup}
`);
      if (applied.length === 0) io.stderr.write("  (no fixes applied)\n");
      else if (args.dryRun) io.stderr.write("  (dry run \u2014 nothing written)\n");
      else if (wrote && target !== "-")
        io.stderr.write(
          `\u2713 ${input} \u2192 ${target} (${applied.length} fix${applied.length === 1 ? "" : "es"}, ${passes} pass${passes === 1 ? "" : "es"})
`
        );
      if (unresolved.length) io.stderr.write(`  unresolved: ${unresolved.join(", ")}
`);
    }
  }
  return ok ? EXIT.OK : EXIT.USER;
}
function cmdFinish(args, io) {
  const input = args._[0];
  if (!input) return usageError(io, "finish needs an input file (use a path or `-` for stdin)");
  let only;
  if (args.only !== void 0) {
    const stage = FINISH_STAGES.find((s) => s === args.only);
    if (!stage) {
      const hint = closest(String(args.only), [...FINISH_STAGES]);
      return usageErrorFor(
        io,
        "finish",
        `unknown stage "${args.only}" for --only \u2014 expected one of: ${FINISH_STAGES.join(", ")}` + (hint ? ` (did you mean "${hint}"?)` : "")
      );
    }
    if (!FINISH_STAGES_AVAILABLE.includes(stage))
      return usageErrorFor(
        io,
        "finish",
        `--only ${stage} is not available yet \u2014 this version implements: ${FINISH_STAGES_AVAILABLE.join(", ")}`
      );
    only = stage;
  }
  const read = readGuarded(io, args, "finish", input);
  if ("code" in read) return read.code;
  const { source } = read;
  const world = makeNodeWorld(baseDirOf(io, input));
  const errors = compile(source, { noCache: true, world }).diagnostics.filter((d) => d.severity === "error");
  const ok = errors.length === 0;
  const r = finish(source, { world, ...only ? { only } : {}, ...args.reissue ? { reissue: true } : {} });
  const target = args.o ?? (input === "-" ? "-" : input);
  const wrote = r.changed && !args.dryRun;
  const diff = r.changed ? unifiedDiff(source, r.source, `a/${input === "-" ? "stdin" : input}`, `b/${target === "-" ? "stdout" : target}`) : "";
  let backup;
  if (wrote && target !== "-") {
    const w = writeBack({ io, args, read, target, bytes: r.source, backup: args.backup });
    if ("code" in w) return w.code;
    backup = w.backup;
  }
  if (args.json) {
    const out = {
      ok,
      changed: r.changed,
      changes: r.changes,
      unresolved: r.unresolved,
      wrote,
      target
    };
    if (!ok) out.diagnostics = errors.map((d) => diagnosticToJson(source, d));
    if (backup) out.backup = backup;
    if (diff) out.diff = diff;
    out.source = r.source;
    out.source_hash = read.hash;
    if (wrote && target !== "-") out.written_hash = sha256Hex(r.source);
    out.output_hash = sha256Hex(r.source);
    emitJson(io, out);
  } else {
    if (!ok) emitDiagnosticsHuman(io, source, errors, args.quiet);
    if (target === "-" && !args.dryRun) io.stdout.write(r.source);
    if (!args.quiet) {
      if (diff) io.stderr.write(diff);
      for (const c of r.changes)
        io.stderr.write(`  ${c.kind} ${c.from ? `${c.from} \u2192 ` : ""}${c.text} \u2014 ${c.reason}
`);
      for (const u of r.unresolved) io.stderr.write(`  \u26A0 ${u.statement ? `${u.statement}: ` : ""}${u.reason}
`);
      if (backup) io.stderr.write(`  backup: ${backup}
`);
      if (!r.changed) io.stderr.write("  (no changes)\n");
      else if (args.dryRun) io.stderr.write("  (dry run \u2014 nothing written)\n");
      else if (target !== "-")
        io.stderr.write(`\u2713 ${input} \u2192 ${target} (${r.changes.length} statement${r.changes.length === 1 ? "" : "s"})
`);
    }
  }
  return ok ? EXIT.OK : EXIT.USER;
}
function compiledPages(source, world) {
  const r = compile(source, { noCache: true, world });
  if (r.errors.length > 0) return null;
  return r.pages ? r.pages.map((p) => p.svg) : [r.svg];
}
function cmdReroll(args, io) {
  return withGuardedSource(io, args, "reroll", (read, input) => {
    const { source } = read;
    const world = makeNodeWorld(baseDirOf(io, input));
    const suggestions = reroll(source, { world });
    if (args.write && input !== "-") {
      const fixes = suggestions.map((s) => ({
        title: `re-roll ${s.count} statements into a \`for ${s.loopVar}\` loop`,
        applicability: "machine-applicable",
        edits: [{ span: s.span, newText: s.replacement }]
      }));
      const report2 = applyFixes(source, fixes, { maxApplicability: "machine-applicable" });
      const changed = report2.output !== source;
      const beforePages = changed ? compiledPages(source, world) : null;
      const afterPages = changed ? compiledPages(report2.output, world) : null;
      const verified = !changed || beforePages !== null && afterPages !== null && beforePages.length === afterPages.length && beforePages.every((svg, i) => svg === afterPages[i]);
      if (changed && verified) {
        const w = writeBack({ io, args, read, target: resolvePath6(input), bytes: report2.output });
        if ("code" in w) return w.code;
      }
      const wrote = changed && verified;
      if (args.json) {
        emitJson(io, {
          ok: verified,
          wrote,
          target: resolvePath6(input),
          applied: verified ? report2.applied.length : 0,
          skipped: report2.skipped.length,
          source_hash: read.hash,
          ...wrote ? { written_hash: sha256Hex(report2.output) } : {}
        });
      } else if (!args.quiet) {
        if (!verified) io.stderr.write("  \u26A0 combined result failed re-verification \u2014 nothing written\n");
        else if (!wrote) io.stdout.write(`${input}: no reroll suggestions
`);
        else
          io.stdout.write(
            `\u2713 ${input} rerolled (${report2.applied.length} loop${report2.applied.length === 1 ? "" : "s"})
`
          );
      }
      return verified ? EXIT.OK : EXIT.INTERNAL;
    }
    if (args.json) {
      emitJson(io, { ok: true, suggestions, source_hash: read.hash });
    } else if (!args.quiet) {
      if (suggestions.length === 0) io.stdout.write("no reroll suggestions\n");
      for (const s of suggestions) {
        io.stdout.write(
          `[${s.span.start},${s.span.end}) ${s.count} statements \u2192 for ${s.loopVar} (tokens ${s.tokensBefore} \u2192 ${s.tokensAfter})
${s.replacement}

`
        );
      }
    }
    return EXIT.OK;
  });
}
function cmdSuggest(args, io) {
  return withSource(io, args, (source, input) => {
    const suggestions = suggestTopology(source, { world: makeNodeWorld(baseDirOf(io, input)) });
    if (args.json) {
      emitJson(io, { ok: true, suggestions });
      return EXIT.OK;
    }
    if (suggestions.length === 0) {
      if (!args.quiet) io.stdout.write("no topology suggestions\n");
      return EXIT.OK;
    }
    const lines = [];
    for (const s of suggestions) {
      lines.push(`${s.code}: ${s.problem}${s.level !== void 0 ? ` (level ${s.level})` : ""}`);
      for (const c of s.candidates) lines.push(`  ${c.insertText}
    \u2192 ${c.rationale}`);
    }
    io.stdout.write(lines.join("\n") + "\n");
    return EXIT.OK;
  });
}

// src/cli/commands-meta.ts
import { readFileSync as readFileSync4, existsSync as existsSync3 } from "fs";
import { resolve as resolvePath7 } from "path";

// src/cli/context-starter.ts
var STARTER_ERRORS = [
  {
    code: "E_DUP_CLAUSE",
    fix: "clauses come in any order, but each once:",
    bad: 'room id=den below bath size 2000x1500 label "Den" label "Study" uses office',
    good: 'room id=den below bath size 2000x1500 label "Den" uses office'
  },
  {
    code: "E_FURN_SIZE",
    fix: "a piece with no catalogued footprint needs a `size`:",
    bad: "furniture desk in bath anchor top",
    good: "furniture desk in bath anchor top size 1200x600"
  },
  {
    code: "E_OPENING_DATUM",
    fix: "say where `at` counts from (`from start|end`, or `at center`):",
    bad: "door on hall.bottom at 750 width 900",
    good: "door on hall.bottom at 750 from start width 900"
  },
  {
    code: "E_OPENING_NIB",
    fix: "too near a wall; `next.hint` names a legal position:",
    bad: "door between hall and bath at 100 from start width 800",
    good: "door between hall and bath at 1000 from start width 800"
  },
  {
    code: "E_FURN_AGAINST",
    fix: "`offset` stays on the edge:",
    bad: "furniture wc against bath.right offset 9000",
    good: "furniture wc against bath.right offset 1200"
  }
];
var STARTER_SIZED = ["wc", "bed", "bookshelf"];
var STARTER_UNSIZED = ["sofa", "desk", "table", "chair", "armchair"];
var STARTER_AGAINST = `furniture ${STARTER_SIZED[2]} against living.top`;
var STARTER_SHEET = ["paper A3", "dims auto all", 'title { project "House" }'];
function leadExampleFromSpec(spec) {
  const m = /```arch\r?\n([\s\S]*?)\r?\n```/.exec(spec);
  return m ? m[1].replace(/\r\n/g, "\n") : null;
}
function line(example, prefix) {
  const hits = example.split("\n").map((l) => l.trim()).filter((l) => l.startsWith(prefix));
  if (hits.length !== 1) throw new Error(`the lead example has ${hits.length} lines starting "${prefix}", expected 1`);
  return hits[0];
}
var STARTER_PICKS = {
  plan: 'plan "',
  room: "room id=living",
  relRoom: "room id=hall",
  walls: "walls from rooms",
  doorOn: "door on ",
  doorBetween: "door between ",
  window: "window on living",
  furniture: "furniture bed in "
};
function withLabel(roomLine, label) {
  return roomLine.replace(" uses ", ` label "${label}" uses `);
}
function changedFragments(bad, good) {
  const a = bad.split(" ");
  const b = good.split(" ");
  let p = 0;
  while (p < a.length && p < b.length && a[p] === b[p]) p++;
  let s = 0;
  while (s < a.length - p && s < b.length - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
  const from = Math.max(0, p - 2);
  const after = Math.min(s, 1);
  return [a.slice(from, a.length - s + after).join(" "), b.slice(from, b.length - s + after).join(" ")];
}
function renderStarter(lead, sectionNames) {
  const pick = (k) => line(lead, STARTER_PICKS[k]);
  const errors = STARTER_ERRORS.map((e) => {
    const [bad, good] = changedFragments(e.bad, e.good);
    return `- \`${e.code}\`: ${e.fix}
  \`${bad}\` -> \`${good}\``;
  }).join("\n");
  const cli = CLI_NAME;
  return `# ArchLang starter
Write the rooms, let \`walls from rooms\` derive every wall, host each door and window by the rooms it
joins. Units are mm; the origin is top-left and +y points down. This plan lints clean:

\`\`\`arch
${lead}
\`\`\`

## The statements a plan needs (edit numbers and ids; clauses after the placement: any order)
- plan: \`${pick("plan")}\` opens the block; \`units mm\` comes first.
- room: \`${withLabel(pick("room"), "Living")}\`
  Beside it (\`${REL_DIRS.join("|")}\`):
  \`${pick("relRoom")}\`
- walls: \`${pick("walls")}\`
  derives every wall; \`open between\` leaves one shared edge open.
- door: \`${pick("doorBetween")}\`
  \`at <mm> from start|end\` counts to the door's CENTRE (or \`at center\`). On an outside edge:
  \`${pick("doorOn")}\`
- window: \`${pick("window")}\`
- furniture: \`${pick("furniture")}\`
  A piece with a catalogued footprint may omit \`size\` under any placement, as in
  \`${STARTER_AGAINST}\` (${STARTER_SIZED.join(", ")}, ...); never
  ${STARTER_UNSIZED.join(", ")}.
- sheet: ${STARTER_SHEET.map((s) => `\`${s}\``).join(", ")}; \`${cli} finish\` adds the rest.

## The loop
1. \`${cli} compile plan.arch -o plan.svg --json\`
2. \`${cli} validate plan.arch --json\`: fix \`next\` first; \`next.hint\` says how, when it can.
3. \`${cli} lint plan.arch --json\`: read \`summary\` (first key), then each \`diagnostics[].fix\`.
4. Repeat until \`ok\` is true. Exit 2 is your source: fix it, do not retry.
   \`score --taste\` is a reviewer's tool, not part of this loop.

## The errors you will meet first
${errors}

## More
\`${cli} explain <CODE>\` \xB7 \`${cli} spec\` (the whole language) \xB7 \`${cli} context\` (all, about
${CONTEXT_BUNDLE_KB.total} KB; \`--section ${sectionNames.join("|")}\` for one part).
`;
}

// src/cli/commands-meta.ts
function cmdManifest(args, io) {
  const m = buildManifest(VERSION);
  if (args.json) {
    emitJson(io, m);
  } else {
    const lines = [
      `${CLI_NAME} ${m.version} \u2014 ${m.commands.length} commands`,
      ...m.commands.map((c) => `  ${c.name}${c.aliases ? ` (${c.aliases.join(", ")})` : ""} \u2014 ${c.summary}`),
      `formats: ${m.formats.map((f) => f.id).join(", ")}`,
      `lint profiles: ${m.lint.profiles.join(", ")}`,
      `error codes: ${m.errorCodes.length}  \xB7  elements: ${m.elements.join(", ")}`
    ];
    io.stdout.write(lines.join("\n") + "\n");
  }
  return EXIT.OK;
}
var STARTER = `plan "New Plan" {
  units mm
  grid 50
  scale 1:50
  north up

  wall exterior thickness 200 { (0,0) (5000,0) (5000,4000) (0,4000) close }

  room id=r_main at (0,0) size 5000x4000 label "Room"

  door   at (2500,4000) width 900  wall exterior hinge left swing in
  window at (2500,0)    width 1500 wall exterior
}
`;
function cmdNew(args, io) {
  if (args.o && args.o !== "-") {
    const target = resolvePath7(args.o);
    if (existsSync3(target) && !args.force) {
      return ioError(io, `${args.o} already exists (use --force to overwrite)`, args.json);
    }
    try {
      writeOutput(target, STARTER);
    } catch (e) {
      return ioError(io, e.message, args.json);
    }
    if (args.json) emitJson(io, { ok: true, output: target });
    else if (!args.quiet) io.stdout.write(`\u2713 wrote starter plan to ${args.o}
`);
    return EXIT.OK;
  }
  if (args.json) emitJson(io, { ok: true, template: STARTER });
  else io.stdout.write(STARTER);
  return EXIT.OK;
}
function readSpec() {
  for (const rel of ["../spec.llm.md", "../../spec.llm.md"]) {
    const p = resolvePath7(HERE, rel);
    if (existsSync3(p)) return readFileSync4(p, "utf8");
  }
  return null;
}
function cmdSpec(args, io) {
  const spec = readSpec();
  if (spec === null) return ioError(io, "spec.llm.md not found", args.json);
  if (args.json) emitJson(io, { ok: true, spec });
  else io.stdout.write(spec.endsWith("\n") ? spec : spec + "\n");
  return EXIT.OK;
}
function readContext() {
  for (const rel of ["../llms-full.txt", "../../llms-full.txt"]) {
    const p = resolvePath7(HERE, rel);
    if (existsSync3(p)) return readFileSync4(p, "utf8");
  }
  return null;
}
var SECTION_SEPARATOR = "\n\n---\n\n";
var SECTIONS = {
  spec: "## 1. Language spec",
  workflow: "## 2. Agent workflow",
  cli: "## 3. CLI reference",
  errors: "## 4. Diagnostic catalog"
};
var SECTION_NAMES = Object.keys(SECTIONS);
var SECTION_CHUNKS = SECTION_NAMES.length + 1;
function splitContext(text) {
  const chunks = text.replace(/\r\n/g, "\n").split(SECTION_SEPARATOR);
  if (chunks.length !== SECTION_CHUNKS) return null;
  const out = {};
  for (const [i, name] of SECTION_NAMES.entries()) {
    const chunk = chunks[i + 1];
    if (!chunk.startsWith(SECTIONS[name])) return null;
    out[name] = chunk;
  }
  return out;
}
function cmdContextStarter(io, args) {
  if (args.section !== void 0) {
    return usageError(
      io,
      "--level starter is one screen; --section picks a part of the full bundle \u2014 drop one of the two"
    );
  }
  const spec = readSpec();
  if (spec === null) return ioError(io, "spec.llm.md not found", args.json);
  const lead = leadExampleFromSpec(spec);
  if (lead === null) return ioError(io, "spec.llm.md has no ```arch example to build the starter from", args.json);
  let starter;
  try {
    starter = renderStarter(lead, SECTION_NAMES);
  } catch (e) {
    return ioError(io, `cannot build the starter from spec.llm.md: ${e.message}`, args.json);
  }
  if (args.json) emitJson(io, { ok: true, level: "starter", context: starter });
  else io.stdout.write(starter);
  return EXIT.OK;
}
function cmdContext(args, io) {
  const level = args.contextLevel;
  if (level !== void 0) {
    if (level === "") return usageError(io, `--level needs a value: ${CONTEXT_LEVELS.join(" or ")}`);
    if (!CONTEXT_LEVELS.includes(level)) {
      const hint = closest(level, [...CONTEXT_LEVELS]);
      return usageError(
        io,
        `unknown level "${level}" \u2014 expected one of: ${CONTEXT_LEVELS.join(", ")}` + (hint === null ? "" : ` (did you mean "${hint}"?)`)
      );
    }
    if (level === "starter") return cmdContextStarter(io, args);
  }
  const context = readContext();
  if (context === null) return ioError(io, "llms-full.txt not found", args.json);
  const name = args.section;
  if (name === void 0) {
    if (args.json) emitJson(io, { ok: true, context });
    else io.stdout.write(context.endsWith("\n") ? context : context + "\n");
    return EXIT.OK;
  }
  if (!(name in SECTIONS)) {
    const hint = closest(name, SECTION_NAMES);
    return usageError(
      io,
      `unknown section "${name}" \u2014 expected one of: ${SECTION_NAMES.join(", ")}` + (hint === null ? "" : ` (did you mean "${hint}"?)`)
    );
  }
  const sections = splitContext(context);
  if (sections === null) {
    return ioError(
      io,
      "llms-full.txt does not have the expected section layout \u2014 regenerate it with `npm run gen:llms`",
      args.json
    );
  }
  const section = sections[name];
  if (args.json) emitJson(io, { ok: true, section: name, context: section });
  else io.stdout.write(section.endsWith("\n") ? section : section + "\n");
  return EXIT.OK;
}
function cmdExplain(args, io) {
  const code = args._[0];
  if (!code) return usageError(io, `missing error code (e.g. ${CLI_NAME} explain E_ROOM_SIZE)`);
  const upper = code.toUpperCase();
  const entry = ERROR_CATALOG[upper];
  if (!entry) {
    if (args.json) emitJson(io, { ok: false, code: upper });
    else io.stderr.write(`error: unknown error code "${code}"
`);
    return EXIT.USAGE;
  }
  if (args.json) emitJson(io, { ok: true, code: upper, entry });
  else io.stdout.write((explain(upper) ?? "") + "\n");
  return EXIT.OK;
}

// src/cli/commands-share.ts
var lf = (s) => s.replace(/\r\n?/g, "\n");
function cmdLink(args, io) {
  return withSource(io, args, (source, input) => {
    const libs = playgroundLibs();
    if (libs === null && !args.quiet)
      io.stderr.write(
        `warning: this install has no ${PLAYGROUND_LIB_DIR}/, so the link's imports are checked against nothing
`
      );
    const bundled = makeVirtualWorld(libs ?? {});
    const served = /* @__PURE__ */ new Set();
    const world = {
      read: (path) => {
        const text = bundled.read(path);
        if (text !== null) served.add(path);
        return text;
      }
    };
    const { diagnostics } = compile(source, { noCache: true, world });
    const result = linkResult(source, diagnostics);
    const name = input === "-" ? "stdin" : input;
    if (!result.ok && !args.quiet) {
      const first = diagnosticToJson(source, diagnostics.find((d) => d.severity === "error"));
      const where = first.line === void 0 ? "" : ` at ${first.line}:${first.col}`;
      const count = `${result.errors} error${result.errors === 1 ? "" : "s"}`;
      io.stderr.write(
        `warning: ${name} does not compile (${count}, first ${first.code ?? "uncoded"}${where}); the link opens it with the diagnostics
`
      );
    }
    if (served.size > 0 && !args.quiet) {
      const local = makeNodeWorld(baseDirOf(io, input));
      for (const path of [...served].sort()) {
        const own = local.read(path);
        if (own !== null && lf(own) !== lf(bundled.read(path)))
          io.stderr.write(
            `warning: ${name} imports "${path}", which the link opens with the playground's own copy, not this one
`
          );
      }
    }
    if (args.json) emitJson(io, result);
    else io.stdout.write(`${result.playground}
`);
    return EXIT.OK;
  });
}

// src/cli/commands-import.ts
import { basename as basename2 } from "path";
var FORMATS = ["openplan3d"];
function line2(d) {
  return `${d.severity}${d.code ? `[${d.code}]` : ""}: ${d.message}`;
}
function cmdImport(args, io) {
  if (args.from === void 0)
    return usageErrorFor(io, "import", `missing --from <${FORMATS.join("|")}> (the format of the input file)`);
  if (!FORMATS.includes(args.from))
    return usageErrorFor(io, "import", `unknown --from "${args.from}" (supported: ${FORMATS.join(", ")})`);
  if (args.format !== void 0 && args.format !== "web" && args.format !== "handoff")
    return usageErrorFor(io, "import", `unknown --format "${args.format}" (web or handoff)`);
  const input = args._[0];
  if (!input) return usageErrorFor(io, "import", "missing input file (use a path or `-` for stdin)");
  if (args.json && args.o === "-") return stdoutJsonConflict(io, "import");
  let text;
  try {
    text = readInput(io, input);
  } catch {
    return ioError(io, `cannot read ${input}`, args.json);
  }
  let parsed;
  let result;
  try {
    parsed = JSON.parse(text);
  } catch (e) {
    result = {
      ok: false,
      diagnostics: [{ severity: "error", code: "E_IMPORT_FORMAT", message: `Invalid JSON: ${e.message}.` }]
    };
  }
  if (result === void 0) {
    const name = input === "-" ? void 0 : basename2(input).replace(/\.json$/i, "");
    result = openPlan3dToArch(parsed, {
      ...args.format !== void 0 ? { format: args.format } : {},
      ...name !== void 0 ? { name } : {}
    });
  }
  const target = args.o;
  let written;
  if (result.source !== void 0 && target !== void 0 && target !== "-") {
    try {
      writeOutput(target, result.source);
      written = target;
    } catch (e) {
      return ioError(io, e.message, args.json);
    }
  }
  if (args.json) {
    const r = result.report;
    emitJson(io, {
      ok: result.ok,
      ...r ? {
        format: r.format,
        units: r.units,
        levels: r.levels,
        counts: r.counts,
        rooms: r.rooms,
        dropped: r.dropped,
        fields: r.fields,
        notes: r.notes,
        ids: r.ids
      } : {},
      ...written !== void 0 ? { output: written } : result.source !== void 0 ? { source: result.source } : {},
      diagnostics: result.diagnostics.map((d) => diagnosticToJson("", d))
    });
    return result.ok ? EXIT.OK : EXIT.USER;
  }
  if (result.source !== void 0 && written === void 0) io.stdout.write(result.source);
  if (!args.quiet) {
    for (const d of result.diagnostics) io.stderr.write(`${line2(d)}
`);
    const r = result.report;
    if (r && written !== void 0) {
      const mapped = Object.values(r.counts).reduce((s, c) => s + c.mapped, 0);
      const dropped = Object.values(r.counts).reduce((s, c) => s + c.dropped, 0);
      io.stderr.write(
        `\u2713 ${input} \u2192 ${written} (OpenPlan3D ${r.format}: ${mapped} imported, ${dropped} left out, ${r.rooms.detected} room${r.rooms.detected === 1 ? "" : "s"}; next: archlang lint ${written})
`
      );
    }
  }
  return result.ok ? EXIT.OK : EXIT.USER;
}

// src/cli/run.ts
var MANIFEST = buildManifest(VERSION);
async function runCli(argv, io) {
  let result;
  try {
    result = await dispatch(argv, io);
    return result;
  } finally {
    if (result !== RESIDENT) setImportRoot(void 0);
  }
}
async function dispatch(argv, io) {
  const [cmd, ...rest] = argv;
  if (!cmd) {
    io.stderr.write(`error: missing command

${renderTopHelp(MANIFEST)}`);
    return EXIT.USAGE;
  }
  if (cmd === "--version" || cmd === "-V") {
    io.stdout.write(`${VERSION}
`);
    return EXIT.OK;
  }
  if (cmd === "help" || cmd === "--help" || cmd === "-h") {
    const target = rest[0] ? findCommand(MANIFEST, rest[0]) : null;
    io.stdout.write(target ? renderCommandHelp(MANIFEST, target) : renderTopHelp(MANIFEST));
    return EXIT.OK;
  }
  const command = findCommand(MANIFEST, cmd);
  if (!command) {
    const hint = closest(cmd, [...MANIFEST_COMMAND_NAMES]);
    const mean = hint ? ` \u2014 did you mean \`${CLI_NAME} ${hint}\`?` : "";
    return usageError(io, `unknown command "${cmd}"${mean} (try \`${CLI_NAME} help\`)`);
  }
  const args = parseArgs(rest, command);
  if (args.help) {
    io.stdout.write(renderCommandHelp(MANIFEST, command));
    return EXIT.OK;
  }
  if (args.unknownFlags?.length) {
    const bad = args.unknownFlags[0];
    const hint = closest(bad, allowedFlags(command));
    const mean = hint ? ` \u2014 did you mean \`${hint}\`?` : "";
    return usageErrorFor(io, command.name, `unknown flag "${bad}" for \`${CLI_NAME} ${command.name}\`${mean}`);
  }
  const rootError = setImportRoot(args.importRoot);
  if (rootError) return usageErrorFor(io, command.name, rootError);
  switch (cmd) {
    case "compile":
      return cmdCompile(args, io);
    case "preview":
      return cmdPreview(args, io);
    case "batch":
      return cmdBatch(args, io);
    case "md":
    case "markdown":
      return cmdMd(args, io);
    case "manifest":
    case "capabilities":
      return cmdManifest(args, io);
    // The one resident command: on success it returns RESIDENT and the caller leaves the
    // process alive on the watcher's handle; a usage error still comes back as a code.
    case "watch":
      return cmdWatch(args, io);
    case "validate":
      return cmdValidate(args, io);
    case "describe":
      return cmdDescribe(args, io);
    case "score":
      return cmdScore(args, io);
    case "lint":
      return cmdLint(args, io);
    case "ast":
      return cmdAst(args, io);
    case "complete":
      return cmdComplete(args, io);
    case "fmt":
      return cmdFmt(args, io);
    case "repair":
      return cmdRepair(args, io);
    case "fix":
      return cmdFix(args, io);
    case "finish":
      return cmdFinish(args, io);
    case "suggest":
      return cmdSuggest(args, io);
    case "reroll":
      return cmdReroll(args, io);
    case "impact":
      return cmdImpact(args, io);
    case "takeoff":
      return cmdTakeoff(args, io);
    case "spec":
      return cmdSpec(args, io);
    case "context":
      return cmdContext(args, io);
    case "new":
    case "init":
      return cmdNew(args, io);
    case "explain":
      return cmdExplain(args, io);
    case "import":
      return cmdImport(args, io);
    case "link":
      return cmdLink(args, io);
    default:
      return usageError(io, `unknown command "${cmd}" (try \`${CLI_NAME} help\`)`);
  }
}

// src/cli.ts
function finish2(result) {
  if (result === RESIDENT) return;
  exitFlushed(result);
}
function exitFlushed(code) {
  let pending = 2;
  const done = () => {
    if (--pending === 0) process.exit(code);
  };
  for (const stream of [process.stdout, process.stderr]) {
    stream.on("error", () => {
    });
    stream.write("", done);
  }
}
async function main() {
  finish2(await runCli(process.argv.slice(2), nodeIo()));
}
void main();
//# sourceMappingURL=cli.js.map