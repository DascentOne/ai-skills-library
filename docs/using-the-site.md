# Using the site

The website at [https://dascentone.github.io/ai-skills-library/](https://dascentone.github.io/ai-skills-library/) lets you browse the AI Skills Library without installing anything.

## Browse and search

- The **Browse** page lists every skill as a card with its domain, description, and tags.
- Type in the search box to filter skills. Results are ranked: matches in the skill name, title, and tags rank above matches in the description or body.
- Choose a domain in the sidebar or the domain menu to show only that domain.

## Read a skill

Click a card to open the skill. The page shows the rendered Markdown of its `SKILL.md`, plus:

- **Copy SKILL.md** copies the complete file, including its frontmatter.
- **Download SKILL.md** saves the file.
- **Raw file** opens the Markdown file itself.
- **View on GitHub** opens the file in the repository.
- **Edit** opens the skill in the [editor](editing-skills.md).

## Other pages

- **Connect MCP** shows the MCP server address and setup snippets for common AI clients. See [Connecting the MCP server](connecting-mcp.md).
- **Docs** shows these guides, including the [guide for AI agents](ai-agents.md).

## Where the content comes from

The site reads the `SKILL.md` files in the repository. It starts from `index.json` and also checks the public GitHub file list, so a skill added to the repository appears on the site even before `index.json` is regenerated. GitHub Pages can take a few minutes to publish changes.
