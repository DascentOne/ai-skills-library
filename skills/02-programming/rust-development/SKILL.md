---
name: rust-development
description: "Use when writing, reviewing, or structuring Rust code, including ownership and borrowing, lifetimes, enums and pattern matching, error handling with Result, traits, concurrency, Cargo, and tests."
domain: programming
tags: [rust, ownership, cargo, error-handling, concurrency]
---
# Rust Development

## Purpose

Write safe, idiomatic Rust that works with the borrow checker instead of fighting it, models data with enums, handles errors explicitly, and uses Cargo tooling for builds, tests, and linting.

## When to use

- Building or maintaining Rust applications, libraries, CLIs, or services.
- Resolving compiler errors about ownership, borrowing, or lifetimes.
- Designing types, traits, or error types.
- Reviewing Rust for unnecessary clones, panics, or unsafe code.

## Inputs

- Rust toolchain version and edition from Cargo.toml or rust-toolchain.
- Crate dependencies and feature flags.
- Requirements, performance constraints, and existing code.
- Clippy and test configuration.

## Workflow

1. Model the domain with structs and enums; use enums with data for states and Option for absence instead of sentinel values.
2. Design ownership: decide who owns data, borrow with &T for read access and &mut T for exclusive mutation, and keep borrows short.
3. Prefer borrowing (&str, &[T]) in function parameters when ownership is not needed; return owned values (String, Vec<T>) when the caller needs ownership.
4. Use iterators and combinators (map, filter, collect, fold) for transformations, collecting into Result when errors can occur.
5. Handle errors with Result and the ? operator; use thiserror for library error types and anyhow for application-level error context. Avoid unwrap and expect in production paths unless invariants are documented.
6. Use traits to define shared behavior and generics with trait bounds; use trait objects (dyn Trait) when dynamic dispatch is needed.
7. For concurrency, use Send and Sync guarantees, Arc with Mutex or RwLock for shared state, channels for message passing, and async runtimes like Tokio for async I/O without blocking the executor.
8. Avoid unsafe unless necessary; if used, isolate it in small blocks with documented safety invariants.
9. Organize code into modules and crates; manage features carefully.
10. Run cargo fmt, cargo clippy -- -D warnings, cargo test, and cargo audit or cargo deny for dependencies.

## Best practices

- Let the compiler guide design; refactor data flow rather than adding clones everywhere.
- Derive common traits (Debug, Clone, PartialEq, Eq, Hash, Serialize) where appropriate.
- Use newtypes to prevent mixing units or identifiers.
- Write doc comments with examples for public APIs; cargo test runs doctests.
- Prefer slices and iterators over index arithmetic.
- Keep public APIs minimal and explicit about panics.

## Pitfalls

- Fighting the borrow checker with Rc<RefCell<T>> everywhere instead of restructuring ownership.
- Excessive clone calls hiding design issues.
- Panics from unwrap, indexing, or slicing in library code.
- Holding locks or non-Send guards across await points.
- Blocking operations inside async tasks.
- Overusing lifetimes in APIs where owned data is simpler.

## Quality checklist

- [ ] cargo fmt and clippy are clean.
- [ ] Ownership and borrowing are clear; clones are justified.
- [ ] Errors use Result with context; panics are avoided in production paths.
- [ ] Types model states precisely with enums and Option.
- [ ] Concurrency is safe and async code does not block.
- [ ] unsafe code, if any, is minimal and documented.
- [ ] Tests and doctests pass.

## Expected output

Rust code and Cargo configuration following idiomatic patterns, with explicit error handling, tests, lint results, and notes on ownership or design decisions.
