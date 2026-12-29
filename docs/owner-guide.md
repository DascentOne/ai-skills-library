# Owner guide: switching the server on and off, and the access key

This guide is for the owner of the original deployment, `ai-skills-library-mcp` in the owner's Cloudflare account. Everyone else should run their own copy; see [Connecting the MCP server](connecting-mcp.md).

## How the owner's deployment is kept off

- **Hard switch (route).** `mcp-server/wrangler.owner.jsonc` sets `workers_dev: false` and `preview_urls: false`. When the build runs in the owner's repository (git remote `DascentOne/ai-skills-library`), `mcp-server/scripts/build.mjs` makes Wrangler use that file, so every automatic deploy from `main` keeps the `workers.dev` route disabled. Copies deployed by other people use the shared `wrangler.jsonc`, where the route is enabled.
- **Soft switch (variable).** The owner configuration sets `MCP_OWNER_INSTANCE=true`. On that instance `/mcp` answers "switched off" (HTTP 503) unless the variable `MCP_ENABLED` is `true`. The check runs before any other work.
- **Access key.** `/mcp` requires the secret `MCP_ACCESS_KEY`, sent as `Authorization: Bearer <key>` (preferred) or as `/mcp/<key>` or `/mcp?key=<key>`. If no key is configured, `/mcp` refuses everyone unless `MCP_PUBLIC=true` is set explicitly.

Default state after this change: route disabled, soft switch off.

The Workers Builds **build command must stay `npm run build`**. It runs the script that selects the owner configuration before the deploy command runs.

## Turn the server on for a session

1. In the [Cloudflare dashboard](https://dash.cloudflare.com/), open **Workers & Pages**, select **ai-skills-library-mcp**, then **Settings > Domains & Routes**. On the `workers.dev` row, click **Enable**.
2. Open **Settings > Variables and Secrets**. If `MCP_ACCESS_KEY` does not exist yet, add it as a **Secret** with a long random value, for example from `openssl rand -hex 32`.
3. In the same place, add or edit the variable `MCP_ENABLED` with the value `true` and deploy/save.
4. Connect your client to `https://ai-skills-library-mcp.<your-subdomain>.workers.dev/mcp` with the header `Authorization: Bearer <key>`.

## Turn the server off after the session

1. **Settings > Variables and Secrets**: set `MCP_ENABLED` to `false`, or delete it. The soft switch takes effect immediately.
2. **Settings > Domains & Routes**: on the `workers.dev` row, click **Disable** and confirm. Requests then stop reaching the Worker at all.

If you leave the route enabled, the next deploy from `main` disables it again, because the owner configuration sets `workers_dev: false`.

## Rotate the access key

1. Generate a new key: `openssl rand -hex 32`.
2. **Settings > Variables and Secrets**: edit the secret `MCP_ACCESS_KEY` and paste the new value. Or, from `mcp-server/`, run `npx wrangler secret put MCP_ACCESS_KEY` and paste it when asked.
3. Update the key in your own MCP client configuration. The old key stops working immediately.

Never commit a key, and never paste it into skill files, issues, or the website.

## Check the state

- With the route disabled, the `workers.dev` address does not respond.
- With the route enabled, `/health` returns `{"status":"ok",...}`. `/mcp` returns 503 while switched off, 401 without the correct key, and works with the key.
