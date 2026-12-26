// Same values as the Task Manager API, so stage 3 can swap the data source
// without touching the components.
export type TaskStatus = 'todo' | 'in_progress' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'

export type Task = {
  id: number
  title: string
  status: TaskStatus
  priority: TaskPriority
}

export type NewTask = Pick<Task, 'title' | 'priority'>

export type Filter = TaskStatus | 'all'
