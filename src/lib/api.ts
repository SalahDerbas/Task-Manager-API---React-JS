import { ApiError } from './apiError'
import { http, type RequestOptions, sendRequest } from './http'
import { getAccessToken, refreshSession } from './session'

// Access tokens live 15 minutes. After a 401 this gets a new one and tries once more.
async function withToken<T>(request: (token: string) => Promise<T>) {
  const token = getAccessToken() ?? (await refreshSession())

  try {
    return await request(token)
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error
    return await request(await refreshSession(token))
  }
}

// A request as the logged-in user (≈ a configured Http::baseUrl()->withToken()).
export function api<T, M = undefined>(path: string, options: RequestOptions = {}) {
  return withToken((token) => http<T, M>(path, { ...options, token }))
}

// The same, for an answer that is a file and not JSON.
export function apiFile(path: string) {
  return withToken(async (token) => (await sendRequest(path, { token })).blob())
}
