#!/usr/bin/env node
// Integration test using the official MCP client.
// Starts a local Worker with "wrangler dev", unless MCP_BASE_URL points to an existing server.
import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { discoverLibrary, normalizeText } from "../../scripts/discover.mjs";

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = path.resolve(dir, "..");
// Expected content comes from the SKILL.md files themselves, not from index.json.
const lib = discoverLibrary(root);
if (lib.errors.length) throw new Error("Skill discovery errors: " + lib.errors.join("; "));
const index = { skillCount: lib.skills.length, domains: lib.domains };
let child;
let log = "";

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

async function start() {
  const port = await freePort();
  const wrangler = path.join(dir, "node_modules", "wrangler", "bin", "wrangler.js");
  child = spawn(process.execPath, [wrangler, "dev", "--local", "--ip", "127.0.0.1", "--port", String(port), "--inspector-port", "0", "-c", "wrangler.jsonc", "--var", "MCP_PUBLIC:true"], {
    cwd: dir,
    env: { ...process.env, WRANGLER_SEND_METRICS: "false", CI: "1" },
    detached: process.platform !== "win32",
    stdio: ["ignore", "pipe", "pipe"],
  });
  child.stdout.on("data", (b) => (log += b));
  child.stderr.on("data", (b) => (log += b));
  const base = "http://127.0.0.1:" + port;
  const deadline = Date.now() + 60000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error("wrangler dev exited early");
    try {
      const r = await fetch(base + "/health");
      if (r.ok) return base;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error("Timed out waiting for wrangler dev");
}

function stop() {
  if (!child || child.exitCode !== null) return;
  try {
    if (process.platform === "win32") execFileSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    else process.kill(-child.pid, "SIGTERM");
  } catch {}
}

let passed = 0;
async function check(name, fn) {
  await fn();
  passed++;
  console.log("ok - " + name);
}

async function connect(base) {
  const client = new Client({ name: "ai-skills-library-test", version: "1.0.0" });
  await client.connect(new StreamableHTTPClientTransport(new URL(base + "/mcp")));
  return client;
}

let client;
try {
  const base = process.env.MCP_BASE_URL || (await start());

  await check("landing page", async () => {
    const r = await fetch(base + "/");
    assert.equal(r.status, 200);
    assert.match(r.headers.get("content-type"), /text\/html/);
    const html = await r.text();
    assert.ok(html.includes("npx -y github:DascentOne/ai-skills-library"));
    assert.ok(!html.includes("No account or API key is required"));
    assert.ok(html.includes("AI Skills Library MCP"));
  });

  await check("health and unknown route", async () => {
    const r = await fetch(base + "/health");
    assert.equal(r.status, 200);
    const h = await r.json();
    assert.equal(h.status, "ok");
    assert.equal(h.skills, undefined);
    assert.equal((await fetch(base + "/missing")).status, 404);
  });

  client = await connect(base);
  const call = async (name, args = {}) => client.callTool({ name, arguments: args });
  const data = async (name, args = {}) => {
    const r = await call(name, args);
    assert.ok(!r.isError, name + " failed: " + r.content?.[0]?.text);
    return r.structuredContent ?? JSON.parse(r.content[0].text);
  };

  await check("list MCP tools", async () => {
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map((t) => t.name).sort(), ["get_skill", "list_domains", "list_skills", "search_skills"]);
    for (const t of tools) assert.equal(t.annotations?.readOnlyHint, true);
  });

  await check("list_domains", async () => {
    const d = await data("list_domains");
    assert.deepEqual(d.domains.map((x) => x.id), index.domains.map((x) => x.id));
  });

  await check("list_skills with and without a domain", async () => {
    const all = await data("list_skills");
    assert.equal(all.count, index.skillCount);
    for (const d of index.domains) {
      const short = await data("list_skills", { domain: d.domain });
      const folder = await data("list_skills", { domain: d.id });
      assert.deepEqual(short.skills.map((s) => s.name), d.skills.map((s) => s.name));
      assert.deepEqual(folder.skills, short.skills);
    }
  });

  await check("search_skills ranking, filter, and limit", async () => {
    const r = await data("search_skills", { query: "code review" });
    assert.equal(r.results[0].name, "code-review");
    for (let i = 1; i < r.results.length; i++) assert.ok(r.results[i - 1].score >= r.results[i].score);
    const f = await data("search_skills", { query: "video", domain: "social", limit: 3 });
    assert.equal(f.results.length, 3);
    assert.ok(f.results.every((s) => s.domain === "social"));
    const none = await data("search_skills", { query: "zzzxqvnonexistent" });
    assert.equal(none.results.length, 0);
  });

  await check("get_skill returns every original SKILL.md", async () => {
    for (const d of index.domains) {
      for (const s of d.skills) {
        const r = await call("get_skill", { name: s.name });
        assert.ok(!r.isError, s.name);
        assert.equal(r.content[0].text, fs.readFileSync(path.join(root, s.path), "utf8").replace(/^\uFEFF/, ""));
      }
    }
  });

  await check("helpful errors for unknown names and invalid input", async () => {
    const s = await call("get_skill", { name: "code-reveiw" });
    assert.equal(s.isError, true);
    assert.match(s.content[0].text, /Unknown skill/);
    console.log("   " + s.content[0].text);
    const d = await call("list_skills", { domain: "astronomy" });
    assert.equal(d.isError, true);
    assert.match(d.content[0].text, /Available domains/);
    const q = await call("search_skills", { query: "test", domain: "astronomy" });
    assert.equal(q.isError, true);
    let invalid = false;
    try {
      const r = await call("search_skills", { query: "test", limit: 0 });
      invalid = Boolean(r.isError);
    } catch {
      invalid = true;
    }
    assert.ok(invalid, "limit 0 should be rejected");
  });

  await check("stateless: separate client connects without a session", async () => {
    const other = await connect(base);
    try {
      const r = await other.callTool({ name: "get_skill", arguments: { name: "market-analysis" } });
      assert.ok(!r.isError);
    } finally {
      await other.close();
    }
  });

  console.log(passed + " checks passed.");
} catch (err) {
  console.error(err);
  if (log) console.error(log.slice(-6000));
  process.exitCode = 1;
} finally {
  if (client) await client.close().catch(() => {});
  stop();
}
