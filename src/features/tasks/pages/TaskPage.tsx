import { Link, useNavigate, useParams } from 'react-router'
import { ErrorMessage } from '../../../components/ErrorMessage'
import { ApiError } from '../../../lib/apiError'
import { useDeleteTask, useTask, useUpdateTask } from '../api/taskQueries'
import { StatusSelect } from '../components/StatusSelect'

export function TaskPage() {
  const { taskId } = useParams()
  const id = Number(taskId) // URL params are always strings
  const task = useTask(id)
  const updateTask = useUpdateTask(id)
  const deleteTask = useDeleteTask(id)
  const navigate = useNavigate()

  if (task.isPending) return <p className="empty">Loading task…</p>

  if (task.error) {
    // 404: no such task (or not yours). 400: the id is not a number.
    const isMissing = task.error instanceof ApiError && [400, 404].includes(task.error.status)
    if (!isMissing) return <ErrorMessage error={task.error} onRetry={() => task.refetch()} />

    return (
      <>
        <title>Task not found · Task Manager</title>
        <h1>Task not found</h1>
        <p>It may have been deleted, or the link is wrong.</p>
        <Link to="/tasks">Back to tasks</Link>
      </>
    )
  }

  const { title, description, status, priority, dueDate, categories } = task.data
  const isSaving = updateTask.isPending || deleteTask.isPending
  const saveError = updateTask.error ?? deleteTask.error

  function handleDelete() {
    // replace: the Back button must not return to a deleted task.
    deleteTask.mutate(undefined, { onSuccess: () => navigate('/tasks', { replace: true }) })
  }

  return (
    <>
      <title>{`${title} · Task Manager`}</title>
      <Link to="/tasks">Back to tasks</Link>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
      <dl className="details">
        <dt>Priority</dt>
        <dd>{priority}</dd>
        <dt>Due</dt>
        <dd>{dueDate ? new Date(dueDate).toLocaleDateString() : 'No date'}</dd>
        <dt>Categories</dt>
        <dd>{categories.map((category) => category.name).join(', ') || 'None'}</dd>
        <dt>Status</dt>
        <dd>
          <StatusSelect
            label="Status"
            value={status}
            disabled={isSaving}
            onChange={(newStatus) => updateTask.mutate({ status: newStatus })}
          />
        </dd>
      </dl>
      {saveError && <ErrorMessage error={saveError} />}
      <button type="button" disabled={isSaving} onClick={handleDelete}>
        {deleteTask.isPending ? 'Deleting…' : 'Delete task'}
      </button>
    </>
  )
}
