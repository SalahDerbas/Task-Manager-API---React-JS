import { ApiError } from './apiError'
import { http, type RequestOptions } from './http'
import { getAccessToken, refreshSession } from './session'

// A request as the logged-in user (≈ a configured Http::baseUrl()->withToken()).
// Access tokens live 15 minutes. After a 401 it gets a new one and tries once more.
export async function api<T, M = undefined>(path: string, options: RequestOptions = {}) {
  const token = getAccessToken() ?? (await refreshSession())

  try {
    return await http<T, M>(path, { ...options, token })
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error
    return await http<T, M>(path, { ...options, token: await refreshSession(token) })
  }
}
