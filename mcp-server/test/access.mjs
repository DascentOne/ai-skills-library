#!/usr/bin/env node
// Tests the access key, fail-closed behavior, and the on/off switch of the Worker.
// Uses throwaway test keys generated for this run only.
import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import net from "node:net";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const KEY = "test-" + randomBytes(24).toString("hex");
const WRONG = "test-" + randomBytes(24).toString("hex");
const children = [];

async function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.on("error", reject);
    s.listen(0, "127.0.0.1", () => {
      const port = s.address().port;
      s.close(() => resolve(port));
    });
  });
}

async function start(config, vars) {
  const port = await freePort();
  const wrangler = path.join(dir, "node_modules", "wrangler", "bin", "wrangler.js");
  const args = [wrangler, "dev", "--local", "--ip", "127.0.0.1", "--port", String(port), "--inspector-port", "0", "-c", config];
  for (const [k, v] of Object.entries(vars)) args.push("--var", k + ":" + v);
  const child = spawn(process.execPath, args, {
    cwd: dir,
    env: { ...process.env, WRANGLER_SEND_METRICS: "false", CI: "1" },
    detached: process.platform !== "win32",
    stdio: ["ignore", "pipe", "pipe"],
  });
  let log = "";
  child.stdout.on("data", (b) => (log += b));
  child.stderr.on("data", (b) => (log += b));
  children.push(child);
  const base = "http://127.0.0.1:" + port;
  const deadline = Date.now() + 90000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error("wrangler dev exited early\n" + log);
    try {
      const r = await fetch(base + "/health");
      if (r.ok) return base;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error("Timed out waiting for wrangler dev\n" + log);
}

function stopAll() {
  for (const child of children) {
    if (child.exitCode !== null) continue;
    try {
      if (process.platform === "win32") execFileSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
      else process.kill(-child.pid, "SIGTERM");
    } catch {}
  }
}

const INIT = JSON.stringify({
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "access-test", version: "1.0.0" } },
});

async function post(url, headers = {}) {
  const r = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream", ...headers },
    body: INIT,
  });
  const text = await r.text();
  return { status: r.status, text };
}

async function worksWithClient(url, headers) {
  const client = new Client({ name: "access-test", version: "1.0.0" });
  await client.connect(new StreamableHTTPClientTransport(new URL(url), headers ? { requestInit: { headers } } : undefined));
  try {
    const r = await client.callTool({ name: "list_domains", arguments: {} });
    assert.ok(!r.isError);
    const d = r.structuredContent ?? JSON.parse(r.content[0].text);
    assert.equal(d.count, 7);
  } finally {
    await client.close();
  }
}

let passed = 0;
async function check(name, fn) {
  await fn();
  passed++;
  console.log("ok - " + name);
}

try {
  // Self-hosted copy, no key configured, no public opt-in: fail closed.
  const closed = await start("wrangler.jsonc", {});
  await check("fail closed: no key configured refuses /mcp", async () => {
    const r = await post(closed + "/mcp");
    assert.equal(r.status, 503);
    assert.match(r.text, /MCP_ACCESS_KEY/);
  });
  await check("fail closed: a guessed key does not help", async () => {
    assert.equal((await post(closed + "/mcp", { authorization: "Bearer " + KEY })).status, 503);
    assert.equal((await post(closed + "/mcp/" + KEY)).status, 503);
  });
  await check("landing page and health stay public and minimal", async () => {
    const l = await fetch(closed + "/");
    assert.equal(l.status, 200);
    const html = await l.text();
    assert.ok(!html.includes(KEY));
    assert.ok(html.includes("run your own copy"));
    const h = await (await fetch(closed + "/health")).json();
    assert.deepEqual(Object.keys(h).sort(), ["service", "status", "version"]);
  });

  // Self-hosted copy with a key.
  const keyed = await start("wrangler.jsonc", { MCP_ACCESS_KEY: KEY });
  await check("key required: missing key is rejected with 401", async () => {
    const r = await post(keyed + "/mcp");
    assert.equal(r.status, 401);
  });
  await check("key required: wrong key is rejected (header, path, query)", async () => {
    assert.equal((await post(keyed + "/mcp", { authorization: "Bearer " + WRONG })).status, 401);
    assert.equal((await post(keyed + "/mcp/" + WRONG)).status, 401);
    assert.equal((await post(keyed + "/mcp?key=" + WRONG)).status, 401);
    assert.equal((await post(keyed + "/mcp", { authorization: "Basic " + KEY })).status, 401);
  });
  await check("key required: correct Bearer header is accepted", async () => {
    assert.equal((await post(keyed + "/mcp", { authorization: "Bearer " + KEY })).status, 200);
    await worksWithClient(keyed + "/mcp", { authorization: "Bearer " + KEY });
  });
  await check("key required: URL forms /mcp/<key> and /mcp?key= are accepted", async () => {
    assert.equal((await post(keyed + "/mcp/" + KEY)).status, 200);
    assert.equal((await post(keyed + "/mcp?key=" + KEY)).status, 200);
    await worksWithClient(keyed + "/mcp/" + KEY);
    await worksWithClient(keyed + "/mcp?key=" + encodeURIComponent(KEY));
  });
  await check("key required: a wrong header is not overridden by a correct URL key", async () => {
    assert.equal((await post(keyed + "/mcp?key=" + KEY, { authorization: "Bearer " + WRONG })).status, 401);
  });
  await check("key required: GET and DELETE on /mcp also need the key", async () => {
    assert.equal((await fetch(keyed + "/mcp")).status, 401);
  });

  // Explicit public opt-in.
  const open = await start("wrangler.jsonc", { MCP_PUBLIC: "true" });
  await check("MCP_PUBLIC=true opens /mcp without a key", async () => {
    assert.equal((await post(open + "/mcp")).status, 200);
  });

  // Soft switch on a self-hosted copy.
  const off = await start("wrangler.jsonc", { MCP_PUBLIC: "true", MCP_ENABLED: "false" });
  await check("MCP_ENABLED=false switches /mcp off", async () => {
    assert.equal((await post(off + "/mcp")).status, 503);
    assert.equal((await fetch(off + "/health")).status, 200);
  });

  // Owner configuration: off by default.
  const owner = await start("wrangler.owner.jsonc", { MCP_ACCESS_KEY: KEY });
  await check("owner instance is off by default, even with the correct key", async () => {
    const r = await post(owner + "/mcp", { authorization: "Bearer " + KEY });
    assert.equal(r.status, 503);
    assert.match(r.text, /switched off/);
  });

  const ownerOn = await start("wrangler.owner.jsonc", { MCP_ACCESS_KEY: KEY, MCP_ENABLED: "true" });
  await check("owner instance switched on still requires the key", async () => {
    assert.equal((await post(ownerOn + "/mcp")).status, 401);
    assert.equal((await post(ownerOn + "/mcp", { authorization: "Bearer " + WRONG })).status, 401);
    assert.equal((await post(ownerOn + "/mcp", { authorization: "Bearer " + KEY })).status, 200);
  });

  const ownerOnNoKey = await start("wrangler.owner.jsonc", { MCP_ENABLED: "true" });
  await check("owner instance switched on without a key fails closed", async () => {
    assert.equal((await post(ownerOnNoKey + "/mcp")).status, 503);
  });

  console.log(passed + " access checks passed.");
} catch (err) {
  console.error(err);
  process.exitCode = 1;
} finally {
  stopAll();
}
