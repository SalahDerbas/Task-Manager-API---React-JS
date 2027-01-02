import { Field } from '../../../components/Field'
import type { TaskFilters } from '../taskFilters'
import { SearchBox } from './SearchBox'

type TaskToolbarProps = {
  filters: TaskFilters
  onChange: (changes: Partial<Omit<TaskFilters, 'page'>>, options?: { replace: boolean }) => void
}

export function TaskToolbar({ filters, onChange }: TaskToolbarProps) {
  return (
    <search className="toolbar">
      {/* replace: one Back press must not go through every searched word. */}
      <SearchBox value={filters.q} onSearch={(q) => onChange({ q }, { replace: true })} />
      <Field label="Status">
        {(props) => (
          <select
            {...props}
            value={filters.status}
            onChange={(event) => onChange({ status: event.target.value as TaskFilters['status'] })}
          >
            <option value="all">All</option>
            <option value="todo">To do</option>
            <option value="in_progress">In progress</option>
            <option value="done">Done</option>
          </select>
        )}
      </Field>
      <Field label="Priority">
        {(props) => (
          <select
            {...props}
            value={filters.priority}
            onChange={(event) =>
              onChange({ priority: event.target.value as TaskFilters['priority'] })
            }
          >
            <option value="all">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        )}
      </Field>
      <Field label="Sort by">
        {(props) => (
          <select
            {...props}
            value={filters.sort}
            onChange={(event) => onChange({ sort: event.target.value as TaskFilters['sort'] })}
          >
            <option value="-createdAt">Newest</option>
            <option value="dueDate">Due date</option>
            <option value="-priority">Priority</option>
            <option value="title">Title</option>
          </select>
        )}
      </Field>
    </search>
  )
}
