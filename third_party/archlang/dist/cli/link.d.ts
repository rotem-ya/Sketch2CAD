/** Types for `share-codec.mjs`, the one Node encoder of the playground's `#z=` share link. */

/** The production playground origin every minted link points at (no trailing slash). */
declare const PLAYGROUND_ORIGIN: "https://playground.archlang.uk";


/** Encode plan source into the `#z=` share payload (base64url of the raw-deflated UTF-8). */
declare function encodePlanHash(source: string): string;

/**
 * Decode a `#z=` payload back to plan source. The inverse of {@link encodePlanHash}. Throws when the
 * source inflates past `opts.maxBytes` (default 1 MiB, `SHARE_INFLATE_CAP_BYTES` in `share-codec.web.mjs`).
 */
declare function decodePlanHash(hash: string, opts?: { maxBytes?: number }): string;

/**
 * Share links for a plan: the playground URL that opens it in the editor, and the chrome-less
 * embed URL that only draws it. Published as `@chanmeng666/archlang/link` (Node only: it
 * compresses with `zlib`) so the MCP shim mints the same bytes `archlang link` prints.
 *
 * No query string and no tracking parameter: everything after the origin is the fragment, the `#z=`
 * plan and (on the playground link) the `&edit` flag that opens the editor; the browser never sends
 * it to the server.
 */

/** The two URLs for a plan and the size of what they carry. */
interface PlanLinks {
    /** Opens the plan in the playground editor (`&edit`: the source beside the drawing), rendered, with its diagnostics. */
    playground: string;
    /** Draws the plan alone, for an `<iframe>`; append `&editable=1` or `&theme=<key>` to taste. */
    embed: string;
    /** Length of the compressed payload in bytes; the URL carries it base64url-encoded, about 4/3 as long. */
    bytes: number;
}
/** What `archlang link --json` prints and the MCP `link` tool returns: the links plus the verdict. */
interface LinkResult extends PlanLinks {
    /** The plan compiles with no error. A plan that does not still gets its links. */
    ok: boolean;
    /** How many error diagnostics the plan has; present only when `ok` is false. */
    errors?: number;
}
/**
 * The one shape both callers emit. `diagnostics` is the caller's `compile(source)` result, run
 * as the playground runs it (with the World over {@link playgroundLibs} that `archlang link`
 * passes, or no World), so `ok` says what the person opening the link sees.
 */
declare function linkResult(source: string, diagnostics: readonly {
    severity: string;
}[]): LinkResult;
/** Where the hosted playground's library modules live in this package (shipped under `examples/`). */
declare const PLAYGROUND_LIB_DIR = "examples/showcase/lib";
/**
 * The library modules the hosted playground bundles (card SR8.2, `playground/src/libs.ts`), keyed
 * as the playground's World serves them: `lib/<file>.arch` → source, every `.arch` file of
 * {@link PLAYGROUND_LIB_DIR}, read from this package. A link that imports `lib/bathrooms.arch`
 * opens in the playground against these bytes, not the file beside the linked plan, so
 * `archlang link` compiles against them to say whether the link compiles there. Null when the
 * package root or that directory cannot be found (the caller says so: a link's imports are then
 * checked against nothing). `from` is the module to search up from (this one; tests pass another).
 */
declare function playgroundLibs(from?: string): Record<string, string> | null;
/** Mint both links for `source`. Pure and deterministic: the same source gives the same URLs. */
declare function planLinks(source: string): PlanLinks;

export { type LinkResult, PLAYGROUND_LIB_DIR, PLAYGROUND_ORIGIN, type PlanLinks, decodePlanHash, encodePlanHash, linkResult, planLinks, playgroundLibs };
