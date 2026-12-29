---
name: go-development
description: "Use when writing, reviewing, or structuring Go code, including error handling, interfaces, goroutines and channels, context, modules, testing, and idiomatic project layout."
domain: programming
tags: [go, golang, concurrency, errors, modules]
---
# Go Development

## Purpose

Write simple, idiomatic Go that handles errors explicitly, uses small interfaces, manages concurrency safely with context, and is tested and formatted with standard tooling.

## When to use

- Building or maintaining Go services, CLIs, or libraries.
- Reviewing Go code for idiom, error handling, or concurrency bugs.
- Designing packages and module structure.
- Investigating goroutine leaks, races, or deadlocks.

## Inputs

- Go version from go.mod and module path.
- Requirements and existing package structure.
- Concurrency and performance needs.
- Existing tests, linters (go vet, staticcheck), and CI.

## Workflow

1. Organize packages by responsibility with short, lowercase names; avoid generic packages like util or common. Keep exported APIs minimal.
2. Handle every error: check returned errors, wrap with fmt.Errorf and %w to preserve context, and use errors.Is or errors.As for inspection. Add context like the operation and identifier.
3. Accept interfaces and return structs. Define small interfaces at the consumer side, often one or two methods.
4. Pass context.Context as the first parameter for request-scoped work, honor cancellation, and set timeouts on network calls.
5. Use goroutines deliberately: know who stops each goroutine, use sync.WaitGroup or errgroup for coordination, and prefer channels for communication and mutexes for protecting state.
6. Avoid sharing memory by communicating where it simplifies design, but do not force channels when a mutex is clearer.
7. Use defer for cleanup right after acquiring a resource, and check errors from Close on writes where data loss matters.
8. Use slices and maps idiomatically; remember maps are not safe for concurrent writes and nil slices are usable.
9. Format with gofmt or goimports, run go vet and staticcheck, and test with the testing package, table-driven tests, and go test -race.
10. Manage dependencies with go mod tidy and pin versions in go.mod and go.sum.

## Best practices

- Keep functions short and control flow flat with early returns on errors.
- Use sentinel errors or custom error types for conditions callers must distinguish.
- Document exported identifiers with comments starting with the name.
- Use struct embedding sparingly and composition over inheritance-like patterns.
- Prefer the standard library (net/http, encoding/json, log/slog) before adding dependencies.
- Use slog for structured logging.

## Pitfalls

- Ignoring errors with _ or only logging them and continuing incorrectly.
- Goroutine leaks from blocked sends or receives without cancellation.
- Loop variable capture bugs in older Go versions when launching goroutines (fixed in Go 1.22).
- Closing channels from the receiver side or closing twice.
- Returning nil interface values that compare non-nil.
- Data races on maps or shared structs.

## Quality checklist

- [ ] gofmt, go vet, and staticcheck are clean.
- [ ] All errors are checked and wrapped with context.
- [ ] Context is propagated and timeouts are set for I/O.
- [ ] Every goroutine has a clear exit path.
- [ ] go test -race passes.
- [ ] Packages have clear responsibilities and minimal exports.

## Expected output

Go code organized into idiomatic packages, with explicit error handling, safe concurrency, table-driven tests, module files, and notes on design decisions.
