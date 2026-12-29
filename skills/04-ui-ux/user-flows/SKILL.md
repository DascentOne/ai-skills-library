---
name: user-flows
description: "Use when mapping user flows, task flows, or journey maps for a product or feature, including entry points, decisions, alternate paths, errors, and edge cases."
domain: ui-ux
tags: [user-flows, task-flows, journey-maps, interaction]
---
# User Flows

## Purpose

Map the steps users take to achieve a goal, exposing decision points, alternate paths, and failure states so the experience can be designed completely and simply.

## When to use

- Designing a new feature or process such as onboarding, checkout, or booking.
- Simplifying a complex or confusing process.
- Preparing for wireframes or prototypes.
- Auditing an existing flow for friction or dead ends.

## Inputs

- User goals and personas or research insights.
- Business rules, requirements, and technical constraints.
- Existing screens, analytics funnels, and known drop-off points.

## Workflow

1. Define the flow's goal, the user, and entry points (direct link, navigation, notification, search, ad).
2. List the happy path steps from entry to success, using verb phrases for actions and nouns for screens.
3. Identify decision points and branches: logged in or not, new or returning user, payment methods, permissions.
4. Add alternate paths and edge cases: errors, validation failures, empty states, timeouts, cancellations, back navigation, and recovery.
5. Note system actions separately from user actions, such as sending confirmation emails.
6. Diagram with standard notation: rounded shapes for start and end, rectangles for screens or steps, diamonds for decisions, arrows for direction.
7. Review for friction: count steps, identify unnecessary inputs, and look for dead ends or loops.
8. Align with business rules and technical feasibility with stakeholders and developers.
9. Connect flows to wireframes, ensuring every step and state is designed.
10. Validate flows with usability testing or analytics after release.

## Best practices

- Design for the user's goal, minimizing steps and cognitive load.
- Show progress in multi-step flows.
- Plan error recovery paths that preserve user input.
- Consider accessibility of each step, including keyboard and screen reader navigation.
- Keep diagrams readable; split large flows into subflows.

## Pitfalls

- Designing only the happy path.
- Ignoring entry points from external sources.
- Missing states like loading, empty, or permission denied.
- Flows that trap users without a way back.
- Overcomplicated diagrams nobody reads.

## Quality checklist

- [ ] Goal, user, and entry points defined.
- [ ] Happy path mapped clearly.
- [ ] Decisions, branches, and alternate paths included.
- [ ] Error, empty, and edge states covered.
- [ ] No dead ends; users can recover or go back.
- [ ] Flow reviewed with stakeholders and linked to screens.

## Expected output

A user flow diagram with labeled steps, decisions, alternate and error paths, plus notes on friction points and simplification opportunities.
