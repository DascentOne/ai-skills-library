---
name: wordpress-development
description: "Use when building, customizing, or maintaining WordPress sites, themes, block themes, plugins, or page-builder layouts, including template hierarchy, hooks, security, performance, and updates."
domain: web-design
tags: [wordpress, themes, plugins, blocks, cms]
---
# WordPress Development

## Purpose

Build and maintain WordPress sites that are secure, fast, editable by non-developers, and upgrade-safe, using themes, blocks, hooks, and best practices.

## When to use

- Creating or customizing a WordPress theme, child theme, or block theme.
- Developing a plugin or custom post types and fields.
- Improving performance, security, or editor experience.
- Troubleshooting plugin conflicts or update issues.

## Inputs

- WordPress version, PHP version, and hosting environment.
- Design, content model, and editor needs (block editor, Site Editor, or page builder).
- Existing theme, plugins, and custom code.
- Performance and security requirements.

## Workflow

1. Choose the approach: block theme with theme.json for modern sites, classic theme with templates, child theme for customizing an existing theme, or a page builder when the client requires it.
2. Model content with custom post types, taxonomies, and custom fields (or block attributes) so editors manage content without touching code.
3. For block themes, define global styles, colors, typography, and spacing in theme.json, and build templates and template parts as block markup.
4. Use hooks correctly: add_action and add_filter with appropriate priorities, and prefix custom functions to avoid collisions.
5. Follow security practices: escape output (esc_html, esc_attr, esc_url, wp_kses), sanitize input, verify nonces for actions, check capabilities with current_user_can, and use $wpdb->prepare for custom queries.
6. Enqueue scripts and styles with wp_enqueue_script and wp_enqueue_style, with versions and dependencies.
7. Optimize performance: limit plugins, use caching and a CDN, optimize images, lazy-load media, and avoid heavy page builder output where possible.
8. Make the site translatable with text domains and translation functions.
9. Keep core, themes, and plugins updated; test updates on staging; maintain backups.
10. Test editor workflows so clients can update content easily, and document how.

## Best practices

- Never edit core files or third-party themes directly; use child themes or plugins.
- Keep custom functionality in plugins, presentation in themes.
- Use the REST API or block patterns for reusable content.
- Disable file editing in production (DISALLOW_FILE_EDIT) and use strong authentication.
- Follow WordPress coding standards and accessibility guidelines for themes.
- Use staging environments for changes.

## Pitfalls

- Editing parent theme files and losing changes on update.
- Too many plugins causing conflicts and slowdowns.
- Unescaped output or missing nonce checks in custom forms.
- Hard-coded content that editors cannot change.
- Nulled or untrusted plugins and themes.
- Storing secrets in theme files.

## Quality checklist

- [ ] Content model lets editors manage content safely.
- [ ] Custom code escapes, sanitizes, verifies nonces, and checks capabilities.
- [ ] Assets are enqueued properly.
- [ ] Site performs well on mobile.
- [ ] Updates are tested on staging and backups exist.
- [ ] Customizations survive updates.

## Expected output

WordPress theme, plugin, or configuration changes, content model description, security and performance notes, and editor instructions.
