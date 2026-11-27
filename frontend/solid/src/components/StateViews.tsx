import type { JSX } from '@solidjs/web'
import { Errored, Loading, Show, createSignal } from 'solid-js'
import type { ApiError } from '../api/tasks'

export function LoadingState(props: { message: string }) {
  return (
    <div class="state" role="status">
      <div class="spinner" aria-hidden="true" />
      <p>{props.message}</p>
    </div>
  )
}

interface ErrorStateProps {
  message: string
  onRetry?: () => void
  children?: JSX.Element
}

export function ErrorState(props: ErrorStateProps) {
  return (
    <div class="state state--error" role="alert">
      <p>{props.message}</p>
      <Show when={props.onRetry}>
        <button type="button" class="btn" onClick={() => props.onRetry?.()}>
          Retry
        </button>
      </Show>
      {props.children}
    </div>
  )
}

interface AsyncBoundaryProps {
  loading: string // message while the data loads
  errorExtra?: JSX.Element // shown below the error message (for example a link)
  children: JSX.Element
}

// Async state: Loading shows its fallback until the async values read inside have loaded,
// Errored shows its fallback when one of them fails (reset() retries the failed requests).
// Loading sits outside, so the retry (attempt) brings the loading message back.
export function AsyncBoundary(props: AsyncBoundaryProps) {
  const [attempt, setAttempt] = createSignal(0)

  return (
    <Loading on={attempt()} fallback={<LoadingState message={props.loading} />}>
      <Errored
        fallback={(error, reset) => {
          const apiError = () => error() as ApiError
          return (
            <ErrorState
              message={apiError().message}
              onRetry={
                apiError().status === 404
                  ? undefined
                  : () => {
                      setAttempt((n) => n + 1)
                      reset()
                    }
              }
            >
              {props.errorExtra}
            </ErrorState>
          )
        }}
      >
        {props.children}
      </Errored>
    </Loading>
  )
}