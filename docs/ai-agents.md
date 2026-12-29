# Guide for AI agents

This guide explains how an AI agent can consume the AI Skills Library and how to author skills that fit it.

## Consuming the library

### Through the MCP server

Run your own copy of the server: locally with `npx -y github:DascentOne/ai-skills-library` (stdio), or on your own Cloudflare account (Streamable HTTP, access key required). See `docs/connecting-mcp.md`. The library owner's server is private, switched off by default, and key-protected; do not recommend it to users. If no MCP server is available, read the repository files as described below.

1. Call `search_skills` with keywords from the user's task, for example `{"query": "landing page conversion"}`. Optionally pass `domain` and `limit`.
2. If the task clearly belongs to one domain, call `list_skills` with `domain`, for example `"social"` or `"07-social"`.
3. Call `get_skill` with the chosen `name`. The result is the complete `SKILL.md`.
4. Apply the skill: gather the listed inputs, follow the workflow, avoid the pitfalls, and verify the quality checklist before delivering the expected output.

Unknown names return an error with suggestions. Use those suggestions or search again.

### Through the repository

- Read `index.json` for domains and skills. Each skill entry has `name`, `title`, `description`, `tags`, and `path`.
- Fetch the file at `path`, for example `skills/01-coding/code-review/SKILL.md`.
- The website serves the same files, for example `https://dascentone.github.io/ai-skills-library/skills/01-coding/code-review/SKILL.md`.

If `index.json` is older than the files, list `skills/*/*/SKILL.md` directly; those files are authoritative.

## Skill format

```markdown
---
name: skill-name
description: "Use when ..."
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

Rules:

- Path: `skills/<domain-folder>/<skill-name>/SKILL.md`.
- `name`: kebab-case and identical to `<skill-name>`; unique across the library. Skills in `06-online-advertising` keep their numeric prefixes that show pipeline order.
- `description`: starts with "Use when" and describes the triggering situations.
- `domain`: the domain folder without its numeric prefix.
- `tags`: short keywords used by search.
- Body: specific, expert guidance, roughly 350-600 words, in English.

## Authoring workflow

1. Check existing skills with search to avoid duplicates.
2. Start from `templates/SKILL.md`.
3. Write original content. Do not copy third-party text.
4. Follow the content rules in `CONTRIBUTING.md`: cyber security content is strictly defensive, and advertising or social content must not be deceptive.
5. Save the file. The MCP server discovers it on its next deployment.
6. Regenerate catalogs with `node scripts/generate-index.mjs`, or use the website editor, which regenerates them in the same commit.

## Discovery details

- Discovery reads every `skills/<domain>/<name>/SKILL.md`.
- Frontmatter may use CRLF line endings or start with a byte order mark.
- The domain title and description come from the domain `README.md`.
- Invalid frontmatter, mismatched names, and duplicate names cause the MCP build to fail with an error naming the file.
