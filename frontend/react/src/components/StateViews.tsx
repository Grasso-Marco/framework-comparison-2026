import type { ReactNode } from 'react'

export function LoadingState({ message }: { message: string }) {
  return (
    <div className="state" role="status">
      <div className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  )
}

interface ErrorStateProps {
  message: string
  onRetry?: () => void
  children?: ReactNode
}

export function ErrorState({ message, onRetry, children }: ErrorStateProps) {
  return (
    <div className="state state--error" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn" onClick={onRetry}>
          Retry
        </button>
      )}
      {children}
    </div>
  )
}
