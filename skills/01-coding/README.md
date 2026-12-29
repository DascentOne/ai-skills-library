# Coding

Professional software engineering practice: review, testing, debugging, refactoring, version control, API design, delivery, documentation, performance, and architecture.

This folder is self-contained: you can upload it on its own and every skill inside works independently.

**Coding vs. programming:** this domain covers engineering practice that applies across languages. Language-specific idioms live in the programming domain.

## Skills (10)

| Skill | Use it when |
| --- | --- |
| [code-review](code-review/SKILL.md) | Use when reviewing a pull request, patch, or diff for correctness, security, design, tests, and maintainability, and when writing actionable review comments. |
| [unit-testing](unit-testing/SKILL.md) | Use when writing, improving, or reviewing unit tests, choosing what to test, designing test cases and fixtures, or raising meaningful coverage without brittle tests. |
| [debugging](debugging/SKILL.md) | Use when investigating a bug, crash, failing test, wrong output, or production error, to reproduce it, isolate the root cause, and verify a fix. |
| [refactoring](refactoring/SKILL.md) | Use when improving the structure of existing code without changing its behavior, such as extracting functions, removing duplication, simplifying conditionals, or preparing legacy code for change. |
| [git-pr-workflow](git-pr-workflow/SKILL.md) | Use when planning branches, writing commits, opening or updating pull requests, resolving merge conflicts, rebasing safely, or choosing a branching and merge strategy. |
| [api-design](api-design/SKILL.md) | Use when designing or reviewing REST, GraphQL, or RPC APIs, including resource modeling, naming, status codes, errors, pagination, versioning, and backward compatibility. |
| [ci-cd-pipelines](ci-cd-pipelines/SKILL.md) | Use when creating, improving, or debugging continuous integration and delivery pipelines: build, test, lint, security checks, artifacts, deployments, environments, and rollback. |
| [technical-documentation](technical-documentation/SKILL.md) | Use when writing or improving READMEs, API docs, architecture docs, runbooks, tutorials, or changelogs so developers can understand, use, and operate software. |
| [performance-optimization](performance-optimization/SKILL.md) | Use when investigating or improving slow code, high latency, low throughput, memory growth, or resource costs, using measurement, profiling, and targeted optimization. |
| [software-architecture](software-architecture/SKILL.md) | Use when designing a new system, evaluating architecture options, splitting modules or services, writing architecture decision records, or assessing scalability, reliability, and maintainability trade-offs. |

## Structure

```
01-coding/
  README.md
  code-review/
    SKILL.md
  unit-testing/
    SKILL.md
  debugging/
    SKILL.md
  refactoring/
    SKILL.md
  git-pr-workflow/
    SKILL.md
  api-design/
    SKILL.md
  ci-cd-pipelines/
    SKILL.md
  technical-documentation/
    SKILL.md
  performance-optimization/
    SKILL.md
  software-architecture/
    SKILL.md
```

## Skill format

Each `SKILL.md` starts with YAML frontmatter (`name`, `description`, `domain`, `tags`) followed by: Purpose, When to use, Inputs, Workflow, Best practices, Pitfalls, Quality checklist, and Expected output.
