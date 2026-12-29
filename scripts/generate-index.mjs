#!/usr/bin/env node
// Regenerates index.json and INDEX.md from the SKILL.md files.
// Usage: node scripts/generate-index.mjs [--check]
//   --check  exit 1 if the committed files differ from the generated ones (writes nothing).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { discoverLibrary, readLibraryMeta } from "./discover.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const lib = discoverLibrary(root);
for (const w of lib.warnings) console.warn("Warning: " + w);
if (lib.errors.length) {
  for (const e of lib.errors) console.error("Error: " + e);
  process.exit(1);
}

const meta = readLibraryMeta(root);
meta.site = meta.site ?? "https://dascentone.github.io/ai-skills-library/";
const { mcpServer, site, ...rest } = meta;
const index = {
  ...rest,
  skillCount: lib.skills.length,
  domains: lib.domains.map((d) => ({
    id: d.id,
    domain: d.domain,
    title: d.title,
    description: d.description,
    readme: "skills/" + d.id + "/README.md",
    skills: d.skills.map((s) => ({ name: s.name, title: s.title, description: s.description, tags: s.tags, path: s.path })),
  })),
  ...(mcpServer ? { mcpServer } : {}),
  site,
};
const json = JSON.stringify(index, null, 2) + "\n";

let md = "# Skills Index\n\nFull catalog of the AI Skills Library, grouped by domain. Machine-readable version: [index.json](index.json).\n\n";
md += "This file is generated from the SKILL.md files by `node scripts/generate-index.mjs`.\n\n";
md += "| Domain | Skills |\n| --- | --- |\n";
for (const d of lib.domains) md += "| [" + d.title + "](skills/" + d.id + "/README.md) | " + d.skillCount + " |\n";
md += "\n";
for (const d of lib.domains) {
  md += "## " + d.id + ": " + d.title + "\n\n" + (d.description ? d.description + " " : "") + "Domain overview: [" + d.id + "/README.md](skills/" + d.id + "/README.md).\n\n";
  for (const s of d.skills) md += "- [" + s.name + "](" + s.path + "): " + s.description + "\n";
  md += "\n";
}
md += "## License\n\nThis library is licensed under the [MIT License](LICENSE)" + (meta.copyright ? ", " + meta.copyright : "") + ". See [licenses/README.md](licenses/README.md), [licenses/third-party.md](licenses/third-party.md), and [licenses/media-and-assets.md](licenses/media-and-assets.md).\n";
md += "\n## Remote MCP server\n\n- [mcp-server/README.md](mcp-server/README.md): Public, read-only MCP server for deploying this library to Cloudflare Workers.\n";
md += "\n## Website\n\n- [Site and editor](https://dascentone.github.io/ai-skills-library/): browse, search, and edit skills.\n";

const outputs = [["index.json", json], ["INDEX.md", md]];
let stale = false;
for (const [file, text] of outputs) {
  const p = path.join(root, file);
  const current = fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
  if (current === text) continue;
  if (check) { stale = true; console.error(file + " is out of date."); }
  else { fs.writeFileSync(p, text); console.log("Updated " + file); }
}
if (check && stale) process.exit(1);
console.log((check ? "Checked " : "Generated ") + lib.skills.length + " skills in " + lib.domains.length + " domains.");
