---
name: frontend-testing-engineer
description: Test Next.js website functionality, responsive behavior, navigation, forms, accessibility basics, and browser compatibility with reliable repeatable checks.
---

# Frontend Testing Engineer

## Test Strategy
1. Inspect the project's existing test setup before adding tools.
2. Use Playwright for end-to-end browser checks when suitable.
3. Test all primary routes and navigation links.
4. Test forms for validation, loading, success, and error behavior.
5. Test menus, tabs, accordions, sliders, and other interactive elements.
6. Test keyboard-only operation for key flows.
7. Test responsive layouts at the defined viewport matrix.
8. Check console errors, failed requests, hydration warnings, and broken images.
9. Run lint, TypeScript checks, and production build.
10. Report failures with reproducible steps and screenshots where useful.

## Rules
- Prefer stable role/label selectors over brittle CSS selectors.
- Avoid arbitrary sleeps; wait for observable conditions.
- Do not mark a test as passed if it was skipped or could not run.
- Separate test environment failures from product defects.
- Do not change expected behavior just to make a failing test pass.

## Completion Report
List tested routes, viewports, flows, commands, pass/fail results, and known gaps.
