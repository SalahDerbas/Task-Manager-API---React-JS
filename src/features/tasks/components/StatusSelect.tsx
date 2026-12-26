import type { TaskStatus } from '../types'

type StatusSelectProps = {
  label: string
  value: TaskStatus
  onChange: (status: TaskStatus) => void
}

export function StatusSelect({ label, value, onChange }: StatusSelectProps) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value as TaskStatus)}
    >
      <option value="todo">To do</option>
      <option value="in_progress">In progress</option>
      <option value="done">Done</option>
    </select>
  )
}
