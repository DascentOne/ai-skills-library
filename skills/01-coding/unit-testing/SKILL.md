---
name: unit-testing
description: "Use when writing, improving, or reviewing unit tests, choosing what to test, designing test cases and fixtures, or raising meaningful coverage without brittle tests."
domain: coding
tags: [testing, unit-tests, tdd, coverage, mocking]
---
# Unit Testing

## Purpose

Design and write unit tests that document behavior, catch regressions quickly, and stay cheap to maintain. Good unit tests describe what the code does from the outside, not how it is implemented inside.

## When to use

- Adding a feature or fixing a bug that needs automated proof.
- Increasing coverage on legacy code before refactoring.
- Tests are flaky, slow, or break on every refactor.
- Reviewing a test suite for gaps or over-mocking.

## Inputs

- The code under test and its public interface.
- Requirements, acceptance criteria, or the bug report.
- The test framework and runner in use (pytest, Jest/Vitest, JUnit, xUnit, Go testing, PHPUnit).
- Existing test conventions: naming, fixtures, helpers.

## Workflow

1. Identify the unit's observable behavior: inputs, outputs, state changes, and errors. List behaviors, not methods.
2. Derive cases with equivalence partitioning: one representative per valid class, each invalid class, and boundaries (empty, one, many, min, max, just outside limits).
3. Add cases for error handling, and for bug fixes add a regression test that fails before the fix.
4. Name tests by behavior and condition, for example "rejects_order_when_stock_is_zero" or "returns 404 when user is missing".
5. Structure each test as Arrange, Act, Assert, with one logical assertion focus per test.
6. Isolate true external dependencies (network, clock, randomness, filesystem) behind fakes or injected interfaces; keep real collaborators that are fast and deterministic.
7. Control time and randomness explicitly with a fake clock or seeded generator.
8. Run the suite, confirm new tests fail for the right reason before the implementation exists or when the behavior is broken, then pass.
9. Check coverage reports for untested branches, but judge by behavior covered, not by percentage alone.

## Best practices

- Test through the public API so refactors that keep behavior do not break tests.
- Prefer explicit, small fixtures over large shared setup that hides what matters.
- Use parameterized tests for tables of input and expected output.
- Assert on meaningful values and error types, not on incidental string formatting unless the format is a contract.
- Keep unit tests in milliseconds; push slow integration concerns to a separate suite.
- Treat test code as production code: remove duplication with helpers, keep names clear.

## Pitfalls

- Mocking everything, so tests only confirm that mocks were called.
- Asserting on private state or call order that is not part of the contract.
- Tests that depend on execution order, real time, time zones, or network access.
- Copy-pasted tests where the expected value was computed by the same logic under test.
- Chasing 100% coverage with assertions that cannot fail.
- Snapshot tests accepted blindly without reading the diff.

## Quality checklist

- [ ] Each behavior, boundary, and error path has at least one test.
- [ ] Bug fixes include a regression test.
- [ ] Tests are deterministic and independent of order and environment.
- [ ] Names describe behavior and failure messages explain what went wrong.
- [ ] Mocks are limited to slow or external dependencies.
- [ ] The suite runs fast locally and in CI.

## Expected output

Test files or a test plan listing behaviors and cases, the implemented tests with clear names, run results, and a short note on remaining gaps or risks not covered by unit tests.
