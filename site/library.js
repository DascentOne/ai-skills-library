// Shared browser logic: frontmatter parsing, catalog generation, and skill validation.
// Mirrors scripts/discover.mjs and scripts/generate-index.mjs so the editor can
// regenerate index.json and INDEX.md in the same commit as a skill change.
(function (global) {
  "use strict";

  const NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  const SECTIONS = ["Purpose", "When to use", "Inputs", "Workflow", "Best practices", "Pitfalls", "Quality checklist", "Expected output"];

  function normalizeText(text) {
    return String(text).replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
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

  function parseFrontmatter(text) {
    const src = normalizeText(text);
    const lines = src.split("\n");
    if ((lines[0] || "").trim() !== "---") return { data: {}, body: src, error: "Missing frontmatter: the file must start with ---" };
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
      const value = m[2];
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

  function yamlString(value) {
    return '"' + String(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, " ") + '"';
  }

  function buildSkillMarkdown(f) {
    const tags = (f.tags || []).map((t) => String(t).trim()).filter(Boolean);
    const body = normalizeText(f.body || "").replace(/^\n+/, "").replace(/\s+$/, "");
    return "---\nname: " + f.name.trim() + "\ndescription: " + yamlString(f.description.trim()) + "\ndomain: " + f.domain.trim() +
      "\ntags: [" + tags.join(", ") + "]\n---\n" + body + "\n";
  }

  function wordCount(text) {
    const m = normalizeText(text).replace(/^---[\s\S]*?\n---/, "").match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu);
    return m ? m.length : 0;
  }

  // fields: { name, description, domain, tags, body, folder, domainFolder, originalName, isNew }
  // library: { domains: [{ id, skills: [{ name }] }] }
  function validateSkill(f, library) {
    const errors = [];
    const warnings = [];
    const name = (f.name || "").trim();
    if (!name) errors.push("Name is required.");
    else if (!NAME_RE.test(name)) errors.push("Name must be kebab-case: lowercase letters, digits, and single hyphens (for example code-review).");
    if (f.isNew && name && library) {
      for (const d of library.domains) for (const s of d.skills) if (s.name === name) errors.push('A skill named "' + name + '" already exists in ' + d.id + ".");
    }
    const desc = (f.description || "").trim();
    if (!desc) errors.push("Description is required.");
    else if (!/^use (when|this|for)\b/i.test(desc)) warnings.push('Start the description with "Use when" so agents know when to load the skill.');
    if (!(f.domainFolder || "").trim()) errors.push("Choose a domain.");
    else if (!NAME_RE.test(f.domainFolder.trim())) errors.push("Domain folder must be kebab-case, optionally with a numeric prefix such as 08-data.");
    const body = normalizeText(f.body || "");
    if (!body.trim()) errors.push("The skill content is empty.");
    if (!/^#\s+\S/m.test(body)) warnings.push("Add a title as a level-1 heading (# Title).");
    const missing = SECTIONS.filter((s) => !new RegExp("^##\\s+" + s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*$", "mi").test(body));
    if (missing.length) warnings.push("Missing recommended sections: " + missing.join(", ") + ".");
    const words = wordCount(body);
    if (words && (words < 350 || words > 600)) warnings.push("The skill has about " + words + " words; the library guideline is roughly 350-600.");
    if (!(f.tags || []).length) warnings.push("Add a few tags to help search.");
    if (/<script\b/i.test(body)) warnings.push("The content contains a <script> tag. The site will not run it, but check that it is intended.");
    return { errors, warnings, words };
  }

  function validateDomain(d, library) {
    const errors = [];
    const id = (d.id || "").trim();
    if (!id) errors.push("Domain folder is required.");
    else if (!NAME_RE.test(id)) errors.push("Domain folder must be kebab-case, for example 08-data-science.");
    if (library && library.domains.some((x) => x.id === id)) errors.push('Domain folder "' + id + '" already exists.');
    if (!(d.title || "").trim()) errors.push("Domain title is required.");
    return errors;
  }

  function domainReadme(domain, skills) {
    let md = "# " + domain.title + "\n\n" + (domain.description ? domain.description.trim() + "\n\n" : "");
    md += "This folder is self-contained: you can upload it on its own and every skill inside works independently.\n\n";
    md += "## Skills (" + skills.length + ")\n\n| Skill | Use it when |\n| --- | --- |\n";
    for (const s of skills) md += "| [" + s.name + "](" + s.name + "/SKILL.md) | " + s.description.replace(/\|/g, "/") + " |\n";
    md += "\n## Structure\n\n```\n" + domain.id + "/\n  README.md\n";
    for (const s of skills) md += "  " + s.name + "/\n    SKILL.md\n";
    md += "```\n\n## Skill format\n\nEach `SKILL.md` starts with YAML frontmatter (`name`, `description`, `domain`, `tags`) followed by: Purpose, When to use, Inputs, Workflow, Best practices, Pitfalls, Quality checklist, and Expected output.\n";
    return md;
  }

  // Update the generated parts of an existing domain README, keeping custom notes.
  function updateDomainReadme(existing, domain, skills) {
    if (!existing) return domainReadme(domain, skills);
    let md = normalizeText(existing);
    let table = "## Skills (" + skills.length + ")\n\n| Skill | Use it when |\n| --- | --- |\n";
    for (const s of skills) table += "| [" + s.name + "](" + s.name + "/SKILL.md) | " + s.description.replace(/\|/g, "/") + " |\n";
    if (/^## Skills \(\d+\)[\s\S]*?(?=\n## |$(?![\s\S]))/m.test(md)) {
      md = md.replace(/^## Skills \(\d+\)[\s\S]*?(?=\n## |$(?![\s\S]))/m, table.trimEnd() + "\n");
    } else {
      md = md.trimEnd() + "\n\n" + table;
    }
    let structure = "## Structure\n\n```\n" + domain.id + "/\n  README.md\n";
    for (const s of skills) structure += "  " + s.name + "/\n    SKILL.md\n";
    structure += "```\n";
    if (/^## Structure\n\n```[\s\S]*?```\n?/m.test(md)) {
      md = md.replace(/^## Structure\n\n```[\s\S]*?```\n?/m, structure);
    }
    return md.endsWith("\n") ? md : md + "\n";
  }

  // library: { meta, domains: [{ id, domain, title, description, skills: [{name,title,description,tags,path}] }] }
  function generateIndexJson(library) {
    const meta = library.meta || {};
    const out = {};
    for (const k of ["name", "version", "language", "license", "licenseFile", "copyright", "licenseInfo"]) if (meta[k] !== undefined) out[k] = meta[k];
    out.skillCount = library.domains.reduce((n, d) => n + d.skills.length, 0);
    out.domains = library.domains.map((d) => ({
      id: d.id, domain: d.domain, title: d.title, description: d.description, readme: "skills/" + d.id + "/README.md",
      skills: d.skills.map((s) => ({ name: s.name, title: s.title, description: s.description, tags: s.tags, path: s.path })),
    }));
    if (meta.mcpServer !== undefined) out.mcpServer = meta.mcpServer;
    if (meta.site !== undefined) out.site = meta.site;
    return JSON.stringify(out, null, 2) + "\n";
  }

  function generateIndexMd(library) {
    const meta = library.meta || {};
    const domains = library.domains;
    let md = "# Skills Index\n\nFull catalog of the AI Skills Library, grouped by domain. Machine-readable version: [index.json](index.json).\n\n";
    md += "This file is generated from the SKILL.md files by `node scripts/generate-index.mjs`.\n\n";
    md += "| Domain | Skills |\n| --- | --- |\n";
    for (const d of domains) md += "| [" + d.title + "](skills/" + d.id + "/README.md) | " + d.skills.length + " |\n";
    md += "\n";
    for (const d of domains) {
      md += "## " + d.id + ": " + d.title + "\n\n" + (d.description ? d.description + " " : "") + "Domain overview: [" + d.id + "/README.md](skills/" + d.id + "/README.md).\n\n";
      for (const s of d.skills) md += "- [" + s.name + "](" + s.path + "): " + s.description + "\n";
      md += "\n";
    }
    md += "## License\n\nThis library is licensed under the [MIT License](LICENSE)" + (meta.copyright ? ", " + meta.copyright : "") + ". See [licenses/README.md](licenses/README.md), [licenses/third-party.md](licenses/third-party.md), and [licenses/media-and-assets.md](licenses/media-and-assets.md).\n";
    md += "\n## Remote MCP server\n\n- [mcp-server/README.md](mcp-server/README.md): Public, read-only MCP server for deploying this library to Cloudflare Workers.\n";
    md += "\n## Website\n\n- [Site and editor](https://dascentone.github.io/ai-skills-library/): browse, search, and edit skills.\n";
    return md;
  }

  // ---------- MCP bundle ----------
  // Mirrors scripts/discover.mjs and mcp-server/scripts/build.mjs.
  function normalizeSearch(text) {
    return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[-_]+/g, " ");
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

  // Data served by both the Worker and the local stdio server.
  function buildLibraryData(lib, meta) {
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

  function readDomainMeta(folder, files) {
    const slug = folder.replace(/^\d+-/, "");
    let title = slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    let description = "";
    const readme = "skills/" + folder + "/README.md";
    if (files.has(readme)) {
      const text = normalizeText(files.get(readme));
      const h = /^#\s+(.+)$/m.exec(text);
      if (h) title = h[1].trim();
      description = firstParagraph(text.replace(/^#\s+.+$/m, ""));
    }
    return { id: folder, domain: slug, title, description };
  }

  // files: Map of path -> content for index.json, skill files, and domain READMEs.
  // allPaths: every file path in the resulting commit.
  function generateMcpBundle(files, allPaths) {
    const paths = [...(allPaths || files.keys())];
    const errors = [];
    const warnings = [];
    const domains = [];
    const skills = [];
    const names = new Map();

    const folderSet = new Set();
    const skillDirs = new Map();
    for (const p of paths) {
      const parts = p.split("/");
      if (parts[0] !== "skills") continue;
      if (parts.length >= 3 && !parts[1].startsWith(".")) {
        folderSet.add(parts[1]);
        if (!skillDirs.has(parts[1])) skillDirs.set(parts[1], new Set());
        if (parts.length >= 4 && !parts[2].startsWith(".")) skillDirs.get(parts[1]).add(parts[2]);
      }
    }
    const folders = [...folderSet].sort((a, b) => a.localeCompare(b, "en"));

    // Keep the order of the existing index where possible, so catalogs stay stable.
    let previous = { domains: [] };
    try { previous = JSON.parse(files.get("index.json")); } catch {}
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
      const meta = readDomainMeta(folder, files);
      const domainSkills = [];
      const entries = [...(skillDirs.get(folder) || [])]
        .sort(byPrevious(skillOrder, (n) => folder + "/" + n));
      for (const dir of entries) {
        const rel = "skills/" + folder + "/" + dir + "/SKILL.md";
        const file = rel;
        if (!files.has(file)) { warnings.push(rel + " not found; folder skipped."); continue; }
        const raw = normalizeText(files.get(file));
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
    if (errors.length) throw new Error("Cannot build the MCP bundle: " + errors.join("; "));
    if (!skills.length) throw new Error("Cannot build the MCP bundle: no skills found.");
    const meta = { name: "ai-skills-library", version: "1.0.0", language: "en" };
    try {
      const old = JSON.parse(files.get("index.json"));
      for (const k of ["name", "version", "language", "license", "copyright"]) {
        if (old[k] !== undefined) meta[k] = old[k];
      }
    } catch {}
    return JSON.stringify(buildLibraryData({ domains, skills }, meta)) + "\n";
  }

  global.SkillLib = {
    generateMcpBundle,
    NAME_RE, SECTIONS, normalizeText, parseFrontmatter, buildSkillMarkdown, validateSkill, validateDomain,
    domainReadme, updateDomainReadme, generateIndexJson, generateIndexMd, wordCount,
  };
})(window);
