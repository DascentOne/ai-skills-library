---
name: javascript-development
description: "Use when writing or reviewing modern JavaScript (ES2020+) for browsers or Node.js, including modules, async/await, DOM work, error handling, and npm project setup."
domain: programming
tags: [javascript, nodejs, es-modules, async, npm]
---
# JavaScript Development

## Purpose

Write modern, readable JavaScript that handles asynchrony, modules, and runtime quirks correctly, and that runs reliably in the intended browser or Node.js environment.

## When to use

- Building or maintaining JavaScript applications, scripts, or Node.js services.
- Reviewing JavaScript for bugs around equality, scope, promises, or mutation.
- Migrating from CommonJS to ES modules or from callbacks to promises.
- Setting up npm scripts, linting, and tests.

## Inputs

- Target runtime and versions: browsers (supported list), Node.js LTS version.
- package.json, module type, bundler or framework in use.
- Existing lint rules (ESLint) and test runner (Vitest, Jest, node:test).
- Requirements and existing code.

## Workflow

1. Confirm runtime targets and module system; set "type": "module" for ESM in Node.js when appropriate.
2. Use const by default, let when reassignment is needed, never var. Keep scope narrow.
3. Use strict equality (=== and !==) and be deliberate about nullish coalescing (??) versus || when 0 or empty string are valid.
4. Model async flows with async/await; handle errors with try/catch; run independent promises concurrently with Promise.all or Promise.allSettled.
5. Use array methods (map, filter, reduce, find, some, every) for transformations, and for...of for loops with side effects or early exit.
6. Copy objects and arrays deliberately with spread or structuredClone; avoid accidental shared mutation.
7. For DOM work, select elements safely, use event delegation for dynamic lists, and avoid injecting untrusted HTML with innerHTML.
8. In Node.js, use node: prefixed built-ins, fs/promises for async file I/O, and streams for large data.
9. Validate external data (API responses, user input, environment variables) at boundaries.
10. Lint with ESLint, format with Prettier, and test with the project's runner.

## Best practices

- Keep functions small and pure where possible; isolate side effects.
- Use optional chaining (?.) for safe access to nested properties.
- Always return or await promises; avoid floating promises.
- Use named exports for clarity and tree-shaking.
- Prefer immutable updates in UI state.
- Use Intl APIs for dates, numbers, and currency formatting.

## Pitfalls

- Forgetting await, causing race conditions or unhandled rejections.
- this binding issues when passing methods as callbacks.
- Comparing objects or arrays by reference expecting deep equality.
- Parsing numbers with parseInt without considering input, or floating-point money math.
- Mutating arrays while iterating.
- Blocking the event loop with heavy synchronous work in Node.js servers.

## Quality checklist

- [ ] No var; const and let used appropriately.
- [ ] Strict equality and nullish handling are correct.
- [ ] All promises are awaited or handled; errors are caught.
- [ ] Independent async work runs concurrently where safe.
- [ ] External input is validated and output is escaped.
- [ ] ESLint and tests pass.
- [ ] Code works on the declared runtime versions.

## Expected output

JavaScript code or modules consistent with modern idioms, with error handling, tests, lint configuration notes, and a summary of runtime assumptions.
