# Connecting the MCP server

The AI Skills Library is free and open source (MIT). Please **run your own copy** of the MCP server instead of connecting to someone else's. Your copy runs on your own computer or in your own Cloudflare account, so it uses your resources, and you control who can reach it.

The library owner's own server is private: it is switched off by default and requires an access key. It is not a public endpoint.

There are two ways to run your own copy.

## Option 1: run it locally (recommended, no account needed)

Install [Node.js](https://nodejs.org/) 22 or later. Your MCP client then starts the server directly from GitHub with one command:

```sh
npx -y github:DascentOne/ai-skills-library
```

The first start downloads the package and its two dependencies; later starts use the cache. Nothing is installed globally, and no Cloudflare tooling is downloaded. The server talks to the client over standard input/output (stdio) and needs no key.

**Claude Desktop** and **Claude Code** (`claude_desktop_config.json`, or `claude mcp add`):

```json
{
  "mcpServers": {
    "ai-skills-library": {
      "command": "npx",
      "args": ["-y", "github:DascentOne/ai-skills-library"]
    }
  }
}
```

```sh
claude mcp add ai-skills-library -- npx -y github:DascentOne/ai-skills-library
```

**Cursor** (`.cursor/mcp.json` or `~/.cursor/mcp.json`) and **Windsurf** use the same `mcpServers` block as above.

**VS Code** (`.vscode/mcp.json`):

```json
{
  "servers": {
    "ai-skills-library": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "github:DascentOne/ai-skills-library"]
    }
  }
}
```

On Windows, if `npx` is not found, use `"command": "cmd"` and `"args": ["/c", "npx", "-y", "github:DascentOne/ai-skills-library"]`.

To pin a version, add a commit or tag, for example `github:DascentOne/ai-skills-library#main`.

## Option 2: deploy it to your own Cloudflare account

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/DascentOne/ai-skills-library)

The button copies the whole repository into a new repository in your GitHub account and deploys it to your Cloudflare account. The deployment builds from the current files in `skills/`, so it includes skills added through the website editor or directly on GitHub. During setup, enter your own access key for `MCP_ACCESS_KEY` (generate one with `openssl rand -hex 32`). Details: [mcp-server/README.md](../mcp-server/README.md).

Your endpoint is `https://<your-worker>.<your-subdomain>.workers.dev/mcp`. Send the key as a header (preferred):

```
Authorization: Bearer <your-key>
```

**Claude Code**

```sh
claude mcp add --transport http ai-skills-library https://<your-worker>.<your-subdomain>.workers.dev/mcp --header "Authorization: Bearer <your-key>"
```

**Cursor** (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "ai-skills-library": {
      "url": "https://<your-worker>.<your-subdomain>.workers.dev/mcp",
      "headers": { "Authorization": "Bearer <your-key>" }
    }
  }
}
```

**VS Code** (`.vscode/mcp.json`)

```json
{
  "servers": {
    "ai-skills-library": {
      "type": "http",
      "url": "https://<your-worker>.<your-subdomain>.workers.dev/mcp",
      "headers": { "Authorization": "Bearer <your-key>" }
    }
  }
}
```

Clients that cannot set headers can pass the key in the URL, either `https://<your-worker>.<your-subdomain>.workers.dev/mcp/<your-key>` or `https://<your-worker>.<your-subdomain>.workers.dev/mcp?key=<your-key>`. Prefer the header: URLs are more often logged or shared.

Without a key configured, a deployed server refuses every `/mcp` request, unless its owner explicitly sets `MCP_PUBLIC=true`.

## Without MCP

You can also read the skills directly: [index.json](../index.json) lists every skill with its `path`, and the [website](https://dascentone.github.io/ai-skills-library/) lets you browse, search, and download them.

## Tools

| Tool | Arguments | Result |
| --- | --- | --- |
| `list_domains` | none | Domains with descriptions and skill counts |
| `list_skills` | `domain` (optional) | Skills with descriptions |
| `search_skills` | `query`, `domain` (optional), `limit` (optional) | Ranked matches |
| `get_skill` | `name` | Full `SKILL.md` |

Client menus change over time; check your client's documentation if an option has moved.
