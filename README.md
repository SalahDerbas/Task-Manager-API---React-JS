# Task Manager Web

A React + TypeScript frontend for my [Task Manager API](https://github.com/SalahDerbas/Task-Manager-API---Node-JS), written by a Laravel developer learning React in public.

The project is built in stages, in the same order as the API repo. Each stage maps React concepts to their Laravel equivalents.

![The task list after stage 2](docs/stage-2.png)

## Roadmap

- [x] **Stage 1:** React fundamentals: components, props, state, events, lists (tasks live in memory)
- [x] **Stage 2:** Pages and structure: React Router, layouts, feature folders
- [ ] **Stage 3:** API data: fetch, TanStack Query, loading and error states
- [ ] **Stage 4:** Forms and errors: React Hook Form, Zod, Error Boundary
- [ ] **Stage 5:** Auth: access and refresh tokens, protected routes, roles
- [ ] **Stage 6, part 1:** Pagination, filters in the URL, search, file uploads
- [ ] **Stage 6, part 2:** Shared state, optimistic updates, performance
- [ ] **Stage 7:** Quality: Vitest, Testing Library, Playwright, accessibility
- [ ] **Stage 8:** Deployment: Docker, Nginx, GitHub Actions
- [ ] **Stage 9:** The same frontend in Next.js, with a comparison

## Getting started

You need Node.js 22.22 or newer (React Router 8 requires it). Stages 1 and 2 do not need the API: tasks live in memory, so a page reload resets them.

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

## Pages

| Address | Page |
| --- | --- |
| `/` | Redirects to `/tasks` |
| `/tasks` | Task list, add form, filter |
| `/tasks/:taskId` | One task |
| `/login` | Login form (does not check anything until stage 5) |
| `/playground/state`, `/playground/links` | Experiments |
| anything else | Page not found |

## Project structure

```
src/
  main.tsx            starts the router
  router.tsx          every page and its layout
  layouts/            AppLayout, AuthLayout
  pages/              pages that belong to no feature (404)
  features/
    auth/             LoginPage
    tasks/            everything about tasks: types, components, pages, TasksLayout
  playground/         experiments
```

## Experiments

| Address | What it shows |
| --- | --- |
| `/playground/state` | Why a plain variable does not update the screen |
| `/playground/links` | What `<a>` costs compared with `<Link>` |

## Laravel to React

| Laravel | React | Stage |
| --- | --- | --- |
| Blade component | Function component | 1 |
| `@props([...])` | Function parameters (props) | 1 |
| `@foreach` | `array.map()` with a `key` | 1 |
| `@if` | `if` or a ternary | 1 |
| `{{ $title }}` (escaped) | `{title}` (escaped) | 1 |
| A Livewire public property | `useState` | 1 |
| `routes/web.php` | `src/router.tsx` | 2 |
| `@extends` + `@yield('content')` | Layout route + `<Outlet />` | 2 |
| `@section('title', ...)` | `<title>` inside the page component | 2 |
| `Route::get('/tasks/{task}')` | `path: ':taskId'` + `useParams()` | 2 |
| `request()->routeIs('tasks.*')` for the active link | `<NavLink>` | 2 |
| `return redirect('/tasks')` | `navigate('/tasks')` or `<Navigate>` | 2 |
| `Route::fallback()` | `path: '*'` | 2 |

Walkthroughs in Arabic: [stage 1](docs/stage-1.md) · [stage 2](docs/stage-2.md).
