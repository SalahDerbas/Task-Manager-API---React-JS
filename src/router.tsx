import { createBrowserRouter, Navigate } from 'react-router'
import { RequireAuth } from './features/auth/components/RequireAuth'
import { RequireGuest } from './features/auth/components/RequireGuest'
import { RequireRole } from './features/auth/components/RequireRole'
import { TaskPage } from './features/tasks/pages/TaskPage'
import { TasksPage } from './features/tasks/pages/TasksPage'
import { AppLayout } from './layouts/AppLayout'
import { AuthLayout } from './layouts/AuthLayout'
import { ErrorPage } from './pages/ErrorPage'
import { LoadingPage } from './pages/LoadingPage'
import { NotFoundPage } from './pages/NotFoundPage'

// All the pages of the app in one place (≈ routes/web.php).
// The task list and the task page are in the first download. The others use lazy: each
// one is a separate file, downloaded the first time it is opened.
export const router = createBrowserRouter([
  {
    HydrateFallback: LoadingPage,
    element: <RequireGuest />, // ≈ Route::middleware('guest')->group(...)
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: 'login',
            lazy: async () => ({
              Component: (await import('./features/auth/pages/LoginPage')).LoginPage,
            }),
          },
          {
            path: 'register',
            lazy: async () => ({
              Component: (await import('./features/auth/pages/RegisterPage')).RegisterPage,
            }),
          },
        ],
      },
    ],
  },
  {
    HydrateFallback: LoadingPage,
    element: <AppLayout />,
    children: [
      {
        // A page that crashes is replaced by ErrorPage. The layout around it stays.
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <Navigate to="/tasks" replace /> },
          {
            element: <RequireAuth />, // ≈ Route::middleware('auth')->group(...)
            children: [
              { path: 'tasks', element: <TasksPage /> },
              {
                path: 'tasks/new',
                lazy: async () => ({
                  Component: (await import('./features/tasks/pages/NewTaskPage')).NewTaskPage,
                }),
              },
              { path: 'tasks/:taskId', element: <TaskPage /> },
              {
                path: 'tasks/:taskId/edit',
                lazy: async () => ({
                  Component: (await import('./features/tasks/pages/EditTaskPage')).EditTaskPage,
                }),
              },
              {
                path: 'profile',
                lazy: async () => ({
                  Component: (await import('./features/auth/pages/ProfilePage')).ProfilePage,
                }),
              },
              {
                element: <RequireRole role="admin" />, // ≈ ->middleware('role:admin')
                children: [
                  {
                    path: 'users',
                    lazy: async () => ({
                      Component: (await import('./features/users/pages/UsersPage')).UsersPage,
                    }),
                  },
                ],
              },
            ],
          },
          {
            path: 'playground/state',
            lazy: async () => ({
              Component: (await import('./playground/VariableVsState')).VariableVsState,
            }),
          },
          {
            path: 'playground/links',
            lazy: async () => ({
              Component: (await import('./playground/LinkVsAnchor')).LinkVsAnchor,
            }),
          },
          {
            path: 'playground/race',
            lazy: async () => ({
              Component: (await import('./playground/RaceCondition')).RaceCondition,
            }),
          },
          {
            path: 'playground/errors',
            lazy: async () => ({
              Component: (await import('./playground/BrokenCard')).BrokenCard,
            }),
          },
          {
            path: 'playground/context',
            lazy: async () => ({
              Component: (await import('./playground/ContextRenders')).ContextRenders,
            }),
          },
          {
            path: 'playground/refresh',
            lazy: async () => ({
              Component: (await import('./playground/RefreshTokens')).RefreshTokens,
            }),
          },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])
