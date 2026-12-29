import { ErrorBoundary } from '../../../components/ErrorBoundary'
import type { Task } from '../types'
import { TaskItem } from './TaskItem'

export function TaskList({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return <p className="empty">No tasks here.</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        // One broken task shows a message in its own row. The others keep working.
        <ErrorBoundary key={task.id} fallback={<li className="task">Could not show this task.</li>}>
          <TaskItem task={task} />
        </ErrorBoundary>
      ))}
    </ul>
  )
}
