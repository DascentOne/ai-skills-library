---
name: tailwind-css-styling
description: "Use when styling websites with Tailwind CSS, including setup, design tokens, responsive and state variants, dark mode, component extraction, and keeping class lists maintainable."
domain: web-design
tags: [tailwind, css, design-tokens, utility-first, dark-mode]
---
# Tailwind CSS Styling

## Purpose

Use Tailwind CSS efficiently to implement consistent, responsive, accessible designs through design tokens and utility classes, while keeping markup maintainable.

## When to use

- Setting up Tailwind CSS in a project (v3 or v4).
- Implementing a design with utility classes.
- Creating consistent spacing, color, and typography scales.
- Refactoring long or duplicated class lists.

## Inputs

- Tailwind version and build setup (Vite, PostCSS, framework integration).
- Design specs or tokens: colors, fonts, spacing, radii, shadows, breakpoints.
- Components and states to style.
- Dark mode and theming requirements.

## Workflow

1. Configure Tailwind for the version: in v4 use CSS-first configuration with @import "tailwindcss" and @theme; in v3 use tailwind.config.js with content paths so unused classes are removed.
2. Define design tokens: brand colors, font families, type scale, spacing, and breakpoints, using semantic names (primary, surface, muted) rather than raw color names.
3. Build mobile-first, adding responsive variants (sm:, md:, lg:) as layouts change.
4. Style states with variants: hover:, focus-visible:, active:, disabled:, aria-*:, and data-*:. Ensure focus styles are visible.
5. Use layout utilities: flex, grid, gap, container, and arbitrary values only when tokens do not fit.
6. Implement dark mode with the dark: variant using media or class strategy, and check contrast in both themes.
7. Manage class conflicts and conditional classes with clsx or tailwind-merge in component libraries.
8. Extract repeated patterns into components (React, Vue, Blade, template partials) rather than @apply everywhere.
9. Keep class order consistent with a formatter plugin (prettier-plugin-tailwindcss).
10. Verify production CSS size and that all used classes are detected, including dynamically composed ones.

## Best practices

- Use tokens for consistency; avoid many one-off arbitrary values.
- Use semantic HTML and accessible components; styling does not replace semantics.
- Prefer gap for spacing between items.
- Use group and peer variants for parent or sibling state styling.
- Document custom tokens and components for the team.
- Use container queries plugin or built-in support for component-level responsiveness.

## Pitfalls

- Building class names dynamically ("bg-" + color), which the scanner cannot detect.
- Very long class strings duplicated across files.
- Overusing @apply, losing the benefits of utilities.
- Inconsistent spacing from arbitrary values.
- Missing content paths causing missing styles in production.
- Poor contrast from default palette choices.

## Quality checklist

- [ ] Tokens define colors, typography, and spacing.
- [ ] Layout is mobile-first and responsive.
- [ ] Hover, focus, disabled, and dark states are styled.
- [ ] Repeated patterns are componentized.
- [ ] Class names are complete strings detectable by Tailwind.
- [ ] Production build includes all needed styles and is small.

## Expected output

Tailwind configuration and styled markup or components, with token definitions, responsive and state variants, dark mode handling, and maintainability notes.
