# GitHub token setup

To commit from the website editor, create a **fine-grained personal access token** that can change only this repository.

1. Sign in to GitHub as the repository owner.
2. Open **Settings → Developer settings → Personal access tokens → Fine-grained tokens**.
3. Click **Generate new token**.
4. Give it a name, such as "AI Skills Library editor", and choose an expiration date.
5. Under **Repository access**, choose **Only select repositories** and select `DascentOne/ai-skills-library`.
6. Under **Permissions → Repository permissions**, set **Contents** to **Read and write**. Metadata read access is added automatically.
7. Generate the token and copy it.
8. On the website, open **Editor**, paste the token into **GitHub access**, and click **Use token**.

## Keep the token safe

- Treat the token like a password. Do not paste it into chat, issues, documents, or files in the repository.
- Use it only on your own device.
- Click **Sign out** when finished, especially on a shared computer.
- If a token may have been exposed, delete it in GitHub's token settings and create a new one.

GitHub's instructions: [Managing your personal access tokens](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens).
