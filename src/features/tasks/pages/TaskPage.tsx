import { Link, useNavigate, useParams } from 'react-router'
import { StatusSelect } from '../components/StatusSelect'
import { useTasks } from '../TasksLayout'

export function TaskPage() {
  const { taskId } = useParams()
  const { tasks, changeStatus, deleteTask } = useTasks()
  const navigate = useNavigate()

  // URL params are always strings. There is no route model binding here:
  // we look the task up and handle "not found" ourselves.
  const task = tasks.find((item) => item.id === Number(taskId))

  if (!task) {
    return (
      <>
        <title>Task not found · Task Manager</title>
        <h1>Task not found</h1>
        <p>It may have been deleted, or the link is wrong.</p>
        <Link to="/tasks">Back to tasks</Link>
      </>
    )
  }

  function handleDelete(id: number) {
    // replace: the Back button must not return to a deleted task.
    navigate('/tasks', { replace: true })
    deleteTask(id)
  }

  return (
    <>
      <title>{`${task.title} · Task Manager`}</title>
      <Link to="/tasks">Back to tasks</Link>
      <h1>{task.title}</h1>
      <dl className="details">
        <dt>Priority</dt>
        <dd>{task.priority}</dd>
        <dt>Status</dt>
        <dd>
          <StatusSelect
            label="Status"
            value={task.status}
            onChange={(status) => changeStatus(task.id, status)}
          />
        </dd>
      </dl>
      <button type="button" onClick={() => handleDelete(task.id)}>
        Delete task
      </button>
    </>
  )
}
