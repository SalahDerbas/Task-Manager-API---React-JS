import { API_URL, ApiError, toApiError } from './apiError'

export type ApiBody<T, M> = { success: true; data: T; meta: M }

export type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  signal?: AbortSignal
}

type HttpOptions = RequestOptions & { token?: string }

// One request, and the only place that calls fetch. It knows nothing about login:
// use http() for the public endpoints, and api() from api.ts for everything else.
export async function sendRequest(
  path: string,
  { method = 'GET', body, signal, token }: HttpOptions = {},
) {
  const isForm = body instanceof FormData
  const headers = new Headers()
  if (token) headers.set('Authorization', `Bearer ${token}`)
  // Never set it for FormData: the browser adds multipart/form-data with the boundary.
  if (body !== undefined && !isForm) headers.set('Content-Type', 'application/json')

  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body === undefined || isForm ? body : JSON.stringify(body),
      signal,
    })
  } catch (error) {
    if (signal?.aborted) throw error // TanStack Query cancelled it on purpose
    throw new ApiError(0, `Cannot reach the API at ${API_URL}. Is it running?`)
  }

  // fetch only rejects when the network fails. A 404 or 422 is a normal response.
  if (!response.ok) throw await toApiError(response)
  return response
}

export async function http<T, M = undefined>(path: string, options: HttpOptions = {}) {
  const response = await sendRequest(path, options)
  if (response.status === 204) return { data: undefined, meta: undefined } as ApiBody<T, M>
  return (await response.json()) as ApiBody<T, M>
}
