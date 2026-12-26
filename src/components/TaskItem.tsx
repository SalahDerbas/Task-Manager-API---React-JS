import type { Task, TaskStatus } from '../types'

type TaskItemProps = {
  task: Task
  onStatusChange: (id: number, status: TaskStatus) => void
  onDelete: (id: number) => void
}

export function TaskItem({ task, onStatusChange, onDelete }: TaskItemProps) {
  return (
    <li className={`task task-${task.status}`}>
      <span className="task-title">{task.title}</span>
      <span className={`priority priority-${task.priority}`}>{task.priority}</span>
      <select
        aria-label={`Status of ${task.title}`}
        value={task.status}
        onChange={(event) => onStatusChange(task.id, event.target.value as TaskStatus)}
      >
        <option value="todo">To do</option>
        <option value="in_progress">In progress</option>
        <option value="done">Done</option>
      </select>
      <button type="button" aria-label={`Delete ${task.title}`} onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  )
}
