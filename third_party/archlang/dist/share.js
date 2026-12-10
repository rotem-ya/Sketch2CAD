import {
  PLAYGROUND_EDIT_FLAG,
  SHARE_INFLATE_CAP_BYTES,
  decodePlanHashWeb,
  fromBase64Url,
  inflateCapped,
  toBase64Url
} from "./chunk-YLXFPVNT.js";

// src/share.ts
var SOURCE_CAP_BYTES = 64 * 1024;
var SHORT_LINK_PAYLOAD_CAP_CHARS = 64 * 1024;
var MCP_PAYLOAD_CAP_CHARS = Math.ceil(SOURCE_CAP_BYTES * 4 / 3) + 1024;
var SHARE_ID_MIN = 8;
var SHARE_ID_MAX = 43;
var SHARE_ID = /^[0-9A-Za-z]{8,43}$/;
var isShareId = (s) => SHARE_ID.test(s);
export {
  MCP_PAYLOAD_CAP_CHARS,
  PLAYGROUND_EDIT_FLAG,
  SHARE_ID,
  SHARE_ID_MAX,
  SHARE_ID_MIN,
  SHARE_INFLATE_CAP_BYTES,
  SHORT_LINK_PAYLOAD_CAP_CHARS,
  SOURCE_CAP_BYTES,
  decodePlanHashWeb,
  fromBase64Url,
  inflateCapped,
  isShareId,
  toBase64Url
};
//# sourceMappingURL=share.js.map