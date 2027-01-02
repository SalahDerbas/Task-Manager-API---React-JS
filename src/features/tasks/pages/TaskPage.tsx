import { Link, useNavigate, useParams } from 'react-router'
import { ErrorMessage } from '../../../components/ErrorMessage'
import { useDeleteTask, useTask, useUpdateTask } from '../api/taskQueries'
import { Attachments } from '../components/Attachments'
import { StatusSelect } from '../components/StatusSelect'
import { TaskLoadError } from '../components/TaskLoadError'

export function TaskPage() {
  const { taskId } = useParams()
  const id = Number(taskId) // URL params are always strings
  const task = useTask(id)
  const updateTask = useUpdateTask(id)
  const deleteTask = useDeleteTask(id)
  const navigate = useNavigate()

  if (task.isPending) return <p className="empty">Loading task…</p>

  if (task.error) return <TaskLoadError error={task.error} onRetry={() => task.refetch()} />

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
      {description && <p className="description">{description}</p>}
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
      <div className="actions">
        <Link className="button" to={`/tasks/${id}/edit`}>
          Edit task
        </Link>
        <button type="button" disabled={isSaving} onClick={handleDelete}>
          {deleteTask.isPending ? 'Deleting…' : 'Delete task'}
        </button>
      </div>
      <Attachments taskId={id} />
    </>
  )
}
