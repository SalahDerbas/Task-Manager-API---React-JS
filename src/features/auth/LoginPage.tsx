import type { SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router'

export function LoginPage() {
  const navigate = useNavigate()

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    // Stage 5 sends the form to POST /api/auth/login. For now it only moves on.
    navigate('/tasks') // ≈ return redirect('/tasks')
  }

  return (
    <>
      <title>Log in · Task Manager</title>
      <h1>Log in</h1>
      <p className="muted">This form does not check anything yet. Real login comes in stage 5.</p>
      <form className="stack" onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" name="email" autoComplete="email" />
        </label>
        <label>
          Password
          <input type="password" name="password" autoComplete="current-password" />
        </label>
        <button type="submit">Log in</button>
      </form>
      <Link to="/tasks">Back to tasks</Link>
    </>
  )
}
