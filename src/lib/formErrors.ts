import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'
import { ApiError } from './apiError'

// Puts the API's 422 messages under the matching fields.
// Anything else (network, 500, an unknown field) becomes one message for the form.
export function showServerErrors<T extends FieldValues>(
  error: unknown,
  fields: Path<T>[],
  setError: UseFormSetError<T>,
) {
  const details = error instanceof ApiError ? error.details : {}
  const known = fields.filter((field) => details[field])

  for (const field of known) {
    setError(field, { type: 'server', message: details[field] })
  }

  if (known.length === 0) {
    const message = error instanceof Error ? error.message : 'Something went wrong.'
    setError('root', { type: 'server', message })
  }
}
