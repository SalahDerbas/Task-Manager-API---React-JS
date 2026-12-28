import { API_URL, ApiError, toApiError } from './apiError'

// TEMPORARY: every /tasks endpoint needs a token, and real login comes in stage 5.
// Until then we log in with the demo account from the API's seed.
// The credentials come from .env.development, so a production build has none.

let token: Promise<string> | undefined

export function getDevToken() {
  // Keep the promise, not the token: requests that start together share one login.
  token ??= login().catch((error: unknown) => {
    token = undefined
    throw error
  })
  return token
}

export function resetDevToken() {
  token = undefined
}

async function login() {
  const email = import.meta.env.VITE_DEMO_EMAIL
  const password = import.meta.env.VITE_DEMO_PASSWORD
  if (!email || !password) throw new ApiError(401, 'Login is not available yet.')

  let response: Response
  try {
    response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
  } catch {
    throw new ApiError(0, `Cannot reach the API at ${API_URL}. Is it running?`)
  }
  if (!response.ok) throw await toApiError(response)

  const body = (await response.json()) as { data: { tokens: { accessToken: string } } }
  return body.data.tokens.accessToken
}
