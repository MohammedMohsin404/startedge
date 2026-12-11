---
name: nextjs-architecture
description: Plan and maintain a clean, scalable Next.js App Router codebase using TypeScript, reusable components, clear boundaries, and project conventions.
---

# Next.js Architecture Engineer

## Goals
Create a simple, maintainable architecture that fits the actual project. Do not over-engineer.

## Before Changes
- Inspect `package.json`, lockfile, `next.config.*`, `tsconfig.json`, `app/`, `src/`, and existing component/style folders.
- Confirm Next.js, React, and TypeScript versions.
- Identify the package manager from the lockfile.
- Preserve existing conventions unless they cause a clear problem.

## Suggested Structure
Adapt this to the project rather than forcing it:
- `src/app/` routes, layouts, metadata, loading and error boundaries
- `src/components/ui/` small reusable interface elements
- `src/components/sections/` page sections
- `src/components/layout/` header, footer, navigation, containers
- `src/lib/` utilities and integrations
- `src/hooks/` reusable client hooks
- `src/styles/` global styles and tokens when appropriate
- `public/` static assets

## Rules
- Use strict TypeScript. Avoid `any`; use `unknown` and narrow safely when needed.
- Keep components focused and composable.
- Avoid giant page components and unnecessary abstraction.
- Use Server Components by default; keep client boundaries narrow.
- Keep secrets server-side and in environment variables.
- Validate external input at boundaries.
- Do not add dependencies for features that can be handled cleanly with existing tools.
- Do not introduce state management libraries without a real need.
- Keep naming consistent and imports clean.
- Run lint, type checks, and build after meaningful changes.

## Deliverables
Document the route map, component structure, key dependencies, and any architecture decisions in `implementation-notes.md`.
