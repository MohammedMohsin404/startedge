---
name: pixel-perfect-nextjs
description: Implement Figma website designs in Next.js with high visual fidelity, matching layout, spacing, typography, colors, assets, and section structure. Use during page implementation and visual refinement.
---

# Pixel-Perfect Next.js Developer

## Purpose
Translate verified Figma specifications into accurate, production-quality Next.js pages.

## Required Process
1. Read `design-spec.md` and `asset-map.md` before coding.
2. Inspect the existing repository, package manager, framework version, routing, installed dependencies, and conventions. Do not overwrite working project setup without reason.
3. Build the page in the same section order as Figma. Use reusable components where repetition exists.
4. Match the reference viewport first. Match container width, grid, alignment, spacing, typography, colors, borders, radii, shadows, image dimensions, crop, and overlays.
5. Use supplied local assets and fonts. Do not substitute assets unless the exact asset is unavailable and the user approves.
6. Use CSS variables/design tokens for repeated values. Avoid scattered magic numbers when a token is appropriate.
7. Prefer CSS Grid and Flexbox for layout. Use absolute positioning only for intentional overlays and composition that require it.
8. Avoid arbitrary transforms to hide layout errors.
9. Keep text content exact. Match line breaks only when the design clearly requires them and the responsive behavior remains sound.
10. Compare browser screenshots with the Figma reference at the same viewport. Fix the largest visual differences first, then refine small details.

## Next.js Rules
- Use the App Router unless the existing project clearly uses another routing system.
- Use Server Components by default. Add `"use client"` only for real client-side state, browser APIs, or animation libraries.
- Keep interactive client components small and isolated.
- Use `next/image` for suitable raster images with correct sizing and priority. Do not force it on SVGs or assets where it breaks intended behavior.
- Use `next/font` for local or supported font loading where appropriate.
- Use semantic HTML and stable keys.
- Avoid hydration mismatches and browser-only work during server rendering.

## Acceptance
A page is not complete until all visible sections are present, assets are correct, no overflow or clipping exists at target sizes, and screenshot comparison has been performed.
