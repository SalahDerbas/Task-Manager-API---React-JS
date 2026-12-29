import { Component, type ErrorInfo, type ReactNode } from 'react'

type ErrorBoundaryProps = {
  fallback: ReactNode
  children: ReactNode
}

// Shows the fallback when something inside it crashes while rendering.
// It is a class because React has no hook for this. It does not catch errors in
// event handlers or in requests: mutations and queries report those themselves.
export class ErrorBoundary extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    // ≈ report($exception). In production this is where an error tracker is called.
    console.error('Caught by ErrorBoundary:', error, info.componentStack)
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}
