import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { Field } from '../../../components/Field'

type SearchBoxProps = {
  value: string
  onSearch: (q: string) => void
}

// Typing changes `text` at once. The URL, and the request, wait for a 300 ms pause.
export function SearchBox({ value, onSearch }: SearchBoxProps) {
  const [text, setText] = useState(value)
  const lastSearch = useRef(value)
  // Calls the newest onSearch, so a filter changed during the pause is not lost.
  const search = useEffectEvent(onSearch)

  useEffect(() => {
    const q = text.trim()
    if (q === lastSearch.current) return

    const timer = setTimeout(() => {
      lastSearch.current = q
      search(q)
    }, 300)
    return () => clearTimeout(timer) // runs on the next key, so only the last one searches
  }, [text])

  // The URL changed without typing here, for example with the Back button.
  useEffect(() => {
    if (value === lastSearch.current) return
    lastSearch.current = value
    setText(value)
  }, [value])

  return (
    <Field label="Search">
      {(props) => (
        <input
          type="search"
          maxLength={100}
          {...props}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      )}
    </Field>
  )
}
