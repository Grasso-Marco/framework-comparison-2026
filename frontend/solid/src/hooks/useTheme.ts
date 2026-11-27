import { createEffect, createMemo, createSignal, onSettled } from 'solid-js'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const darkQuery = '(prefers-color-scheme: dark)'

const systemTheme = (): Theme => (window.matchMedia(darkQuery).matches ? 'dark' : 'light')

function storedTheme(): Theme | null {
  const value = localStorage.getItem(STORAGE_KEY)
  return value === 'light' || value === 'dark' ? value : null
}

// The system setting is the default, a manual choice (persisted in localStorage) overrides it
export function useTheme() {
  const [override, setOverride] = createSignal<Theme | null>(storedTheme())
  const [system, setSystem] = createSignal<Theme>(systemTheme())
  const theme = createMemo(() => override() ?? system())

  onSettled(() => {
    const query = window.matchMedia(darkQuery)
    const onChange = () => setSystem(systemTheme())
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  })

  // Reactivity: an effect has two phases. The first one tracks the signals it reads,
  // the second one runs the side effect. The shared SCSS reacts to data-theme on <html>.
  createEffect(theme, (value) => {
    document.documentElement.dataset.theme = value
  })

  function toggle() {
    const next: Theme = theme() === 'dark' ? 'light' : 'dark'
    localStorage.setItem(STORAGE_KEY, next)
    setOverride(next)
  }

  return { theme, toggle }
}