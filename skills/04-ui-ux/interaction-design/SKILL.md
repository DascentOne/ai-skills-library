---
name: interaction-design
description: "Use when designing interactions, states, feedback, microinteractions, gestures, and component behavior, including affordances, error prevention, and motion."
domain: ui-ux
tags: [interaction-design, microinteractions, states, feedback, motion]
---
# Interaction Design

## Purpose

Design how users interact with interface elements so actions are discoverable, feedback is clear, errors are prevented or recoverable, and interactions feel responsive and consistent.

## When to use

- Designing component behavior, forms, or interactive flows.
- Defining states and feedback for UI elements.
- Improving confusing or unresponsive interactions.
- Specifying motion and microinteractions.

## Inputs

- User flows, wireframes, and design system components.
- Platform conventions (web, iOS, Android).
- Accessibility requirements.
- Technical constraints.

## Workflow

1. Identify user actions and system responses for each element or flow.
2. Define affordances: make interactive elements look interactive, and use familiar patterns.
3. Specify all states: default, hover, focus, active, selected, disabled, loading, success, error, empty.
4. Design feedback: immediate acknowledgment of actions, progress indicators for longer operations, and confirmation for completion.
5. Prevent errors: constraints, input masks, smart defaults, inline validation, and confirmation for destructive actions with undo where possible.
6. Design error recovery: clear messages explaining what happened and how to fix it, preserving user input.
7. Define microinteractions: triggers, rules, feedback, and loops or modes, keeping them subtle and purposeful.
8. Specify motion: duration, easing, and purpose (orientation, feedback, continuity), respecting reduced motion preferences.
9. Consider input methods: mouse, touch, keyboard, voice, and assistive technologies; ensure target sizes and gesture alternatives.
10. Prototype interactions and test with users; document specifications for developers.

## Best practices

- Follow Jakob's Law: users expect familiar patterns.
- Keep response times fast; show feedback within about 100 ms for direct actions.
- Use animation to explain, not decorate.
- Ensure consistency across similar interactions.
- Design for forgiveness with undo.

## Pitfalls

- Missing states leading to unclear UI.
- Hidden interactions discoverable only by hover.
- Slow or absent feedback.
- Animations that delay tasks or cause discomfort.
- Gesture-only actions without alternatives.

## Quality checklist

- [ ] Affordances are clear.
- [ ] All states specified.
- [ ] Feedback is immediate and informative.
- [ ] Errors prevented and recoverable.
- [ ] Motion purposeful and accessible.
- [ ] Multiple input methods supported.
- [ ] Specifications documented.

## Expected output

Interaction specifications with states, behaviors, feedback, motion details, error handling, and accessibility notes, plus prototype references.
