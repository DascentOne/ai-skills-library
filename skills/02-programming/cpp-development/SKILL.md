---
name: cpp-development
description: "Use when writing, reviewing, or modernizing C++ code and builds, including RAII, smart pointers, the standard library, move semantics, const correctness, CMake, sanitizers, and undefined behavior."
domain: programming
tags: [cpp, modern-cpp, raii, cmake, memory-safety]
---
# C++ Development

## Purpose

Write modern, safe C++ (C++17/20/23) that manages resources with RAII, avoids undefined behavior, uses the standard library effectively, and builds and tests reliably with CMake and sanitizers.

## When to use

- Building or maintaining C++ applications, libraries, games, or embedded systems.
- Modernizing legacy C++ that uses manual memory management.
- Investigating crashes, leaks, data races, or undefined behavior.
- Setting up CMake builds, compiler warnings, or sanitizers.

## Inputs

- Target C++ standard and compilers (GCC, Clang, MSVC) and platforms.
- Build system (CMake, Bazel, Meson) and dependencies.
- Performance, memory, and safety constraints.
- Existing code, tests (GoogleTest, Catch2), and tooling.

## Workflow

1. Confirm the language standard and compiler support; enable strong warnings (-Wall -Wextra -Wpedantic or /W4) and treat important warnings as errors.
2. Manage resources with RAII: containers, std::string, smart pointers, lock guards, and custom wrappers for handles. Avoid raw new and delete.
3. Express ownership clearly: std::unique_ptr for exclusive ownership, std::shared_ptr only for truly shared lifetime, and raw pointers or references for non-owning access.
4. Apply const correctness: const parameters, const member functions, and constexpr where values are compile-time.
5. Pass arguments by value for cheap types, by const reference for read-only large objects, and use move semantics for transfers; follow the rule of zero when possible.
6. Use standard library algorithms and ranges instead of manual loops when clearer; choose containers by access pattern (vector by default).
7. Avoid undefined behavior: bounds checks (at or spans), no dangling references or iterators after invalidation, initialized variables, no signed overflow, and correct object lifetimes.
8. Handle errors consistently with exceptions or std::expected/error codes depending on project policy; keep destructors noexcept.
9. Use CMake targets with target_include_directories and target_link_libraries, and manage dependencies with FetchContent or a package manager (vcpkg, Conan).
10. Build and test with AddressSanitizer, UndefinedBehaviorSanitizer, and ThreadSanitizer in CI; use clang-tidy and clang-format.

## Best practices

- Prefer std::span, std::string_view, and ranges views carefully, ensuring the viewed data outlives the view.
- Use enum class for scoped enumerations.
- Prefer nullptr over NULL or 0.
- Keep headers self-contained and minimize includes with forward declarations where valid.
- Use std::optional for optional values and std::variant for type-safe unions.
- Document ownership and lifetime expectations in APIs.

## Pitfalls

- Returning references or views to local variables.
- Iterator invalidation after modifying containers.
- Use-after-free from dangling pointers or references.
- Shared_ptr cycles causing leaks; use weak_ptr to break them.
- Data races on shared mutable state.
- Mixing allocation and deallocation forms (new[] with delete).

## Quality checklist

- [ ] Builds cleanly with strong warnings on target compilers.
- [ ] Resources are managed by RAII; no manual new/delete without justification.
- [ ] Ownership is clear in types and APIs.
- [ ] Const correctness is applied.
- [ ] Sanitizers report no errors in tests.
- [ ] clang-tidy and formatting checks pass.
- [ ] Tests cover edge cases and error paths.

## Expected output

C++ code and CMake configuration using modern idioms, with RAII resource management, sanitizer and lint results, tests, and notes on safety or performance trade-offs.
