# Contributing

Thanks for improving the AI Skills Library. Follow these rules so the library stays consistent and easy to upload domain by domain.

## Adding a skill

1. Pick the right domain folder under `skills/`. If the skill fits none, propose a new numbered domain folder (for example `08-...`) with its own `README.md`.
2. Copy [templates/SKILL.md](templates/SKILL.md) to `skills/<domain>/<skill-name>/SKILL.md`.
3. Use a kebab-case `skill-name` that matches the folder. In `06-online-advertising`, keep the numeric prefix that shows the pipeline order.
4. Write the `description` starting with "Use when" and describe the situations that should trigger the skill.
5. Fill in every section: Purpose, When to use, Inputs, Workflow, Best practices, Pitfalls, Quality checklist, Expected output.
6. Keep content specific and expert, roughly 350-600 words, in English. Avoid generic text that could fit any skill.
7. Regenerate the catalogs with `node scripts/generate-index.mjs`. The `SKILL.md` files are the source of truth; the MCP server and website discover them directly.

You can also use the [website editor](https://dascentone.github.io/ai-skills-library/#/editor), which regenerates the catalogs in the same commit. See [docs/adding-skills-manually.md](docs/adding-skills-manually.md) and [docs/editing-skills.md](docs/editing-skills.md).

The MCP server discovers skills automatically from the `SKILL.md` files. Run `npm ci` once and then `npm test` in [mcp-server/](mcp-server/README.md) to verify changes.

## Content rules

- Cyber security skills must stay strictly defensive: no exploit code, payloads, attack procedures, offensive tooling, malware, evasion, or credential theft.
- Advertising and social media skills must not recommend deceptive claims, fake reviews, fake engagement, or evasion of platform policies.
- Do not invent prices, statistics, or exact feature limits for tools or platforms; refer readers to current official documentation.
- Use relative links only, and keep links inside a domain relative to that domain.

## License and third-party material

This library is licensed under the **MIT License**, Copyright (c) 2026 Lenani Art SRL. See [LICENSE](LICENSE). By submitting a contribution, you agree that your original contribution is provided under the same license.

- Write contributions in your own words. Do not copy third-party text, images, fonts, music, or code without permission.
- If a contribution includes or closely paraphrases third-party material, disclose the source, confirm that its license is compatible, and add attribution.
- Mention products and standards only to identify them. Add notable new standards or tools to [licenses/third-party.md](licenses/third-party.md), and see [licenses/media-and-assets.md](licenses/media-and-assets.md) before adding any media.

## Before submitting

- Frontmatter is valid YAML and `name` matches the folder.
- Skill names are unique across the library.
- All relative links resolve.
- Any third-party material is disclosed and attributed.
- INDEX.md and index.json match the files on disk.
