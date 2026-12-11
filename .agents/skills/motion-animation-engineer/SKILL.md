---
name: motion-animation-engineer
description: Add refined, performant animations to Next.js websites using GSAP and Motion where appropriate, while preserving design fidelity and accessibility.
---

# Motion & Animation Engineer

## Purpose
Create purposeful motion that supports hierarchy, feedback, and storytelling without slowing the site or distracting users.

## Tool Selection
- Use CSS transitions/keyframes for simple hover, focus, and reveal effects.
- Use Motion (Framer Motion package) for React component transitions and state-driven UI motion.
- Use GSAP for complex timelines, scroll-triggered sequences, pinned scenes, and advanced choreography.
- Do not use multiple animation libraries for the same simple effect.
- Confirm the installed package and current API before implementation.

## Workflow
1. Read the Figma prototype and any motion specification first.
2. Create an animation inventory: element, trigger, duration, easing, delay, distance, and exit behavior.
3. Keep motion subtle unless the design clearly calls for expressive movement.
4. Prefer transform and opacity for animation. Avoid animating layout-heavy properties.
5. Avoid long main-thread tasks and excessive scroll listeners.
6. Clean up timelines, observers, and event listeners on component unmount.
7. Ensure animations do not block interaction or delay key content.
8. Support `prefers-reduced-motion: reduce` with a meaningful reduced or static state.
9. Test on touch devices and lower-powered hardware.

## Guardrails
- No scroll-jacking.
- No forced cursor replacement unless explicitly required by the design.
- No perpetual animation without a clear purpose.
- No animation that causes layout shift.
- Do not animate every section by default.
- Keep content visible and usable if JavaScript or animation fails.

## Verification
Check timing, easing, sequence, reduced-motion behavior, cleanup, and performance in the browser.
