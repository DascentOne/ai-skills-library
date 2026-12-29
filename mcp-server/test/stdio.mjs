#!/usr/bin/env node
// Tests the local stdio server with the official MCP client.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import { execFileSync } from "node:child_process";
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
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "skills-stdio-"));
  try {
    const copy = path.join(tmp, "library");
    fs.mkdirSync(path.join(copy, "mcp-server"), { recursive: true });
    fs.cpSync(path.join(root, "skills"), path.join(copy, "skills"), { recursive: true });
    fs.mkdirSync(path.join(copy, "scripts"));
    fs.copyFileSync(path.join(root, "scripts", "discover.mjs"), path.join(copy, "scripts", "discover.mjs"));
    fs.copyFileSync(path.join(root, "index.json"), path.join(copy, "index.json"));
    fs.copyFileSync(path.join(dir, "stdio.mjs"), path.join(copy, "mcp-server", "stdio.mjs"));
    fs.cpSync(path.join(dir, "src"), path.join(copy, "mcp-server", "src"), { recursive: true });
    fs.symlinkSync(path.join(dir, "node_modules"), path.join(copy, "mcp-server", "node_modules"), process.platform === "win32" ? "junction" : "dir");

    const added = '---\nname: manual-stdio-skill\ndescription: "Use when testing a skill added by hand."\ndomain: coding\ntags: [test]\n---\n# Manual Stdio Skill\n\nNewest content.\n';
    fs.mkdirSync(path.join(copy, "skills", "01-coding", "manual-stdio-skill"));
    fs.writeFileSync(path.join(copy, "skills", "01-coding", "manual-stdio-skill", "SKILL.md"), added);
    fs.appendFileSync(path.join(copy, lib.skills[0].path), "\nEdited manually after bundling.\n");

    async function withCopy(fn) {
      const c = new Client({ name: "stdio-copy-test", version: "1.0.0" });
      try {
        await c.connect(new StdioClientTransport({ command: process.execPath, args: [path.join(copy, "mcp-server", "stdio.mjs")], cwd: tmp, stderr: "pipe" }));
        await fn(c);
      } finally {
        await c.close().catch(() => {});
      }
    }

    await check("stdio: discovers new and edited skills even when the bundle is stale", async () => {
      await withCopy(async (c) => {
        const r = await c.callTool({ name: "get_skill", arguments: { name: "manual-stdio-skill" } });
        assert.ok(!r.isError);
        assert.equal(r.content[0].text, added);
        const e = await c.callTool({ name: "get_skill", arguments: { name: lib.skills[0].name } });
        assert.ok(e.content[0].text.endsWith("Edited manually after bundling.\n"));
      });
    });

    await check("stdio: falls back to the bundle when skills/ is absent", async () => {
      fs.rmSync(path.join(copy, "skills"), { recursive: true });
      await withCopy(async (c) => {
        const d = await c.callTool({ name: "list_domains", arguments: {} });
        const data = d.structuredContent ?? JSON.parse(d.content[0].text);
        assert.equal(data.skillCount, JSON.parse(fs.readFileSync(path.join(dir, "src", "library-data.json"), "utf8")).skills.length);
        const r = await c.callTool({ name: "get_skill", arguments: { name: "manual-stdio-skill" } });
        assert.ok(r.isError);
      });
    });

    await check("stdio: the npm package includes the skills and discovery script", async () => {
      const out = execFileSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], {
        cwd: root, encoding: "utf8", shell: process.platform === "win32", stdio: ["ignore", "pipe", "ignore"],
      });
      const files = new Set(JSON.parse(out)[0].files.map((f) => f.path));
      assert.ok(files.has("scripts/discover.mjs"));
      assert.ok(files.has("index.json"));
      for (const skill of lib.skills) assert.ok(files.has(skill.path), skill.path + " missing from package");
    });
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }

  console.log(passed + " stdio checks passed.");
} catch (err) {
  console.error(err);
  process.exitCode = 1;
} finally {
  await client.close().catch(() => {});
}
