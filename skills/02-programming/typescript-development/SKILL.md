---
name: typescript-development
description: "Use when writing or reviewing TypeScript, designing types, configuring tsconfig, narrowing unions, typing APIs and generics, or migrating JavaScript to TypeScript."
domain: programming
tags: [typescript, types, generics, tsconfig, type-safety]
---
# TypeScript Development

## Purpose

Use TypeScript's type system to make code safer and self-documenting, modeling domain data precisely, validating external input at runtime, and keeping types readable.

## When to use

- Writing new TypeScript code or reviewing types.
- Designing shared types, generics, or library APIs.
- Fixing type errors or unsafe any usage.
- Migrating a JavaScript codebase to TypeScript.

## Inputs

- tsconfig.json and compiler version.
- Domain model, API contracts, and external data shapes.
- Existing code and lint rules (typescript-eslint).
- Runtime validation library if used (zod, valibot, io-ts).

## Workflow

1. Enable strict mode, and consider noUncheckedIndexedAccess and exactOptionalPropertyTypes for stronger guarantees.
2. Model domain concepts with precise types: union literals for states ("idle" | "loading" | "success" | "error"), discriminated unions for variants, and branded types for IDs when confusion is costly.
3. Prefer type inference for local variables; annotate public function signatures and exported values.
4. Use unknown instead of any for values of uncertain type, and narrow with typeof, instanceof, in, Array.isArray, or custom type guards.
5. Validate external data at runtime with a schema library, and infer static types from the schema so runtime and compile-time agree.
6. Use generics with constraints (T extends ...) to express relationships between inputs and outputs; avoid generics that add no value.
7. Use utility types (Partial, Pick, Omit, Record, ReturnType, Awaited) instead of duplicating shapes.
8. Handle exhaustiveness in switches over unions with a never check in the default branch.
9. Configure module resolution to match the runtime or bundler, and keep path aliases consistent with build tooling.
10. Run tsc --noEmit in CI along with lint and tests.

## Best practices

- Make illegal states unrepresentable with unions rather than optional flags.
- Prefer readonly properties and ReadonlyArray for data that should not change.
- Use satisfies to check a value against a type while keeping its narrow inferred type.
- Keep types close to the code that uses them; export shared types from a clear module.
- Write type guards with precise predicates (value is X).
- Migrate incrementally with allowJs and checkJs, tightening strictness over time.

## Pitfalls

- Using any or type assertions (as) to silence errors instead of fixing them.
- Trusting types for external JSON without runtime validation.
- Overusing enums where union literals are simpler and more interoperable.
- Non-null assertions (!) hiding real undefined cases.
- Optional properties that allow impossible combinations.
- Type errors ignored with @ts-ignore instead of @ts-expect-error with a reason.

## Quality checklist

- [ ] strict is enabled and tsc --noEmit passes.
- [ ] No unjustified any, assertions, or non-null assertions.
- [ ] External input is validated at runtime.
- [ ] Unions model states and are checked exhaustively.
- [ ] Public APIs have clear, exported types.
- [ ] Types are readable and not over-engineered.

## Expected output

TypeScript code with precise types, tsconfig recommendations, runtime validation at boundaries, passing type checks, and notes on any type design trade-offs.
