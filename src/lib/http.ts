import { API_URL, ApiError, toApiError } from './apiError'

export type ApiBody<T, M> = { success: true; data: T; meta: M }

export type RequestOptions = {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'
  body?: unknown
  signal?: AbortSignal
}

// One request, and the only place that calls fetch. It knows nothing about login:
// use it for the public endpoints, and api() from api.ts for everything else.
export async function http<T, M = undefined>(
  path: string,
  { method = 'GET', body, signal, token }: RequestOptions & { token?: string } = {},
) {
  const headers = new Headers()
  if (token) headers.set('Authorization', `Bearer ${token}`)
  if (body !== undefined) headers.set('Content-Type', 'application/json')

  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    })
  } catch (error) {
    if (signal?.aborted) throw error // TanStack Query cancelled it on purpose
    throw new ApiError(0, `Cannot reach the API at ${API_URL}. Is it running?`)
  }

  // fetch only rejects when the network fails. A 404 or 422 is a normal response.
  if (!response.ok) throw await toApiError(response)
  if (response.status === 204) return { data: undefined, meta: undefined } as ApiBody<T, M>

  return (await response.json()) as ApiBody<T, M>
}
