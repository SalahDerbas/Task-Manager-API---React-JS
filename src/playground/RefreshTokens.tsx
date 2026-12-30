import { useState } from 'react'

// Open http://localhost:5173/playground/refresh and click both buttons.
// It uses a fake API with the same rule as the real one: a refresh token works once,
// and using it again ends the session.

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function createFakeApi() {
  let validToken = 'token-1'
  let isRevoked = false
  let refreshCalls = 0

  return {
    async refresh(token: string) {
      refreshCalls += 1
      const id = refreshCalls
      await wait(200 + id * 50)
      if (isRevoked || token !== validToken) {
        isRevoked = true // used twice: it may be stolen
        throw new Error('Session revoked')
      }
      validToken = `token-${id + 1}`
      return validToken
    },
    result: () => ({ refreshCalls, isRevoked }),
  }
}

type Result = { refreshCalls: number; isRevoked: boolean }

// Five requests got a 401 at the same moment, and all of them hold token-1.
async function runDemo(isShared: boolean): Promise<Result> {
  const api = createFakeApi()
  let refreshing: Promise<string> | undefined

  await Promise.allSettled(
    Array.from({ length: 5 }, () => {
      if (!isShared) return api.refresh('token-1')
      // Keep the promise: the first request starts the refresh, the others wait for it.
      refreshing ??= api.refresh('token-1')
      return refreshing
    }),
  )
  return api.result()
}

function Demo({ title, isShared }: { title: string; isShared: boolean }) {
  const [result, setResult] = useState<Result>()
  const [isRunning, setIsRunning] = useState(false)

  async function run() {
    setIsRunning(true)
    setResult(await runDemo(isShared))
    setIsRunning(false)
  }

  return (
    <section>
      <h2>{title}</h2>
      <p>Refresh calls: {result?.refreshCalls ?? '–'}</p>
      <p>Session: {result ? (result.isRevoked ? 'logged out' : 'still active') : '–'}</p>
      <button type="button" disabled={isRunning} onClick={run}>
        Send 5 requests
      </button>
    </section>
  )
}

export function RefreshTokens() {
  return (
    <>
      <title>Refresh tokens · Task Manager</title>
      <h1>Refresh tokens</h1>
      <p>The access token expired, and the page sends five requests at once.</p>
      <div className="compare">
        <Demo title="Each request refreshes" isShared={false} />
        <Demo title="One shared refresh" isShared />
      </div>
    </>
  )
}
