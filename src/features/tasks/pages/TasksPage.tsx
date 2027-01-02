import { Link } from 'react-router'
import { ErrorMessage } from '../../../components/ErrorMessage'
import { Pagination } from '../../../components/Pagination'
import { useTasks } from '../api/taskQueries'
import { TaskList } from '../components/TaskList'
import { TaskToolbar } from '../components/TaskToolbar'
import { toSearch, useTaskFilters } from '../taskFilters'

export function TasksPage() {
  const [filters, setFilters] = useTaskFilters()
  const tasks = useTasks(filters)

  return (
    <>
      <title>Tasks · Task Manager</title>
      <div className="header">
        <h1>Tasks</h1>
        {tasks.data && <p>{tasks.data.meta.total} tasks</p>}
      </div>

      <Link className="button" to="/tasks/new">
        New task
      </Link>
      <TaskToolbar filters={filters} onChange={setFilters} />

      {tasks.isPending && <p className="empty">Loading tasks…</p>}
      {tasks.error && <ErrorMessage error={tasks.error} onRetry={() => tasks.refetch()} />}
      {tasks.data && (
        <div aria-busy={tasks.isPlaceholderData}>
          <TaskList tasks={tasks.data.data} />
          <Pagination
            page={filters.page}
            totalPages={tasks.data.meta.totalPages}
            searchFor={(page) => toSearch({ ...filters, page }).toString()}
          />
        </div>
      )}
    </>
  )
}
