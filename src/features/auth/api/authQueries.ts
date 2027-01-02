import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { startSession, useSessionStatus } from '../../../lib/session'
import type { User } from '../types'
import { authApi } from './authApi'

const meKey = ['me'] as const

// The logged-in user (≈ Auth::user()).
export function useMe() {
  const status = useSessionStatus()
  return useQuery({
    queryKey: meKey,
    queryFn: ({ signal }) => authApi.me(signal),
    enabled: status === 'active',
    staleTime: 5 * 60_000,
  })
}

// Login and register answer the same way: the user and the tokens.
function useStartSession<T>(mutationFn: (input: T) => ReturnType<typeof authApi.login>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: ({ user, tokens }) => {
      queryClient.setQueryData<User>(meKey, user)
      startSession(tokens) // RequireGuest sees this and leaves the login page
    },
  })
}

export const useLogin = () => useStartSession(authApi.login)
export const useRegister = () => useStartSession(authApi.register)

export function useUploadAvatar() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: authApi.uploadAvatar,
    onSuccess: (user) => queryClient.setQueryData<User>(meKey, user),
  })
}
