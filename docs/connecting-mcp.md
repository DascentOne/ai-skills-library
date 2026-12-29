# Connecting the MCP server

The library is served by a public, read-only Model Context Protocol (MCP) server over Streamable HTTP:

```
https://ai-skills-library-mcp.dexdesign2002.workers.dev/mcp
```

No account or API key is required. The server landing page is at [https://ai-skills-library-mcp.dexdesign2002.workers.dev/](https://ai-skills-library-mcp.dexdesign2002.workers.dev/), and the health check is at [/health](https://ai-skills-library-mcp.dexdesign2002.workers.dev/health).

## Tools

| Tool | Arguments | Result |
| --- | --- | --- |
| `list_domains` | none | Domains with descriptions and skill counts |
| `list_skills` | `domain` (optional) | Skills with descriptions |
| `search_skills` | `query`, `domain` (optional), `limit` (optional) | Ranked matches |
| `get_skill` | `name` | Full `SKILL.md` |

## Clients

**Claude Code**

```sh
claude mcp add --transport http ai-skills-library https://ai-skills-library-mcp.dexdesign2002.workers.dev/mcp
```

**Cursor** (`.cursor/mcp.json` or `~/.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "ai-skills-library": {
      "url": "https://ai-skills-library-mcp.dexdesign2002.workers.dev/mcp"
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
      "url": "https://ai-skills-library-mcp.dexdesign2002.workers.dev/mcp"
    }
  }
}
```

**Windsurf**

```json
{
  "mcpServers": {
    "ai-skills-library": {
      "serverUrl": "https://ai-skills-library-mcp.dexdesign2002.workers.dev/mcp"
    }
  }
}
```

**Claude (web and desktop):** in Settings, open Connectors, add a custom connector, and paste the MCP URL.

**Clients that support only local servers:**

```sh
npx -y mcp-remote https://ai-skills-library-mcp.dexdesign2002.workers.dev/mcp
```

Client menus change over time; check your client's documentation if an option has moved.
