import type { Task } from '../types'

export const initialTasks: Task[] = [
  { id: 1, title: 'Read the React docs: Thinking in React', status: 'done', priority: 'medium' },
  { id: 2, title: 'Build the task list with components', status: 'in_progress', priority: 'high' },
  { id: 3, title: 'Connect the list to the API', status: 'todo', priority: 'low' },
]
