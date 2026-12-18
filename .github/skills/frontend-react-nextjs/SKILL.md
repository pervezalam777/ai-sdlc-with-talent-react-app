---
name: frontend-react-nextjs
description: Apply React, TypeScript, and Next.js best practices for design, implementation, review, and testing. Use when a change touches React components, Next.js routes, rendering, state, data fetching, or frontend tests.
---

# Frontend: React + TypeScript + Next.js

Use this skill when a change touches the frontend.
Use it for design, implementation, review, and testing.

## Architecture

- Follow the existing folder structure and naming.
- Keep server-only code out of client components.
- Keep business logic out of components. Put it in hooks, services, or server actions.
- Prefer small components with one clear job.
- Reuse existing UI primitives and design tokens before you add new ones.
- Do not add a new state library, UI kit, or data library without a clear reason tied to an acceptance criterion.

## TypeScript

- Keep `strict` mode on. Do not add `any` or `@ts-ignore` to silence errors.
- Type component props, API responses, and event handlers.
- Validate data at the boundary (API response, form input, URL params).
- Use shared types for API contracts when the backend and frontend share a schema.

## Next.js (App Router)

- Choose Server Components by default. Add `'use client'` only when the component needs state, effects, or browser APIs.
- Fetch data on the server when possible. Do not expose secrets to client code.
- Use route handlers or server actions for mutations. Validate input on the server.
- Use `loading.tsx`, `error.tsx`, and `not-found.tsx` for route states.
- Use `next/image` for images and `next/font` for fonts.
- Use `next/link` for internal navigation.
- Set cache and revalidation rules on purpose. Do not rely on defaults without checking.
- Keep `metadata` and SEO fields correct for public pages.
- Check that dynamic routes handle missing or invalid params.

## State and data

- Keep state as local as possible. Lift it only when needed.
- Use URL search params for shareable filters, tabs, and pagination.
- Handle loading, empty, error, and success states for every data view.
- Cancel or ignore stale requests when inputs change.
- Do not store secrets or tokens in `localStorage` unless the design says so and the risk is accepted.

## Accessibility and UX

- Use semantic HTML and real buttons and links.
- Every input needs a label. Every image needs `alt` text.
- Check keyboard navigation and focus order for new interactions.
- Do not rely on color alone to show state.
- Keep forms usable with clear error messages next to the field.

## Security

- Treat all user input as untrusted. Escape output and validate on the server.
- Do not use `dangerouslySetInnerHTML` with user content.
- Do not put secrets in `NEXT_PUBLIC_*` variables.
- Check authorization on the server for every protected action and route.

## Performance

- Avoid large client bundles. Keep client components small and few.
- Use code splitting and lazy loading for heavy widgets.
- Avoid unnecessary re-renders. Memoize only when a measured problem exists.
- Optimize images and fonts.

## Testing

- Unit test hooks, utilities, and complex components with a test runner the repo already uses.
- Test user behavior with accessible queries, not implementation details.
- Cover loading, empty, error, and success states.
- Add an end-to-end test for the critical path when the repo has an E2E setup.
- Run the repo's type check, lint, and tests.

## Review checklist

- Server and client boundaries are correct.
- No secrets in client code.
- Input is validated on the server.
- Loading, empty, error, and success states exist.
- Accessibility basics are met.
- Types are strict and no unsafe casts were added.
- Tests cover the new behavior and failure paths.
