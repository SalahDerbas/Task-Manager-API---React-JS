import { type Location, Navigate, Outlet, useLocation } from 'react-router'
import { useSessionStatus } from '../../../lib/session'

// ≈ middleware('guest'). It also moves the user on after a successful login.
export function RequireGuest() {
  const status = useSessionStatus()
  const { state } = useLocation() as Location<{ from?: Location } | null>

  if (status !== 'active') return <Outlet />
  return <Navigate to={state?.from ?? '/tasks'} replace />
}
