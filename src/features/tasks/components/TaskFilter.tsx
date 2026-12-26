import type { Filter } from '../types'

const options: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'todo', label: 'To do' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
]

type TaskFilterProps = {
  value: Filter
  onChange: (filter: Filter) => void
}

export function TaskFilter({ value, onChange }: TaskFilterProps) {
  return (
    <div className="filter" role="group" aria-label="Filter tasks">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
