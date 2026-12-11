---
name: web-performance-engineer
description: Improve Next.js website loading speed, responsiveness, Core Web Vitals, and runtime efficiency without reducing visual quality.
---

# Web Performance Engineer

## Goals
Optimize real user experience, not just a synthetic score. Measure before and after.

## Workflow
1. Capture a baseline build and performance profile.
2. Inspect bundle size, route-level JavaScript, image weight, font loading, third-party scripts, and layout shifts.
3. Keep Server Components as the default to reduce client JavaScript.
4. Split heavy interactive features and load them only when needed.
5. Optimize images, dimensions, formats, and loading priority.
6. Use font subsets and only required weights.
7. Avoid unnecessary re-renders, expensive effects, and repeated calculations.
8. Defer non-critical third-party scripts and remove unused packages.
9. Test production builds, not only the development server.
10. Re-measure and document changes.

## Core Web Vitals
Pay attention to:
- LCP: optimize the largest above-the-fold content and its resources.
- INP: keep interactions responsive and reduce long main-thread work.
- CLS: reserve space for images, fonts, embeds, and dynamic content.

## Guardrails
- Do not lazy-load the main hero image if it is the LCP element.
- Do not preload every font or image.
- Do not remove meaningful animation solely to chase a score; optimize its implementation.
- Avoid unverified performance claims.
- Report actual measured results and testing conditions.
