import { Outlet } from 'react-router'

export function AuthLayout() {
  return (
    <main className="page page-narrow">
      <Outlet />
    </main>
  )
}
