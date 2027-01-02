import { type ReactNode, useCallback, useState } from 'react'
import { ToastContext } from '../lib/toast'

type Toast = { id: string; message: string }

// Short messages that outlive the component that sent them
// (≈ session()->flash('status', ...), without a redirect).
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const removeToast = (id: string) => setToasts((list) => list.filter((toast) => toast.id !== id))

  // useCallback: the same function on every render, so the context value never changes.
  const showToast = useCallback((message: string) => {
    const id = crypto.randomUUID()
    setToasts((list) => [...list, { id, message }])
    setTimeout(() => setToasts((list) => list.filter((toast) => toast.id !== id)), 6000)
  }, [])

  return (
    <ToastContext value={showToast}>
      {children}
      {/* Always in the page: screen readers announce what is added to it. */}
      <div className="toasts" role="status">
        {toasts.map((toast) => (
          <p key={toast.id} className="toast">
            {toast.message}
            <button type="button" onClick={() => removeToast(toast.id)}>
              Close
            </button>
          </p>
        ))}
      </div>
    </ToastContext>
  )
}
