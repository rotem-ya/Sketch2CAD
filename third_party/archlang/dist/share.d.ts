/** Types for `share-codec.web.mjs`, the Web-standard decoder of the `#z=` share payload. */

/** The hash param that opens the playground in edit mode, as `#z=<payload>&edit`. */
declare const PLAYGROUND_EDIT_FLAG: "edit";

/** The default cap on the inflated size of a payload, 1 MiB: what {@link decodePlanHashWeb} allows without `maxBytes`. */
declare const SHARE_INFLATE_CAP_BYTES: 1048576;

/** Why a payload was refused, before any plan is read. */
type PayloadFault = "bad_payload" | "source_too_large";

/**
 * Inflate a raw-deflate stream, stopping as soon as the output passes `cap` bytes: the bytes,
 * `"source_too_large"` past the cap, or `"bad_payload"` for a stream that does not inflate.
 */
declare function inflateCapped(bytes: Uint8Array, cap: number): Promise<Uint8Array | PayloadFault>;

/** bytes → base64url (no padding). */
declare function toBase64Url(bytes: Uint8Array): string;

/** base64url (no padding) → bytes. Throws on a character outside the alphabet. */
declare function fromBase64Url(hash: string): Uint8Array;

/** What {@link decodePlanHashWeb} returns: the plan source, or why the payload was refused. */
type DecodedPlanHash = { ok: true; source: string } | { ok: false; code: PayloadFault };

/**
 * Decode a `#z=` payload back to plan source with `DecompressionStream` (no Node built-ins), on
 * {@link inflateCapped}. A refusal is a returned `{ ok: false, code }`, never a throw on a
 * supported runtime (one with `DecompressionStream`). `opts.maxBytes` defaults to
 * {@link SHARE_INFLATE_CAP_BYTES} (1 MiB); pass a larger value to open a bigger plan.
 */
declare function decodePlanHashWeb(hash: string, opts?: { maxBytes?: number }): Promise<DecodedPlanHash>;

/**
 * `@chanmeng666/archlang/share`: the browser-safe half of the playground's `#z=` share link,
 * `#z=<base64url(deflate-raw(utf8))>`, for every consumer with no `zlib` (the playground page and
 * its short-link Worker, the hosted MCP Worker, the docs widget). Web-standard APIs only
 * (`atob`/`btoa`, `DecompressionStream`); nothing here is reached by `compile()`.
 *
 * The decoders need a runtime with `DecompressionStream("deflate-raw")`: a modern browser, a
 * Worker, or a current Node 20 or later. A runtime without `DecompressionStream` (Node 18) throws
 * from the constructor, so both `decodePlanHashWeb` and `inflateCapped` reject there; the CLI's
 * sync Node decoder (`cli/share-codec.mjs`) has no such need.
 *
 * `decodePlanHashWeb` is bounded by default: it refuses a payload that inflates past
 * `SHARE_INFLATE_CAP_BYTES` (1 MiB) unless the caller passes a larger `maxBytes`.
 *
 * It holds the base64url pair, the bounded decoders (`decodePlanHashWeb`, `inflateCapped`), the
 * edit flag, the short-link id shape and the hosts' size caps. It holds no encoder: deflate output
 * depends on the implementation (Node's zlib at level 9 in `cli/share-codec.mjs`, a browser's
 * `CompressionStream` at its default), so each environment keeps its own and
 * `test/share-codec.test.ts` pins them to one scheme.
 *
 * The base64url pair, the web decoder and the flag live in `cli/share-codec.web.mjs`, plain JS, so
 * the Node encoder (`cli/share-codec.mjs`, which scripts import with plain `node`) shares the flag.
 *
 * The encoders stay one per implementation (Node zlib, the playground's and the docs widget's
 * `CompressionStream`), since deflate output differs by implementation, pinned by
 * `test/share-codec.test.ts`.
 */

/**
 * The most UTF-8 bytes a shared plan's source may inflate to on a host: the hosted MCP Worker's cap
 * on any tool argument and on a `/svg/<payload>` (ADR 0026), and the short-link Worker's on a
 * stored plan (ADR 0034). A deflate stream can expand a thousandfold, so inflation stops here rather
 * than at the end of the stream. Three and a half times the largest example
 * (`examples/hillside-villa.arch`, ~18 KB). It bounds a host's `compile()`: measured on a desktop,
 * about 0.5 s for 64 KiB of rooms and 1.8 s for 256 KiB.
 */
declare const SOURCE_CAP_BYTES: number;
/**
 * The longest `POST /api/share` body the playground's short-link Worker reads, in characters
 * (= bytes: the alphabet is ASCII). It is the COMPRESSED payload, the value stored in KV, and the
 * body is read no further past it. Equal in number to {@link SOURCE_CAP_BYTES}, not derived from
 * it: 64 Ki base64url characters carry 48 KiB of deflate output, so a source at the source cap that
 * deflates by less than a quarter is refused here, as too long a payload. Real plans deflate several
 * times over (the largest example to a few KB), so none comes near it.
 */
declare const SHORT_LINK_PAYLOAD_CAP_CHARS: number;
/**
 * The longest `/svg/<payload>` the hosted MCP Worker accepts, in characters. Derived from
 * {@link SOURCE_CAP_BYTES}: a cap-sized source that does not compress at all (deflate's stored
 * blocks add a few bytes) is 4/3 as long in base64url, plus 1 KiB of slack, so there the source cap
 * is the only size that refuses a plan.
 */
declare const MCP_PAYLOAD_CAP_CHARS: number;
/** The shortest short-link id: 8 base62 characters, about 47.6 bits. */
declare const SHARE_ID_MIN = 8;
/** The longest short-link id: the whole base62 SHA-256 (62^43 > 2^256). */
declare const SHARE_ID_MAX = 43;
/** A short-link id: {@link SHARE_ID_MIN} to {@link SHARE_ID_MAX} base62 characters. */
declare const SHARE_ID: RegExp;
/** Is `s` shaped like a short-link id (8–43 base62 characters)? */
declare const isShareId: (s: string) => boolean;

export { type DecodedPlanHash, MCP_PAYLOAD_CAP_CHARS, PLAYGROUND_EDIT_FLAG, type PayloadFault, SHARE_ID, SHARE_ID_MAX, SHARE_ID_MIN, SHARE_INFLATE_CAP_BYTES, SHORT_LINK_PAYLOAD_CAP_CHARS, SOURCE_CAP_BYTES, decodePlanHashWeb, fromBase64Url, inflateCapped, isShareId, toBase64Url };
