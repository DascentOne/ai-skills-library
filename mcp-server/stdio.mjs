#!/usr/bin/env node
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createServer, SERVE_VERSION } from "./src/tools.mjs";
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
serveStdio(createServer, {
  onerror: (error) => console.error("[ai-skills-library]", error)
});
