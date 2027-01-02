import { useSearchParams } from 'react-router'
import { z } from 'zod'

// The filters live in the URL (≈ $request->query()), so a reload, the Back button
// and a shared link all show the same list.
// Anyone can edit a URL: catch() replaces a wrong value with the default.
const filtersSchema = z.object({
  q: z.string().trim().max(100).catch(''),
  status: z.enum(['all', 'todo', 'in_progress', 'done']).catch('all'),
  priority: z.enum(['all', 'low', 'medium', 'high']).catch('all'),
  sort: z.enum(['-createdAt', 'dueDate', '-priority', 'title']).catch('-createdAt'),
  page: z.coerce.number().int().min(1).max(10_000).catch(1),
})

export type TaskFilters = z.infer<typeof filtersSchema>

export const defaultFilters: TaskFilters = filtersSchema.parse({})

// Leaves the defaults out, so the plain list is just /tasks.
export function toSearch(filters: TaskFilters) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    if (value !== defaultFilters[key as keyof TaskFilters]) params.set(key, String(value))
  }
  return params
}

export function useTaskFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = filtersSchema.parse(Object.fromEntries(searchParams))

  function setFilters(changes: Partial<Omit<TaskFilters, 'page'>>, options?: { replace: boolean }) {
    // A new filter has other results, so it starts from page 1.
    setSearchParams(toSearch({ ...filters, ...changes, page: 1 }), options)
  }

  return [filters, setFilters] as const
}
