import type { Task, TaskStatus } from '../types'
import { TaskItem } from './TaskItem'

type TaskListProps = {
  tasks: Task[]
  onStatusChange: (id: number, status: TaskStatus) => void
  onDelete: (id: number) => void
}

export function TaskList({ tasks, onStatusChange, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="empty">No tasks here.</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onStatusChange={onStatusChange} onDelete={onDelete} />
      ))}
    </ul>
  )
}
