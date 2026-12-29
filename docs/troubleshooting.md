# Troubleshooting

## The site does not show a new skill

- Wait a few minutes for GitHub Pages to publish the latest commit.
- Check that the file is at `skills/<domain>/<skill-name>/SKILL.md` and that its frontmatter `name` matches the folder.
- Reload the page. The site checks GitHub's public file list to find skills missing from `index.json`; if GitHub limits these requests, the site falls back to `index.json`. Run `node scripts/generate-index.mjs` to update it.

## The MCP server does not show a new skill

- Check the Cloudflare Workers Builds status for the latest commit on GitHub.
- Open the build log. The build reports invalid frontmatter, names that do not match folders, and duplicate names.
- If you deployed only the `mcp-server/` folder (for example, an older Deploy to Cloudflare copy), it serves the committed bundle `mcp-server/src/library-data.json`. Copy the updated bundle from the upstream repository, or deploy from a full copy of the repository.
- In a full repository, `cd mcp-server && npm run bundle:check` reports whether the committed bundle matches the skills.

## The MCP endpoint returns 401 or 503

- **401:** the access key is missing or wrong. Send `Authorization: Bearer <key>`.
- **503 mentioning MCP_ACCESS_KEY:** no key is configured. Set the `MCP_ACCESS_KEY` secret, or set `MCP_PUBLIC=true` to open the server deliberately.
- **503 "switched off":** the server is switched off. On the owner's instance, set `MCP_ENABLED` to `true`; on your own copy, remove `MCP_ENABLED=false`. See [owner-guide.md](owner-guide.md).

## The editor cannot commit

- **Token rejected (401):** the token is invalid or expired. Create a new one.
- **Denied (403 or 404):** the token does not have **Contents: Read and write** for this repository, or it was created for another repository.
- **Conflict:** the skill or branch changed on GitHub after you opened the editor. Click **Reload latest version**, reapply your changes, and commit again.
- **Network errors:** check your connection. The editor contacts only `api.github.com` to commit.

## Markdown looks wrong

- Make sure the frontmatter starts on the first line with `---` and is closed with `---`.
- Use standard Markdown headings, lists, tables, and code fences.
