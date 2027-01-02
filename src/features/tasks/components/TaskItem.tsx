import { Link } from 'react-router'
import { useDeleteTask } from '../api/taskQueries'
import type { Task } from '../types'
import { StatusSelect } from './StatusSelect'

export function TaskItem({ task }: { task: Task }) {
  const deleteTask = useDeleteTask(task.id)

  return (
    <li className="task">
      <Link className="task-title" to={`/tasks/${task.id}`}>
        {task.title}
      </Link>
      <span className={`priority priority-${task.priority}`}>{task.priority}</span>
      <StatusSelect task={task} label={`Status of ${task.title}`} />
      <button
        type="button"
        aria-label={`Delete ${task.title}`}
        disabled={deleteTask.isPending}
        onClick={() => deleteTask.mutate()}
      >
        Delete
      </button>
    </li>
  )
}
