---
name: heuristic-evaluation
description: "Use when reviewing an interface against usability heuristics such as Nielsen's 10 heuristics, identifying usability problems, rating severity, and recommending improvements."
domain: ui-ux
tags: [heuristic-evaluation, usability-audit, nielsen, expert-review]
---
# Heuristic Evaluation

## Purpose

Systematically inspect an interface against established usability principles to find problems quickly and cheaply, rate their severity, and recommend fixes.

## When to use

- Reviewing a design or product before usability testing.
- Auditing an existing product for usability issues.
- Limited time or budget for user research.
- Comparing usability across competitors.

## Inputs

- Product, prototype, or screens to evaluate.
- User goals and key tasks.
- Heuristics set (Nielsen's 10 by default) and platform guidelines.
- Known issues from analytics or support.

## Workflow

1. Define scope: product areas, key tasks, devices, and user groups.
2. Choose heuristics: visibility of system status; match between system and real world; user control and freedom; consistency and standards; error prevention; recognition rather than recall; flexibility and efficiency; aesthetic and minimalist design; help users recognize, diagnose, and recover from errors; help and documentation.
3. Learn the interface and walk through key tasks as target users would.
4. Inspect each screen and interaction against each heuristic; note issues with location, description, heuristic violated, and evidence (screenshot).
5. Use multiple evaluators (3-5) independently when possible, then aggregate findings.
6. Rate severity: 0 not a problem, 1 cosmetic, 2 minor, 3 major, 4 usability catastrophe, considering frequency, impact, and persistence.
7. Check accessibility basics alongside heuristics.
8. Propose specific recommendations for each issue.
9. Prioritize by severity and effort.
10. Report findings clearly and plan follow-up validation with users.

## Best practices

- Evaluate independently before discussing to avoid bias.
- Describe problems, not just preferences.
- Include positive findings to preserve good patterns.
- Combine with usability testing for user evidence.
- Use severity together with business impact and fix effort to decide what to address first.
- Re-evaluate after fixes to confirm the problems are resolved and no new ones were introduced.

## Pitfalls

- Confusing personal taste with heuristic violations.
- Vague findings without location or evidence.
- Missing task context.
- Overwhelming reports without prioritization.

## Quality checklist

- [ ] Scope and tasks defined.
- [ ] Heuristics applied systematically.
- [ ] Issues documented with evidence and heuristic.
- [ ] Severity rated.
- [ ] Recommendations specific.
- [ ] Prioritized action list provided.

## Expected output

A heuristic evaluation report with scope, issues table (location, description, heuristic, severity, recommendation), positive findings, and prioritized improvements.

## Attribution

The usability heuristics referenced here are the [10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/) published by Jakob Nielsen of Nielsen Norman Group.
