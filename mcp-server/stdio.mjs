#!/usr/bin/env node
// Local MCP server over stdio. Uses the same tools as the Cloudflare Worker.
// Start it with: npx -y github:DascentOne/ai-skills-library
// stdout is reserved for MCP messages; logs go to stderr.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createServer, createServerFactory, SERVE_VERSION } from "./src/tools.mjs";

if (process.argv.includes("--version")) {
  console.log(SERVE_VERSION);
  process.exit(0);
}
if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.error("AI Skills Library local MCP server (stdio).");
  console.error("Run it from an MCP client, for example: npx -y github:DascentOne/ai-skills-library");
  console.error("Tools: list_domains, list_skills, search_skills, get_skill.");
  process.exit(0);
}
const major = Number(process.versions.node.split(".")[0]);
if (major < 22) {
  console.error("AI Skills Library MCP needs Node.js 22 or later. Current version: " + process.versions.node);
  process.exit(1);
}

// Prefer the SKILL.md files themselves so manual changes are served even if the committed bundle is older.
async function loadServerFactory() {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const root = path.resolve(here, "..");
  const skillsDir = path.join(root, "skills");
  const discoverPath = path.join(root, "scripts", "discover.mjs");
  if (fs.existsSync(skillsDir) && fs.existsSync(discoverPath)) {
    const { discoverLibrary, readLibraryMeta, buildLibraryData } = await import(pathToFileURL(discoverPath).href);
    const lib = discoverLibrary(root);
    for (const w of lib.warnings) console.error("[ai-skills-library] Warning: " + w);
    if (lib.errors.length) {
      for (const e of lib.errors) console.error("[ai-skills-library] Error: " + e);
      console.error("[ai-skills-library] Fix the skill files listed above and restart the server.");
      process.exit(1);
    }
    if (lib.skills.length) return createServerFactory(buildLibraryData(lib, readLibraryMeta(root)));
    console.error("[ai-skills-library] No skills found in skills/; using the bundled library.");
  }
  return createServer;
}

const factory = await loadServerFactory();
serveStdio(factory, {
  onerror: (error) => console.error("[ai-skills-library]", error)
});
