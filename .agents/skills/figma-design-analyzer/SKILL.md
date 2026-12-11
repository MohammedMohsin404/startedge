---
name: figma-design-analyzer
description: Inspect a Figma website file and turn its pages, frames, components, tokens, assets, responsive clues, and interactions into a verified implementation specification. Use before coding or when a Figma design changes.
---

# Figma Design Analyzer

## Purpose
Create a reliable, evidence-based specification from the supplied Figma file. Do not guess missing design details.

## Workflow
1. Confirm the exact Figma file URL, page, and target node IDs. Check that the connected Figma account can access the file.
2. Inspect every relevant page and top-level frame. Inventory page names, frame names, dimensions, hierarchy, components, variants, variables, text styles, effects, and prototype interactions where available.
3. For each target page, capture a screenshot at a useful resolution. Treat it as the visual reference, not as an asset to place in the website.
4. Inspect important sections and child nodes at high fidelity. If a returned design context is sparse, inspect the relevant child nodes before writing code.
5. Record exact values where available: widths, heights, spacing, padding, gaps, alignment, colors, radii, borders, shadows, typography, line-height, letter-spacing, and image crop/fit.
6. Inventory all visible assets and map each one to its intended section and role. Preserve the exact asset; do not replace it with a similar stock image.
7. Identify interactive elements: navigation, dropdowns, tabs, accordions, carousels, forms, buttons, hover/focus states, sticky elements, and transitions.
8. Identify responsive variants and breakpoints if present. If not present, mark responsive behavior as an implementation decision requiring validation, not a Figma fact.
9. Produce a `design-spec.md` containing page-by-page sections, component inventory, design tokens, asset map, interaction map, responsive notes, ambiguities, and acceptance criteria.
10. Separate verified facts from assumptions. Ask for clarification only when a missing detail blocks implementation.

## Output
- `design-spec.md`
- `asset-map.md`
- `interaction-map.md`
- `open-questions.md` only when needed

## Quality Rules
- Never invent copy, images, fonts, colors, or section order.
- Never silently omit a visible element.
- Do not infer mobile layout from desktop alone.
- Preserve the original visual hierarchy.
- Flag inaccessible or missing assets early.
