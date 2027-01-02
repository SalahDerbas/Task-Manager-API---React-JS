import { ApiError } from './apiError'

// The same limits as the API. The check here saves the user a slow upload that would
// be refused. The API still checks the content of the file, not only its name.
const MB = 1024 * 1024
const images = ['image/jpeg', 'image/png', 'image/webp']

export const avatarRules = { types: images, maxBytes: 2 * MB }
export const attachmentRules = { types: [...images, 'application/pdf'], maxBytes: 5 * MB }

export type FileRules = { types: string[]; maxBytes: number }

// Returns the reason a file cannot be sent, or undefined when it is fine.
export function fileProblem(file: File, { types, maxBytes }: FileRules) {
  if (!types.includes(file.type)) {
    return `Choose one of these types: ${types.map((type) => type.split('/')[1]).join(', ')}.`
  }
  if (file.size > maxBytes) return `The file is larger than ${maxBytes / MB} MB.`
  return undefined
}

// The API explains a refused file in error.details.
export function uploadErrorMessage(error: Error) {
  const details = error instanceof ApiError ? Object.values(error.details) : []
  return details[0] ?? error.message
}

export function formatSize(bytes: number) {
  return bytes < MB ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / MB).toFixed(1)} MB`
}

// A plain <a href> cannot send the Authorization header, so the file is fetched first
// and then saved from memory.
export function saveFile(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  // Free the memory, after the browser had time to start the download.
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
