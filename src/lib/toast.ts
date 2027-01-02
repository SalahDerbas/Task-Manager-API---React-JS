import { createContext, useContext } from 'react'

export type ShowToast = (message: string) => void

// Only the function is shared, never the list of messages. The function does not change,
// so a new message renders the list of toasts and not every component that can send one.
export const ToastContext = createContext<ShowToast | null>(null)

export function useToast() {
  const showToast = useContext(ToastContext)
  if (!showToast) throw new Error('useToast needs a <ToastProvider> above it.')
  return showToast
}
