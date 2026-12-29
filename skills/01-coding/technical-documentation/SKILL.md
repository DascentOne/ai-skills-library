---
name: technical-documentation
description: "Use when writing or improving READMEs, API docs, architecture docs, runbooks, tutorials, or changelogs so developers can understand, use, and operate software."
domain: coding
tags: [documentation, readme, runbooks, api-docs, developer-experience]
---
# Technical Documentation

## Purpose

Produce documentation that helps a specific reader complete a specific task or understand a system, and that stays accurate as the software changes.

## When to use

- Creating or updating a README, setup guide, or contribution guide.
- Documenting an API, SDK, or configuration options.
- Writing architecture decision records, runbooks, or onboarding docs.
- Users or teammates keep asking the same questions.

## Inputs

- The software, its code, configuration, and commands.
- The audience: new users, contributors, operators, API consumers.
- Existing docs, FAQs, support tickets, and known pain points.
- Documentation tooling: Markdown, docs generators, OpenAPI, diagrams.

## Workflow

1. Identify the reader and their goal. Choose the doc type: tutorial (learning), how-to (task), reference (facts), or explanation (understanding). Do not mix all four on one page.
2. For a README, cover what it is, why use it, installation, a minimal working example, configuration, usage, troubleshooting, and links to deeper docs.
3. Verify every command and code sample by running it in a clean environment. Include exact versions where they matter.
4. Write task-oriented steps in order, with expected output so readers can confirm success.
5. For reference docs, be complete and consistent: every option, type, default, and error. Generate from source where possible.
6. For architecture docs, describe context, components, data flow, key decisions and trade-offs, and constraints. Use simple diagrams.
7. For runbooks, list symptoms, checks, commands, escalation, and rollback steps.
8. Edit for clarity: short sentences, active voice, consistent terminology, descriptive headings.
9. Add docs to the review process so changes to behavior update docs in the same PR.

## Best practices

- Put the most common task near the top; readers skim.
- Show complete, copyable examples rather than fragments with hidden setup.
- Document the why behind non-obvious decisions.
- Keep a changelog with user-facing changes grouped by version.
- Link instead of duplicating; duplicated docs drift apart.
- Use inclusive, neutral language and define acronyms on first use.

## Pitfalls

- Outdated instructions that fail on the first step.
- Docs written from the author's perspective, assuming insider knowledge.
- Screenshots of text that cannot be copied or searched.
- Huge pages without structure or navigation.
- Documenting implementation details that change often instead of stable contracts.

## Quality checklist

- [ ] Audience and purpose of each page are clear.
- [ ] All commands and examples were tested.
- [ ] Prerequisites and versions are stated.
- [ ] Headings and structure support scanning.
- [ ] Errors and troubleshooting are covered.
- [ ] Links work and terminology is consistent.

## Expected output

Documentation files (README, guides, reference, runbooks, ADRs) tailored to the audience, with tested examples, plus a list of gaps or follow-up docs needed.
