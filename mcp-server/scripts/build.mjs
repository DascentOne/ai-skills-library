#!/usr/bin/env node
// Builds the skill bundle used by the Worker and the local stdio server.
//
// In a full checkout of the repository, skills/<domain>/<name>/SKILL.md are discovered
// and written to src/library-data.json (committed, so mcp-server/ also works on its own,
// for example when deployed with the "Deploy to Cloudflare" button).
// When the parent repository is not present, the committed bundle is used as is.
//
// Options:
//   --check        fail if the committed bundle is out of date (does not write)
//   --write        always refresh the committed bundle
//   --owner-config route this deploy to wrangler.owner.jsonc when it runs from the
//                  owner's repository (used by "npm run deploy")
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const serverDir = path.resolve(here, "..");
const root = path.resolve(serverDir, "..");
const args = new Set(process.argv.slice(2));

const bundlePath = path.join(serverDir, "src", "library-data.json");
const discoverPath = path.join(root, "scripts", "discover.mjs");
const skillsDir = path.join(root, "skills");
const hasSources = fs.existsSync(discoverPath) && fs.existsSync(skillsDir);


async function generate() {
  const { discoverLibrary, normalizeSearch, readLibraryMeta } = await import(pathToFileURL(discoverPath).href);
  const lib = discoverLibrary(root);
  for (const w of lib.warnings) console.warn("Warning: " + w);
  if (lib.errors.length) {
    for (const e of lib.errors) console.error("Error: " + e);
    console.error("Build failed: fix the skill files listed above.");
    process.exit(1);
  }
  if (!lib.skills.length) {
    console.error("Build failed: no skills found under skills/.");
    process.exit(1);
  }
  const meta = readLibraryMeta(root);
  const data = {
    name: meta.name,
    version: meta.version,
    language: meta.language,
    license: meta.license ?? null,
    copyright: meta.copyright ?? null,
    domains: lib.domains.map((d) => ({ id: d.id, domain: d.domain, title: d.title, description: d.description, skillCount: d.skillCount })),
    skills: lib.skills.map((s) => ({
      name: s.name,
      title: s.title,
      domain: s.domain,
      domainId: s.domainId,
      description: s.description,
      tags: s.tags,
      path: s.path,
      content: s.content,
      search: {
        name: normalizeSearch(s.name),
        title: normalizeSearch(s.title),
        tags: normalizeSearch(s.tags.join(" ")),
        description: normalizeSearch(s.description),
        domain: normalizeSearch([s.domain, s.domainId].join(" ")),
        body: normalizeSearch(s.body),
      },
    })),
  };
  return {
    text: JSON.stringify(data) + "\n",
    skills: data.skills.length,
    domains: data.domains.length,
  };
}

function bundleCounts(text) {
  try {
    const data = JSON.parse(text);
    return { skills: data.skills.length, domains: data.domains.length };
  } catch {
    return null;
  }
}

if (hasSources) {
  const gen = await generate();
  const current = fs.existsSync(bundlePath) ? fs.readFileSync(bundlePath, "utf8") : "";
  if (args.has("--check")) {
    if (current !== gen.text) {
      console.error("The committed bundle mcp-server/src/library-data.json is out of date. Run \"npm run bundle\" in mcp-server/ and commit the result.");
      process.exit(1);
    }
    console.log("Bundle is up to date: " + gen.skills + " skills in " + gen.domains + " domains.");
  } else {
    if (current !== gen.text) {
      fs.mkdirSync(path.dirname(bundlePath), { recursive: true });
      fs.writeFileSync(bundlePath, gen.text);
    }
    console.log("Bundled " + gen.skills + " skills in " + gen.domains + " domains.");
  }
} else {
  if (!fs.existsSync(bundlePath)) {
    console.error("Build failed: neither the skills/ folder nor the committed bundle src/library-data.json is available.");
    process.exit(1);
  }
  const c = bundleCounts(fs.readFileSync(bundlePath, "utf8"));
  if (!c || !c.skills) {
    console.error("Build failed: the committed bundle src/library-data.json is unreadable.");
    process.exit(1);
  }
  if (args.has("--check")) console.log("Using the committed bundle (no skills/ folder next to mcp-server/).");
  console.log("Using the committed bundle: " + c.skills + " skills in " + c.domains + " domains.");
}

// Owner deployment: keep the owner's workers.dev route disabled across automatic deploys.
// wrangler deploy (and preview) follow a generated redirect file, .wrangler/deploy/config.json,
// when it sits next to wrangler.jsonc. It is written only when this checkout's git remote is
// the owner's repository, so copies made by other people (forks, the Deploy to Cloudflare
// button, which creates a new repository in their account) keep the shared configuration.
if (!args.has("--check")) {
  const OWNER_REMOTE = /github\.com[/:]DascentOne\/ai-skills-library(?:\.git)?\/?$/i;
  const redirectDir = path.join(serverDir, ".wrangler", "deploy");
  const redirectFile = path.join(redirectDir, "config.json");
  let remotes = "";
  try {
    remotes = execFileSync("git", ["remote", "-v"], { cwd: serverDir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch {}
  const forced = process.env.MCP_OWNER_DEPLOY;
  const isOwner = forced === "1" || (forced !== "0" && remotes.split(/\s+/).some((u) => OWNER_REMOTE.test(u)));
  if (isOwner) {
    fs.mkdirSync(redirectDir, { recursive: true });
    fs.writeFileSync(redirectFile, JSON.stringify({ configPath: "../../wrangler.owner.jsonc" }, null, 2) + "\n");
    console.log("Owner repository detected: deploying with wrangler.owner.jsonc (workers.dev route stays disabled).");
  } else if (fs.existsSync(redirectFile)) {
    fs.rmSync(redirectFile);
  }
}
