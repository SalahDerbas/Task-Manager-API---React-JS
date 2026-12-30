import { ErrorMessage } from '../../../components/ErrorMessage'
import { useUsers } from '../api/userQueries'

export function UsersPage() {
  const users = useUsers()

  return (
    <>
      <title>Users · Task Manager</title>
      <h1>Users</h1>
      {users.isPending && <p className="empty">Loading users…</p>}
      {users.error && <ErrorMessage error={users.error} onRetry={() => users.refetch()} />}
      {users.data && (
        <ul className="task-list">
          {users.data.map((user) => (
            <li key={user.id} className="task">
              <span className="task-title">
                {user.name} ({user.email})
              </span>
              <span className="muted">{user.role}</span>
              <span className="muted">Tasks: {user._count.tasks}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
