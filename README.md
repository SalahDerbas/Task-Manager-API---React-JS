# Task Manager Web

A React + TypeScript frontend for my [Task Manager API](https://github.com/SalahDerbas/Task-Manager-API---Node-JS), written by a Laravel developer learning React in public.

The project is built in stages, in the same order as the API repo. Each stage maps React concepts to their Laravel equivalents.

![The task list, after stage 6](docs/stage-6.png)

![The task form added in stage 4](docs/stage-4.png)

![The login page added in stage 5](docs/stage-5.png)

## Roadmap

- [x] **Stage 1:** React fundamentals: components, props, state, events, lists (tasks live in memory)
- [x] **Stage 2:** Pages and structure: React Router, layouts, feature folders
- [x] **Stage 3:** API data: fetch, TanStack Query, loading and error states
- [x] **Stage 4:** Forms and errors: React Hook Form, Zod, Error Boundary
- [x] **Stage 5:** Auth: access and refresh tokens, protected routes, roles
- [x] **Stage 6, part 1:** Pagination, filters in the URL, search, file uploads
- [x] **Stage 6, part 2:** Shared state, optimistic updates, performance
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

The API address is in `.env.development`. Log in with one of the demo accounts from the API's seed, or register a new one:

| Email | Password | Role |
| --- | --- | --- |
| `user@example.com` | `User12345` | user |
| `admin@example.com` | `Admin12345` | admin, also sees `/users` |

## Pages

| Address | Page |
| --- | --- |
| `/` | Redirects to `/tasks` |
| `/tasks?q=&status=&priority=&sort=&page=` | Task list: search, filters, pages (all task pages need a login) |
| `/tasks/new` | New task form |
| `/tasks/:taskId` | One task and its attachments |
| `/tasks/:taskId/edit` | Edit form |
| `/profile` | Your account and picture |
| `/users` | All users, for admins only |
| `/login`, `/register` | Only for guests |
| `/playground/state`, `/playground/links`, `/playground/race`, `/playground/errors`, `/playground/refresh`, `/playground/context` | Experiments |
| anything else | Page not found |

## Project structure

```
src/
  main.tsx            starts the router and the query cache
  router.tsx          every page and its layout
  lib/                http.ts (the only fetch), api.ts (http + token), session.ts, apiError.ts, formErrors.ts, files.ts, toast.ts, queryClient.ts
  layouts/            AppLayout, AuthLayout
  components/         shared components (Field, FileInput, Pagination, ToastProvider, ErrorMessage, ErrorBoundary)
  pages/              pages that belong to no feature (403, 404, crash page)
  features/
    auth/
      authSchema.ts   login and register rules
      api/            authApi.ts, authQueries.ts (useMe, useLogin, useRegister)
      components/     RequireAuth, RequireGuest, RequireRole
      pages/          LoginPage, RegisterPage, ProfilePage
    users/            UsersPage (admin)
    tasks/
      taskSchema.ts   validation rules, and form values <-> API values
      taskFilters.ts  the filters in the URL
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
| `/playground/refresh` | Why five requests must share one token refresh |
| `/playground/context` | How many rows a Context renders, with the whole state and with only a function |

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
| `Route::middleware('auth')->group()` | `RequireAuth` as a layout route | 5 |
| `Route::middleware('guest')->group()` | `RequireGuest` | 5 |
| `redirect()->intended()` | The page saved in `location.state.from` | 5 |
| `Auth::user()` | `useMe()` | 5 |
| `@auth` ... `@endauth` | `useSessionStatus() === 'active'` | 5 |
| Role middleware, `errors/403.blade.php` | `RequireRole`, `ForbiddenPage` | 5 |
| `Cache::lock('session')->block()` | `navigator.locks.request('session', ...)` | 5 |
| `$request->query('status')` | `useSearchParams()` + Zod, in `taskFilters.ts` | 6 |
| `->paginate(10)->withQueryString()` | `?page=2` in the query key and in the links | 6 |
| `{{ $tasks->links() }}` | `<Pagination>` | 6 |
| `$request->file('file')` | `FormData` | 6 |
| `session()->flash('status', ...)` | `useToast()` | 6 |
| `View::share()` / a singleton | Context | 6 |

Walkthroughs in Arabic: [stage 1](docs/stage-1.md) · [stage 2](docs/stage-2.md) · [stage 3](docs/stage-3.md) · [stage 4](docs/stage-4.md) · [stage 5](docs/stage-5.md) · [stage 6, part 1](docs/stage-6-1.md) · [stage 6, part 2](docs/stage-6-2.md).
