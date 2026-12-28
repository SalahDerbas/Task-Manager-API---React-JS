import { api } from '../../../lib/api'
import type { Filter, NewTask, PageMeta, Task, TaskChanges } from '../types'

// One function per endpoint. No React in this file.
export const taskApi = {
  list(filter: Filter, signal?: AbortSignal) {
    // 100 is the most the API returns at once. Pagination comes in stage 6.
    const query = new URLSearchParams({ perPage: '100' })
    if (filter !== 'all') query.set('status', filter)
    return api<Task[], PageMeta>(`/tasks?${query}`, { signal })
  },

  async get(id: number, signal?: AbortSignal) {
    return (await api<Task>(`/tasks/${id}`, { signal })).data
  },

  async create(input: NewTask) {
    return (await api<Task>('/tasks', { method: 'POST', body: input })).data
  },

  async update(id: number, changes: TaskChanges) {
    return (await api<Task>(`/tasks/${id}`, { method: 'PATCH', body: changes })).data
  },

  async remove(id: number) {
    await api(`/tasks/${id}`, { method: 'DELETE' })
  },
}
