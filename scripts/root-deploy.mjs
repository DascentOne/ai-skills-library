#!/usr/bin/env node
// Builds or deploys the whole repository, for the Deploy to Cloudflare button at the repository root.
// The Cloudflare dependencies stay in mcp-server/, so local npx users only install the light root dependencies.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const server = path.join(root, "mcp-server");
const action = process.argv[2];
if (action !== "build" && action !== "deploy") {
  console.error("Usage: node scripts/root-deploy.mjs build|deploy [wrangler options]");
  process.exit(1);
}

function run(cmd, args) {
  const r = spawnSync(cmd, args, { cwd: server, stdio: "inherit", shell: process.platform === "win32" });
  if (r.error) console.error(r.error.message);
  if (r.status !== 0) process.exit(r.status ?? 1);
}

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const wrangler = path.join(server, "node_modules", "wrangler", "bin", "wrangler.js");
if (!fs.existsSync(wrangler) || !fs.existsSync(path.join(server, "node_modules", "agents"))) {
  run(npm, ["ci", "--include=dev"]);
}
if (action === "build") {
  // An explicit path also supports the custom build command in the repository's wrangler.jsonc.
  run(process.execPath, ["scripts/build.mjs"]);
  if (!process.argv.includes("--bundle-only")) run(npm, ["run", "typecheck"]);
} else {
  run(process.execPath, ["scripts/build.mjs", "--owner-config"]);
  const r = spawnSync(process.execPath, [wrangler, "deploy", ...process.argv.slice(3)], { cwd: server, stdio: "inherit" });
  if (r.error) console.error(r.error.message);
  process.exit(r.status ?? 1);
}
