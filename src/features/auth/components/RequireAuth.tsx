import { Navigate, Outlet, useLocation } from 'react-router'
import { useSessionStatus } from '../../../lib/session'

// ≈ middleware('auth'). It decides what to show. The real protection is in the API,
// which checks the token on every request.
export function RequireAuth() {
  const status = useSessionStatus()
  const location = useLocation()

  if (status === 'active') return <Outlet />

  // Remember the page for after the login (≈ redirect()->intended()).
  // Not after a logout: the next user may be someone else.
  const from = status === 'loggedOut' ? undefined : location
  return <Navigate to="/login" replace state={{ from }} />
}
