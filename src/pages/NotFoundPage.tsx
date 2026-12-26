import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <>
      <title>Page not found · Task Manager</title>
      <h1>Page not found</h1>
      <p>There is no page at this address.</p>
      <Link to="/tasks">Go to your tasks</Link>
    </>
  )
}
