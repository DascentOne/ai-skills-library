# AI Skills Library

A library of reusable skills for AI agents, written in English and organized into domains. The `SKILL.md` files are the source of truth; the catalogs are generated from them. Each skill is a self-contained `SKILL.md` file that tells an AI agent how to approach a specific task: what it is for, when to use it, what inputs it needs, a step-by-step workflow, best practices, pitfalls, a quality checklist, and the expected output.

The library focuses on professional coding, programming, web design, UI/UX, and defensive cyber security, and continues with online advertising (the full pipeline from analysis to finished deliverable, including image, video, and audio creative) and organic social media.

## Website and MCP server

- **Website and editor:** [https://dascentone.github.io/ai-skills-library/](https://dascentone.github.io/ai-skills-library/) to browse, search, read, and edit skills.
- **MCP server:** run your own copy. Locally with `npx -y github:DascentOne/ai-skills-library`, or on your own Cloudflare account with the Deploy to Cloudflare button below. See [docs/connecting-mcp.md](docs/connecting-mcp.md). The library owner's own server is private, switched off by default, and key-protected.
- **Documentation:** [docs/](docs/README.md) for people, and [AGENTS.md](AGENTS.md), [llms.txt](llms.txt), and the [guide for AI agents](docs/ai-agents.md) for AI.

## Domains

| # | Domain | Folder | Focus |
| --- | --- | --- | --- |
| 01 | [Coding](skills/01-coding/README.md) | `skills/01-coding/` | Professional software engineering practice: review, testing, debugging, refactoring, version control, API design, delivery, documentation, performance, and architecture. |
| 02 | [Programming](skills/02-programming/README.md) | `skills/02-programming/` | Idiomatic development in the most popular programming languages and stacks. |
| 03 | [Web Design](skills/03-web-design/README.md) | `skills/03-web-design/` | Building responsive, accessible, fast, and search-friendly websites with popular frameworks and CMS platforms. |
| 04 | [UI/UX](skills/04-ui-ux/README.md) | `skills/04-ui-ux/` | User experience and interface design: research, flows, wireframes, design systems, evaluation, and content. |
| 05 | [Cyber Security (Defensive)](skills/05-cyber-security/README.md) | `skills/05-cyber-security/` | Strictly defensive security: secure coding, prevention, auditing, hardening, monitoring, and incident response. |
| 06 | [Online Advertising](skills/06-online-advertising/README.md) | `skills/06-online-advertising/` | The paid advertising pipeline in order, from market analysis to a finished, measured campaign deliverable, including image, video, and audio creative. |
| 07 | [Social Media (Organic)](skills/07-social/README.md) | `skills/07-social/` | Organic social media for AI agents: creating TikToks, Instagram Reels, and YouTube Shorts, research, scripting, editing, planning, community, and analytics. |

See [INDEX.md](INDEX.md) for the full catalog with one-line descriptions, or [index.json](index.json) for a machine-readable catalog.

**Coding vs. programming:** `01-coding` covers engineering practice that applies to any language (code review, testing, debugging, refactoring, Git, APIs, CI/CD, documentation, performance, architecture). `02-programming` has one skill per popular language or stack (Python, JavaScript, TypeScript, Java, C#, Go, PHP, SQL, Rust, C++) with idiomatic practices.

**Cyber security is strictly defensive.** Those skills cover secure coding, OWASP-oriented prevention and remediation, defensive audits, threat modeling, secrets management, hardening, dependency security, logging, incident response, and access control. They contain no exploit code, payloads, or attack procedures.

**Social media vs. advertising:** `06-online-advertising` covers paid campaigns; `07-social` covers organic content on TikTok, Instagram Reels, and YouTube Shorts.

## Structure

```
ai-skills-library/
  README.md            This file
  INDEX.md             Full catalog grouped by domain
  index.json           Machine-readable catalog
  CONTRIBUTING.md      How to add or change skills
  LICENSE              MIT License
  licenses/
    README.md          License overview and third-party notices
  mcp-server/          Remote MCP server for Cloudflare Workers
  scripts/             Skill discovery and catalog generation
  site/                Website assets
  docs/                Documentation
  AGENTS.md            Instructions for AI agents
  llms.txt             Overview for language models
  index.html           Website entry point
  templates/
    SKILL.md           Template for new skills
  skills/
    01-coding/
      README.md        Domain overview and skill list
      <skill-name>/
        SKILL.md       One skill
    02-programming/
    03-web-design/
    04-ui-ux/
    05-cyber-security/
    06-online-advertising/
    07-social/
```

Each domain folder is self-contained and numbered, so the library can be uploaded to GitHub in pieces, one domain at a time. Links inside a domain point only to files in that domain.

## Skill format

Every skill follows the common `SKILL.md` convention used by many AI agents:

```markdown
---
name: skill-name
description: Use when ... (tells the agent when to load this skill)
domain: coding
tags: [tag-one, tag-two]
---

# Skill Title

## Purpose
## When to use
## Inputs
## Workflow
## Best practices
## Pitfalls
## Quality checklist
## Expected output
```

The `name` is kebab-case and matches the skill's folder name. The `description` starts with "Use when" so agents can decide when the skill is relevant.

## How to use the skills with AI agents

Most agents that support skills look for folders containing a `SKILL.md` file. Exact locations and features change between tools and versions, so check the documentation of your agent.

- **Claude (Claude Code, Claude apps with skills):** copy the skill folders you need (for example `skills/01-coding/code-review/`) into a skills directory such as `.claude/skills/` in a project or the user-level skills folder, or upload a skill folder as a zip where the app supports skill uploads. Claude loads a skill when the task matches its description.
- **OpenAI Codex and other coding agents:** many coding agents read instruction files such as `AGENTS.md`. Reference or paste the relevant `SKILL.md` content, or point the agent to the skill file for the task (for example, "Follow skills/02-programming/python-development/SKILL.md").
- **Cursor, GitHub Copilot, and similar IDE assistants:** add a skill as a project rule or instruction file, or attach the `SKILL.md` in chat as context for the task.
- **Custom agents and API workflows:** include the relevant `SKILL.md` in the system prompt or retrieve it dynamically using [index.json](index.json) to find skills by domain or tag.
- **Any chat assistant:** paste the content of a `SKILL.md` before describing your task.

Install only the skills you need; agents work best when the available skills are relevant.

## Adding skills

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [template](templates/SKILL.md).

## Remote MCP server

[mcp-server/](mcp-server/README.md) contains a read-only MCP server that serves this library. Run your own copy rather than using someone else's server:

- **Locally:** `npx -y github:DascentOne/ai-skills-library` (Node.js 22 or later). Client snippets are in [docs/connecting-mcp.md](docs/connecting-mcp.md).
- **Your own Cloudflare account:**

  [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/DascentOne/ai-skills-library/tree/main/mcp-server)

A deployed server requires an access key unless `MCP_PUBLIC=true` is set explicitly.

## License

This library is licensed under the **MIT License**, Copyright (c) 2026 Lenani Art SRL. See [LICENSE](LICENSE).

See [licenses/README.md](licenses/README.md) for license reference texts, third-party tools and standards, trademark notices, and guidance on media assets.
