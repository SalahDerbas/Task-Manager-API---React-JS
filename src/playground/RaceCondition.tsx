import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

// Open http://localhost:5173/playground/race, click "To do", then "Done" right after it.
// It uses a fake API, so it works without the real one.

type Status = 'todo' | 'done'

const delays = { todo: 2000, done: 300 } // "To do" is the slow answer

async function fakeFetch(status: Status) {
  await new Promise((resolve) => setTimeout(resolve, delays[status]))
  return `${status} tasks`
}

function WithEffect({ status }: { status: Status }) {
  const [result, setResult] = useState('')

  useEffect(() => {
    // Bug on purpose: whichever answer arrives last wins, even if it is the old one.
    fakeFetch(status).then(setResult)
  }, [status])

  return <Result title="useEffect" status={status} result={result || 'loading…'} />
}

function WithQuery({ status }: { status: Status }) {
  const { data } = useQuery({
    queryKey: ['playground', status],
    queryFn: () => fakeFetch(status),
  })

  return <Result title="useQuery" status={status} result={data ?? 'loading…'} />
}

function Result({ title, status, result }: { title: string; status: Status; result: string }) {
  return (
    <section>
      <h2>{title}</h2>
      <p>Selected: {status}</p>
      <p>Showing: {result}</p>
    </section>
  )
}

export function RaceCondition() {
  const [status, setStatus] = useState<Status>('done')

  return (
    <>
      <title>Race condition · Task Manager</title>
      <h1>Race condition</h1>
      <p>Click “To do” (answers in 2 s), then “Done” (answers in 0.3 s) right after it.</p>
      <div className="demo">
        <button type="button" onClick={() => setStatus('todo')}>
          To do
        </button>
        <button type="button" onClick={() => setStatus('done')}>
          Done
        </button>
      </div>
      <div className="compare">
        <WithEffect status={status} />
        <WithQuery status={status} />
      </div>
    </>
  )
}
