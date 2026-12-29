# AI Skills Library MCP Server

Website: [https://dascentone.github.io/ai-skills-library/](https://dascentone.github.io/ai-skills-library/) · Run your own copy: `npx -y github:DascentOne/ai-skills-library`, or deploy to your own Cloudflare account with the button below.

A read-only [Model Context Protocol](https://modelcontextprotocol.io/) server for this skills library. It runs on a single Cloudflare Worker on the **Workers Free** plan. It uses TypeScript, the official MCP SDK, and Cloudflare's recommended stateless handler (`createMcpHandler` from the [Cloudflare Agents SDK](https://developers.cloudflare.com/agents/model-context-protocol/protocol/transport/)). It needs no database, Durable Objects, KV storage, or paid features. The same tools are also available as a local stdio server (`stdio.mjs`).

Please run your own copy instead of using the library owner's server, which is private: its `workers.dev` route is disabled, it is switched off by default, and it requires an access key. See the [owner guide](../docs/owner-guide.md).

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/DascentOne/ai-skills-library)

The button copies the whole repository into a new repository in your GitHub account and deploys it to your Cloudflare account, using the `wrangler.jsonc` file at the repository root. Each build reads the current files in `skills/`, including skills added by hand on GitHub. During setup, enter your own value for the `MCP_ACCESS_KEY` secret.

In a full checkout, the build discovers every `skills/<domain>/<name>/SKILL.md` from its frontmatter and writes the bundle `src/library-data.json`. The local stdio server also reads `skills/` at startup. The website editor regenerates the committed bundle in the same commit as each change. When only the `mcp-server/` folder is deployed, the committed bundle is used. Refresh it manually with `npm run bundle`; check it with `npm run bundle:check`. `index.json` is not required, and files with Windows CRLF line endings or a byte order mark are handled. Requests never fetch content from GitHub or anywhere else, and search data is prepared at build time to keep each request small.

| Path | Purpose |
| --- | --- |
| `/` | Landing page explaining the server and how to connect |
| `/mcp` | MCP endpoint using Streamable HTTP. Requires the access key unless `MCP_PUBLIC=true` |
| `/mcp/<key>` or `/mcp?key=<key>` | Same endpoint, for clients that cannot set headers |
| `/health` | Health check in JSON |

## Tools

| Tool | Arguments | Result |
| --- | --- | --- |
| `list_domains` | none | All domains, their descriptions, and skill counts |
| `list_skills` | `domain` (optional) | Skills with short descriptions, for all domains or one domain |
| `search_skills` | `query`, `domain` (optional), `limit` (optional, 1-50, default 10) | Skills ranked by keyword relevance |
| `get_skill` | `name` | The full `SKILL.md` file |

`domain` accepts either the short name, such as `social`, or the folder name, such as `07-social`. Unknown skill or domain names return an error that suggests what to try.

## Access key and on/off switch

| Setting | Where | Effect |
| --- | --- | --- |
| `MCP_ACCESS_KEY` | Secret | Key required by `/mcp`. Send `Authorization: Bearer <key>` (preferred), or use `/mcp/<key>` or `/mcp?key=<key>`. |
| `MCP_PUBLIC` | Variable | `true` opens `/mcp` without a key. Without it and without a key, `/mcp` refuses everyone. |
| `MCP_ENABLED` | Variable | `false` switches `/mcp` off (HTTP 503). On the owner's instance, `/mcp` is off unless this is `true`. |
| `MCP_OWNER_INSTANCE` | Variable, set by `wrangler.owner.jsonc` | Marks the owner's deployment, which is off by default. |

Set a secret with `npx wrangler secret put MCP_ACCESS_KEY`, in the dashboard under **Settings > Variables and Secrets**, or during Deploy to Cloudflare setup. For local development, put values in `mcp-server/.dev.vars` (ignored by git). Never commit a key.

## Local stdio server

```sh
npx -y github:DascentOne/ai-skills-library
```

Requires Node.js 22 or later. The root `package.json` declares only the MCP SDK and zod, so local users do not download Wrangler. Client snippets: [docs/connecting-mcp.md](../docs/connecting-mcp.md).

## Deploy from GitHub with Cloudflare Workers Builds

### 1. Upload the library to GitHub

1. Unzip `ai-skills-library.zip`.
2. On GitHub, create a new repository, for example `ai-skills-library`.
3. Upload the **contents** of the extracted `ai-skills-library` folder, so that `index.json`, `skills/`, and `mcp-server/` are at the top level of the repository.

Using Git, run these commands inside the extracted `ai-skills-library` folder, replacing the URL with your repository's URL:

```sh
git init -b main
git add .
git commit -m "Add AI skills library and MCP server"
git remote add origin https://github.com/<your-user>/ai-skills-library.git
git push -u origin main
```

You can upload the domain folders to GitHub at different times, but deploy the server only after `mcp-server/` and the `skills/` folder are present. Commit `mcp-server/package-lock.json`; do not upload `node_modules/`.

### 2. Connect the repository in Cloudflare

1. Create or sign in to a free [Cloudflare](https://dash.cloudflare.com/) account.
2. Open **Workers & Pages**, choose to create a Worker, and connect or import a Git repository. Allow Cloudflare to access your GitHub repository and select it.
3. Use these settings:

| Cloudflare setting | Value |
| --- | --- |
| Project / Worker name | `ai-skills-library-mcp` (must match `name` in `wrangler.jsonc`) |
| Production branch | `main` (or your repository's main branch) |
| Root directory | `mcp-server` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Build watch paths | Leave the default `*`, so changes to skills outside `mcp-server/` also redeploy |
| Environment variables and secrets | Set `MCP_ACCESS_KEY` as a secret. Keep the build command `npm run build`. |
| API token | The default token created by Cloudflare |

Cloudflare detects `package-lock.json` and installs dependencies automatically. The server uses Node.js 22, specified in [`.node-version`](.node-version). If you later change the build settings, they are under the Worker's **Settings > Build**.

4. Start the deployment. When it finishes, Cloudflare shows a URL like `https://ai-skills-library-mcp.<your-subdomain>.workers.dev`. Open that URL, then open `/health` to confirm the server is running. The address to give to AI clients is the same URL followed by `/mcp`.

Every later push to the production branch redeploys the server automatically.

## Deploy manually

Install [Node.js](https://nodejs.org/) 22 or later, open a terminal in the extracted `ai-skills-library` folder, and run:

```sh
cd mcp-server
npm ci
npx wrangler login
npm run deploy
```

`wrangler login` opens a browser where you authorize Cloudflare. To check the package without deploying, run `npx wrangler deploy --dry-run`.

## Run locally

```sh
cd mcp-server
npm ci
npm run dev
```

Open `http://127.0.0.1:8787` (or the address printed by Wrangler). Press Ctrl+C to stop the server. Restart it after editing skill files or the index.

| Command | What it does |
| --- | --- |
| `npm run build` | Bundles the skills and checks TypeScript |
| `npm run dev` | Starts a local Worker |
| `npm test` | Starts a local Worker, tests every endpoint and tool with the MCP client, and stops it |
| `npm run typecheck` | Bundles the skills and runs the TypeScript compiler |
| `npm run deploy` | Bundles the skills and deploys to your Cloudflare account |

To run the integration tests against a server that is already running, set `MCP_BASE_URL`, for example `MCP_BASE_URL=http://127.0.0.1:8787 npm test`.

## Connect MCP clients

These examples are for a server you deployed yourself. Replace `https://ai-skills-library-mcp.<your-subdomain>.workers.dev/mcp` with your actual URL, and add your key as the header `Authorization: Bearer <your-key>` if your client supports custom headers. For local stdio setup, see [docs/connecting-mcp.md](../docs/connecting-mcp.md).

### Claude Code

```sh
claude mcp add --transport http ai-skills-library https://ai-skills-library-mcp.<your-subdomain>.workers.dev/mcp
```

### Claude (web and desktop)

Open the settings for connectors, choose to add a custom connector, and paste the `/mcp` URL.

### Cursor

Add this to `.cursor/mcp.json` in a project or to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "ai-skills-library": {
      "url": "https://ai-skills-library-mcp.<your-subdomain>.workers.dev/mcp"
    }
  }
}
```

### VS Code

Add this to `.vscode/mcp.json`:

```json
{
  "servers": {
    "ai-skills-library": {
      "type": "http",
      "url": "https://ai-skills-library-mcp.<your-subdomain>.workers.dev/mcp"
    }
  }
}
```

### Windsurf

Add this to its MCP configuration file:

```json
{
  "mcpServers": {
    "ai-skills-library": {
      "serverUrl": "https://ai-skills-library-mcp.<your-subdomain>.workers.dev/mcp"
    }
  }
}
```

### Clients that only support local (stdio) servers

```sh
npx -y mcp-remote https://ai-skills-library-mcp.<your-subdomain>.workers.dev/mcp
```

After connecting, ask the AI agent something like: "Search the AI skills library for a code review skill and follow it."

## Add or edit skills

1. Follow [CONTRIBUTING.md](../CONTRIBUTING.md): create `skills/<domain>/<skill-name>/SKILL.md`. Adding the file is enough for the server to serve it.
2. Optionally regenerate the catalogs with `node scripts/generate-index.mjs` from the repository root.
3. In `mcp-server/`, run `npm test` to check that the server can build and serve the library.
4. Push to GitHub. Workers Builds redeploys automatically. No server code changes are needed.

The build fails with a clear message if a skill file is missing from the index or an index entry points to a missing file.

## Files

```
mcp-server/
  README.md
  package.json
  package-lock.json
  wrangler.jsonc       Shared Cloudflare Worker configuration
  wrangler.owner.jsonc Configuration for the owner's deployment (route disabled, off by default)
  .env.example         Prompts for MCP_ACCESS_KEY during Deploy to Cloudflare setup
  stdio.mjs            Local MCP server over stdio
  tsconfig.json
  scripts/build.mjs    Discovers and bundles SKILL.md files
  src/index.ts         Worker routes, access key, on/off switch, and landing page
  src/tools.mjs        MCP tools shared by the Worker and the stdio server
  src/library-data.json  Committed bundle of all skills
  src/types.ts
  test/integration.mjs End-to-end test with the official MCP client
```

## License

The server code is covered by the repository's [MIT License](../LICENSE). Dependencies and their licenses are listed in [licenses/third-party.md](../licenses/third-party.md#mcp-server-dependencies).
