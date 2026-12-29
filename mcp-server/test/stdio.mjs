#!/usr/bin/env node
// Tests the local stdio server with the official MCP client.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { discoverLibrary } from "../../scripts/discover.mjs";

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = path.resolve(dir, "..");
const lib = discoverLibrary(root);

let passed = 0;
async function check(name, fn) {
  await fn();
  passed++;
  console.log("ok - " + name);
}

const client = new Client({ name: "stdio-test", version: "1.0.0" });
try {
  const transport = new StdioClientTransport({ command: process.execPath, args: [path.join(dir, "stdio.mjs")], cwd: root, stderr: "pipe" });
  await client.connect(transport);

  await check("stdio: lists tools", async () => {
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map((t) => t.name).sort(), ["get_skill", "list_domains", "list_skills", "search_skills"]);
  });
  await check("stdio: list_domains and search_skills", async () => {
    const d = await client.callTool({ name: "list_domains", arguments: {} });
    assert.equal((d.structuredContent ?? JSON.parse(d.content[0].text)).count, lib.domains.length);
    const s = await client.callTool({ name: "search_skills", arguments: { query: "code review" } });
    assert.equal((s.structuredContent ?? JSON.parse(s.content[0].text)).results[0].name, "code-review");
  });
  await check("stdio: get_skill returns the original SKILL.md", async () => {
    const skill = lib.skills[0];
    const r = await client.callTool({ name: "get_skill", arguments: { name: skill.name } });
    assert.equal(r.content[0].text, fs.readFileSync(path.join(root, skill.path), "utf8").replace(/^\uFEFF/, ""));
  });
  console.log(passed + " stdio checks passed.");
} catch (err) {
  console.error(err);
  process.exitCode = 1;
} finally {
  await client.close().catch(() => {});
}
