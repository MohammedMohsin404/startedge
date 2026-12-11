---
name: responsive-web-engineer
description: Build and verify responsive layouts for Next.js websites across desktop, laptop, tablet, and mobile without losing the Figma design's visual intent.
---

# Responsive Web Engineer

## Workflow
1. Identify all Figma-provided viewport variants and dimensions.
2. Record verified breakpoints. If none are supplied, propose a small breakpoint system and label it as an implementation choice.
3. Build mobile-first where practical, but preserve desktop composition when that is the primary reference.
4. Use fluid containers, CSS Grid, Flexbox, `clamp()`, `min()`, and `max()` where they improve stable scaling.
5. Define how navigation, columns, cards, images, typography, spacing, and decorative elements adapt at each breakpoint.
6. Check intermediate widths, not only named device presets.
7. Test portrait and landscape where relevant.

## Rules
- No horizontal page overflow.
- No clipped text, overlapping controls, or inaccessible off-screen content.
- Tap targets should be comfortably usable on touch screens.
- Do not simply shrink desktop content to fit mobile.
- Preserve content order and hierarchy.
- Avoid device-specific hacks unless a real browser issue requires one.
- Respect reduced-motion preferences for responsive motion effects too.

## Verification Matrix
At minimum test:
- 1440px desktop
- 1280px laptop
- 1024px tablet landscape
- 768px tablet portrait
- 390px mobile
- 360px narrow mobile

Use actual Figma frame sizes when available and add them to this matrix.
