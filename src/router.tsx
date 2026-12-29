import { createBrowserRouter, Navigate } from 'react-router'
import { LoginPage } from './features/auth/LoginPage'
import { EditTaskPage } from './features/tasks/pages/EditTaskPage'
import { NewTaskPage } from './features/tasks/pages/NewTaskPage'
import { TaskPage } from './features/tasks/pages/TaskPage'
import { TasksPage } from './features/tasks/pages/TasksPage'
import { AppLayout } from './layouts/AppLayout'
import { AuthLayout } from './layouts/AuthLayout'
import { ErrorPage } from './pages/ErrorPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { BrokenCard } from './playground/BrokenCard'
import { LinkVsAnchor } from './playground/LinkVsAnchor'
import { RaceCondition } from './playground/RaceCondition'
import { VariableVsState } from './playground/VariableVsState'

// All the pages of the app in one place (≈ routes/web.php).
export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [{ path: 'login', element: <LoginPage /> }],
  },
  {
    element: <AppLayout />,
    children: [
      {
        // A page that crashes is replaced by ErrorPage. The layout around it stays.
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <Navigate to="/tasks" replace /> },
          { path: 'tasks', element: <TasksPage /> },
          { path: 'tasks/new', element: <NewTaskPage /> },
          { path: 'tasks/:taskId', element: <TaskPage /> },
          { path: 'tasks/:taskId/edit', element: <EditTaskPage /> },
          { path: 'playground/state', element: <VariableVsState /> },
          { path: 'playground/links', element: <LinkVsAnchor /> },
          { path: 'playground/race', element: <RaceCondition /> },
          { path: 'playground/errors', element: <BrokenCard /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])
