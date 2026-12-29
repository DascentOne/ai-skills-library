#!/usr/bin/env node
// Tests skill discovery on a temporary copy of the library.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { discoverLibrary } from "../../scripts/discover.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "skills-discovery-"));
let passed = 0;
const check = (name, fn) => { fn(); passed++; console.log("ok - " + name); };

try {
  fs.cpSync(path.join(root, "skills"), path.join(tmp, "skills"), { recursive: true });
  fs.copyFileSync(path.join(root, "index.json"), path.join(tmp, "index.json"));
  const base = discoverLibrary(tmp);
  check("discovers the existing library without errors", () => {
    assert.deepEqual(base.errors, []);
    assert.ok(base.skills.length > 0);
  });

  const skill = (name, domain, extra = "") =>
    "---\nname: " + name + "\ndescription: \"Use when testing discovery of " + name + ".\"\ndomain: " + domain + "\ntags: [test, discovery]\n" + extra + "---\n# Test Skill\n\n## Purpose\n\nTesting.\n";

  check("a new skill file is discovered without updating index.json", () => {
    const dir = path.join(tmp, "skills", "01-coding", "windows-notes");
    fs.mkdirSync(dir);
    fs.writeFileSync(dir + "/SKILL.md", "\uFEFF" + skill("windows-notes", "coding").replace(/\n/g, "\r\n"));
    const lib = discoverLibrary(tmp);
    assert.deepEqual(lib.errors, []);
    const s = lib.skills.find((x) => x.name === "windows-notes");
    assert.ok(s, "new skill not discovered");
    assert.equal(s.title, "Test Skill");
    assert.deepEqual(s.tags, ["test", "discovery"]);
    assert.ok(!s.content.includes("\r") && !s.content.startsWith("\uFEFF"));
    assert.equal(lib.skills.length, base.skills.length + 1);
  });

  check("a new domain folder is discovered", () => {
    const dir = path.join(tmp, "skills", "08-testing", "sample-skill");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(tmp, "skills", "08-testing", "README.md"), "# Testing Domain\n\nA domain created for tests.\n");
    fs.writeFileSync(dir + "/SKILL.md", skill("sample-skill", "testing"));
    const lib = discoverLibrary(tmp);
    const d = lib.domains.find((x) => x.id === "08-testing");
    assert.ok(d);
    assert.equal(d.title, "Testing Domain");
    assert.equal(d.description, "A domain created for tests.");
    assert.equal(d.skillCount, 1);
  });

  check("invalid skills are reported", () => {
    const dir = path.join(tmp, "skills", "01-coding", "bad-name");
    fs.mkdirSync(dir);
    fs.writeFileSync(dir + "/SKILL.md", skill("other-name", "coding"));
    const lib = discoverLibrary(tmp);
    assert.ok(lib.errors.some((e) => e.includes("bad-name") && e.includes("does not match")));
  });

  check("the MCP build bundles discovered skills without index.json", () => {
    fs.rmSync(path.join(tmp, "skills", "01-coding", "bad-name"), { recursive: true });
    fs.rmSync(path.join(tmp, "index.json"));
    fs.mkdirSync(path.join(tmp, "mcp-server", "scripts"), { recursive: true });
    fs.mkdirSync(path.join(tmp, "scripts"), { recursive: true });
    fs.copyFileSync(path.join(root, "scripts", "discover.mjs"), path.join(tmp, "scripts", "discover.mjs"));
    fs.copyFileSync(path.join(root, "mcp-server", "scripts", "build.mjs"), path.join(tmp, "mcp-server", "scripts", "build.mjs"));
    const out = execFileSync(process.execPath, [path.join(tmp, "mcp-server", "scripts", "build.mjs")], { encoding: "utf8" });
    const expected = base.skills.length + 2;
    assert.match(out, new RegExp("Bundled " + expected + " skills in " + (base.domains.length + 1) + " domains"));
    const generated = fs.readFileSync(path.join(tmp, "mcp-server", "src", "generated", "library.ts"), "utf8");
    assert.ok(generated.includes('"windows-notes"') && generated.includes('"sample-skill"'));
  });

  check("the index generator includes new skills and domains", () => {
    fs.mkdirSync(path.join(tmp, "scripts"), { recursive: true });
    fs.copyFileSync(path.join(root, "scripts", "generate-index.mjs"), path.join(tmp, "scripts", "generate-index.mjs"));
    execFileSync(process.execPath, [path.join(tmp, "scripts", "generate-index.mjs")], { encoding: "utf8" });
    const idx = JSON.parse(fs.readFileSync(path.join(tmp, "index.json"), "utf8"));
    assert.equal(idx.skillCount, base.skills.length + 2);
    assert.ok(idx.domains.some((d) => d.id === "08-testing"));
    assert.ok(fs.readFileSync(path.join(tmp, "INDEX.md"), "utf8").includes("sample-skill"));
  });

  console.log(passed + " discovery checks passed.");
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
