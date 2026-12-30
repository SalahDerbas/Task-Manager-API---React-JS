import { useQuery } from '@tanstack/react-query'
import { api } from '../../../lib/api'
import type { User } from '../../auth/types'

type UserWithCount = User & { _count: { tasks: number } }

export function useUsers() {
  return useQuery({
    queryKey: ['users', 'list'],
    queryFn: async ({ signal }) => (await api<UserWithCount[]>('/users', { signal })).data,
  })
}
