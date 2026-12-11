---
name: asset-typography-manager
description: Manage Figma-exported images, SVGs, icons, logos, and fonts in a Next.js project while preserving their exact visual appearance and intended placement.
---

# Asset & Typography Manager

## Workflow
1. Read the Figma asset map and inspect the repository's current assets.
2. Reuse exact supplied assets. Never replace a logo, illustration, icon, or photograph with a lookalike.
3. Give files descriptive, stable names without changing source identity or losing traceability.
4. Keep assets in a clear public directory structure, such as `public/images`, `public/icons`, and `public/fonts`.
5. Preserve SVG viewBox, intrinsic dimensions, aspect ratio, and fills/strokes. Do not apply broad CSS that distorts SVGs.
6. Use the exact font family and available weights from the design. Load local fonts with `next/font/local` when appropriate.
7. Avoid synthetic bold/italic when the correct font file exists.
8. Match image crop, focal point, object-fit, object-position, and aspect ratio to Figma.
9. Record missing, corrupt, or ambiguous assets instead of silently substituting.

## Performance
- Use modern formats where available and appropriate.
- Set dimensions or aspect ratios to prevent layout shift.
- Prioritize only the actual above-the-fold hero asset.
- Lazy-load below-the-fold imagery.
- Avoid shipping oversized images to small screens when responsive sources are available.

## Output
Maintain `asset-map.md` with source, local path, target component, dimensions, and status.
