import { QueryClient } from '@tanstack/react-query'
import { ApiError } from './apiError'
import { getSessionStatus, subscribeToSession } from './session'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Trying again can fix a network or server problem, never a 401, 404 or 422.
      retry: (failureCount, error) => {
        const isClientError = error instanceof ApiError && error.status >= 400 && error.status < 500
        return !isClientError && failureCount < 2
      },
    },
  },
})

// The cache belongs to one user. The next one to log in must not see it.
subscribeToSession(() => {
  if (getSessionStatus() !== 'active') queryClient.clear()
})
