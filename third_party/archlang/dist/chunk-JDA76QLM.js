import {
  PLAYGROUND_EDIT_FLAG,
  SHARE_INFLATE_CAP_BYTES
} from "./chunk-YLXFPVNT.js";

// src/cli/link.ts
import { existsSync, readdirSync, readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

// src/cli/share-codec.mjs
import { deflateRawSync, inflateRawSync } from "zlib";
var PLAYGROUND_ORIGIN = "https://playground.archlang.uk";
function encodePlanHash(source) {
  return deflateRawSync(Buffer.from(source, "utf8"), { level: 9 }).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function decodePlanHash(hash, opts = {}) {
  return inflateRawSync(Buffer.from(hash.replace(/-/g, "+").replace(/_/g, "/"), "base64"), {
    maxOutputLength: opts.maxBytes ?? SHARE_INFLATE_CAP_BYTES
  }).toString("utf8");
}

// src/cli/link.ts
function linkResult(source, diagnostics) {
  const errors = diagnostics.filter((d) => d.severity === "error").length;
  return { ok: errors === 0, ...errors > 0 ? { errors } : {}, ...planLinks(source) };
}
var PLAYGROUND_LIB_DIR = "examples/showcase/lib";
var PACKAGE_NAME = "@chanmeng666/archlang";
function packageRoot(from) {
  let dir = dirname(fileURLToPath(from));
  for (; ; ) {
    const manifest = join(dir, "package.json");
    if (existsSync(manifest)) {
      try {
        if (JSON.parse(readFileSync(manifest, "utf8")).name === PACKAGE_NAME) return dir;
      } catch {
      }
    }
    const up = dirname(dir);
    if (up === dir) return null;
    dir = up;
  }
}
function playgroundLibs(from = import.meta.url) {
  const root = packageRoot(from);
  const dir = root === null ? null : join(root, PLAYGROUND_LIB_DIR);
  if (dir === null || !existsSync(dir)) return null;
  const files = {};
  for (const f of readdirSync(dir).filter((n) => n.endsWith(".arch")).sort())
    files[`lib/${f}`] = readFileSync(join(dir, f), "utf8");
  return files;
}
function planLinks(source) {
  const payload = encodePlanHash(source);
  return {
    playground: `${PLAYGROUND_ORIGIN}/#z=${payload}&${PLAYGROUND_EDIT_FLAG}`,
    embed: `${PLAYGROUND_ORIGIN}/embed.html#z=${payload}`,
    bytes: Buffer.from(payload, "base64url").length
  };
}

export {
  PLAYGROUND_ORIGIN,
  encodePlanHash,
  decodePlanHash,
  linkResult,
  PLAYGROUND_LIB_DIR,
  playgroundLibs,
  planLinks
};
//# sourceMappingURL=chunk-JDA76QLM.js.map