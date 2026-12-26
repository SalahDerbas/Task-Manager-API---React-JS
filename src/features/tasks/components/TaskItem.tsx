import { Link } from 'react-router'
import type { Task, TaskStatus } from '../types'
import { StatusSelect } from './StatusSelect'

type TaskItemProps = {
  task: Task
  onStatusChange: (id: number, status: TaskStatus) => void
  onDelete: (id: number) => void
}

export function TaskItem({ task, onStatusChange, onDelete }: TaskItemProps) {
  return (
    <li className={`task task-${task.status}`}>
      <Link className="task-title" to={`/tasks/${task.id}`}>
        {task.title}
      </Link>
      <span className={`priority priority-${task.priority}`}>{task.priority}</span>
      <StatusSelect
        label={`Status of ${task.title}`}
        value={task.status}
        onChange={(status) => onStatusChange(task.id, status)}
      />
      <button type="button" aria-label={`Delete ${task.title}`} onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  )
}
