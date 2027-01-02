import { createBrowserRouter, Navigate } from 'react-router'
import { RequireAuth } from './features/auth/components/RequireAuth'
import { RequireGuest } from './features/auth/components/RequireGuest'
import { RequireRole } from './features/auth/components/RequireRole'
import { LoginPage } from './features/auth/pages/LoginPage'
import { ProfilePage } from './features/auth/pages/ProfilePage'
import { RegisterPage } from './features/auth/pages/RegisterPage'
import { EditTaskPage } from './features/tasks/pages/EditTaskPage'
import { NewTaskPage } from './features/tasks/pages/NewTaskPage'
import { TaskPage } from './features/tasks/pages/TaskPage'
import { TasksPage } from './features/tasks/pages/TasksPage'
import { UsersPage } from './features/users/pages/UsersPage'
import { AppLayout } from './layouts/AppLayout'
import { AuthLayout } from './layouts/AuthLayout'
import { ErrorPage } from './pages/ErrorPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { BrokenCard } from './playground/BrokenCard'
import { LinkVsAnchor } from './playground/LinkVsAnchor'
import { RaceCondition } from './playground/RaceCondition'
import { RefreshTokens } from './playground/RefreshTokens'
import { VariableVsState } from './playground/VariableVsState'

// All the pages of the app in one place (≈ routes/web.php).
export const router = createBrowserRouter([
  {
    element: <RequireGuest />, // ≈ Route::middleware('guest')->group(...)
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: 'login', element: <LoginPage /> },
          { path: 'register', element: <RegisterPage /> },
        ],
      },
    ],
  },
  {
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
              { path: 'tasks/new', element: <NewTaskPage /> },
              { path: 'tasks/:taskId', element: <TaskPage /> },
              { path: 'tasks/:taskId/edit', element: <EditTaskPage /> },
              { path: 'profile', element: <ProfilePage /> },
              {
                element: <RequireRole role="admin" />, // ≈ ->middleware('role:admin')
                children: [{ path: 'users', element: <UsersPage /> }],
              },
            ],
          },
          { path: 'playground/state', element: <VariableVsState /> },
          { path: 'playground/links', element: <LinkVsAnchor /> },
          { path: 'playground/race', element: <RaceCondition /> },
          { path: 'playground/errors', element: <BrokenCard /> },
          { path: 'playground/refresh', element: <RefreshTokens /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])
