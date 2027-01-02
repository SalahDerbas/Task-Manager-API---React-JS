import { api, apiFile } from '../../../lib/api'
import type { TaskFilters } from '../taskFilters'
import type { Attachment, NewTask, PageMeta, Task, TaskChanges } from '../types'

// One function per endpoint. No React in this file.
export const taskApi = {
  list({ q, status, priority, sort, page }: TaskFilters, signal?: AbortSignal) {
    const query = new URLSearchParams({ page: String(page), perPage: '10', sort })
    if (q) query.set('q', q)
    if (status !== 'all') query.set('status', status)
    if (priority !== 'all') query.set('priority', priority)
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

  async attachments(taskId: number, signal?: AbortSignal) {
    return (await api<Attachment[]>(`/tasks/${taskId}/attachments`, { signal })).data
  },

  async upload(taskId: number, file: File) {
    const body = new FormData()
    body.set('file', file) // the name the API expects (≈ $request->file('file'))
    return (await api<Attachment>(`/tasks/${taskId}/attachments`, { method: 'POST', body })).data
  },

  download(taskId: number, attachmentId: number) {
    return apiFile(`/tasks/${taskId}/attachments/${attachmentId}/download`)
  },

  async removeAttachment(taskId: number, attachmentId: number) {
    await api(`/tasks/${taskId}/attachments/${attachmentId}`, { method: 'DELETE' })
  },
}
