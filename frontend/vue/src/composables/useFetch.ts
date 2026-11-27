import { shallowRef, watchEffect } from 'vue'
import type { ApiError } from '../api/tasks'

// Reactivity: the state lives in refs. The effect runs immediately and again whenever a reactive
// value read inside `load` changes (for example the route param) or `reload()` is called.
export function useFetch<T>(load: () => Promise<T>) {
  const data = shallowRef<T | null>(null)
  const error = shallowRef<ApiError | null>(null)
  const loading = shallowRef(true)
  const attempt = shallowRef(0)

  watchEffect((onCleanup) => {
    void attempt.value // dependency: reload() bumps it
    let ignore = false
    onCleanup(() => {
      ignore = true // a newer request or an unmounted page wins
    })

    data.value = null
    error.value = null
    loading.value = true
    load()
      .then((result) => {
        if (ignore) return
        data.value = result
        loading.value = false
      })
      .catch((e: ApiError) => {
        if (ignore) return
        error.value = e
        loading.value = false
      })
  })

  return { data, error, loading, reload: () => attempt.value++ }
}
