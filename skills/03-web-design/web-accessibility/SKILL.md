---
name: web-accessibility
description: "Use when making websites accessible or auditing them against WCAG 2.2 AA: semantic HTML, keyboard navigation, focus, color contrast, forms, ARIA, media alternatives, and assistive technology testing."
domain: web-design
tags: [accessibility, wcag, semantic-html, aria, keyboard]
---
# Web Accessibility

## Purpose

Build and audit websites that people with disabilities can perceive, operate, understand, and use, meeting WCAG 2.2 level AA and improving usability for everyone.

## When to use

- Building new pages or components.
- Auditing a site for accessibility issues or legal compliance (for example the European Accessibility Act or ADA-related requirements).
- Fixing keyboard, screen reader, contrast, or form problems.
- Reviewing designs before implementation.

## Inputs

- Pages, components, or designs to evaluate.
- Target standard (WCAG 2.2 AA by default).
- Automated tool results (axe, Lighthouse, WAVE) if available.
- Interactive components: menus, modals, tabs, carousels, forms.

## Workflow

1. Check structure: use semantic landmarks (header, nav, main, footer), one h1, and headings in logical order. Use real buttons and links for interactive elements.
2. Check keyboard access: every interactive element reachable and operable with Tab, Shift+Tab, Enter, Space, and arrow keys where expected; no keyboard traps.
3. Check focus visibility: a clear focus indicator not hidden by sticky headers; manage focus when opening and closing dialogs.
4. Check text alternatives: meaningful alt text for informative images, empty alt for decorative ones, labels for icon buttons.
5. Check color: text contrast at least 4.5:1 (3:1 for large text), UI components and focus indicators at least 3:1, and information not conveyed by color alone.
6. Check forms: visible labels tied to inputs, instructions, clear error messages linked with aria-describedby, and autocomplete attributes for personal data.
7. Check dynamic content: announce updates with appropriate live regions, and follow ARIA Authoring Practices for widgets. Prefer native elements over custom ARIA.
8. Check media: captions for video, transcripts for audio, and controls to pause moving content.
9. Check zoom and reflow: content usable at 200% text zoom and 400% page zoom without loss, and respect prefers-reduced-motion.
10. Test manually with keyboard only and with a screen reader (NVDA, VoiceOver, or TalkBack), then run automated tools to catch remaining issues.

## Best practices

- Accessibility starts in design: contrast, target sizes, and clear labels.
- Use the lang attribute on html and on passages in other languages.
- Provide skip links to main content.
- Ensure target sizes meet WCAG 2.2 minimums and spacing.
- Make authentication accessible: allow password managers and paste.
- Include accessibility checks in CI and code review.

## Pitfalls

- Div elements used as buttons without keyboard support.
- Removing focus outlines without replacement.
- ARIA roles that conflict with native semantics.
- Placeholder text used as the only label.
- Auto-playing carousels without pause controls.
- Relying only on automated tools, which catch a minority of issues.

## Quality checklist

- [ ] Semantic structure and headings are logical.
- [ ] All functionality works with keyboard and focus is visible.
- [ ] Images and controls have text alternatives.
- [ ] Contrast meets AA thresholds.
- [ ] Forms have labels, instructions, and accessible errors.
- [ ] Media has captions or transcripts.
- [ ] Page works at 200% and 400% zoom.
- [ ] Manual screen reader testing was done.

## Expected output

An accessibility audit or accessible implementation, with issues mapped to WCAG success criteria, severity, location, and concrete fixes, plus testing notes.

## Attribution

Accessibility criteria referenced here come from the W3C [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/). Copyright of that standard belongs to W3C.
