---
name: react-nextjs-development
description: "Use when building or reviewing React and Next.js websites and apps, including component design, hooks, state, server and client components, routing, data fetching, rendering strategies, and performance."
domain: web-design
tags: [react, nextjs, components, ssr, frontend]
---
# React and Next.js Development

## Purpose

Build React and Next.js sites with well-structured components, correct state and effect usage, appropriate rendering strategies, and good performance and accessibility.

## When to use

- Creating pages or components in React or Next.js (App Router or Pages Router).
- Choosing between static generation, server rendering, and client rendering.
- Fixing re-render, hydration, or data fetching issues.
- Reviewing frontend architecture.

## Inputs

- Next.js or React version and router type.
- Designs, content sources (CMS, APIs), and SEO requirements.
- State management and styling approach.
- Performance targets and deployment platform.

## Workflow

1. Break the UI into components by responsibility; keep components small, props explicit, and composition preferred over deep prop drilling.
2. Decide rendering per route: static generation or ISR for mostly static content, server rendering for personalized or frequently changing content, client components only for interactivity.
3. In the App Router, keep components as Server Components by default and add "use client" only where state, effects, or browser APIs are needed. Keep client boundaries low in the tree.
4. Fetch data on the server where possible, colocate fetching with the components that need it, and use caching and revalidation options intentionally.
5. Use state minimally: derive values instead of storing them, lift state only when shared, and use context or a store for truly global state.
6. Use effects only to synchronize with external systems; avoid effects for transforming data for rendering or handling user events.
7. Handle loading and errors with Suspense, loading UI, and error boundaries or error files.
8. Use framework features: file-based routing, layouts, metadata API for SEO, next/image for optimized images, next/font for fonts, and route handlers for APIs.
9. Keep accessibility: semantic elements, labels, focus management in dialogs and menus.
10. Measure with React DevTools Profiler, Lighthouse, and bundle analysis; memoize only when profiling shows a benefit.

## Best practices

- Use TypeScript for props and data models.
- Keep keys stable and unique in lists; avoid array indexes for dynamic lists.
- Validate environment variables and never expose secrets with public prefixes.
- Use server actions or route handlers with validation and authorization.
- Follow the Rules of Hooks.
- Keep dependencies updated and audit bundles for heavy libraries.

## Pitfalls

- Hydration mismatches from rendering browser-only values on the server.
- Overusing client components, shipping unnecessary JavaScript.
- useEffect chains causing loops or stale state.
- Fetching waterfalls from sequential dependent requests.
- Missing metadata hurting SEO.
- Leaking server-only data into client components.

## Quality checklist

- [ ] Components are cohesive and reusable.
- [ ] Rendering strategy fits each route's content and SEO needs.
- [ ] Client components are limited to interactive parts.
- [ ] Loading and error states are handled.
- [ ] Metadata, images, and fonts are optimized.
- [ ] No hydration warnings or console errors.
- [ ] Accessibility and performance checks pass.

## Expected output

React or Next.js code with component structure, rendering and data fetching decisions explained, SEO and performance considerations, and verification results.
