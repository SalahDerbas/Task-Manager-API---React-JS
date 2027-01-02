import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useToast } from '../../../lib/toast'
import type { TaskFilters } from '../taskFilters'
import type { Task, TaskChanges, TaskStatus } from '../types'
import { taskApi } from './taskApi'

// The key is the name of the data in the cache (≈ the key in Cache::remember).
// Everything that changes the result must be in the key.
const taskKeys = {
  lists: ['tasks', 'list'] as const,
  list: (filters: TaskFilters) => ['tasks', 'list', filters] as const,
  detail: (id: number) => ['tasks', 'detail', id] as const,
  attachments: (id: number) => ['tasks', 'attachments', id] as const,
}

export function useTasks(filters: TaskFilters) {
  return useQuery({
    queryKey: taskKeys.list(filters),
    queryFn: ({ signal }) => taskApi.list(filters, signal),
    // Keep the old page on screen until the new one arrives.
    placeholderData: keepPreviousData,
  })
}

export function useTask(id: number) {
  return useQuery({
    queryKey: taskKeys.detail(id),
    queryFn: ({ signal }) => taskApi.get(id, signal),
  })
}

// After a change, invalidate (≈ Cache::forget): the lists on screen are fetched again.
// Returning the promise keeps the mutation pending until they are fresh.

export function useCreateTask() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: taskApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: taskKeys.lists }),
  })
}

export function useUpdateTask(id: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (changes: TaskChanges) => taskApi.update(id, changes),
    onSuccess: (task) => {
      queryClient.setQueryData(taskKeys.detail(id), task) // the API sent the new version back
      return queryClient.invalidateQueries({ queryKey: taskKeys.lists })
    },
  })
}

// Optimistic: the new status is on screen at once, before the API answers.
// The cache keeps the old one, so a failure needs no rollback: when the mutation is
// no longer pending, `status` is the value from the server again.
export function useChangeStatus(task: Task) {
  const queryClient = useQueryClient()
  const showToast = useToast()

  const mutation = useMutation({
    mutationFn: (status: TaskStatus) => taskApi.update(task.id, { status }),
    // Two quick changes to one task are sent in order, never side by side.
    scope: { id: `task-status-${task.id}` },
    onSuccess: (updated) => {
      queryClient.setQueryData(taskKeys.detail(task.id), updated)
      return queryClient.invalidateQueries({ queryKey: taskKeys.lists })
    },
    // The select jumps back by itself. The user must know why.
    onError: (error) => showToast(`Could not change "${task.title}". ${error.message}`),
  })

  return {
    status: mutation.isPending ? mutation.variables : task.status,
    changeStatus: (status: TaskStatus) => mutation.mutate(status),
  }
}

// Not optimistic: a row that disappears and comes back is worse than a short wait.
export function useDeleteTask(id: number) {
  const queryClient = useQueryClient()
  const showToast = useToast()
  return useMutation({
    mutationFn: () => taskApi.remove(id),
    onSuccess: () => {
      showToast('Task deleted.')
      return queryClient.invalidateQueries({ queryKey: taskKeys.lists })
    },
    onError: (error) => showToast(`Could not delete the task. ${error.message}`),
  })
}

export function useAttachments(taskId: number) {
  return useQuery({
    queryKey: taskKeys.attachments(taskId),
    queryFn: ({ signal }) => taskApi.attachments(taskId, signal),
  })
}

export function useUploadAttachment(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (file: File) => taskApi.upload(taskId, file),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: taskKeys.attachments(taskId) }),
  })
}

export function useDeleteAttachment(taskId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (attachmentId: number) => taskApi.removeAttachment(taskId, attachmentId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: taskKeys.attachments(taskId) }),
  })
}
