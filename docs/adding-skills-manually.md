# Adding skills manually

You can add skills directly in the repository, on GitHub or in a local clone.

1. Choose a domain folder under `skills/`, or create a new numbered domain folder such as `skills/08-data-science/` with a `README.md` whose first heading is the domain title and whose first paragraph describes it.
2. Copy [templates/SKILL.md](../templates/SKILL.md) to `skills/<domain>/<skill-name>/SKILL.md`.
3. Set the frontmatter:
   - `name`: kebab-case, identical to the folder name.
   - `description`: starts with "Use when".
   - `domain`: the domain name without its numeric prefix.
   - `tags`: a list of keywords.
4. Write the sections: Purpose, When to use, Inputs, Workflow, Best practices, Pitfalls, Quality checklist, Expected output. Follow [CONTRIBUTING.md](../CONTRIBUTING.md).
5. Optionally regenerate the catalogs:

   ```sh
   node scripts/generate-index.mjs
   ```

   Use `node scripts/generate-index.mjs --check` to see whether they are up to date.

The MCP server and the website discover skill files directly, so a new `SKILL.md` is served even if the catalogs have not been regenerated yet. The build fails with a clear message if the frontmatter is missing, the name does not match the folder, or two skills share a name.

Files saved on Windows with CRLF line endings or a byte order mark are handled correctly.
