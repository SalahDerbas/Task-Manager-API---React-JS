import { createContext, Profiler, type ReactNode, useCallback, useContext, useRef, useState } from 'react'

// Open http://localhost:5173/playground/context and click "Send" in both boxes.
// 20 rows need a function to send a message. None of them shows the messages.
// It needs `npm run dev`: a production build turns <Profiler> off.

const SharedContext = createContext<{ count: number; send: () => void }>({
  count: 0,
  send: () => {},
})
const SendContext = createContext<() => void>(() => {})

function useMessages() {
  const [count, setCount] = useState(0)
  const send = useCallback(() => setCount((current) => current + 1), [])
  return { count, send }
}

// The value is a new object after every message, so every row that reads it renders again.
function OneContext({ children }: { children: ReactNode }) {
  const { count, send } = useMessages()
  return (
    <SharedContext value={{ count, send }}>
      <p>Messages: {count}</p>
      {children}
    </SharedContext>
  )
}

// The value is only the function. It stays the same, so no row renders again.
function FunctionOnly({ children }: { children: ReactNode }) {
  const { count, send } = useMessages()
  return (
    <SendContext value={send}>
      <p>Messages: {count}</p>
      {children}
    </SendContext>
  )
}

function SharedRow() {
  const { send } = useContext(SharedContext)
  return <SendButton onClick={send} />
}

function FunctionRow() {
  const send = useContext(SendContext)
  return <SendButton onClick={send} />
}

function SendButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick}>
      Send
    </button>
  )
}

type DemoProps = {
  title: string
  Provider: (props: { children: ReactNode }) => ReactNode
  Row: () => ReactNode
}

function Demo({ title, Provider, Row }: DemoProps) {
  const output = useRef<HTMLElement>(null)
  const renders = useRef(0)

  // Written straight to the page: a state update here would cause more renders.
  function show(value: number) {
    renders.current = value
    if (output.current) output.current.textContent = String(value)
  }

  return (
    <section onClickCapture={() => show(0)}>
      <h2>{title}</h2>
      <p>
        Rows rendered by the last click: <strong ref={output}>–</strong>
      </p>
      <Provider>
        <div className="demo">
          {Array.from({ length: 20 }, (_, index) => (
            <Profiler
              key={index}
              id="row"
              onRender={(_id, phase) => {
                if (phase !== 'mount') show(renders.current + 1)
              }}
            >
              <Row />
            </Profiler>
          ))}
        </div>
      </Provider>
    </section>
  )
}

export function ContextRenders() {
  return (
    <>
      <title>Context renders · Task Manager</title>
      <h1>Context renders</h1>
      <p>Every row can send a message, and no row shows one.</p>
      <div className="compare">
        <Demo title="Messages + function in one context" Provider={OneContext} Row={SharedRow} />
        <Demo title="Only the function in the context" Provider={FunctionOnly} Row={FunctionRow} />
      </div>
    </>
  )
}
