# Task Manager Web

A React + TypeScript frontend for my [Task Manager API](https://github.com/SalahDerbas/Task-Manager-API---Node-JS), written by a Laravel developer learning React in public.

The project is built in stages, in the same order as the API repo. Each stage maps React concepts to their Laravel equivalents.

![The task list after stage 1](docs/stage-1.png)

## Roadmap

- [x] **Stage 1:** React fundamentals: components, props, state, events, lists (tasks live in memory)
- [ ] **Stage 2:** Pages and structure: React Router, layouts, feature folders
- [ ] **Stage 3:** API data: fetch, TanStack Query, loading and error states
- [ ] **Stage 4:** Forms and errors: React Hook Form, Zod, Error Boundary
- [ ] **Stage 5:** Auth: access and refresh tokens, protected routes, roles
- [ ] **Stage 6, part 1:** Pagination, filters in the URL, search, file uploads
- [ ] **Stage 6, part 2:** Shared state, optimistic updates, performance
- [ ] **Stage 7:** Quality: Vitest, Testing Library, Playwright, accessibility
- [ ] **Stage 8:** Deployment: Docker, Nginx, GitHub Actions
- [ ] **Stage 9:** The same frontend in Next.js, with a comparison

## Getting started

You need Node.js 22.12 or newer. Stage 1 does not need the API.

```bash
npm install
npm run dev
```

Open http://localhost:5173.

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run lint` | Oxlint |
| `npm run preview` | Serve the production build locally |

## Experiment: variable vs state

Open http://localhost:5173/?demo=state with the browser console open, and click each button twice. The code is in [`src/playground/VariableVsState.tsx`](src/playground/VariableVsState.tsx).

## Laravel to React (stage 1)

| Laravel | React |
| --- | --- |
| Blade component | Function component |
| `@props([...])` | Function parameters (props) |
| `@foreach` | `array.map()` with a `key` |
| `@if` | `if` or a ternary |
| `{{ $title }}` (escaped) | `{title}` (escaped) |
| A Livewire public property | `useState` |

A walkthrough of the code in Arabic: [docs/stage-1.md](docs/stage-1.md).
