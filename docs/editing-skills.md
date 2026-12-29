# Editing skills on the site

The **Editor** page lets you create and edit skills, and create new domains, directly in the browser.

## Create or edit a skill

1. Open **Editor**. To edit an existing skill, choose it in **Skill to edit**, or open the skill and click **Edit**.
2. Fill in the form:
   - **Name**: kebab-case, for example `api-testing`. It becomes the folder name and the `name` in the frontmatter. Existing skills cannot be renamed in the editor.
   - **Domain**: choose an existing domain, or choose **+ New domain…** and enter the new domain folder (for example `08-data-science`), title, and description.
   - **Description**: one sentence starting with "Use when".
   - **Tags**: comma-separated.
   - **Content**: the Markdown body, starting with the `# Title`. Use **Insert template** to start from the library template.
3. Check the **Preview** and the validation messages. Errors must be fixed before committing. Warnings point to the library guidelines, such as the recommended sections and length.
4. Save, using one of the options below.

## Save with a GitHub token

If you have loaded a token (see [GitHub token setup](github-token-setup.md)), the **Save** panel shows a commit message field and a **Commit to GitHub** button.

When you commit, the site:

1. Reads the latest commit on `main`.
2. Checks for conflicts: if the skill you edited changed on GitHub after you opened it, or a new skill's file already exists, nothing is committed and you are asked to reload the latest version.
3. Writes the skill file and regenerates the domain `README.md`, `index.json`, and `INDEX.md`. A new domain also gets a new `README.md`.
4. Creates **one commit** containing all these files, using the GitHub Git Data API, and moves `main` forward only if it has not changed in the meantime.

After the commit, GitHub Pages republishes the site and Cloudflare redeploys the MCP server automatically.

## Save without a token

Without a token, the **Save** panel offers:

- **Open in GitHub editor** or **Create file on GitHub**, which opens GitHub's web editor for the target path. Paste the copied content and commit there. You need write access to the repository.
- **Copy SKILL.md** and **Download SKILL.md**.

The MCP server discovers new skill files automatically. To refresh the committed `index.json` and `INDEX.md`, run `node scripts/generate-index.mjs`.

## Privacy and security

- The token is stored only in the browser tab's session storage and is removed when you click **Sign out** or close the tab.
- The token is sent only to `api.github.com`.
- No token is stored in the repository or on the website.
