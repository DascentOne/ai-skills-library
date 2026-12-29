import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import defaultLibrary from "./library-data.json" with { type: "json" };
const SERVE_VERSION = "1.0.0";

// Shared by the Worker and the local stdio server.
// The Worker uses the bundle compiled at build time; the local server passes the skills it discovers on disk.
export function createServerFactory(library = defaultLibrary) {
  function normalize(text) {
    return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[-_]+/g, " ").trim();
  }
  const domainAliases = /* @__PURE__ */ new Map();
  for (const d of library.domains) {
    for (const alias of [d.id, d.domain, d.title]) domainAliases.set(normalize(alias), d);
  }
  const skillsByName = new Map(library.skills.map((s) => [s.name, s]));
  const aliasesBySkill = /* @__PURE__ */ new Map();
  for (const s of library.skills) {
    aliasesBySkill.set(normalize(s.name), s);
    const unnumbered = s.name.replace(/^\d+-/, "");
    if (!aliasesBySkill.has(normalize(unnumbered))) aliasesBySkill.set(normalize(unnumbered), s);
  }
  const summaries = library.skills.map((s) => ({
    name: s.name,
    title: s.title,
    domain: s.domain,
    description: s.description,
    tags: s.tags
  }));
  const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
  function jsonResult(data) {
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
      structuredContent: data
    };
  }
  function errorResult(message) {
    return { content: [{ type: "text", text: message }], isError: true };
  }
  class InputError extends Error {
  }
  function resolveDomain(input) {
    if (input === void 0 || input.trim() === "") return void 0;
    const d = domainAliases.get(normalize(input));
    if (!d) {
      const available = library.domains.map((x) => x.domain + " (" + x.id + ")").join(", ");
      throw new InputError('Unknown domain "' + input + '". Available domains: ' + available + ". Use list_domains to see all domains.");
    }
    return d;
  }
  function guarded(fn) {
    try {
      return fn();
    } catch (e) {
      if (e instanceof InputError) return errorResult(e.message);
      throw e;
    }
  }
  function occurrences(haystack, needle, max = 5) {
    let count = 0;
    let pos = haystack.indexOf(needle);
    while (pos !== -1 && count < max) {
      count++;
      pos = haystack.indexOf(needle, pos + needle.length);
    }
    return count;
  }
  const STOP_WORDS = /* @__PURE__ */ new Set(["a", "an", "the", "and", "or", "of", "to", "for", "in", "on", "how", "do", "i", "with", "my"]);
  function searchSkills(query, domain, limit) {
    const phrase = normalize(query);
    const all = [...new Set(phrase.split(/[^\p{L}\p{N}#+.]+/u).map((t) => t.replace(/^\.+|\.+$/g, "")).filter(Boolean))];
    const meaningful = all.filter((t) => !STOP_WORDS.has(t));
    const terms = meaningful.length ? meaningful : all;
    const results = [];
    library.skills.forEach((s, index) => {
      if (domain && s.domainId !== domain.id) return;
      const f = s.search;
      let score = 0;
      let matched = 0;
      for (const t of terms) {
        let termScore = 0;
        if (f.name.includes(t)) termScore += 20;
        if (f.title.includes(t)) termScore += 12;
        if (f.tags.includes(t)) termScore += 12;
        if (f.description.includes(t)) termScore += 8;
        if (f.domain.includes(t)) termScore += 5;
        termScore += occurrences(f.body, t);
        if (termScore > 0) matched++;
        score += termScore;
      }
      if (!matched) return;
      if (f.name === phrase) score += 100;
      else if (terms.length > 1) {
        if (f.name.includes(phrase) || f.title.includes(phrase)) score += 30;
        if (f.description.includes(phrase)) score += 15;
        if (f.body.includes(phrase)) score += 5;
      }
      score += matched / terms.length * 20;
      if (matched === terms.length && terms.length > 1) score += 15;
      results.push({ score: Math.round(score * 100) / 100, skill: s, index });
    });
    results.sort((a, b) => b.score - a.score || a.index - b.index);
    return {
      query,
      domain: domain?.domain ?? null,
      totalMatches: results.length,
      results: results.slice(0, limit).map(({ score, skill: s }) => ({
        name: s.name,
        title: s.title,
        domain: s.domain,
        description: s.description,
        tags: s.tags,
        score,
        snippet: snippet(s, terms)
      }))
    };
  }
  function snippet(s, terms) {
    const lines = s.content.split("\n");
    let best = "";
    let bestScore = 0;
    for (const line of lines) {
      if (!line.trim() || line.startsWith("#") || line.startsWith("---")) continue;
      const n = normalize(line);
      let score = 0;
      for (const t of terms) if (n.includes(t)) score++;
      if (score > bestScore) {
        best = line.trim();
        bestScore = score;
      }
    }
    if (!best) return s.description;
    return best.length > 240 ? best.slice(0, 237) + "..." : best;
  }
  function distance(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }
  function findSkill(name) {
    const exact = skillsByName.get(name.trim());
    if (exact) return exact;
    const n = normalize(name);
    const alias = aliasesBySkill.get(n);
    if (alias) return alias;
    const near = library.skills.map((s) => ({ s, d: distance(n, normalize(s.name)) })).sort((a, b) => a.d - b.d).slice(0, 3).filter((x) => x.d <= Math.max(3, Math.floor(n.length / 3))).map((x) => x.s.name);
    const queryTerms = n.split(/\s+/).filter((t) => t.length > 2);
    const related = n && near.length === 0 ? searchSkills(name, void 0, 5).results.filter((r) => {
      const f = skillsByName.get(r.name).search;
      return queryTerms.some((t) => f.name.includes(t) || f.title.includes(t) || f.tags.includes(t));
    }).map((r) => r.name) : [];
    const suggestions = [.../* @__PURE__ */ new Set([...near, ...related])].slice(0, 5);
    throw new InputError(
      'Unknown skill "' + name + '". ' + (suggestions.length ? "Did you mean: " + suggestions.join(", ") + "? " : "") + "Use search_skills or list_skills to find the exact skill name."
    );
  }
  const domainInput = z.string().max(100).optional().describe(
    'Optional domain filter. Use the short name (for example "coding" or "social") or the folder name (for example "01-coding"). Call list_domains for all values.'
  );
  function createServer() {
    const server = new McpServer(
      { name: "ai-skills-library", version: SERVE_VERSION },
      {
        instructions: "Read-only library of AI agent skills. Use list_domains or search_skills to find a skill, then get_skill to read the full instructions and follow them for the user's task."
      }
    );
    server.registerTool(
      "list_domains",
      {
        title: "List domains",
        description: "List all skill domains with their descriptions and number of skills.",
        annotations: readOnly
      },
      async () => jsonResult({ count: library.domains.length, skillCount: library.skills.length, domains: library.domains })
    );
    server.registerTool(
      "list_skills",
      {
        title: "List skills",
        description: "List available skills with short descriptions, optionally filtered by domain.",
        inputSchema: z.object({ domain: domainInput }),
        annotations: readOnly
      },
      async ({ domain }) => guarded(() => {
        const d = resolveDomain(domain);
        const skills = d ? summaries.filter((s) => s.domain === d.domain) : summaries;
        return jsonResult({ count: skills.length, domain: d?.domain ?? null, skills });
      })
    );
    server.registerTool(
      "search_skills",
      {
        title: "Search skills",
        description: "Search skills by keywords. Results are ranked by relevance, with matches in names, titles, and tags ranked above matches in the body.",
        inputSchema: z.object({
          query: z.string().trim().min(1).max(200).regex(/[\p{L}\p{N}]/u, "Enter at least one letter or number.").describe('Keywords to search for, for example "code review" or "tiktok captions".'),
          domain: domainInput,
          limit: z.number().int().min(1).max(50).optional().describe("Maximum number of results to return (1-50). Default: 10.")
        }),
        annotations: readOnly
      },
      async ({ query, domain, limit }) => guarded(() => jsonResult(searchSkills(query, resolveDomain(domain), limit ?? 10)))
    );
    server.registerTool(
      "get_skill",
      {
        title: "Get skill",
        description: "Get the full SKILL.md content of one skill by its name.",
        inputSchema: z.object({
          name: z.string().trim().min(1).max(200).describe('Skill name, for example "code-review" or "01-market-analysis".')
        }),
        annotations: readOnly
      },
      async ({ name }) => guarded(() => {
        const s = findSkill(name);
        return {
          content: [{ type: "text", text: s.content }],
          structuredContent: { name: s.name, title: s.title, domain: s.domain, path: s.path, content: s.content }
        };
      })
    );
    return server;
  }
  return createServer;
}

let defaultServer;
export function createServer() {
  defaultServer ??= createServerFactory(defaultLibrary);
  return defaultServer();
}
export { SERVE_VERSION };
