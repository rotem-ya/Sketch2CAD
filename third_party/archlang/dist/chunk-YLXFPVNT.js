// src/cli/share-codec.web.mjs
var PLAYGROUND_EDIT_FLAG = "edit";
function toBase64Url(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromBase64Url(hash) {
  const bin = atob(hash.replace(/-/g, "+").replace(/_/g, "/"));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}
var SHARE_INFLATE_CAP_BYTES = 1048576;
var WRITE_SLICE = 1024;
async function inflateCapped(bytes, cap) {
  const ds = new DecompressionStream("deflate-raw");
  const writer = ds.writable.getWriter();
  void (async () => {
    try {
      for (let at2 = 0; at2 < bytes.length; at2 += WRITE_SLICE) {
        await writer.write(bytes.subarray(at2, at2 + WRITE_SLICE));
      }
      await writer.close();
    } catch {
    }
  })();
  const reader = ds.readable.getReader();
  const chunks = [];
  let total = 0;
  try {
    for (; ; ) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > cap) {
        await reader.cancel().catch(() => {
        });
        return "source_too_large";
      }
      chunks.push(value);
    }
  } catch {
    return "bad_payload";
  }
  const out = new Uint8Array(total);
  let at = 0;
  for (const c of chunks) {
    out.set(c, at);
    at += c.byteLength;
  }
  return out;
}
async function decodePlanHashWeb(hash, opts = {}) {
  let input;
  try {
    input = fromBase64Url(hash);
  } catch {
    return { ok: false, code: "bad_payload" };
  }
  const raw = await inflateCapped(input, opts.maxBytes ?? SHARE_INFLATE_CAP_BYTES);
  if (typeof raw === "string") return { ok: false, code: raw };
  return { ok: true, source: new TextDecoder("utf-8").decode(raw) };
}

export {
  PLAYGROUND_EDIT_FLAG,
  toBase64Url,
  fromBase64Url,
  SHARE_INFLATE_CAP_BYTES,
  inflateCapped,
  decodePlanHashWeb
};
//# sourceMappingURL=chunk-YLXFPVNT.js.map