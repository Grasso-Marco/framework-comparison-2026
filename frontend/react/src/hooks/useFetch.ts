import { useEffect, useState } from 'react'
import type { ApiError } from '../api/tasks'

interface FetchState<T> {
  data: T | null
  error: ApiError | null
  loading: boolean
}

// Reactivity: state lives in useState, the effect (re)loads whenever `load` changes
// or `reload()` is called. `load` must be a stable function (module level or useCallback).
export function useFetch<T>(load: () => Promise<T>) {
  const [state, setState] = useState<FetchState<T>>({ data: null, error: null, loading: true })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false
    setState({ data: null, error: null, loading: true })
    load()
      .then((data) => !ignore && setState({ data, error: null, loading: false }))
      .catch((error: ApiError) => !ignore && setState({ data: null, error, loading: false }))
    return () => {
      ignore = true // a newer request or an unmounted page wins
    }
  }, [load, attempt])

  return { ...state, reload: () => setAttempt((n) => n + 1) }
}
