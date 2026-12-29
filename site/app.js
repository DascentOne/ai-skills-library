/* AI Skills Library site: browse, search, read, edit, and commit skills. */
(function () {
  "use strict";

  const CFG = window.SITE_CONFIG;
  const L = window.SkillLib;
  const REPO_URL = "https://github.com/" + CFG.owner + "/" + CFG.repo;
  const API = "https://api.github.com";
  const TOKEN_KEY = "asl.github.token";
  const main = document.getElementById("main");

  const DOCS = [
    { slug: "using-the-site", title: "Using the site", path: "docs/using-the-site.md", group: "For people" },
    { slug: "editing-skills", title: "Editing skills on the site", path: "docs/editing-skills.md", group: "For people" },
    { slug: "github-token-setup", title: "GitHub token setup", path: "docs/github-token-setup.md", group: "For people" },
    { slug: "adding-skills-manually", title: "Adding skills manually", path: "docs/adding-skills-manually.md", group: "For people" },
    { slug: "connecting-mcp", title: "Connecting the MCP server", path: "docs/connecting-mcp.md", group: "For people" },
    { slug: "deployment", title: "Deployment", path: "docs/deployment.md", group: "For people" },
    { slug: "owner-guide", title: "Owner guide: switch and access key", path: "docs/owner-guide.md", group: "For people" },
    { slug: "troubleshooting", title: "Troubleshooting", path: "docs/troubleshooting.md", group: "For people" },
    { slug: "ai-agents", title: "Guide for AI agents", path: "docs/ai-agents.md", group: "For AI" },
    { slug: "agents-md", title: "AGENTS.md", path: "AGENTS.md", group: "For AI" },
    { slug: "llms-txt", title: "llms.txt", path: "llms.txt", group: "For AI" },
  ];

  const state = {
    library: null, // { meta, domains: [...with skills incl. content] }
    byName: new Map(),
    source: "site",
    browse: { q: "", domain: "" },
    editor: null,
  };

  // ---------- utilities ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const norm = (s) => String(s ?? "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[-_]+/g, " ");

  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => (t.hidden = true), 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast("Copied to clipboard");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      toast("Copied to clipboard");
    }
  }

  function download(filename, text) {
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function renderMarkdown(md, basePath) {
    const html = window.marked.parse(L.normalizeText(md), { gfm: true, breaks: false });
    // Drop inline event-handler attributes before sanitizing, so the browser does not log blocked handler attempts.
    const noHandlers = html.replace(/<[a-zA-Z][^>]*>/g, (tag) => tag.replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, ""));
    const clean = window.DOMPurify.sanitize(noHandlers, { USE_PROFILES: { html: true }, FORBID_TAGS: ["style", "form", "input"], ADD_ATTR: ["checked", "disabled"] });
    const tpl = document.createElement("template");
    tpl.innerHTML = clean;
    const baseDir = basePath ? basePath.split("/").slice(0, -1).join("/") + "/" : "";
    tpl.content.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (/^(https?:|mailto:)/i.test(href)) { a.setAttribute("rel", "noopener noreferrer"); if (/^https?:/i.test(href)) a.setAttribute("target", "_blank"); return; }
      if (href.startsWith("#")) return;
      const resolved = resolvePath(baseDir, href);
      const skill = /^skills\/[^/]+\/([^/]+)\/SKILL\.md$/.exec(resolved);
      if (skill && state.byName.has(skill[1])) { a.setAttribute("href", "#/skill/" + encodeURIComponent(skill[1])); return; }
      const doc = DOCS.find((d) => d.path === resolved);
      if (doc) { a.setAttribute("href", "#/docs/" + doc.slug); return; }
      a.setAttribute("href", resolved);
    });
    tpl.content.querySelectorAll("img[src]").forEach((img) => {
      const src = img.getAttribute("src");
      if (/^(https?:|data:)/i.test(src)) return;
      if (/\.(png|jpe?g|gif|webp|svg|avif)([?#].*)?$/i.test(src)) img.setAttribute("src", resolvePath(baseDir, src));
      else img.removeAttribute("src");
    });
    tpl.content.querySelectorAll("input[type=checkbox]").forEach((i) => i.setAttribute("disabled", ""));
    const div = document.createElement("div");
    div.appendChild(tpl.content);
    return div.innerHTML;
  }

  function resolvePath(baseDir, rel) {
    const parts = (rel.startsWith("/") ? rel.slice(1) : baseDir + rel).split("/");
    const out = [];
    for (const p of parts) {
      if (!p || p === ".") continue;
      if (p === "..") out.pop();
      else out.push(p);
    }
    return out.join("/");
  }

  function stripFrontmatter(text) {
    const f = L.parseFrontmatter(text);
    return f.error ? L.normalizeText(text) : f.body;
  }

  // ---------- data loading ----------
  async function fetchText(path) {
    const r = await fetch(path, { cache: "no-cache" });
    if (!r.ok) throw new Error("Could not load " + path + " (" + r.status + ")");
    return r.text();
  }

  function skillFromContent(path, content, domainFolder) {
    const text = L.normalizeText(content);
    const { data, body } = L.parseFrontmatter(text);
    const parts = path.split("/");
    const folder = parts[2];
    const h = /^#\s+(.+)$/m.exec(body);
    return {
      name: (data.name || folder).trim(),
      title: h ? h[1].trim() : folder,
      description: (data.description || "").trim(),
      tags: Array.isArray(data.tags) ? data.tags : [],
      path,
      domainId: domainFolder,
      content: text,
      body,
    };
  }

  async function discoverFromGitHub() {
    const r = await fetch(API + "/repos/" + CFG.owner + "/" + CFG.repo + "/git/trees/" + encodeURIComponent(CFG.branch) + "?recursive=1", {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!r.ok) throw new Error("GitHub tree request failed");
    const tree = await r.json();
    const files = tree.tree.filter((t) => t.type === "blob").map((t) => t.path);
    const skillPaths = files.filter((p) => /^skills\/[^/]+\/[^/]+\/SKILL\.md$/.test(p));
    const readmes = new Set(files.filter((p) => /^skills\/[^/]+\/README\.md$/.test(p)));
    return { skillPaths, readmes };
  }

  function domainMeta(id, readme) {
    const slug = id.replace(/^\d+-/, "");
    let title = slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    let description = "";
    if (readme) {
      const text = L.normalizeText(readme);
      const h = /^#\s+(.+)$/m.exec(text);
      if (h) title = h[1].trim();
      const lines = text.replace(/^#\s+.+$/m, "").split("\n");
      const para = [];
      for (const line of lines) {
        const t = line.trim();
        if (!para.length && (!t || t.startsWith("#"))) continue;
        if (!t || /^(#|\||[-*]\s)/.test(t)) break;
        para.push(t);
      }
      description = para.join(" ").replace(/[*_`]/g, "");
    }
    return { id, domain: slug, title, description };
  }

  async function loadLibrary() {
    const meta = JSON.parse(await fetchText("index.json"));
    let domains = meta.domains.map((d) => ({ ...d, skills: d.skills.map((s) => ({ ...s, domainId: d.id })) }));
    // Discover skill files that are not yet in index.json, using the public GitHub tree.
    try {
      const { skillPaths, readmes } = await discoverFromGitHub();
      const known = new Set(domains.flatMap((d) => d.skills.map((s) => s.path)));
      const missing = skillPaths.filter((p) => !known.has(p));
      const knownDomains = new Set(domains.map((d) => d.id));
      const newDomains = [...new Set(skillPaths.map((p) => p.split("/")[1]))].filter((id) => !knownDomains.has(id)).sort();
      for (const id of newDomains) {
        let readme = "";
        if (readmes.has("skills/" + id + "/README.md")) readme = (await readRepoFile("skills/" + id + "/README.md", CFG.branch).catch(() => "")) || "";
        domains.push({ ...domainMeta(id, readme), readme: "skills/" + id + "/README.md", skills: [] });
      }
      for (const p of missing) {
        try {
          const content = await readRepoFile(p, CFG.branch).catch(() => null);
          const d = domains.find((x) => x.id === p.split("/")[1]);
          if (!d || !content) continue;
          const s = skillFromContent(p, content, d.id);
          if (!domains.some((x) => x.skills.some((y) => y.name === s.name))) d.skills.push(s);
        } catch {}
      }
      if (missing.length) state.source = "github";
    } catch {
      // Offline or rate-limited: the committed index is used as is.
    }
    await Promise.all(domains.flatMap((d) => d.skills.map(async (s) => {
      if (s.content) return;
      try { Object.assign(s, skillFromContent(s.path, await fetchText(s.path), d.id), { title: s.title, description: s.description, tags: s.tags }); }
      catch (e) {
        // Listed in the index but not deployed yet: read it from GitHub.
        const remote = await readRepoFile(s.path, CFG.branch).catch(() => null);
        if (remote) Object.assign(s, skillFromContent(s.path, remote, d.id));
        else { s.content = ""; s.body = ""; s.loadError = e.message; }
      }
    })));
    state.library = { meta, domains };
    state.byName = new Map(domains.flatMap((d) => d.skills.map((s) => [s.name, s])));
  }

  const allSkills = () => state.library.domains.flatMap((d) => d.skills);
  const domainOf = (s) => state.library.domains.find((d) => d.id === s.domainId);

  // ---------- search ----------
  function scoreSkill(s, terms, phrase) {
    const f = {
      name: norm(s.name), title: norm(s.title), tags: norm((s.tags || []).join(" ")),
      description: norm(s.description), domain: norm(s.domainId + " " + (domainOf(s)?.title || "")), body: norm(s.body || ""),
    };
    let score = 0, matched = 0;
    for (const t of terms) {
      let ts = 0;
      if (f.name.includes(t)) ts += 20;
      if (f.title.includes(t)) ts += 12;
      if (f.tags.includes(t)) ts += 12;
      if (f.description.includes(t)) ts += 8;
      if (f.domain.includes(t)) ts += 5;
      if (f.body.includes(t)) ts += 2;
      if (ts) matched++;
      score += ts;
    }
    if (!matched) return 0;
    if (f.name === phrase) score += 100;
    else if (f.title.includes(phrase) || f.name.includes(phrase)) score += 30;
    score += (matched / terms.length) * 20;
    return score;
  }

  function filterSkills(q, domainId) {
    let list = allSkills();
    if (domainId) list = list.filter((s) => s.domainId === domainId);
    const phrase = norm(q).trim();
    if (!phrase) return list;
    const terms = [...new Set(phrase.split(/[^\p{L}\p{N}#+.]+/u).filter(Boolean))];
    return list.map((s, i) => ({ s, i, score: scoreSkill(s, terms, phrase) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || a.i - b.i)
      .map((x) => x.s);
  }

  // ---------- views ----------
  function setNav(name) {
    document.querySelectorAll(".topbar nav a[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === name));
  }

  function skillCard(s) {
    const d = domainOf(s);
    return '<a class="card" href="#/skill/' + encodeURIComponent(s.name) + '">' +
      '<span class="badge">' + esc(d ? d.title : s.domainId) + "</span>" +
      "<h3>" + esc(s.title) + "</h3>" +
      "<p>" + esc(s.description) + "</p>" +
      '<div class="tags">' + (s.tags || []).slice(0, 5).map((t) => '<span class="tag">' + esc(t) + "</span>").join("") + "</div></a>";
  }

  function renderBrowse() {
    setNav("browse");
    const lib = state.library;
    const total = allSkills().length;
    main.innerHTML =
      '<section class="hero"><h1>Skills that tell AI agents how to do the work well</h1>' +
      "<p>Browse " + total + " skills in " + lib.domains.length + " domains. Search by keyword, read the full instructions, copy or download a skill, or connect your AI client to the MCP server.</p>" +
      '<div class="stats"><span class="stat"><strong>' + total + "</strong> skills</span><span class=\"stat\"><strong>" + lib.domains.length + "</strong> domains</span>" +
      '<span class="stat"><a href="#/connect">Run your own MCP server</a></span><span class="stat"><a href="#/editor">Edit on GitHub</a></span></div></section>' +
      '<div class="toolbar"><div class="search"><input id="q" type="search" placeholder="Search skills, for example \"code review\" or \"tiktok captions\"" aria-label="Search skills" value="' + esc(state.browse.q) + '"></div>' +
      '<select id="domainFilter" aria-label="Filter by domain"><option value="">All domains</option>' +
      lib.domains.map((d) => '<option value="' + esc(d.id) + '"' + (state.browse.domain === d.id ? " selected" : "") + ">" + esc(d.title) + "</option>").join("") +
      "</select></div>" +
      '<div class="layout"><aside class="sidebar" aria-label="Domains"><h2>Domains</h2><div id="domainList"></div></aside>' +
      '<section><p class="result-count" id="resultCount" aria-live="polite"></p><div id="results"></div></section></div>';

    const update = () => {
      const list = filterSkills(state.browse.q, state.browse.domain);
      document.getElementById("domainList").innerHTML =
        '<button class="domain-link' + (!state.browse.domain ? " active" : "") + '" data-domain=""><span>All domains</span><span class="count">' + total + "</span></button>" +
        lib.domains.map((d) => '<button class="domain-link' + (state.browse.domain === d.id ? " active" : "") + '" data-domain="' + esc(d.id) + '"><span>' + esc(d.title) + '</span><span class="count">' + d.skills.length + "</span></button>").join("");
      const d = lib.domains.find((x) => x.id === state.browse.domain);
      document.getElementById("resultCount").textContent = list.length + (list.length === 1 ? " skill" : " skills") + (d ? " in " + d.title : "") + (state.browse.q ? ' matching "' + state.browse.q + '"' : "");
      document.getElementById("results").innerHTML = list.length ? '<div class="cards">' + list.map(skillCard).join("") + "</div>" : '<div class="empty">No skills match. Try different keywords or another domain.</div>';
      document.getElementById("domainFilter").value = state.browse.domain;
    };
    document.getElementById("q").addEventListener("input", (e) => { state.browse.q = e.target.value; update(); });
    document.getElementById("domainFilter").addEventListener("change", (e) => { state.browse.domain = e.target.value; update(); });
    document.getElementById("domainList").addEventListener("click", (e) => {
      const b = e.target.closest("[data-domain]");
      if (!b) return;
      state.browse.domain = b.dataset.domain;
      update();
    });
    update();
  }

  function renderSkill(name) {
    setNav("browse");
    const s = state.byName.get(name);
    if (!s) {
      main.innerHTML = '<div class="empty"><h1>Skill not found</h1><p>No skill named "' + esc(name) + '".</p><p><a href="#/">Back to browse</a></p></div>';
      return;
    }
    const d = domainOf(s);
    const rawUrl = s.path;
    main.innerHTML =
      '<div class="skill-head"><div class="crumbs"><a href="#/">Browse</a> / <a href="#/" data-domain="' + esc(d.id) + '">' + esc(d.title) + "</a></div>" +
      "<h1>" + esc(s.title) + "</h1><p>" + esc(s.description) + "</p>" +
      '<div class="actions"><button class="btn primary" id="copySkill">Copy SKILL.md</button>' +
      '<button class="btn" id="downloadSkill">Download SKILL.md</button>' +
      '<a class="btn" href="' + esc(rawUrl) + '" target="_blank" rel="noopener">Raw file</a>' +
      '<a class="btn" href="' + REPO_URL + "/blob/" + CFG.branch + "/" + esc(s.path) + '" target="_blank" rel="noopener">View on GitHub</a>' +
      '<a class="btn" href="#/editor/' + encodeURIComponent(s.name) + '">Edit</a></div></div>' +
      '<dl class="meta"><dt>Name</dt><dd><code>' + esc(s.name) + "</code></dd><dt>Domain</dt><dd>" + esc(d.title) + " (<code>" + esc(d.id) + "</code>)</dd>" +
      "<dt>Tags</dt><dd>" + ((s.tags || []).map((t) => '<span class="tag">' + esc(t) + "</span>").join(" ") || "—") + "</dd><dt>Path</dt><dd><code>" + esc(s.path) + "</code></dd></dl>" +
      '<article class="markdown" id="skillBody">' + (s.content ? renderMarkdown(stripFrontmatter(s.content), s.path) : "<p>" + esc(s.loadError || "Content unavailable.") + "</p>") + "</article>";
    document.getElementById("copySkill").addEventListener("click", () => copyText(s.content));
    document.getElementById("downloadSkill").addEventListener("click", () => download(s.name + ".SKILL.md", s.content));
    main.querySelector("[data-domain]").addEventListener("click", () => { state.browse.domain = d.id; });
    document.title = s.title + " · AI Skills Library";
  }

  function copybox(text) {
    return '<div class="copybox"><code>' + esc(text) + '</code><button class="btn" data-copy="' + esc(text) + '">Copy</button></div>';
  }

  function renderConnect() {
    setNav("connect");
    const local = "npx -y github:DascentOne/ai-skills-library";
    const stdioCfg = JSON.stringify({ mcpServers: { "ai-skills-library": { command: "npx", args: ["-y", "github:DascentOne/ai-skills-library"] } } }, null, 2);
    const vscodeStdio = JSON.stringify({ servers: { "ai-skills-library": { type: "stdio", command: "npx", args: ["-y", "github:DascentOne/ai-skills-library"] } } }, null, 2);
    const url = "https://<your-worker>.<your-subdomain>.workers.dev/mcp";
    const httpCfg = JSON.stringify({ mcpServers: { "ai-skills-library": { url, headers: { Authorization: "Bearer <your-key>" } } } }, null, 2);
    main.innerHTML =
      '<section class="hero"><h1>Connect the MCP server</h1><p>Run your own copy of the MCP server, on your own computer or in your own Cloudflare account. That way it uses your resources, and you decide who can reach it. The library owner\'s server is private: it is switched off by default and requires an access key.</p></section>' +
      '<div class="panel"><h2>Option 1: run it locally (recommended)</h2><p>Install Node.js 22 or later. Your MCP client starts the server from GitHub with this command:</p>' + copybox(local) +
      "<h3>Claude Desktop, Cursor, and Windsurf</h3>" + copybox(stdioCfg) +
      "<h3>Claude Code</h3>" + copybox("claude mcp add ai-skills-library -- " + local) +
      "<h3>VS Code</h3><p><code>.vscode/mcp.json</code>:</p>" + copybox(vscodeStdio) +
      "<h3>Tools</h3><ul><li><code>list_domains</code>: list all domains.</li><li><code>list_skills</code>: list skills, optionally filtered by <code>domain</code>.</li>" +
      "<li><code>search_skills</code>: keyword search with ranking, optional <code>domain</code> and <code>limit</code>.</li><li><code>get_skill</code>: full SKILL.md by <code>name</code>.</li></ul></div>" +
      '<div class="panel"><h2>Option 2: deploy it to your own Cloudflare account</h2>' +
      '<p><a href="https://deploy.workers.cloudflare.com/?url=https://github.com/DascentOne/ai-skills-library" target="_blank" rel="noopener"><img src="https://deploy.workers.cloudflare.com/button" alt="Deploy to Cloudflare" width="180" height="40"></a></p>' +
      "<p>During setup, enter your own access key for <code>MCP_ACCESS_KEY</code>. Your endpoint is <code>" + esc(url) + "</code>. Send the key as the header <code>Authorization: Bearer &lt;your-key&gt;</code> (preferred). Clients that cannot set headers can use <code>/mcp/&lt;your-key&gt;</code> or <code>/mcp?key=&lt;your-key&gt;</code>.</p>" +
      "<h3>Cursor</h3>" + copybox(httpCfg) +
      '<p>More details: <a href="#/docs/connecting-mcp">Connecting the MCP server</a>.</p></div>';
  }

  async function renderDocs(slug) {
    setNav("docs");
    const doc = DOCS.find((d) => d.slug === slug) || null;
    const groups = [...new Set(DOCS.map((d) => d.group))];
    const nav = groups.map((g) => '<h2>' + esc(g) + "</h2>" + DOCS.filter((d) => d.group === g).map((d) =>
      '<a class="domain-link' + (doc && doc.slug === d.slug ? " active" : "") + '" href="#/docs/' + d.slug + '"><span>' + esc(d.title) + "</span></a>").join("")).join("");
    let content;
    if (!doc) {
      content = '<div class="markdown"><h1>Documentation</h1><p>Guides for people using and editing the library, and for AI agents that read or extend it.</p>' +
        groups.map((g) => "<h2>" + esc(g) + "</h2><ul>" + DOCS.filter((d) => d.group === g).map((d) => '<li><a href="#/docs/' + d.slug + '">' + esc(d.title) + "</a></li>").join("") + "</ul>").join("") + "</div>";
    } else {
      try {
        const text = await fetchText(doc.path);
        content = doc.path.endsWith(".txt")
          ? '<div class="markdown"><h1>' + esc(doc.title) + "</h1><pre>" + esc(text) + "</pre></div>"
          : '<article class="markdown">' + renderMarkdown(stripFrontmatter(text), doc.path) + "</article>";
      } catch (e) {
        content = '<div class="empty">' + esc(e.message) + "</div>";
      }
    }
    main.innerHTML = '<div class="docs-layout"><aside class="sidebar" aria-label="Documentation">' + nav + "</aside><div>" + content + "</div></div>";
  }

  // ---------- GitHub auth ----------
  function getToken() {
    try { return sessionStorage.getItem(TOKEN_KEY) || ""; } catch { return ""; }
  }
  function setToken(t) {
    try { if (t) sessionStorage.setItem(TOKEN_KEY, t); else sessionStorage.removeItem(TOKEN_KEY); } catch {}
  }

  async function gh(path, options = {}) {
    const token = getToken();
    const headers = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...(options.headers || {}) };
    if (token) headers.Authorization = "Bearer " + token;
    const r = await fetch(API + path, { ...options, headers });
    let body = null;
    try { body = await r.json(); } catch {}
    if (!r.ok) {
      const err = new Error((body && body.message) || ("GitHub API error " + r.status));
      err.status = r.status;
      throw err;
    }
    return body;
  }

  const repoPath = "/repos/" + CFG.owner + "/" + CFG.repo;

  async function checkToken() {
    const repo = await gh(repoPath);
    if (repo.permissions && repo.permissions.push === false) throw new Error("This token cannot write to " + CFG.owner + "/" + CFG.repo + ".");
    return repo;
  }

  function decodeBase64(b64) {
    const bin = atob(b64.replace(/\n/g, ""));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  // Read a file that may exist on GitHub but not yet in the deployed site (Pages lags behind commits).
  async function fetchRepoOrSite(path) {
    try { return await fetchText(path); } catch {}
    try { return (await readRepoFile(path, CFG.branch)) || ""; } catch { return ""; }
  }

  // Refresh one skill from GitHub so the editor starts from the repository's current version.
  async function refreshSkillFromGitHub(s) {
    try {
      const content = await readRepoFile(s.path, CFG.branch);
      if (content !== null) Object.assign(s, skillFromContent(s.path, content, s.domainId));
    } catch {
      // Offline or rate-limited: keep the deployed copy; saving still checks GitHub for conflicts.
    }
  }

  async function readRepoFile(path, ref) {
    try {
      const f = await gh(repoPath + "/contents/" + path.split("/").map(encodeURIComponent).join("/") + "?ref=" + encodeURIComponent(ref));
      return L.normalizeText(decodeBase64(f.content || ""));
    } catch (e) {
      if (e.status === 404) return null;
      throw e;
    }
  }

  // ---------- editor ----------
  function newEditorState() {
    return {
      mode: "new",
      original: null,
      name: "",
      description: "",
      tags: "",
      domainChoice: state.library.domains[0]?.id || "__new__",
      newDomainId: "",
      newDomainTitle: "",
      newDomainDescription: "",
      body: "",
      message: "",
      result: null,
    };
  }

  function editorFromSkill(s) {
    const f = L.parseFrontmatter(s.content);
    return {
      mode: "edit",
      original: s,
      name: s.name,
      description: f.data.description || s.description,
      tags: (Array.isArray(f.data.tags) ? f.data.tags : s.tags || []).join(", "),
      domainChoice: s.domainId,
      newDomainId: "",
      newDomainTitle: "",
      newDomainDescription: "",
      body: f.body.replace(/^#\s+.*\n?/, (m) => m),
      message: "",
      result: null,
    };
  }

  function editorFields() {
    const e = state.editor;
    const isNewDomain = e.domainChoice === "__new__";
    const domainFolder = isNewDomain ? e.newDomainId.trim() : e.domainChoice;
    const domainSlug = domainFolder.replace(/^\d+-/, "");
    return {
      name: e.name.trim(),
      description: e.description.trim(),
      tags: e.tags.split(",").map((t) => t.trim()).filter(Boolean),
      domain: domainSlug,
      domainFolder,
      body: e.body,
      isNew: e.mode === "new",
    };
  }

  function editorMarkdown() {
    return L.buildSkillMarkdown(editorFields());
  }

  function renderEditor(name) {
    setNav("editor");
    if (name) {
      const s = state.byName.get(name);
      if (!s) { main.innerHTML = '<div class="empty">Skill not found. <a href="#/editor">Open the editor</a></div>'; return; }
      if (!state.editor || state.editor.mode !== "edit" || state.editor.original?.name !== name) state.editor = editorFromSkill(s);
    } else if (!state.editor || (state.editor.mode === "edit" && !state.editor.keep)) {
      if (!state.editor || state.editor.mode !== "new") state.editor = newEditorState();
    }
    const e = state.editor;
    const lib = state.library;
    const token = getToken();
    const skillOptions = allSkills().slice().sort((a, b) => a.name.localeCompare(b.name)).map((s) =>
      '<option value="' + esc(s.name) + '"' + (e.mode === "edit" && e.original.name === s.name ? " selected" : "") + ">" + esc(s.name) + "</option>").join("");

    main.innerHTML =
      '<section class="hero"><h1>Skill editor</h1><p>Create or edit skills with a form and live preview. With a GitHub token, saving creates one commit in the repository. Without a token, download the file or open GitHub\'s editor.</p></section>' +
      '<div class="panel"><div class="grid-2"><div class="field"><label for="editSelect">Skill to edit</label><select id="editSelect"><option value="">+ Create a new skill</option>' + skillOptions + "</select></div>" +
      '<div class="field"><label>GitHub access</label><div id="authBox"></div></div></div></div>' +
      '<div class="panel"><div class="grid-2">' +
      '<div class="field"><label for="fName">Name (folder and frontmatter)</label><input type="text" id="fName" value="' + esc(e.name) + '" ' + (e.mode === "edit" ? "readonly" : "") + ' placeholder="my-new-skill"><span class="hint">' + (e.mode === "edit" ? "Renaming is not supported in the editor; create a new skill instead." : "kebab-case, for example api-testing.") + "</span></div>" +
      '<div class="field"><label for="fDomain">Domain</label><select id="fDomain" ' + (e.mode === "edit" ? "disabled" : "") + ">" +
      lib.domains.map((d) => '<option value="' + esc(d.id) + '"' + (e.domainChoice === d.id ? " selected" : "") + ">" + esc(d.title) + " (" + esc(d.id) + ")</option>").join("") +
      '<option value="__new__"' + (e.domainChoice === "__new__" ? " selected" : "") + ">+ New domain…</option></select></div></div>" +
      '<div id="newDomainFields" class="grid-2"' + (e.domainChoice === "__new__" && e.mode === "new" ? "" : " hidden") + ">" +
      '<div class="field"><label for="fNewDomainId">New domain folder</label><input type="text" id="fNewDomainId" value="' + esc(e.newDomainId) + '" placeholder="08-data-science"><span class="hint">Use the next number to keep domains ordered.</span></div>' +
      '<div class="field"><label for="fNewDomainTitle">New domain title</label><input type="text" id="fNewDomainTitle" value="' + esc(e.newDomainTitle) + '" placeholder="Data Science"></div>' +
      '<div class="field"><label for="fNewDomainDescription">New domain description</label><input type="text" id="fNewDomainDescription" value="' + esc(e.newDomainDescription) + '" placeholder="Short description of the domain."></div></div>' +
      '<div class="field"><label for="fDescription">Description</label><input type="text" id="fDescription" value="' + esc(e.description) + '" placeholder="Use when …"><span class="hint">Tells agents when to use the skill. Start with "Use when".</span></div>' +
      '<div class="field"><label for="fTags">Tags</label><input type="text" id="fTags" value="' + esc(e.tags) + '" placeholder="comma, separated, tags"></div></div>' +
      '<div class="editor-layout"><div class="panel"><div class="field"><label for="fBody">Content (Markdown, starting with the # title)</label><textarea id="fBody" class="mono" spellcheck="false">' + esc(e.body) + "</textarea></div>" +
      '<div class="actions"><button class="btn" id="insertTemplate">Insert template</button><button class="btn" id="downloadDraft">Download SKILL.md</button><button class="btn" id="copyDraft">Copy SKILL.md</button></div>' +
      '<ul class="messages" id="validation" aria-live="polite"></ul></div>' +
      '<div class="panel preview"><h2>Preview</h2><article class="markdown" id="preview"></article><details><summary>Generated SKILL.md</summary><pre id="sourcePreview"></pre></details></div></div>' +
      '<div class="panel" id="savePanel"></div>';

    renderAuthBox();
    updateEditorPreview();
    renderSavePanel();

    const bind = (id, key, ev = "input") => document.getElementById(id).addEventListener(ev, (ev2) => {
      if (state.editor !== e) return; // stale form replaced by a newer render
      state.editor[key] = ev2.target.value;
      if (id === "fDomain") document.getElementById("newDomainFields").hidden = ev2.target.value !== "__new__";
      updateEditorPreview();
      renderSavePanel();
    });
    bind("fName", "name");
    bind("fDomain", "domainChoice", "change");
    bind("fNewDomainId", "newDomainId");
    bind("fNewDomainTitle", "newDomainTitle");
    bind("fNewDomainDescription", "newDomainDescription");
    bind("fDescription", "description");
    bind("fTags", "tags");
    bind("fBody", "body");
    document.getElementById("editSelect").addEventListener("change", (ev) => {
      const v = ev.target.value;
      state.editor = null;
      location.hash = v ? "#/editor/" + encodeURIComponent(v) : "#/editor";
      if (!v) { state.editor = newEditorState(); renderEditor(null); }
    });
    document.getElementById("insertTemplate").addEventListener("click", async () => {
      if (state.editor.body.trim() && !confirm("Replace the current content with the template?")) return;
      try {
        const t = await fetchText("templates/SKILL.md");
        state.editor.body = stripFrontmatter(t);
      } catch {
        state.editor.body = "# Skill Title\n\n## Purpose\n\n";
      }
      document.getElementById("fBody").value = state.editor.body;
      updateEditorPreview();
    });
    document.getElementById("downloadDraft").addEventListener("click", () => download("SKILL.md", editorMarkdown()));
    document.getElementById("copyDraft").addEventListener("click", () => copyText(editorMarkdown()));
  }

  function renderAuthBox() {
    const box = document.getElementById("authBox");
    if (!box) return;
    if (getToken()) {
      box.innerHTML = '<div class="actions"><span class="badge" id="authStatus">Token loaded for this browser tab</span><button class="btn" id="signOut">Sign out</button></div>';
      document.getElementById("signOut").addEventListener("click", () => { setToken(""); renderAuthBox(); renderSavePanel(); toast("Signed out"); });
    } else {
      box.innerHTML = '<div class="actions"><input type="password" id="tokenInput" placeholder="Fine-grained personal access token" autocomplete="off" spellcheck="false" aria-label="GitHub token" style="flex:1;min-width:180px">' +
        '<button class="btn" id="tokenSave">Use token</button></div><span class="hint">Kept only in this tab\'s session storage and sent only to api.github.com. <a href="#/docs/github-token-setup">How to create a token</a>.</span>';
      document.getElementById("tokenSave").addEventListener("click", async () => {
        const v = document.getElementById("tokenInput").value.trim();
        if (!v) return;
        setToken(v);
        renderAuthBox();
        const status = document.getElementById("authStatus");
        try {
          await checkToken();
          if (status) status.textContent = "Token verified for " + CFG.owner + "/" + CFG.repo;
        } catch (err) {
          if (status) status.textContent = "Token check failed: " + err.message;
        }
        renderSavePanel();
      });
    }
  }

  function updateEditorPreview() {
    const f = editorFields();
    const md = editorMarkdown();
    document.getElementById("preview").innerHTML = renderMarkdown(f.body || "*Nothing to preview yet.*", "skills/" + (f.domainFolder || "domain") + "/" + (f.name || "skill") + "/SKILL.md");
    document.getElementById("sourcePreview").textContent = md;
    const v = L.validateSkill(f, state.library);
    const errors = [...v.errors];
    if (state.editor.domainChoice === "__new__" && state.editor.mode === "new") {
      errors.push(...L.validateDomain({ id: state.editor.newDomainId, title: state.editor.newDomainTitle }, state.library));
    }
    const ul = document.getElementById("validation");
    ul.innerHTML = errors.map((m) => '<li class="error">' + esc(m) + "</li>").join("") +
      v.warnings.map((m) => '<li class="warning">' + esc(m) + "</li>").join("") +
      (!errors.length && !v.warnings.length ? '<li class="ok">Looks good. About ' + v.words + " words.</li>" : "");
    state.editor.valid = errors.length === 0;
  }

  function targetPath() {
    const f = editorFields();
    if (state.editor.mode === "edit") return state.editor.original.path;
    return "skills/" + f.domainFolder + "/" + f.name + "/SKILL.md";
  }

  function renderSavePanel() {
    const panel = document.getElementById("savePanel");
    if (!panel) return;
    const e = state.editor;
    const path = targetPath();
    const token = getToken();
    const ghEdit = e.mode === "edit"
      ? REPO_URL + "/edit/" + CFG.branch + "/" + path
      : REPO_URL + "/new/" + CFG.branch + "?filename=" + encodeURIComponent(path);
    let html = "<h2>Save</h2><p>Target file: <code>" + esc(path) + "</code></p>";
    if (token) {
      html += '<div class="field"><label for="commitMessage">Commit message</label><input type="text" id="commitMessage" value="' + esc(e.message || defaultMessage()) + '"></div>' +
        '<div class="actions"><button class="btn primary" id="commitBtn"' + (e.valid ? "" : " disabled") + ">Commit to GitHub</button></div>" +
        '<p class="hint">The commit also updates the domain README, the MCP skill bundle, <code>index.json</code>, and <code>INDEX.md</code>. Cloudflare redeploys the MCP server after the commit.</p>';
    } else {
      html += '<div class="notice">No token loaded. You can still prepare the file and add it through GitHub, or download it.</div>' +
        '<div class="actions"><a class="btn primary" id="openGithub" href="' + esc(ghEdit) + '" target="_blank" rel="noopener">' + (e.mode === "edit" ? "Open in GitHub editor" : "Create file on GitHub") + "</a>" +
        '<button class="btn" id="copyForGithub">Copy SKILL.md</button><button class="btn" id="downloadForGithub">Download SKILL.md</button></div>' +
        '<p class="hint">After adding the file on GitHub, the MCP server picks it up automatically. Run <code>node scripts/generate-index.mjs</code> or edit <code>index.json</code> if you want the committed catalog updated too.</p>';
    }
    html += '<div id="saveResult"></div>';
    panel.innerHTML = html;
    if (token) {
      document.getElementById("commitMessage").addEventListener("input", (ev) => (e.message = ev.target.value));
      document.getElementById("commitBtn").addEventListener("click", commitChanges);
    } else {
      document.getElementById("copyForGithub").addEventListener("click", () => copyText(editorMarkdown()));
      document.getElementById("downloadForGithub").addEventListener("click", () => download("SKILL.md", editorMarkdown()));
    }
    if (e.result) showResult(e.result);
  }

  function defaultMessage() {
    const e = state.editor;
    const f = editorFields();
    return e.mode === "edit" ? "Update skill " + f.name : "Add skill " + (f.name || "<name>");
  }

  function showResult(r) {
    const box = document.getElementById("saveResult");
    if (!box) return;
    box.innerHTML = '<div class="notice ' + esc(r.type) + '">' + r.html + "</div>";
  }

  // Build the file changes for the commit from the current repository state.
  async function planChanges(headSha) {
    const e = state.editor;
    const f = editorFields();
    const changes = [];
    const md = editorMarkdown();
    const path = targetPath();

    // Use the tree to test existence, so checking for a new file does not produce a 404.
    const headTree = await gh(repoPath + "/git/trees/" + headSha + "?recursive=1");
    const headBlobs = new Set(headTree.tree.filter((t) => t.type === "blob").map((t) => t.path));
    const currentSkill = headBlobs.has(path) ? await readRepoFile(path, headSha) : null;
    if (e.mode === "edit") {
      if (currentSkill === null) throw conflict("The skill file no longer exists on " + CFG.branch + ".");
      if (L.normalizeText(currentSkill) !== L.normalizeText(e.original.content)) {
        throw conflict("This skill was changed on GitHub after you opened it.");
      }
    } else if (currentSkill !== null) {
      throw conflict("A file already exists at " + path + ".");
    }
    changes.push({ path, content: md });

    // Rebuild the catalog from the repository's current files.
    const tree = headTree;
    const blobs = headBlobs;
    const skillPaths = [...blobs].filter((p) => /^skills\/[^/]+\/[^/]+\/SKILL\.md$/.test(p));
    if (e.mode === "new" && !skillPaths.includes(path)) skillPaths.push(path);
    const domainIds = [...new Set(skillPaths.map((p) => p.split("/")[1]))];

    const indexText = await readRepoFile("index.json", headSha);
    const meta = indexText ? JSON.parse(indexText) : {};
    const prevDomains = meta.domains || [];
    domainIds.sort((a, b) => {
      const ia = prevDomains.findIndex((d) => d.id === a), ib = prevDomains.findIndex((d) => d.id === b);
      return (ia < 0 ? Infinity : ia) - (ib < 0 ? Infinity : ib) || a.localeCompare(b);
    });

    const contents = new Map();
    await Promise.all(skillPaths.map(async (p) => {
      contents.set(p, p === path ? md : await readRepoFile(p, headSha));
    }));

    const domains = [];
    for (const id of domainIds) {
      const prev = prevDomains.find((d) => d.id === id);
      const readmePath = "skills/" + id + "/README.md";
      const readme = blobs.has(readmePath) ? await readRepoFile(readmePath, headSha) : null;
      let info;
      if (prev) info = { id, domain: prev.domain, title: prev.title, description: prev.description };
      else if (e.domainChoice === "__new__" && id === f.domainFolder) info = { id, domain: id.replace(/^\d+-/, ""), title: e.newDomainTitle.trim(), description: e.newDomainDescription.trim() };
      else info = domainMeta(id, readme);
      const order = prev ? prev.skills.map((s) => s.name) : [];
      const skills = skillPaths.filter((p) => p.split("/")[1] === id).map((p) => {
        const s = skillFromContent(p, contents.get(p) || "", id);
        return { name: s.name, title: s.title, description: s.description, tags: s.tags, path: p };
      }).sort((a, b) => {
        const ia = order.indexOf(a.name), ib = order.indexOf(b.name);
        return (ia < 0 ? Infinity : ia) - (ib < 0 ? Infinity : ib) || a.name.localeCompare(b.name, "en", { numeric: true });
      });
      domains.push({ ...info, skills, readme, readmePath });
    }

    const library = { meta, domains };
    changes.push({ path: "index.json", content: L.generateIndexJson(library) });
    changes.push({ path: "INDEX.md", content: L.generateIndexMd(library) });

    const target = domains.find((d) => d.id === f.domainFolder);
    if (target) {
      const updated = L.updateDomainReadme(target.readme, target, target.skills);
      if (updated !== target.readme) changes.push({ path: target.readmePath, content: updated });
    }

    // Regenerate the MCP bundle in the same commit, from the files as they will be after this commit.
    if (headTree.truncated) throw new Error("GitHub returned an incomplete file list. Nothing was committed.");
    const resultFiles = new Map(contents);
    const resultPaths = new Set(blobs);
    resultPaths.add(path);
    const treeDirs = headTree.tree.filter((t) => t.type === "tree").map((t) => t.path);
    for (const d of treeDirs) {
      const parts = d.split("/");
      // A placeholder child keeps empty domain folders visible to the bundle generator.
      if (parts.length === 2 && parts[0] === "skills") resultPaths.add(d + "/.directory-marker/ignored");
    }
    for (const c of changes) {
      resultPaths.add(c.path);
      resultFiles.set(c.path, c.content);
    }
    for (const rp of blobs) {
      if (/^skills\/[^/]+\/README\.md$/.test(rp) && !resultFiles.has(rp)) {
        const domain = domains.find((d) => d.readmePath === rp);
        resultFiles.set(rp, domain && domain.readme !== null ? domain.readme : await readRepoFile(rp, headSha));
      }
    }
    const indexChange = changes.find((c) => c.path === "index.json");
    resultFiles.set("index.json", indexChange.content);
    changes.push({ path: "mcp-server/src/library-data.json", content: L.generateMcpBundle(resultFiles, resultPaths) });
    return changes;
  }

  function conflict(msg) {
    const err = new Error(msg);
    err.conflict = true;
    return err;
  }

  async function commitChanges() {
    const e = state.editor;
    const btn = document.getElementById("commitBtn");
    btn.disabled = true;
    btn.textContent = "Committing…";
    try {
      const ref = await gh(repoPath + "/git/ref/heads/" + encodeURIComponent(CFG.branch));
      const headSha = ref.object.sha;
      const headCommit = await gh(repoPath + "/git/commits/" + headSha);
      const path = targetPath();
      const changes = await planChanges(headSha);
      const tree = await gh(repoPath + "/git/trees", {
        method: "POST",
        body: JSON.stringify({
          base_tree: headCommit.tree.sha,
          tree: changes.map((c) => ({ path: c.path, mode: "100644", type: "blob", content: c.content })),
        }),
      });
      const message = (document.getElementById("commitMessage")?.value || defaultMessage()).trim();
      const commit = await gh(repoPath + "/git/commits", {
        method: "POST",
        body: JSON.stringify({ message, tree: tree.sha, parents: [headSha] }),
      });
      try {
        await gh(repoPath + "/git/refs/heads/" + encodeURIComponent(CFG.branch), {
          method: "PATCH",
          body: JSON.stringify({ sha: commit.sha, force: false }),
        });
      } catch (err) {
        if (err.status === 422) throw conflict("The branch changed while saving.");
        throw err;
      }
      e.result = { type: "ok", html: 'Committed <a href="' + esc(commit.html_url || REPO_URL + "/commit/" + commit.sha) + '" target="_blank" rel="noopener">' + esc(commit.sha.slice(0, 7)) + "</a> to <code>" + esc(CFG.branch) + "</code>. Files: " + changes.map((c) => "<code>" + esc(c.path) + "</code>").join(", ") + ". The site and MCP server update after their deployments finish." };
      // The deployed site may not include this commit yet, so keep the committed text as the new baseline.
      const f = editorFields();
      const prev = state.byName.get(f.name);
      const saved = { ...(prev || {}), ...skillFromContent(path, editorMarkdown(), f.domainFolder) };
      if (!prev) {
        const d = state.library.domains.find((x) => x.id === f.domainFolder);
        if (d) d.skills.push(saved);
        state.byName.set(saved.name, saved);
      } else Object.assign(prev, saved);
      state.editor = editorFromSkill(saved);
      state.editor.result = e.result;
    } catch (err) {
      if (err.conflict) {
        e.result = { type: "error", html: "<strong>Conflict:</strong> " + esc(err.message) + ' Nothing was committed. <button class="btn" id="reloadLatest">Reload latest version</button>' };
      } else if (err.status === 401) {
        e.result = { type: "error", html: "GitHub rejected the token. Check that it is valid and not expired, then sign in again." };
      } else if (err.status === 403 || err.status === 404) {
        e.result = { type: "error", html: "GitHub denied the request (" + err.status + "). The token needs Contents: Read and write access to this repository. " + esc(err.message) };
      } else {
        e.result = { type: "error", html: "Could not commit: " + esc(err.message) };
      }
    }
    renderEditor(state.editor.mode === "edit" ? state.editor.original.name : null);
    const reload = document.getElementById("reloadLatest");
    if (reload) reload.addEventListener("click", async () => {
      const name = state.editor.original?.name;
      main.innerHTML = '<p class="loading">Loading the latest version from GitHub…</p>';
      state.editor = null;
      await loadLibrary();
      if (name && state.byName.has(name)) { await refreshSkillFromGitHub(state.byName.get(name)); renderEditor(name); }
      else { location.hash = "#/editor"; renderEditor(null); }
    });
  }

  // ---------- router ----------
  async function route() {
    const hash = location.hash.replace(/^#/, "") || "/";
    if (!hash.startsWith("/")) return; // in-page anchor
    const parts = hash.split("/").filter(Boolean).map(decodeURIComponent);
    document.title = "AI Skills Library";
    window.scrollTo(0, 0);
    if (!state.library) {
      try { await loadLibrary(); }
      catch (e) { main.innerHTML = '<div class="empty">Could not load the library: ' + esc(e.message) + "</div>"; return; }
    }
    if (parts[0] === "skill" && parts[1]) renderSkill(parts[1]);
    else if (parts[0] === "editor") {
      const name = parts[1] || null;
      const s = name && state.byName.get(name);
      if (s && (!state.editor || state.editor.mode !== "edit" || state.editor.original?.name !== name)) await refreshSkillFromGitHub(s);
      renderEditor(name);
    }
    else if (parts[0] === "connect") renderConnect();
    else if (parts[0] === "docs") await renderDocs(parts[1] || null);
    else renderBrowse();
    main.focus({ preventScroll: true });
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (b) copyText(b.dataset.copy);
  });
  window.addEventListener("hashchange", route);
  route();
})();
