// The shape of a task in the API responses.
export type TaskStatus = 'todo' | 'in_progress' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'

export type Task = {
  id: number
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  dueDate: string | null // JSON has no dates: this is an ISO string
  categories: { id: number; name: string; color: string | null }[]
}

export type NewTask = Pick<Task, 'title' | 'priority'> & {
  description?: string
  dueDate?: string
}

// null clears the field, a missing field stays as it is.
export type TaskChanges = Partial<
  Pick<Task, 'title' | 'description' | 'status' | 'priority' | 'dueDate'>
>

export type PageMeta = {
  page: number
  perPage: number
  total: number
  totalPages: number
}

export type Attachment = {
  id: number
  originalName: string
  size: number // bytes
}
