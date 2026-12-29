# AGENTS.md

Instructions for AI agents working with or contributing to the AI Skills Library.

## What this repository is

A library of reusable skills for AI agents, in English. Each skill is a `skills/<domain>/<skill-name>/SKILL.md` file with YAML frontmatter (`name`, `description`, `domain`, `tags`) and sections: Purpose, When to use, Inputs, Workflow, Best practices, Pitfalls, Quality checklist, Expected output.

**The SKILL.md files are the source of truth.** `index.json`, `INDEX.md`, and the domain READMEs are catalogs generated from them.

## Where to read the library

- Website: https://dascentone.github.io/ai-skills-library/
- MCP server: run your own copy. Local stdio server: `npx -y github:DascentOne/ai-skills-library`. Own Cloudflare deployment: see `docs/connecting-mcp.md`. The library owner's server is private (off by default, key required); do not point users to it.
- Without MCP, read `index.json` and the SKILL.md files directly.
- Machine-readable catalog: `index.json`
- Overview for language models: `llms.txt`
- Detailed guide: `docs/ai-agents.md`

## Using skills

1. Find a skill with the MCP `search_skills` or `list_skills` tools, or from `index.json`.
2. Read the full skill with MCP `get_skill`, or open its `path` from `index.json`.
3. Follow its workflow and check the result against its quality checklist.

## Adding or changing skills

1. Create or edit `skills/<domain>/<skill-name>/SKILL.md`. `name` must be kebab-case and match the folder. `description` should start with "Use when".
2. For a new domain, create `skills/<NN-domain>/` with a `README.md` whose first heading is the domain title and whose first paragraph is its description.
3. Regenerate catalogs: `node scripts/generate-index.mjs`. Check with `node scripts/generate-index.mjs --check`.
4. Verify the MCP server: `cd mcp-server && npm ci && npm test`.

## Rules

- Keep content specific and expert, roughly 350-600 words, in English.
- Cyber security skills are strictly defensive: no exploits, payloads, attack procedures, or credential theft.
- Advertising and social media skills must not recommend deceptive claims or platform policy evasion.
- Do not commit secrets, tokens, or credentials.
- Keep third-party notices in `licenses/` accurate when adding copied material; prefer original writing.

## Layout

```
skills/          Skill files, grouped by domain
scripts/         Discovery and catalog generation
site/, index.html  Website and editor (GitHub Pages)
docs/            Documentation for people and AI agents
mcp-server/      Remote MCP server for Cloudflare Workers
licenses/        License information
templates/       Skill template
```
