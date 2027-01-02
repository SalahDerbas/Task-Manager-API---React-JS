import { type ChangeEvent, useState } from 'react'
import { type FileRules, fileProblem, uploadErrorMessage } from '../lib/files'
import { Field } from './Field'

type FileInputProps = {
  label: string
  rules: FileRules
  isUploading: boolean
  error: Error | null
  onSelect: (file: File) => void
}

// Uploads as soon as a file is chosen. Used for attachments and for the avatar.
export function FileInput({ label, rules, isUploading, error, onSelect }: FileInputProps) {
  const [problem, setProblem] = useState<string>()

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = '' // so choosing the same file again fires a change
    if (!file) return

    const newProblem = fileProblem(file, rules)
    setProblem(newProblem)
    if (!newProblem) onSelect(file)
  }

  const message = problem ?? (error ? uploadErrorMessage(error) : undefined)

  return (
    <Field label={isUploading ? 'Uploading…' : label} error={message}>
      {(props) => (
        <input
          type="file"
          accept={rules.types.join(',')}
          disabled={isUploading}
          {...props}
          onChange={handleChange}
        />
      )}
    </Field>
  )
}
