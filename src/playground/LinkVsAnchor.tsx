import { useState } from 'react'
import { Link, useLocation } from 'react-router'

// Open http://localhost:5173/playground/links, raise the counter, then try both links.

const pageLoadedAt = new Date().toLocaleTimeString() // runs once per full page load

export function LinkVsAnchor() {
  const [count, setCount] = useState(0)
  const { search } = useLocation()

  return (
    <>
      <title>Link vs a · Task Manager</title>
      <h1>Link vs a</h1>
      <p>
        Page loaded at {pageLoadedAt}. Address: <code>/playground/links{search}</code>
      </p>
      <div className="demo">
        <button type="button" onClick={() => setCount(count + 1)}>
          Count: {count}
        </button>
        <Link to="?from=link">Link: keeps the count</Link>
        <a href="?from=a">a: reloads the page</a>
      </div>
    </>
  )
}
