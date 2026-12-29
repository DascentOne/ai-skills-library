// Discovers skills from skills/<domain>/<name>/SKILL.md.
// The SKILL.md frontmatter is the source of truth. Shared by the index generator
// and the MCP server build. Node.js only; no dependencies.
import fs from "node:fs";
import path from "node:path";

export const NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function normalizeText(text) {
  return text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
}

export function normalizeSearch(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[-_]+/g, " ");
}

function unquote(value) {
  const v = value.trim();
  if (v.length >= 2 && v.startsWith('"') && v.endsWith('"')) {
    return v.slice(1, -1).replace(/\\(["\\/nrt])/g, (_, c) => ({ '"': '"', "\\": "\\", "/": "/", n: "\n", r: "\r", t: "\t" })[c]);
  }
  if (v.length >= 2 && v.startsWith("'") && v.endsWith("'")) return v.slice(1, -1).replace(/''/g, "'");
  return v.replace(/\s+#.*$/, "").trim();
}

function parseList(value) {
  const v = value.trim();
  if (!v) return [];
  const inner = v.startsWith("[") && v.endsWith("]") ? v.slice(1, -1) : v;
  const items = [];
  let cur = "";
  let quote = null;
  for (const ch of inner) {
    if (quote) {
      cur += ch;
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
    } else if (ch === ",") {
      items.push(cur);
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) items.push(cur);
  return items.map(unquote).filter(Boolean);
}

// Minimal YAML frontmatter reader for the fields used by skills:
// plain, quoted, folded (>) and literal (|) scalars, and inline or dashed lists.
export function parseFrontmatter(text) {
  const src = normalizeText(text);
  const lines = src.split("\n");
  if (lines[0].trim() !== "---") return { data: {}, body: src, error: "Missing frontmatter: the file must start with ---" };
  let end = -1;
  for (let i = 1; i < lines.length; i++) {
    if (/^(---|\.\.\.)\s*$/.test(lines[i])) { end = i; break; }
  }
  if (end < 0) return { data: {}, body: src, error: "Frontmatter is not closed with ---" };
  const data = {};
  const fm = lines.slice(1, end);
  for (let i = 0; i < fm.length; i++) {
    const line = fm[i];
    if (!line.trim() || line.trim().startsWith("#") || /^\s/.test(line)) continue;
    const m = /^([A-Za-z0-9_-]+)\s*:\s*(.*)$/.exec(line);
    if (!m) continue;
    const key = m[1];
    let value = m[2];
    const block = [];
    let j = i + 1;
    while (j < fm.length && (/^\s+\S/.test(fm[j]) || !fm[j].trim())) { block.push(fm[j]); j++; }
    if (/^[>|][-+]?\s*$/.test(value.trim())) {
      const parts = block.map((l) => l.trim()).filter(Boolean);
      data[key] = value.trim().startsWith(">") ? parts.join(" ") : parts.join("\n");
      i = j - 1;
    } else if (!value.trim() && block.some((l) => /^\s*-\s+/.test(l))) {
      data[key] = block.filter((l) => /^\s*-\s+/.test(l)).map((l) => unquote(l.replace(/^\s*-\s+/, "")));
      i = j - 1;
    } else if (value.trim().startsWith("[")) {
      data[key] = parseList(value);
    } else {
      data[key] = unquote(value);
    }
  }
  if (typeof data.tags === "string") data.tags = parseList(data.tags);
  return { data, body: lines.slice(end + 1).join("\n").replace(/^\n+/, ""), error: null };
}

function firstParagraph(markdown) {
  const lines = markdown.split("\n");
  let started = false;
  const out = [];
  for (const line of lines) {
    const t = line.trim();
    if (!started) {
      if (!t || t.startsWith("#") || t.startsWith("```")) continue;
      started = true;
    }
    if (!t) break;
    if (/^(#|```|\||[-*]\s|\d+\.\s)/.test(t)) break;
    out.push(t);
  }
  return out.join(" ").replace(/[*_`]/g, "").trim();
}

function readDomainMeta(skillsDir, folder) {
  const slug = folder.replace(/^\d+-/, "");
  let title = slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  let description = "";
  const readme = path.join(skillsDir, folder, "README.md");
  if (fs.existsSync(readme)) {
    const text = normalizeText(fs.readFileSync(readme, "utf8"));
    const h = /^#\s+(.+)$/m.exec(text);
    if (h) title = h[1].trim();
    description = firstParagraph(text.replace(/^#\s+.+$/m, ""));
  }
  return { id: folder, domain: slug, title, description };
}

export function discoverLibrary(root) {
  const skillsDir = path.join(root, "skills");
  const errors = [];
  const warnings = [];
  const domains = [];
  const skills = [];
  const names = new Map();
  if (!fs.existsSync(skillsDir)) return { domains, skills, errors: ["Missing skills/ directory"], warnings };

  const folders = fs.readdirSync(skillsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("."))
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b, "en"));

  // Keep the order of the existing index where possible, so catalogs stay stable.
  let previous = { domains: [] };
  try { previous = JSON.parse(fs.readFileSync(path.join(root, "index.json"), "utf8")); } catch {}
  const domainOrder = new Map((previous.domains ?? []).map((d, i) => [d.id, i]));
  const skillOrder = new Map();
  for (const d of previous.domains ?? []) (d.skills ?? []).forEach((s, i) => skillOrder.set(d.id + "/" + s.name, i));
  const byPrevious = (order, key) => (a, b) => {
    const ia = order.has(key(a)) ? order.get(key(a)) : Infinity;
    const ib = order.has(key(b)) ? order.get(key(b)) : Infinity;
    return ia - ib || a.localeCompare(b, "en", { numeric: true });
  };
  folders.sort(byPrevious(domainOrder, (f) => f));

  for (const folder of folders) {
    const meta = readDomainMeta(skillsDir, folder);
    const domainSkills = [];
    const entries = fs.readdirSync(path.join(skillsDir, folder), { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("."))
      .map((d) => d.name)
      .sort(byPrevious(skillOrder, (n) => folder + "/" + n));
    for (const dir of entries) {
      const rel = "skills/" + folder + "/" + dir + "/SKILL.md";
      const file = path.join(skillsDir, folder, dir, "SKILL.md");
      if (!fs.existsSync(file)) { warnings.push(rel + " not found; folder skipped."); continue; }
      const raw = normalizeText(fs.readFileSync(file, "utf8"));
      const { data, body, error } = parseFrontmatter(raw);
      if (error) { errors.push(rel + ": " + error); continue; }
      const name = typeof data.name === "string" ? data.name.trim() : "";
      const description = typeof data.description === "string" ? data.description.trim() : "";
      if (!name) { errors.push(rel + ": frontmatter is missing 'name'."); continue; }
      if (!NAME_RE.test(name)) { errors.push(rel + ": name '" + name + "' must be kebab-case."); continue; }
      if (name !== dir) { errors.push(rel + ": name '" + name + "' does not match its folder '" + dir + "'."); continue; }
      if (!description) { errors.push(rel + ": frontmatter is missing 'description'."); continue; }
      if (names.has(name)) { errors.push(rel + ": duplicate skill name '" + name + "' (also " + names.get(name) + ")."); continue; }
      names.set(name, rel);
      if (typeof data.domain === "string" && data.domain.trim() && data.domain.trim() !== meta.domain && data.domain.trim() !== folder) {
        warnings.push(rel + ": domain '" + data.domain + "' differs from folder '" + folder + "'; using the folder.");
      }
      const h = /^#\s+(.+)$/m.exec(body);
      const title = h ? h[1].trim() : name;
      const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];
      const skill = { name, title, domain: meta.domain, domainId: folder, description, tags, path: rel, content: raw, body };
      domainSkills.push(skill);
      skills.push(skill);
    }
    domains.push({ ...meta, skillCount: domainSkills.length, skills: domainSkills });
  }
  return { domains, skills, errors, warnings };
}

export function readLibraryMeta(root) {
  const meta = { name: "ai-skills-library", version: "1.0.0", language: "en" };
  try {
    const old = JSON.parse(fs.readFileSync(path.join(root, "index.json"), "utf8"));
    for (const k of ["name", "version", "language", "license", "licenseFile", "copyright", "licenseInfo", "mcpServer", "site"]) {
      if (old[k] !== undefined) meta[k] = old[k];
    }
  } catch {}
  return meta;
}

// Data served by both the Worker and the local stdio server.
export function buildLibraryData(lib, meta) {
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
  return data;
}
