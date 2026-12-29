---
name: python-development
description: "Use when writing, reviewing, or structuring Python code or projects, including typing, packaging, virtual environments, testing with pytest, async code, and Pythonic idioms."
domain: programming
tags: [python, typing, pytest, packaging, idioms]
---
# Python Development

## Purpose

Write clear, idiomatic, maintainable Python that follows community conventions (PEP 8, PEP 257, PEP 484), uses the standard library well, and is packaged and tested so others can run it reliably.

## When to use

- Implementing features, scripts, libraries, or services in Python.
- Reviewing Python code for correctness and idiom.
- Setting up a Python project structure, dependencies, or tooling.
- Debugging Python-specific issues: mutability, imports, typing, async.

## Inputs

- The task and target Python version (check requires-python).
- Existing project layout, pyproject.toml, and dependency manager (pip, uv, Poetry, PDM).
- Code style tools in use: Ruff, Black, mypy or pyright.
- Tests and runtime constraints (CLI, web, data pipeline).

## Workflow

1. Confirm the Python version and use features available there; avoid syntax newer than the supported minimum.
2. Structure the project with a src layout for libraries, a pyproject.toml for metadata and tool config, and a lockfile for applications.
3. Model data with dataclasses, NamedTuple, TypedDict, or pydantic models instead of loose dicts passed around.
4. Write small functions with type hints on public interfaces; use Optional or X | None explicitly and avoid Any unless justified.
5. Use context managers (with) for files, locks, and connections; use pathlib for paths.
6. Handle errors with specific exceptions; never use bare except. Raise informative exceptions and chain causes with "raise ... from err".
7. Iterate idiomatically: comprehensions for simple transforms, generators for large streams, enumerate and zip instead of index loops, collections.Counter and defaultdict where they fit.
8. For I/O-bound concurrency use asyncio or threads; for CPU-bound work use multiprocessing or native extensions, remembering the GIL.
9. Test with pytest: fixtures, parametrize, and monkeypatch. Lint and format with Ruff, and type-check with mypy or pyright.
10. Document public functions with docstrings and keep a README with setup and run commands.

## Best practices

- Follow PEP 8 naming: snake_case for functions and variables, PascalCase for classes.
- Never use mutable default arguments; use None and create inside the function.
- Prefer f-strings for formatting and logging placeholders for lazy log messages.
- Use logging instead of print in applications, with module-level loggers.
- Pin dependencies for applications; declare ranges for libraries.
- Use virtual environments; never install project dependencies globally.
- Prefer EAFP (try/except) over LBYL when race conditions are possible.

## Pitfalls

- Late-binding closures in loops creating lambdas that all see the last value.
- Comparing with == to None instead of is None.
- Blocking calls inside async functions, stalling the event loop.
- Circular imports from poor module boundaries.
- Catching Exception and hiding real bugs.
- Time zone naive datetimes mixed with aware ones.

## Quality checklist

- [ ] Code passes Ruff (or flake8) and formatter checks.
- [ ] Public APIs have type hints and pass the type checker.
- [ ] Resources are managed with context managers.
- [ ] Exceptions are specific and meaningful.
- [ ] Tests cover behavior and edge cases with pytest.
- [ ] Dependencies and Python version are declared.
- [ ] No mutable default arguments or bare excepts.

## Expected output

Python code or project files that follow idioms and conventions, with type hints, tests, dependency configuration, and a short summary of design choices and any version constraints.
