import { useState } from 'react'
import { Link } from 'react-router'
import { ErrorMessage } from '../../../components/ErrorMessage'
import { useTasks } from '../api/taskQueries'
import { TaskFilter } from '../components/TaskFilter'
import { TaskList } from '../components/TaskList'
import type { Filter } from '../types'

export function TasksPage() {
  const [filter, setFilter] = useState<Filter>('all')
  const tasks = useTasks(filter)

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
      <TaskFilter value={filter} onChange={setFilter} />

      {tasks.isPending && <p className="empty">Loading tasks…</p>}
      {tasks.error && <ErrorMessage error={tasks.error} onRetry={() => tasks.refetch()} />}
      {tasks.data && <TaskList tasks={tasks.data.data} />}
    </>
  )
}
