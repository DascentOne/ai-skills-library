---
name: responsive-layout
description: "Use when building or fixing layouts that must work across phones, tablets, and desktops, using fluid grids, Flexbox, CSS Grid, breakpoints, container queries, and responsive media."
domain: web-design
tags: [responsive, css, layout, mobile-first, breakpoints]
---
# Responsive Layout

## Purpose

Create layouts that adapt gracefully to any screen size, input type, and content length, using mobile-first CSS, modern layout primitives, and content-driven breakpoints.

## When to use

- Building a new page or component that must work on multiple devices.
- Fixing overflow, cramped, or broken layouts on small or large screens.
- Converting a desktop-only design to responsive.
- Making components reusable in containers of different widths.

## Inputs

- Designs or wireframes for key sizes, or at least one reference design.
- Content: real text lengths, images, tables, navigation items.
- Browser support requirements.
- Existing CSS architecture or framework (plain CSS, Tailwind, Bootstrap).

## Workflow

1. Start with the small-screen layout: single column, logical reading order, comfortable spacing, and tap targets of at least 24 by 24 CSS pixels (44 by 44 preferred for touch).
2. Set the viewport meta tag: width=device-width, initial-scale=1.
3. Choose layout primitives: Flexbox for one-dimensional alignment, CSS Grid for two-dimensional layouts, and grid with repeat(auto-fit, minmax(...)) for responsive card grids without media queries.
4. Use fluid sizing: percentages, fr units, min(), max(), clamp() for fluid type and spacing, and max-width on containers for large screens.
5. Add breakpoints where the content breaks, not only at device widths. Test by resizing slowly.
6. Use container queries (@container) for components that appear in sidebars and main areas with different widths.
7. Make media responsive: images with max-width: 100% and height: auto, srcset and sizes for resolution, aspect-ratio to prevent layout shift, and responsive embeds.
8. Handle navigation: collapse to a menu or different pattern on small screens while keeping keyboard and screen reader access.
9. Handle wide content: tables scroll horizontally in a wrapper, code blocks wrap or scroll, long words break with overflow-wrap.
10. Test at widths from about 320 px up to large desktops, in portrait and landscape, with zoom at 200% and 400%.

## Best practices

- Use relative units (rem, em) so layouts respect user font size settings.
- Prefer logical properties (margin-inline, padding-block) for internationalization.
- Respect safe areas on notched devices with env(safe-area-inset-*).
- Use gap instead of margins between flex or grid items.
- Keep source order meaningful for accessibility; do not rely on visual reordering that breaks tab order.
- Test with real content, including long translations.

## Pitfalls

- Fixed widths and heights that overflow on small screens.
- Horizontal scrolling caused by elements wider than the viewport.
- Breakpoints tied to specific devices that age quickly.
- Hiding important content on mobile instead of adapting it.
- Tiny tap targets and hover-only interactions on touch devices.
- Disabling zoom with user-scalable=no.

## Quality checklist

- [ ] Viewport meta tag is present and zoom is allowed.
- [ ] No horizontal overflow from 320 px upward.
- [ ] Layout adapts at content-driven breakpoints.
- [ ] Images and embeds are responsive and reserve space.
- [ ] Navigation works with keyboard and touch.
- [ ] Text remains readable at 200% zoom.
- [ ] Tap targets are large enough.

## Expected output

Responsive HTML and CSS (or framework classes) with fluid layout rules, breakpoint decisions explained, and a list of tested viewport sizes and results.
