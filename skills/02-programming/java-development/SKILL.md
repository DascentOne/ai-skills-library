---
name: java-development
description: "Use when writing, reviewing, or modernizing Java code and projects, including records, collections, streams, exceptions, concurrency, Maven or Gradle builds, and JUnit tests."
domain: programming
tags: [java, jvm, maven, gradle, junit]
---
# Java Development

## Purpose

Write robust, idiomatic modern Java that uses the language well (records, sealed types, pattern matching, streams), manages resources and errors safely, and builds reproducibly with Maven or Gradle.

## When to use

- Implementing or reviewing Java applications, libraries, or Spring services.
- Modernizing older Java code to a newer LTS release (17, 21, or later).
- Designing domain models, APIs, or concurrency.
- Setting up builds, dependency management, or tests.

## Inputs

- Target Java LTS version and build tool (Maven or Gradle).
- Framework context (Spring Boot, Jakarta EE, Quarkus, plain Java).
- Requirements, existing code, and coding conventions.
- Test setup (JUnit 5, Mockito, Testcontainers).

## Workflow

1. Confirm the Java version and use available features: records for immutable data carriers, sealed interfaces for closed hierarchies, pattern matching for instanceof and switch, text blocks for multiline strings.
2. Organize code by packages reflecting domain modules; keep classes focused and dependencies explicit, preferably via constructor injection.
3. Prefer immutable objects: final fields, unmodifiable collections, and records. Use Optional as a return type for possibly absent values, not for fields or parameters.
4. Use the collections framework appropriately: List, Set, Map implementations chosen by access pattern; program to interfaces.
5. Use streams for clear data transformations, but keep complex logic in loops when streams hurt readability. Avoid side effects in stream operations.
6. Handle exceptions deliberately: use unchecked exceptions for programming errors, preserve causes when wrapping, and never swallow exceptions. Use try-with-resources for AutoCloseable resources.
7. For concurrency, prefer executors, CompletableFuture, or virtual threads (Java 21+) over manual thread management; protect shared mutable state or avoid it.
8. Validate inputs at boundaries and use Bean Validation in frameworks where available.
9. Build with Maven or Gradle using pinned plugin versions and dependency management (BOM) for consistent versions.
10. Test with JUnit 5 and AssertJ; use Testcontainers for real database integration tests.

## Best practices

- Follow standard naming conventions and JavaDoc for public APIs.
- Override equals and hashCode together, or use records which generate them.
- Use enums for fixed sets of constants, with behavior when useful.
- Keep null out of APIs where possible; annotate nullability if the team uses annotations.
- Use static analysis (SpotBugs, Error Prone, Checkstyle) in CI.
- Log with SLF4J and parameterized messages, never sensitive data.

## Pitfalls

- NullPointerException from unguarded dereferences or returning null collections.
- Mutable static state causing test pollution and concurrency bugs.
- Catching Exception or Throwable broadly.
- Resource leaks from unclosed streams or connections.
- equals without hashCode breaking hash-based collections.
- Blocking calls on limited thread pools causing starvation.

## Quality checklist

- [ ] Code compiles on the target Java version and uses appropriate modern features.
- [ ] Data carriers are immutable where possible.
- [ ] Resources use try-with-resources.
- [ ] Exceptions are specific, propagated with causes, and never swallowed.
- [ ] Concurrency is handled with safe abstractions.
- [ ] Build is reproducible and tests pass.
- [ ] Static analysis reports no serious issues.

## Expected output

Java source code and build configuration following modern idioms, with tests, notes on version-specific features used, and any migration or design considerations.
