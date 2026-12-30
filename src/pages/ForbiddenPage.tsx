import { Link } from 'react-router'

// ≈ resources/views/errors/403.blade.php
export function ForbiddenPage() {
  return (
    <>
      <title>Not allowed · Task Manager</title>
      <h1>Not allowed</h1>
      <p>Your account cannot open this page.</p>
      <Link to="/tasks">Go to your tasks</Link>
    </>
  )
}
