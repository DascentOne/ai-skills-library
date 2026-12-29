---
name: css-architecture
description: "Use when organizing CSS for maintainability and scale, choosing methodologies (BEM, ITCSS, CSS Modules, utility-first), using cascade layers, custom properties, naming, and preventing specificity wars."
domain: web-design
tags: [css, architecture, bem, cascade-layers, custom-properties]
---
# CSS Architecture

## Purpose

Organize CSS so it stays predictable, reusable, and easy to change as a project grows, using clear structure, naming, tokens, and controlled specificity.

## When to use

- Starting a new frontend project or design system styling.
- CSS has become hard to maintain, with overrides and !important.
- Choosing between methodologies or styling approaches.
- Refactoring styles during a redesign.

## Inputs

- Project size, framework, and team conventions.
- Design tokens and component inventory.
- Existing CSS files and pain points.
- Browser support requirements.

## Workflow

1. Assess the project and choose an approach: BEM naming for plain CSS, ITCSS layering, CSS Modules or scoped styles in component frameworks, utility-first with Tailwind, or CSS-in-JS where appropriate.
2. Define design tokens as CSS custom properties: colors, spacing, typography, radii, shadows, z-index, and breakpoints where possible.
3. Structure files or layers in order of specificity: reset or normalize, base elements, layout primitives, components, utilities, and overrides.
4. Use cascade layers (@layer) to control precedence explicitly, so later overrides do not require higher specificity.
5. Keep selectors low-specificity: single classes, avoiding IDs and deep nesting. Use native CSS nesting moderately.
6. Name classes by component and role, not appearance, for example .card__title instead of .big-blue-text.
7. Build layout primitives (stack, cluster, grid, sidebar) that handle spacing consistently.
8. Scope component styles and avoid leaking global rules; document global utilities.
9. Handle themes with custom properties overridden under a theme selector or prefers-color-scheme.
10. Add linting (Stylelint) and formatting, and remove unused CSS periodically.

## Best practices

- Prefer composition of small classes over large monolithic rules.
- Use logical properties for direction-agnostic layouts.
- Keep z-index values in a defined scale.
- Use modern features (container queries, :has(), color-mix) with fallbacks when needed.
- Document conventions in a short styling guide.
- Co-locate component styles with components in component-based projects.

## Pitfalls

- Specificity wars solved with !important.
- Deeply nested selectors tied to HTML structure.
- Magic numbers instead of tokens.
- Global styles unintentionally affecting components.
- Mixing several methodologies without clear rules.
- Unused CSS accumulating over time.

## Quality checklist

- [ ] Styling approach and conventions are documented.
- [ ] Tokens are defined as custom properties.
- [ ] Layers or file order control the cascade.
- [ ] Selectors are low specificity; no unnecessary !important.
- [ ] Class names are meaningful and consistent.
- [ ] Themes and responsive behavior are handled systematically.
- [ ] Linting passes and unused CSS is minimized.

## Expected output

A CSS architecture plan or refactored styles with folder structure, tokens, layers, naming conventions, and guidelines for adding new styles.
