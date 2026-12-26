import { Link, NavLink, Outlet } from 'react-router'

export function AppLayout() {
  return (
    <>
      <header className="topbar">
        <Link to="/tasks" className="brand">
          Task Manager
        </Link>
        <nav aria-label="Main">
          <NavLink to="/tasks">Tasks</NavLink>
          <NavLink to="/login">Log in</NavLink>
        </nav>
      </header>
      <main className="page">
        {/* The matching child route renders here (≈ @yield('content')). */}
        <Outlet />
      </main>
    </>
  )
}
