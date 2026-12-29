---
name: git-pr-workflow
description: "Use when planning branches, writing commits, opening or updating pull requests, resolving merge conflicts, rebasing safely, or choosing a branching and merge strategy."
domain: coding
tags: [git, pull-requests, branching, version-control, collaboration]
---
# Git and Pull Request Workflow

## Purpose

Use Git and pull requests so that history is understandable, changes are reviewable, collaboration is smooth, and releases can be traced and reverted.

## When to use

- Starting work on a feature, fix, or chore in a shared repository.
- Preparing commits and a pull request description.
- Resolving conflicts, rebasing, cherry-picking, or reverting.
- Defining or improving a team's branching strategy.

## Inputs

- The task or ticket and its acceptance criteria.
- Repository conventions: branch naming, commit message format, merge strategy, required checks.
- Current branch state and relation to the main branch.

## Workflow

1. Update the base branch, then create a short-lived branch named by convention, for example "feat/123-export-csv" or "fix/456-null-email".
2. Work in small logical steps. Stage hunks intentionally (git add -p) so each commit is one coherent change.
3. Write commit messages with an imperative subject under about 72 characters, and a body explaining why when it is not obvious. Reference the ticket if the team does.
4. Before opening a PR, sync with the base branch, run tests and linters locally, and self-review the diff.
5. Open the PR with a clear title, a description of what changed and why, how it was tested, screenshots for UI changes, risks, and rollout or migration notes.
6. Keep the PR small enough to review in one sitting; split large work with stacked PRs or feature flags.
7. Address review comments, reply to each thread, and push fixes as new commits or squashed updates according to team rules.
8. Resolve conflicts by understanding both sides, rerun tests after resolution, and never discard others' changes blindly.
9. Merge with the team's strategy (squash, merge commit, or rebase) and delete the branch afterwards.

## Best practices

- Rebase or amend only commits that have not been shared, or coordinate before force-pushing; prefer --force-with-lease.
- Use git revert for shared history instead of rewriting it.
- Tag releases and keep main deployable if the team uses trunk-based development.
- Use .gitignore for build output, local config, and secrets; never commit credentials.
- Use git bisect, blame, and log -S to investigate history.
- Keep long-running branches short-lived to reduce merge pain.

## Pitfalls

- Giant PRs that mix refactoring, formatting, and features.
- Commit messages like "fix" or "wip" on shared history.
- Force-pushing to shared branches and losing teammates' work.
- Resolving conflicts by accepting one side without reading.
- Committing generated files, dependencies, or secrets.

## Quality checklist

- [ ] Branch name and commit messages follow conventions.
- [ ] Each commit is a coherent, buildable change.
- [ ] The branch is up to date with base and conflicts are resolved correctly.
- [ ] The PR description explains what, why, testing, and risks.
- [ ] CI checks pass before merge.
- [ ] No secrets or unwanted files are included.

## Expected output

A clean branch history, a well-described pull request ready for review, resolved conflicts where needed, and notes on merge strategy or follow-up work.
