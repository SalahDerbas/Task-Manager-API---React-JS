import { useState } from 'react'

// Open http://localhost:5173/playground/state and keep the browser console open.

function WithVariable() {
  let count = 0
  console.log(`WithVariable called, count = ${count}`)

  function handleClick() {
    // oxlint-disable-next-line react/immutability -- the mistake this demo is about
    count = count + 1
    console.log(`variable is now ${count}, but React was not told`)
  }

  return (
    <button type="button" onClick={handleClick}>
      Variable: {count}
    </button>
  )
}

function WithState() {
  const [count, setCount] = useState(0)
  console.log(`WithState called, count = ${count}`)

  return (
    <button type="button" onClick={() => setCount(count + 1)}>
      State: {count}
    </button>
  )
}

export function VariableVsState() {
  const [renders, setRenders] = useState(1)

  return (
    <>
      <title>Variable vs state · Task Manager</title>
      <h1>Variable vs state</h1>
      <div className="demo">
        <WithVariable />
        <WithState />
        <button type="button" onClick={() => setRenders(renders + 1)}>
          Render the parent again
        </button>
      </div>
    </>
  )
}
