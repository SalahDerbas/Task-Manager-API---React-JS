import { API_URL, ApiError, toApiError } from './apiError'
import { getDevToken, resetDevToken } from './devSession'

type ApiBody<T, M> = { success: true; data: T; meta: M }

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'
  body?: unknown
  signal?: AbortSignal
}

async function send(path: string, { method = 'GET', body, signal }: RequestOptions) {
  const headers = new Headers({ Authorization: `Bearer ${await getDevToken()}` })
  if (body !== undefined) headers.set('Content-Type', 'application/json')

  try {
    return await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    })
  } catch (error) {
    if (signal?.aborted) throw error // TanStack Query cancelled it on purpose
    throw new ApiError(0, `Cannot reach the API at ${API_URL}. Is it running?`)
  }
}

// The only place that calls fetch for the app (≈ a configured Http::baseUrl()->withToken()).
// Resolves with the { data, meta } part of the API response.
export async function api<T, M = undefined>(path: string, options: RequestOptions = {}) {
  let response = await send(path, options)

  if (response.status === 401) {
    resetDevToken() // access tokens live 15 minutes: get a new one and try once more
    response = await send(path, options)
  }

  // fetch only rejects when the network fails. A 404 or 422 is a normal response.
  if (!response.ok) throw await toApiError(response)
  if (response.status === 204) return { data: undefined, meta: undefined } as ApiBody<T, M>

  return (await response.json()) as ApiBody<T, M>
}
