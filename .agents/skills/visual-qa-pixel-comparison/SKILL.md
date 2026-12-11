---
name: visual-qa-pixel-comparison
description: Compare Next.js browser screenshots against Figma references and systematically find and fix visual differences at exact viewport sizes.
---

# Visual QA & Pixel Comparison Engineer

## Purpose
Verify visual fidelity using matched Figma and browser screenshots.

## Process
1. Confirm the exact Figma frame and browser viewport dimensions.
2. Use the same viewport, scale, and comparable rendering conditions.
3. Capture the Figma reference and the local website screenshot.
4. Compare overall geometry first: page width, section heights, container alignment, and major columns.
5. Compare typography: font family, weight, size, line height, wrapping, and letter spacing.
6. Compare spacing, colors, borders, shadows, radii, and image crop.
7. Compare icons and small decorative elements last.
8. Create a mismatch list with severity, location, expected appearance, observed appearance, and proposed fix.
9. Fix the highest-impact mismatch, then recapture and compare.
10. Recheck responsive widths and ensure the fix did not break other viewports.

## Severity
- Critical: missing section, wrong asset, major layout mismatch, broken navigation.
- High: wrong typography, large spacing/size mismatch, incorrect hero composition.
- Medium: card geometry, color, radius, shadow, alignment mismatch.
- Low: tiny icon, 1–2px offset, subtle rendering difference.

## Rules
- Never claim pixel-perfect without screenshot evidence.
- Do not alter unrelated or out-of-scope design areas.
- Do not use screenshot overlays as website assets.
- Allow for small differences caused by browser font rasterization, but do not use that as an excuse for layout errors.
- Keep a dated or versioned QA record in `visual-qa-report.md`.

## Done Criteria
All required sections exist, correct assets are used, critical/high mismatches are resolved, target viewport screenshots are reviewed, and remaining differences are clearly documented.
