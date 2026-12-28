import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { Filter, TaskChanges } from '../types'
import { taskApi } from './taskApi'

// The key is the name of the data in the cache (≈ the key in Cache::remember).
// Everything that changes the result must be in the key.
const taskKeys = {
  lists: ['tasks', 'list'] as const,
  list: (filter: Filter) => ['tasks', 'list', filter] as const,
  detail: (id: number) => ['tasks', 'detail', id] as const,
}

export function useTasks(filter: Filter) {
  return useQuery({
    queryKey: taskKeys.list(filter),
    queryFn: ({ signal }) => taskApi.list(filter, signal),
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

export function useDeleteTask(id: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => taskApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: taskKeys.lists }),
  })
}
