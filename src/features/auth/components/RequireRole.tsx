import { Outlet } from 'react-router'
import { ErrorMessage } from '../../../components/ErrorMessage'
import { ForbiddenPage } from '../../../pages/ForbiddenPage'
import { useMe } from '../api/authQueries'
import type { Role } from '../types'

// ≈ middleware('role:admin'). The API answers 403 to these requests anyway.
export function RequireRole({ role }: { role: Role }) {
  const me = useMe()

  if (me.data) return me.data.role === role ? <Outlet /> : <ForbiddenPage />
  if (me.error) return <ErrorMessage error={me.error} onRetry={() => me.refetch()} />
  return <p className="empty">Loading…</p>
}
