import { z } from 'zod'
import type { NewTask, Task, TaskChanges } from './types'

// The same rules as the API (src/modules/tasks/task.schemas.ts there).
// Here they give fast feedback. The API still checks everything: anyone can call it
// without this form.
export const taskFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Write at least 3 characters')
    .max(200, 'Use at most 200 characters'),
  description: z.string().trim().max(2000, 'Use at most 2000 characters'),
  priority: z.enum(['low', 'medium', 'high']),
  dueDate: z.union([z.literal(''), z.iso.date('Pick a valid date')]),
})

// The type comes from the schema, so the two cannot disagree.
export type TaskFormValues = z.infer<typeof taskFormSchema>

export const emptyTask: TaskFormValues = {
  title: '',
  description: '',
  priority: 'medium',
  dueDate: '',
}

// Inputs only hold strings, while the API uses null and ISO dates.
// These functions translate between the two.

export function toFormValues(task: Task): TaskFormValues {
  return {
    title: task.title,
    description: task.description ?? '',
    priority: task.priority,
    dueDate: task.dueDate ? toDateInput(new Date(task.dueDate)) : '',
  }
}

export function toNewTask(values: TaskFormValues): NewTask {
  return {
    title: values.title,
    priority: values.priority,
    // JSON.stringify leaves undefined out, so empty fields are not sent.
    description: values.description || undefined,
    dueDate: values.dueDate ? toIso(values.dueDate) : undefined,
  }
}

// Only the fields the user changed (≈ $model->getDirty()).
export function toChanges(
  values: TaskFormValues,
  dirty: Partial<Record<keyof TaskFormValues, boolean>>,
): TaskChanges {
  const changes: TaskChanges = {}
  if (dirty.title) changes.title = values.title
  if (dirty.priority) changes.priority = values.priority
  if (dirty.description) changes.description = values.description || null
  if (dirty.dueDate) changes.dueDate = values.dueDate ? toIso(values.dueDate) : null
  return changes
}

// "2027-01-17" → the end of that day in the user's time zone.
function toIso(date: string) {
  return new Date(`${date}T23:59:00`).toISOString()
}

function toDateInput(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}
