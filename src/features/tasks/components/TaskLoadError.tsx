import { Link } from 'react-router'
import { ErrorMessage } from '../../../components/ErrorMessage'
import { ApiError } from '../../../lib/apiError'

type TaskLoadErrorProps = {
  error: Error
  onRetry: () => void
}

export function TaskLoadError({ error, onRetry }: TaskLoadErrorProps) {
  // 404: no such task (or not yours). 400: the id is not a number.
  const isMissing = error instanceof ApiError && [400, 404].includes(error.status)
  if (!isMissing) return <ErrorMessage error={error} onRetry={onRetry} />

  return (
    <>
      <title>Task not found · Task Manager</title>
      <h1>Task not found</h1>
      <p>It may have been deleted, or the link is wrong.</p>
      <Link to="/tasks">Back to tasks</Link>
    </>
  )
}
