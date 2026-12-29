---
name: code-review
description: "Use when reviewing a pull request, patch, or diff for correctness, security, design, tests, and maintainability, and when writing actionable review comments."
domain: coding
tags: [code-review, pull-requests, quality, maintainability]
---
# Code Review

## Purpose

Review a change the way a senior engineer would: find real defects and design problems, separate them from taste, and give the author feedback they can act on quickly. The goal is a safer codebase and a faster merge, not a demonstration of cleverness.

## When to use

- A pull request or patch is ready and you are asked to review, approve, or summarize it.
- You need a self-review checklist before opening a PR.
- You are triaging review comments and deciding which are blocking.

## Inputs

- The diff or PR link, plus the PR description and linked issue or ticket.
- Repository conventions: style guide, CONTRIBUTING rules, architecture notes.
- Test results or CI status, if available.
- Risk context: is this a hotfix, a refactor, a public API change, a migration?

## Workflow

1. Read the description and the ticket first. State in one sentence what the change is supposed to do; if you cannot, ask before reviewing details.
2. Check scope. Flag unrelated changes, generated files, or formatting noise mixed into a logic change, and suggest splitting.
3. Trace behavior: walk the happy path, then boundary values (empty, null, zero, max, Unicode), error paths, and concurrency. Look for off-by-one errors, inverted conditions, swallowed exceptions, and missing awaits.
4. Check contracts: public APIs, database schemas, events, and config. Any breaking change needs a migration path, versioning, or a deprecation note.
5. Check security at the trust boundaries: input validation, authorization on every new endpoint, injection through string-built queries or shell commands, secrets in code or logs, and unsafe deserialization.
6. Check data and performance risks: N+1 queries, unbounded loops or memory growth, missing pagination, missing indexes for new query patterns, and transactions that hold locks too long.
7. Check tests: do they cover the new behavior and the bug being fixed? Are they deterministic? Would they fail if the logic regressed?
8. Check operability: useful logs without sensitive data, metrics for new failure modes, feature flags for risky rollouts, and rollback safety.
9. Check readability and design: naming, function size, duplication of existing helpers, and whether the abstraction matches the rest of the codebase.
10. Write comments with a severity label, then give a verdict: approve, approve with nits, or request changes.

## Best practices

- Label every comment: "blocking:", "suggestion:", "nit:", or "question:". Authors should never have to guess what must change.
- Explain why, and propose a concrete alternative or a code snippet when possible.
- Prefer questions when intent is unclear ("Is it intentional that retries are unbounded?") over accusations.
- Review the design early in large PRs; line-level polish is wasted if the approach is wrong.

## Pitfalls

- Approving because CI is green; CI does not check intent, authorization, or design.
- Missing the absence of something: a missing test, a missing permission check, a missing index.

## Quality checklist

- [ ] The change does what the description and ticket say, and nothing surprising besides.
- [ ] Edge cases, error handling, and concurrency were examined.
- [ ] Authorization, validation, and secret handling were checked at boundaries.
- [ ] Breaking changes have a migration or compatibility plan.
- [ ] Tests prove the new behavior and would catch a regression.
- [ ] Every comment has a severity label and a clear requested action.
- [ ] The verdict and the list of blocking items are stated explicitly.

## Expected output

A review summary with the understood intent, a verdict, blocking issues ordered by severity (each with file and line, explanation, and suggested fix), non-blocking suggestions and nits, and open questions for the author.
