---
name: refactoring
description: "Use when improving the structure of existing code without changing its behavior, such as extracting functions, removing duplication, simplifying conditionals, or preparing legacy code for change."
domain: coding
tags: [refactoring, clean-code, legacy-code, maintainability]
---
# Refactoring

## Purpose

Change the internal structure of code while preserving observable behavior, so it becomes easier to read, test, and extend. Refactoring is done in small, verified steps, never mixed with behavior changes.

## When to use

- Code is hard to understand or change, duplicated, or overly complex.
- A feature is about to be added and the current structure makes it risky.
- Code smells appear in review: long methods, large classes, long parameter lists, shotgun surgery, primitive obsession.
- Legacy code needs tests before it can be modified safely.

## Inputs

- The code to refactor and its callers.
- Existing tests, or the ability to add characterization tests.
- The reason for refactoring: upcoming feature, bug hotspot, readability.
- Project conventions and style rules.

## Workflow

1. State the goal in one sentence, for example "make the discount rules easy to extend" or "remove duplication between the two importers".
2. Make sure behavior is covered by tests. If not, add characterization tests that capture current behavior, including quirks, before touching anything.
3. If the code is untestable because of hidden dependencies, first introduce seams: inject dependencies, extract pure functions, or wrap globals.
4. Choose small, named refactorings: extract function, inline variable, rename, replace conditional with polymorphism, introduce parameter object, move function, split phase.
5. Apply one refactoring at a time, run the tests, and commit when green. Keep each step behavior-preserving.
6. Remove duplication only when the copies represent the same concept and will change together; coincidental similarity should stay separate.
7. Simplify conditionals with guard clauses, early returns, and well-named boolean functions.
8. Re-run the full test suite and linters, and review the diff for accidental behavior changes.
9. Keep refactoring commits separate from feature or bug-fix commits so reviewers can verify each.

## Best practices

- Refactor in the direction of the next change; do not polish code nobody touches.
- Prefer readability over cleverness; a clear loop beats a dense one-liner.
- Use the IDE's automated refactorings for renames and extractions when available.
- Keep public APIs stable, or deprecate and migrate deliberately.
- Measure complexity hotspots (cyclomatic complexity, churn) to prioritize.
- Stop when the goal is met; endless refactoring delays value.

## Pitfalls

- Mixing refactoring with behavior changes in one commit, making review and rollback hard.
- Refactoring without tests and silently changing edge-case behavior.
- Over-abstracting: introducing patterns and indirection that the problem does not need.
- Renaming across a public API without a deprecation path.
- Large rewrites disguised as refactoring.

## Quality checklist

- [ ] The refactoring goal is stated and achieved.
- [ ] Tests covered behavior before changes began.
- [ ] Each step was small and tests stayed green.
- [ ] No observable behavior changed, including errors and edge cases.
- [ ] Names and structure are clearer than before.
- [ ] Refactoring is separated from behavior changes in version control.

## Expected output

A refactored codebase or diff, the tests that prove behavior is preserved, a summary of the structural changes and why they help, and any follow-up improvements deferred.
