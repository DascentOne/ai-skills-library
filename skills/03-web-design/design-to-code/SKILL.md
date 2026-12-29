---
name: design-to-code
description: "Use when converting visual designs (Figma, mockups, screenshots) into accurate, responsive, accessible HTML/CSS or framework components, including design tokens, spacing, typography, and visual QA."
domain: web-design
tags: [design-handoff, figma, html-css, visual-qa, components]
---
# Design to Code

## Purpose

Turn visual designs into faithful, responsive, accessible, and maintainable front-end code, translating design decisions into tokens and components rather than pixel-perfect one-offs.

## When to use

- Implementing a UI from Figma files, mockups, or screenshots.
- Checking that an implementation matches the design.
- Building reusable components from a design system.

## Inputs

- Design files with frames for key breakpoints, specs, and assets.
- Design tokens or style guide if available.
- Target stack and existing components.
- Interaction states and responsive behavior notes.

## Workflow

1. Review the design fully: identify pages, repeated components, variants, states (hover, focus, active, disabled, error, empty, loading), and breakpoints.
2. Extract tokens: colors, font families, sizes, line heights, spacing scale, radii, shadows. Map them to CSS variables or framework theme.
3. Plan the component hierarchy and semantic HTML structure before styling.
4. Export assets correctly: SVG for icons and logos, optimized raster images for photos, and correct sizes for high-density screens.
5. Implement layout with Flexbox and Grid, matching spacing and alignment, using relative units.
6. Implement typography precisely: font, weight, size, line-height, letter-spacing, and responsive scaling.
7. Build responsive behavior: infer how layouts adapt between provided breakpoints, and ask designers about unspecified states.
8. Add interaction states and accessibility: focus styles, labels, contrast, reduced motion.
9. Do visual QA: compare implementation against design with overlays or screenshots at each breakpoint, checking spacing, alignment, colors, and typography.
10. Refactor into reusable components and document usage.

## Best practices

- Match the design intent, not just pixels; use consistent tokens even if the design has small inconsistencies, and flag them.
- Ask about missing states and edge cases such as long text.
- Use real content during implementation.
- Keep code maintainable rather than hard-coding absolute positions.
- Communicate discrepancies to designers early.

## Pitfalls

- Absolute positioning that breaks with different content or sizes.
- Ignoring states not shown in static mockups.
- Exporting text as images.
- Hard-coding colors instead of tokens.
- Implementing only the desktop design.
- Overlooking accessibility in pursuit of visual fidelity.

## Quality checklist

- [ ] Tokens extracted and used consistently.
- [ ] Semantic HTML structure.
- [ ] Layout and spacing match the design at each breakpoint.
- [ ] Typography matches specs.
- [ ] States and responsive behavior implemented.
- [ ] Accessibility requirements met.
- [ ] Visual QA completed and discrepancies resolved.

## Expected output

Front-end code implementing the design, with tokens, components, responsive behavior, visual QA notes comparing against the design, and open questions for designers.
