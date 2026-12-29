import { createMcpHandler } from "agents/mcp/server";
import { createServer, SERVE_VERSION } from "./tools.mjs";
import library from "./library-data.json" with { type: "json" };

// Runtime settings. Secrets are set with "wrangler secret put" or in the dashboard;
// switches are plain variables. See README.md and docs/owner-guide.md.
export interface Env {
  /** Secret access key required by /mcp (unless MCP_PUBLIC is "true"). */
  MCP_ACCESS_KEY?: string;
  /** "true" opens /mcp to everyone without a key. Default: closed. */
  MCP_PUBLIC?: string;
  /** Soft on/off switch. "false" turns /mcp off. On the owner's instance an unset value means off. */
  MCP_ENABLED?: string;
  /** "true" marks the library owner's own deployment, which stays off unless MCP_ENABLED is "true". */
  MCP_OWNER_INSTANCE?: string;
}

const REPO_URL = "https://github.com/DascentOne/ai-skills-library";
const SITE_URL = "https://dascentone.github.io/ai-skills-library/";

const mcp = createMcpHandler(createServer, {
  route: "/mcp",
  allowedOriginHostnames: "*",
});

const MAX_BODY_BYTES = 64 * 1024;

function isTrue(value: string | undefined): boolean {
  return typeof value === "string" && value.trim().toLowerCase() === "true";
}

function isFalse(value: string | undefined): boolean {
  return typeof value === "string" && value.trim().toLowerCase() === "false";
}

/** Soft switch. The owner's instance is off unless MCP_ENABLED is "true"; other copies are on unless it is "false". */
export function isEnabled(env: Env): boolean {
  if (isTrue(env.MCP_OWNER_INSTANCE)) return isTrue(env.MCP_ENABLED);
  return !isFalse(env.MCP_ENABLED);
}

// Compare SHA-256 digests so the comparison time does not depend on the key length or content.
async function keysMatch(given: string, expected: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(given)),
    crypto.subtle.digest("SHA-256", enc.encode(expected)),
  ]);
  const x = new Uint8Array(a);
  const y = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i]! ^ y[i]!;
  return diff === 0;
}

function json(body: Record<string, unknown>, status: number, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...extra,
    },
  });
}

function unauthorized(message: string): Response {
  return json({ error: message }, 401, { "www-authenticate": 'Bearer realm="ai-skills-library-mcp"' });
}

interface McpRoute {
  /** Key taken from the URL path or query string, if any. */
  urlKey?: string;
  /** True when the key was passed in the URL. */
  keyed: boolean;
}

/** Matches /mcp, /mcp/, and /mcp/<key>. Returns null for other paths. */
function matchMcpRoute(url: URL): McpRoute | null {
  const p = url.pathname;
  let route: McpRoute | null = null;
  if (p === "/mcp" || p === "/mcp/") route = { keyed: false };
  else if (p.startsWith("/mcp/")) {
    let key = p.slice("/mcp/".length).replace(/\/+$/, "");
    try {
      key = decodeURIComponent(key);
    } catch {}
    route = { urlKey: key, keyed: true };
  }
  if (!route) return null;
  const q = url.searchParams.get("key");
  if (q !== null && route.urlKey === undefined) {
    route.urlKey = q;
    route.keyed = true;
  }
  return route;
}

function bearerToken(request: Request): string | undefined {
  const h = request.headers.get("authorization");
  if (!h) return undefined;
  const m = /^Bearer\s+(.+)$/i.exec(h.trim());
  return m ? m[1]!.trim() : undefined;
}

async function handleMcp(request: Request, env: Env, ctx: ExecutionContext, url: URL, route: McpRoute): Promise<Response> {
  // 1. Soft switch, before any other work.
  if (!isEnabled(env)) {
    return json({ error: "This MCP server is switched off." }, 503, { "retry-after": "3600" });
  }

  // 2. Access key, unless the operator explicitly opened the server.
  if (!isTrue(env.MCP_PUBLIC)) {
    const expected = typeof env.MCP_ACCESS_KEY === "string" ? env.MCP_ACCESS_KEY.trim() : "";
    if (!expected) {
      // Fail closed: no key configured and no explicit public opt-in.
      return json({ error: "This MCP server is not configured for access. Its operator must set the MCP_ACCESS_KEY secret." }, 503);
    }
    const header = bearerToken(request);
    const given = header ?? route.urlKey;
    if (given === undefined) {
      return unauthorized("Access key required. Send it as 'Authorization: Bearer <key>'.");
    }
    if (!(await keysMatch(given, expected))) {
      return unauthorized("Invalid access key.");
    }
  }

  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > MAX_BODY_BYTES) {
    return json({ error: "Request body too large." }, 413);
  }

  // The MCP handler serves exactly /mcp: strip a key from the path or query string.
  let forward = request;
  if (route.keyed || url.pathname !== "/mcp") {
    const clean = new URL(url.origin + "/mcp");
    for (const [k, v] of url.searchParams) if (k !== "key") clean.searchParams.append(k, v);
    forward = new Request(clean.toString(), request);
  }
  return mcp(forward, env, ctx);
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function landing(): string {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="robots" content="noindex"><title>AI Skills Library MCP</title>' +
    "<style>body{font-family:system-ui,sans-serif;max-width:720px;margin:0 auto;padding:32px 20px;line-height:1.6;color:#1f2933;background:#fafafa}code{font-family:ui-monospace,monospace}</style></head><body>" +
    "<h1>AI Skills Library MCP</h1>" +
    "<p>This is a Model Context Protocol server for the <a href='" + SITE_URL + "'>AI Skills Library</a>. " +
    "It is private to its operator: the <code>/mcp</code> endpoint requires an access key, and it may be switched off.</p>" +
    "<p>To use the library with your own AI agent, run your own copy instead of using someone else's server:</p><ul>" +
    '<li>Locally, with one command: <code>npx -y github:DascentOne/ai-skills-library</code></li>' +
    '<li>On your own Cloudflare account, with the Deploy to Cloudflare button in the <a href="' + REPO_URL + '">repository README</a>.</li>' +
    "</ul>" +
    '<p><a href="' + REPO_URL + '">Source and instructions</a> · <a href="/health">Health check</a>' +
    (library.license ? " · License: " + escapeHtml(library.license) : "") +
    (library.copyright ? " · " + escapeHtml(library.copyright) : "") +
    "</p></body></html>";
}

const health = JSON.stringify({ status: "ok", service: "ai-skills-library-mcp", version: SERVE_VERSION });

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const route = matchMcpRoute(url);
    if (route) return handleMcp(request, env, ctx, url, route);

    if (url.pathname === "/" || url.pathname === "/health") {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
      }
      const isHealth = url.pathname === "/health";
      const body = isHealth ? health : landing();
      return new Response(request.method === "HEAD" ? null : body, {
        headers: {
          "content-type": isHealth ? "application/json; charset=utf-8" : "text/html; charset=utf-8",
          "cache-control": "no-store",
          "x-content-type-options": "nosniff",
          "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'",
          ...(isHealth ? { "access-control-allow-origin": "*" } : {}),
        },
      });
    }

    return json({ error: "Not found" }, 404);
  },
} satisfies ExportedHandler<Env>;
