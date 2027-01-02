import { Link, useNavigate, useParams } from 'react-router'
import { useDeleteTask, useTask } from '../api/taskQueries'
import { Attachments } from '../components/Attachments'
import { StatusSelect } from '../components/StatusSelect'
import { TaskLoadError } from '../components/TaskLoadError'

export function TaskPage() {
  const { taskId } = useParams()
  const id = Number(taskId) // URL params are always strings
  const task = useTask(id)
  const deleteTask = useDeleteTask(id)
  const navigate = useNavigate()

  if (task.isPending) return <p className="empty">Loading task…</p>

  if (task.error) return <TaskLoadError error={task.error} onRetry={() => task.refetch()} />

  const { title, description, priority, dueDate, categories } = task.data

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
          <StatusSelect task={task.data} label="Status" />
        </dd>
      </dl>
      <div className="actions">
        <Link className="button" to={`/tasks/${id}/edit`}>
          Edit task
        </Link>
        <button type="button" disabled={deleteTask.isPending} onClick={handleDelete}>
          {deleteTask.isPending ? 'Deleting…' : 'Delete task'}
        </button>
      </div>
      <Attachments taskId={id} />
    </>
  )
}
