import { type ReactNode, useId } from 'react'

type FieldProps = {
  label: string
  error?: string
  // The props connect the input to its label and error, also for screen readers.
  children: (inputProps: {
    id: string
    'aria-invalid': boolean
    'aria-describedby': string | undefined
  }) => ReactNode
}

// Label + input + error message (≈ an <x-field> Blade component with @error inside).
export function Field({ label, error, children }: FieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({
        id,
        'aria-invalid': error !== undefined,
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
