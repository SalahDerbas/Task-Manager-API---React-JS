import { Link } from 'react-router'
import { ErrorMessage } from '../../../components/ErrorMessage'
import { useDeleteTask, useUpdateTask } from '../api/taskQueries'
import type { Task } from '../types'
import { StatusSelect } from './StatusSelect'

export function TaskItem({ task }: { task: Task }) {
  const updateTask = useUpdateTask(task.id)
  const deleteTask = useDeleteTask(task.id)
  const isSaving = updateTask.isPending || deleteTask.isPending
  const error = updateTask.error ?? deleteTask.error

  return (
    <li className={`task task-${task.status}`}>
      <Link className="task-title" to={`/tasks/${task.id}`}>
        {task.title}
      </Link>
      <span className={`priority priority-${task.priority}`}>{task.priority}</span>
      <StatusSelect
        label={`Status of ${task.title}`}
        value={task.status}
        disabled={isSaving}
        onChange={(status) => updateTask.mutate({ status })}
      />
      <button
        type="button"
        aria-label={`Delete ${task.title}`}
        disabled={isSaving}
        onClick={() => deleteTask.mutate()}
      >
        Delete
      </button>
      {error && <ErrorMessage error={error} />}
    </li>
  )
}
