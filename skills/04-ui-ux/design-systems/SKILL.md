---
name: design-systems
description: "Use when creating, documenting, or maintaining a design system: foundations, design tokens, component libraries, patterns, guidelines, governance, and adoption across design and code."
domain: ui-ux
tags: [design-system, components, tokens, documentation, governance]
---
# Design Systems

## Purpose

Build and maintain a design system that gives teams reusable foundations, components, and guidelines, ensuring consistency, accessibility, and efficiency across products.

## When to use

- Starting a design system or component library.
- Inconsistent UI across products or teams.
- Documenting components, tokens, or usage guidelines.
- Improving adoption, governance, or maintenance of an existing system.

## Inputs

- Existing UI inventory, brand guidelines, and design files.
- Codebase components and styling approach.
- Team structure, product scope, and platforms.
- Accessibility requirements.

## Workflow

1. Audit existing interfaces: collect UI elements, identify inconsistencies, and group similar patterns.
2. Define foundations: color palettes with semantic roles, typography scale, spacing scale, grid, iconography, elevation, motion, and radii.
3. Create design tokens as the single source of truth, with primitive tokens (blue-600) and semantic tokens (color-action-primary), and sync them to code.
4. Prioritize components by frequency and impact: buttons, inputs, form controls, navigation, cards, modals, tables.
5. Design each component with variants, sizes, states, responsive behavior, and accessibility specifications (roles, labels, keyboard interactions, contrast).
6. Build components in code to match design, with clear APIs, tests, and accessibility checks.
7. Document usage guidelines: when to use, when not to use, do and don't examples, content guidelines, and accessibility notes.
8. Define patterns for common flows: forms, validation, empty states, loading, notifications.
9. Establish governance: contribution process, versioning, changelog, deprecation policy, and ownership.
10. Support adoption with onboarding, office hours, and tracking usage; gather feedback and iterate.

## Best practices

- Start small and grow based on real needs.
- Keep design and code components in sync.
- Build accessibility into every component.
- Use semantic naming that survives rebranding.
- Treat the design system as a product with users.

## Pitfalls

- Building too many components before validating needs.
- Components that are too rigid or too flexible.
- Documentation that is outdated.
- No ownership, leading to divergence.
- Ignoring accessibility in foundational components.

## Quality checklist

- [ ] Foundations and tokens defined and shared.
- [ ] Core components cover variants and states.
- [ ] Accessibility specified and tested.
- [ ] Documentation includes usage guidance.
- [ ] Governance and versioning established.
- [ ] Adoption and feedback tracked.

## Expected output

A design system structure with foundations, tokens, component specifications, documentation guidelines, governance model, and adoption plan.
