import { Link, NavLink, Outlet } from 'react-router'
import { useMe } from '../features/auth/api/authQueries'
import { logout, useSessionStatus } from '../lib/session'

export function AppLayout() {
  const isLoggedIn = useSessionStatus() === 'active' // ≈ @auth
  const me = useMe()

  return (
    <>
      <header className="topbar">
        <Link to="/tasks" className="brand">
          Task Manager
        </Link>
        <nav aria-label="Main">
          <NavLink to="/tasks">Tasks</NavLink>
          {/* Hiding a link is not protection. RequireRole and the API do that part. */}
          {me.data?.role === 'admin' && <NavLink to="/users">Users</NavLink>}
          {isLoggedIn ? (
            <>
              {me.data && <NavLink to="/profile">{me.data.name}</NavLink>}
              <button type="button" onClick={() => logout()}>
                Log out
              </button>
            </>
          ) : (
            <NavLink to="/login">Log in</NavLink>
          )}
        </nav>
      </header>
      <main className="page">
        {/* The matching child route renders here (≈ @yield('content')). */}
        <Outlet />
      </main>
    </>
  )
}
