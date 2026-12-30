import { useSyncExternalStore } from 'react'
import { ApiError } from './apiError'
import { http } from './http'

// The access token lives in memory only, so a reload loses it.
// The refresh token is in localStorage, so a reload can get a new access token.
// Any script on the page can read localStorage. An httpOnly cookie would be safer,
// but the API has to send it, and today it sends the token as JSON.

const STORAGE_KEY = 'refreshToken'

export type Tokens = { accessToken: string; refreshToken: string }
export type SessionStatus = 'active' | 'guest' | 'expired' | 'loggedOut'

let accessToken: string | undefined
let status: SessionStatus = localStorage.getItem(STORAGE_KEY) ? 'active' : 'guest'
const listeners = new Set<() => void>()

function setStatus(next: SessionStatus) {
  if (status === next) return
  status = next
  for (const listener of listeners) listener()
}

export const getAccessToken = () => accessToken
export const getSessionStatus = () => status

export function subscribeToSession(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

// Components that call this render again when the user logs in or out.
export function useSessionStatus() {
  return useSyncExternalStore(subscribeToSession, getSessionStatus)
}

export function startSession(tokens: Tokens) {
  accessToken = tokens.accessToken
  localStorage.setItem(STORAGE_KEY, tokens.refreshToken)
  setStatus('active')
}

function endSession(reason: 'expired' | 'loggedOut') {
  accessToken = undefined
  localStorage.removeItem(STORAGE_KEY)
  setStatus(reason)
}

// The browser runs one holder of this lock at a time, in all the tabs of the app.
function withSessionLock<T>(work: () => Promise<T>) {
  return navigator.locks.request('session', work)
}

// A refresh token works once. If it is used twice the API assumes it was stolen and
// ends the whole session, so requests that fail together must share one refresh.
export function refreshSession(rejectedToken?: string): Promise<string> {
  return withSessionLock(async () => {
    // Another request refreshed while this one was waiting: use its token.
    if (accessToken && accessToken !== rejectedToken) return accessToken

    // Read it inside the lock: another tab may have replaced it.
    const refreshToken = localStorage.getItem(STORAGE_KEY)
    if (!refreshToken) {
      endSession(status === 'loggedOut' ? 'loggedOut' : 'expired')
      throw new ApiError(401, 'Please log in.')
    }

    try {
      const { data } = await http<Tokens>('/auth/refresh', { method: 'POST', body: { refreshToken } })
      startSession(data)
      return data.accessToken
    } catch (error) {
      // Only a refused token ends the session. A network problem or a 500 does not.
      if (error instanceof ApiError && (error.status === 401 || error.status === 422)) {
        endSession('expired')
      }
      throw error
    }
  })
}

export function logout() {
  return withSessionLock(async () => {
    const refreshToken = localStorage.getItem(STORAGE_KEY)
    endSession('loggedOut')
    if (!refreshToken) return
    // This browser is logged out even if the API cannot be reached.
    await http('/auth/logout', { method: 'POST', body: { refreshToken } }).catch(() => undefined)
  })
}

// Runs when another tab logs in or out.
window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY && event.key !== null) return
  if (localStorage.getItem(STORAGE_KEY)) {
    setStatus('active')
  } else {
    accessToken = undefined
    setStatus('loggedOut')
  }
})
