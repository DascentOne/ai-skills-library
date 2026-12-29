---
name: csharp-development
description: "Use when writing, reviewing, or modernizing C# and .NET code, including nullable reference types, LINQ, async/await, records, dependency injection, project files, and xUnit tests."
domain: programming
tags: [csharp, dotnet, async, linq, nullable]
---
# C# Development

## Purpose

Write clean, modern C# on current .NET, using nullable reference types, async patterns, LINQ, and dependency injection correctly, with reliable builds and tests.

## When to use

- Building or maintaining .NET applications: ASP.NET Core APIs, services, desktop, or libraries.
- Reviewing C# for null safety, async correctness, or LINQ misuse.
- Upgrading from .NET Framework or older .NET versions.
- Designing models, services, or data access with EF Core.

## Inputs

- Target .NET version and project files (.csproj, solution).
- Application type and frameworks (ASP.NET Core, EF Core, MAUI, worker services).
- Nullable and analyzer settings, .editorconfig style rules.
- Requirements and existing code.

## Workflow

1. Confirm the target framework and enable nullable reference types and recommended analyzers; treat warnings seriously.
2. Use modern syntax where it improves clarity: records for immutable data, init-only setters, pattern matching, switch expressions, file-scoped namespaces, and primary constructors when readable.
3. Model nullability honestly: annotate nullable returns with ?, check arguments with ArgumentNullException.ThrowIfNull, and avoid the null-forgiving operator ! unless proven safe.
4. Use async/await all the way for I/O: return Task or Task<T>, suffix async methods with Async, pass CancellationToken through, and never block with .Result or .Wait().
5. Use LINQ for readable queries; be aware of deferred execution and multiple enumeration. In EF Core, project with Select, use AsNoTracking for read-only queries, and avoid N+1 loads.
6. Register services with dependency injection using appropriate lifetimes (singleton, scoped, transient) and avoid capturing scoped services in singletons.
7. Dispose resources with using declarations; implement IAsyncDisposable for async cleanup.
8. Handle errors with specific exceptions; use ProblemDetails for HTTP API errors.
9. Keep configuration in options classes bound from configuration and validated on startup.
10. Test with xUnit and a mocking or fake approach; use WebApplicationFactory for API integration tests.

## Best practices

- Follow .NET naming conventions: PascalCase for public members, camelCase for locals, _camelCase for private fields if the team uses it.
- Prefer IReadOnlyList or IEnumerable for outputs that should not be mutated.
- Use DateTimeOffset or DateOnly/TimeOnly for clear time semantics.
- Use decimal for money.
- Enable deterministic builds and central package management for multi-project solutions.
- Use structured logging with ILogger message templates.

## Pitfalls

- async void methods outside event handlers, losing exceptions.
- Deadlocks from blocking on async code in contexts with synchronization.
- Fire-and-forget tasks without error handling.
- LINQ queries executed repeatedly or client-side evaluation surprises.
- Ignoring nullable warnings, leading to NullReferenceException.
- Wrong DI lifetimes causing disposed object or shared state bugs.

## Quality checklist

- [ ] Nullable reference types enabled and warnings resolved.
- [ ] Async code is non-blocking, cancellable, and awaited.
- [ ] Resources are disposed properly.
- [ ] LINQ and EF Core queries are efficient and intentional.
- [ ] DI lifetimes are correct.
- [ ] Build, analyzers, and tests pass.

## Expected output

C# code and project configuration using modern .NET idioms, with null safety, correct async patterns, tests, and notes on framework or version considerations.
