import { useState } from 'react'
import { ErrorBoundary } from '../components/ErrorBoundary'

// Open http://localhost:5173/playground/errors and try both buttons.

type CardData = { title: string; dueDate: string }

// The type promises a string, but the "API" sent null for one task.
// TypeScript cannot see it: it checks our code, not the data that arrives.
const cards = JSON.parse(`[
  { "title": "Report", "dueDate": "2027-01-17" },
  { "title": "Meeting", "dueDate": null },
  { "title": "Deploy", "dueDate": "2027-01-19" }
]`) as CardData[]

function Card({ card }: { card: CardData }) {
  return (
    <p>
      {card.title}: {card.dueDate.slice(5)}
    </p>
  )
}

export function BrokenCard() {
  const [mode, setMode] = useState<'none' | 'plain' | 'boundary'>('none')

  return (
    <>
      <title>Broken card · Task Manager</title>
      <h1>Broken card</h1>
      <p>Three cards. The second one has no date, and its component crashes.</p>
      <div className="demo">
        <button type="button" onClick={() => setMode('boundary')}>
          Show with ErrorBoundary
        </button>
        <button type="button" onClick={() => setMode('plain')}>
          Show without it
        </button>
      </div>
      <div className="cards">
        {mode === 'plain' && cards.map((card) => <Card key={card.title} card={card} />)}
        {mode === 'boundary' &&
          cards.map((card) => (
            <ErrorBoundary key={card.title} fallback={<p>Could not show this card.</p>}>
              <Card card={card} />
            </ErrorBoundary>
          ))}
      </div>
    </>
  )
}
