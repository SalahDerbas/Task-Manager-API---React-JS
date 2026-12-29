# Task Manager Web

A React + TypeScript frontend for my [Task Manager API](https://github.com/SalahDerbas/Task-Manager-API---Node-JS), written by a Laravel developer learning React in public.

The project is built in stages, in the same order as the API repo. Each stage maps React concepts to their Laravel equivalents.

![The task list](docs/stage-3.png)

![The task form added in stage 4](docs/stage-4.png)

## Roadmap

- [x] **Stage 1:** React fundamentals: components, props, state, events, lists (tasks live in memory)
- [x] **Stage 2:** Pages and structure: React Router, layouts, feature folders
- [x] **Stage 3:** API data: fetch, TanStack Query, loading and error states
- [x] **Stage 4:** Forms and errors: React Hook Form, Zod, Error Boundary
- [ ] **Stage 5:** Auth: access and refresh tokens, protected routes, roles
- [ ] **Stage 6, part 1:** Pagination, filters in the URL, search, file uploads
- [ ] **Stage 6, part 2:** Shared state, optimistic updates, performance
- [ ] **Stage 7:** Quality: Vitest, Testing Library, Playwright, accessibility
- [ ] **Stage 8:** Deployment: Docker, Nginx, GitHub Actions
- [ ] **Stage 9:** The same frontend in Next.js, with a comparison

## Getting started

You need Node.js 22.22 or newer, and the [Task Manager API](https://github.com/SalahDerbas/Task-Manager-API---Node-JS) running on http://localhost:3000 with its demo data:

**Terminal 1, in the API project folder** (Node.js 24.12 or newer; its README has the full setup):

```bash
docker compose up -d
npm run db:migrate
npm run db:seed    # WARNING: deletes the existing data, then adds the demo users and tasks
npm run dev
```

**Terminal 2, in this project's folder:**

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

The API address and the demo account are in `.env.development`. Until login arrives in stage 5, the app logs in by itself with the demo account, in development only (`src/lib/devSession.ts`).

## Pages

| Address | Page |
| --- | --- |
| `/` | Redirects to `/tasks` |
| `/tasks` | Task list, filter |
| `/tasks/new` | New task form |
| `/tasks/:taskId` | One task |
| `/tasks/:taskId/edit` | Edit form |
| `/login` | Login form (does not check anything until stage 5) |
| `/playground/state`, `/playground/links`, `/playground/race`, `/playground/errors` | Experiments |
| anything else | Page not found |

## Project structure

```
src/
  main.tsx            starts the router and the query cache
  router.tsx          every page and its layout
  lib/                api.ts (the only fetch), apiError.ts, formErrors.ts, queryClient.ts, devSession.ts
  layouts/            AppLayout, AuthLayout
  components/         shared components (Field, ErrorMessage, ErrorBoundary)
  pages/              pages that belong to no feature (404, crash page)
  features/
    auth/             LoginPage
    tasks/
      taskSchema.ts   validation rules, and form values <-> API values
      api/            taskApi.ts (endpoints), taskQueries.ts (hooks)
      components/     TaskForm, TaskList, TaskItem...
      pages/          TasksPage, TaskPage
  playground/         experiments
```

## Experiments

| Address | What it shows |
| --- | --- |
| `/playground/state` | Why a plain variable does not update the screen |
| `/playground/links` | What `<a>` costs compared with `<Link>` |
| `/playground/race` | How `useEffect` + fetch can show the wrong data, and `useQuery` does not |
| `/playground/errors` | One crashing component, with and without an `ErrorBoundary` |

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
| `Http::baseUrl()->withToken()` | `src/lib/api.ts` | 3 |
| `Cache::remember($key, ...)` | `useQuery({ queryKey, queryFn })` | 3 |
| `Cache::forget($key)` | `queryClient.invalidateQueries({ queryKey })` | 3 |
| `config('services.api.url')` | `import.meta.env.VITE_API_URL` | 3 |
| Form Request `rules()` | Zod schema in `taskSchema.ts` | 4 |
| `old('title', $task->title)` | `defaultValues` in `useForm()` | 4 |
| `@error('title')` | `errors.title?.message` | 4 |
| Shared `_form.blade.php` | `TaskForm` used by the new and edit pages | 4 |
| `$task->getDirty()` | `dirtyFields` | 4 |
| `errors/500.blade.php` | `errorElement` and `ErrorBoundary` | 4 |

Walkthroughs in Arabic: [stage 1](docs/stage-1.md) · [stage 2](docs/stage-2.md) · [stage 3](docs/stage-3.md) · [stage 4](docs/stage-4.md).
