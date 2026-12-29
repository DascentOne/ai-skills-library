# Troubleshooting

## The site does not show a new skill

- Wait a few minutes for GitHub Pages to publish the latest commit.
- Check that the file is at `skills/<domain>/<skill-name>/SKILL.md` and that its frontmatter `name` matches the folder.
- Reload the page. The site checks GitHub's public file list to find skills missing from `index.json`; if GitHub limits these requests, the site falls back to `index.json`. Run `node scripts/generate-index.mjs` to update it.

## The MCP server does not show a new skill

- Check the Cloudflare Workers Builds status for the latest commit on GitHub.
- Open the build log. The build reports invalid frontmatter, names that do not match folders, and duplicate names.
- Check [/health](https://ai-skills-library-mcp.dexdesign2002.workers.dev/health) for the number of skills served.

## The editor cannot commit

- **Token rejected (401):** the token is invalid or expired. Create a new one.
- **Denied (403 or 404):** the token does not have **Contents: Read and write** for this repository, or it was created for another repository.
- **Conflict:** the skill or branch changed on GitHub after you opened the editor. Click **Reload latest version**, reapply your changes, and commit again.
- **Network errors:** check your connection. The editor contacts only `api.github.com` to commit.

## Markdown looks wrong

- Make sure the frontmatter starts on the first line with `---` and is closed with `---`.
- Use standard Markdown headings, lists, tables, and code fences.
