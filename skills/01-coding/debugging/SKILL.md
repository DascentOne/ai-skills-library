---
name: debugging
description: "Use when investigating a bug, crash, failing test, wrong output, or production error, to reproduce it, isolate the root cause, and verify a fix."
domain: coding
tags: [debugging, root-cause, troubleshooting, logging]
---
# Debugging

## Purpose

Find the root cause of a defect systematically instead of guessing, fix the cause rather than the symptom, and prove the fix with a regression test.

## When to use

- A test fails, a program crashes, or output differs from what is expected.
- A production incident shows errors, timeouts, or wrong data.
- A bug is intermittent or only happens in one environment.

## Inputs

- The observed behavior, expected behavior, and exact error messages or stack traces.
- Steps to reproduce, inputs, environment, versions, and recent changes.
- Logs, metrics, traces, core dumps, or screenshots.
- Access to the source code and the ability to run it.

## Workflow

1. Write down expected versus actual behavior precisely, including the exact error text.
2. Reproduce the problem reliably. If it is intermittent, record frequency and conditions (load, timing, data, environment).
3. Narrow the time window: check recent commits, deployments, dependency upgrades, config, and data changes. Use git bisect when a regression has a known good and bad revision.
4. Form one hypothesis at a time about where the fault is, and design an observation that would confirm or refute it.
5. Gather evidence with targeted logging, a debugger breakpoint, a failing minimal test, or a trace. Read the full stack trace, including caused-by chains.
6. Bisect the system: halve the search space by checking intermediate state, disabling components, or reducing input to a minimal failing example.
7. When the cause is found, ask why it was possible: missing validation, wrong assumption, race, or bad data. Look for the same pattern elsewhere.
8. Fix the root cause with the smallest clear change, and add a regression test that fails before the fix.
9. Verify the fix in the original environment and check for side effects.

## Best practices

- Change one thing at a time so each observation is attributable.
- Trust evidence over intuition; if a print shows the value is correct, move on.
- Keep a short log of hypotheses tried and results, especially for long investigations.
- For Heisenbugs, prefer logging or tracing over breakpoints that change timing.
- Check the environment: versions, locale, time zone, file encodings, permissions, and configuration drift.
- Rubber-duck the code path aloud or in writing; explaining often exposes the wrong assumption.

## Pitfalls

- Fixing the symptom (catching and ignoring the exception) and leaving the cause.
- Assuming the bug is in the library or compiler before checking your own inputs.
- Debugging optimized or concurrent code without considering reordering and races.
- Declaring victory because the error disappeared once, without understanding why.
- Leaving debug logging or temporary code in the final change.

## Quality checklist

- [ ] Expected and actual behavior are documented.
- [ ] The bug is reproducible or its conditions are characterized.
- [ ] The root cause is identified with evidence, not guessed.
- [ ] The fix addresses the cause and is minimal.
- [ ] A regression test covers the bug.
- [ ] Similar code paths were checked for the same defect.
- [ ] Temporary debugging code was removed.

## Expected output

A debugging report with the symptom, reproduction steps, root cause with evidence, the fix, the regression test, and any follow-up actions to prevent recurrence.
