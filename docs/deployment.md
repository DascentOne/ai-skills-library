# Deployment

## Website (GitHub Pages)

The website is static and is served by GitHub Pages from the `main` branch, repository root. There is no build step: GitHub publishes the files as they are committed.

- Live site: [https://dascentone.github.io/ai-skills-library/](https://dascentone.github.io/ai-skills-library/)
- Setting: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)`**.
- The `.nojekyll` file tells GitHub Pages to serve the files without Jekyll processing.

Because all links are relative, the site works under the `/ai-skills-library/` path.

## MCP server (Cloudflare Workers)

The MCP server in [mcp-server/](../mcp-server/README.md) is deployed by Cloudflare Workers Builds whenever `main` changes.

- Live endpoint: [https://ai-skills-library-mcp.dexdesign2002.workers.dev/mcp](https://ai-skills-library-mcp.dexdesign2002.workers.dev/mcp)
- Root directory: `mcp-server`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

The build discovers `skills/<domain>/<name>/SKILL.md` directly, so adding a skill file is enough for it to be served after the next deployment.

## Local checks

```sh
node scripts/generate-index.mjs --check
cd mcp-server
npm ci
npm run build
npm test
```

To preview the website locally, serve the repository root, for example `python3 -m http.server 8080`, and open `http://localhost:8080/`.
