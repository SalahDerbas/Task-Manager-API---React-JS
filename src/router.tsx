import { createBrowserRouter, Navigate } from 'react-router'
import { LoginPage } from './features/auth/LoginPage'
import { TaskPage } from './features/tasks/pages/TaskPage'
import { TasksPage } from './features/tasks/pages/TasksPage'
import { TasksLayout } from './features/tasks/TasksLayout'
import { AppLayout } from './layouts/AppLayout'
import { AuthLayout } from './layouts/AuthLayout'
import { NotFoundPage } from './pages/NotFoundPage'
import { LinkVsAnchor } from './playground/LinkVsAnchor'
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
      { index: true, element: <Navigate to="/tasks" replace /> },
      {
        path: 'tasks',
        element: <TasksLayout />,
        children: [
          { index: true, element: <TasksPage /> },
          { path: ':taskId', element: <TaskPage /> },
        ],
      },
      { path: 'playground/state', element: <VariableVsState /> },
      { path: 'playground/links', element: <LinkVsAnchor /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
