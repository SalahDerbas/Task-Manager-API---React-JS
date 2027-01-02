import { useChangeStatus } from '../api/taskQueries'
import type { Task, TaskStatus } from '../types'

// Used in the list and on the task page.
export function StatusSelect({ task, label }: { task: Task; label: string }) {
  const { status, changeStatus } = useChangeStatus(task)

  return (
    <select
      aria-label={label}
      data-status={status}
      value={status}
      onChange={(event) => changeStatus(event.target.value as TaskStatus)}
    >
      <option value="todo">To do</option>
      <option value="in_progress">In progress</option>
      <option value="done">Done</option>
    </select>
  )
}
