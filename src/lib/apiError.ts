export const API_URL = import.meta.env.VITE_API_URL ?? '/api'

type ApiErrorBody = { error?: { message?: string; details?: Record<string, string> } }

// status 0 means the request never reached the API.
export class ApiError extends Error {
  readonly status: number
  readonly details: Record<string, string>

  constructor(status: number, message: string, details: Record<string, string> = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

// The API sends every error as { success: false, error: { message, details? } }.
export async function toApiError(response: Response) {
  const body = (await response.json().catch(() => ({}))) as ApiErrorBody
  return new ApiError(
    response.status,
    body.error?.message ?? `Request failed (${response.status})`,
    body.error?.details,
  )
}
