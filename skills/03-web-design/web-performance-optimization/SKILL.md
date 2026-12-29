---
name: web-performance-optimization
description: "Use when improving website loading speed and Core Web Vitals (LCP, INP, CLS), including image and font optimization, JavaScript reduction, caching, CDN, and performance measurement."
domain: web-design
tags: [performance, core-web-vitals, lcp, inp, cls]
---
# Web Performance Optimization

## Purpose

Make websites load and respond quickly on real devices and networks by measuring Core Web Vitals, finding bottlenecks, and applying targeted optimizations.

## When to use

- Pages are slow to load or respond, or fail Core Web Vitals thresholds.
- Preparing a launch or redesign with performance budgets.
- Reducing JavaScript, image, or third-party script weight.
- Investigating layout shifts or slow interactions.

## Inputs

- URLs or pages to optimize and target devices (mobile first).
- Field data (Chrome UX Report, Search Console, RUM) and lab data (Lighthouse, WebPageTest, DevTools).
- Tech stack, hosting, CDN, and third-party scripts.
- Performance budget if defined.

## Workflow

1. Measure field data first when available: LCP (good at 2.5 s or less), INP (good at 200 ms or less), CLS (good at 0.1 or less) at the 75th percentile.
2. Use lab tools to diagnose: Lighthouse audits, performance traces, network waterfalls, and coverage for unused code.
3. Improve LCP: identify the LCP element, make it discoverable in HTML, preload it if needed, avoid lazy-loading it, use fetchpriority="high", optimize server response time (TTFB), and compress images.
4. Improve INP: reduce long main-thread tasks, break up JavaScript work, defer non-critical scripts, minimize hydration cost, and give immediate visual feedback on interactions.
5. Improve CLS: set width and height or aspect-ratio on images, videos, and embeds, reserve space for ads and banners, and avoid inserting content above existing content.
6. Optimize images: modern formats (AVIF, WebP), responsive srcset, compression, and lazy-loading below the fold.
7. Optimize fonts: subset, use WOFF2, preload critical fonts, and use font-display: swap or optional with fallback metric matching.
8. Reduce JavaScript and CSS: code splitting, tree shaking, removing unused libraries, critical CSS, and auditing third-party scripts.
9. Configure caching: long cache lifetimes with hashed filenames, compression (Brotli or gzip), HTTP/2 or HTTP/3, and a CDN.
10. Re-measure, set a performance budget, and add monitoring in CI or RUM.

## Best practices

- Optimize for real mobile users on mid-range devices.
- Load third-party scripts only when needed and with consent where required.
- Prefer server rendering or static generation for content pages.
- Use resource hints (preconnect, preload) sparingly and correctly.
- Track performance over time, not only once.

## Pitfalls

- Lazy-loading the hero image, delaying LCP.
- Optimizing lab scores while field data stays poor.
- Too many third-party tags.
- Layout shifts from web fonts or injected banners.
- Large client-side bundles for simple pages.
- Caching HTML that should be fresh without a strategy.

## Quality checklist

- [ ] Field and lab data collected for key pages.
- [ ] LCP element optimized and prioritized.
- [ ] Long tasks reduced and interactions responsive.
- [ ] Layout shifts eliminated with reserved space.
- [ ] Images, fonts, CSS, and JS optimized.
- [ ] Caching, compression, and CDN configured.
- [ ] Performance budget and monitoring in place.

## Expected output

A performance report with measurements before and after, prioritized fixes for LCP, INP, and CLS, implemented optimizations, and a monitoring or budget recommendation.
