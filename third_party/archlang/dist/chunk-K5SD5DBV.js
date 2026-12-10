import {
  compileUncachedWithoutErrorCard
} from "./chunk-EZPHX6CM.js";
import {
  idToken
} from "./chunk-DUM2IPO3.js";

// src/compile-memo.ts
var cache = /* @__PURE__ */ new Map();
var CACHE_MAX = 64;
function compileWithoutErrorCard(source, opts = {}) {
  const cardless = opts.onError === void 0 ? opts : { ...opts, onError: void 0 };
  return memoised(source, cardless, compileUncachedWithoutErrorCard);
}
function memoised(source, opts, uncached) {
  const key = JSON.stringify([
    source,
    opts.width ?? null,
    opts.theme ?? null,
    opts.plugins?.map(idToken) ?? null,
    idToken(opts.themes),
    idToken(opts.backend),
    idToken(opts.hatches),
    idToken(opts.world),
    opts.annotate ?? null,
    opts.overlays ?? null,
    opts.onError ?? null,
    opts.accessible ?? null,
    opts.view ?? null,
    // Appended only when set, so every other key keeps its shape.
    ...opts.drawingOnly ? ["drawingOnly"] : []
  ]);
  if (!opts.noCache) {
    const hit = cache.get(key);
    if (hit) return hit;
  }
  const result = uncached(source, opts);
  if (!opts.noCache) {
    if (cache.size >= CACHE_MAX) {
      const oldest = cache.keys().next().value;
      if (oldest !== void 0) cache.delete(oldest);
    }
    cache.set(key, result);
  }
  return result;
}
function clearCompileCache() {
  cache.clear();
}

export {
  compileWithoutErrorCard,
  memoised,
  clearCompileCache
};
//# sourceMappingURL=chunk-K5SD5DBV.js.map