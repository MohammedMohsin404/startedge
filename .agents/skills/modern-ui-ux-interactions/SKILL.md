---
name: modern-ui-ux-interactions
description: Implement polished, accessible UI behavior in Next.js, including navigation, menus, tabs, accordions, forms, hover states, focus states, and micro-interactions.
---

# Modern UI/UX Interaction Engineer

## Principle
Interactions should feel clear, quick, predictable, and consistent with the supplied design. Do not add decorative behavior that changes the design without a reason.

## Process
1. Read the interaction map and identify each interactive element.
2. Define expected behavior for default, hover, focus-visible, active, disabled, loading, success, and error states as relevant.
3. Use semantic controls: links for navigation, buttons for actions, form controls for input.
4. Ensure keyboard support and visible focus indicators.
5. Keep feedback close to the action. Prevent duplicate form submissions.
6. Make menus and dialogs usable with keyboard and touch. Handle Escape and focus management when appropriate.
7. Use native browser behavior where it is sufficient.

## Rules
- Do not use clickable `div` elements when a button or link is correct.
- Do not use hover as the only way to reveal important content.
- Avoid surprise navigation or autoplay audio/video.
- Maintain accessible labels and names.
- Keep interaction state local unless it must be shared.
- Ensure loading, empty, success, and error states are designed where needed.
- Follow the Figma interaction behavior when it is specified; document any necessary deviation.
