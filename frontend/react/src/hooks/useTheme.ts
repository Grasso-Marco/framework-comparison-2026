import { useEffect, useLayoutEffect, useState } from 'react'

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
  const [override, setOverride] = useState<Theme | null>(storedTheme)
  const [system, setSystem] = useState<Theme>(systemTheme)
  const theme = override ?? system

  useEffect(() => {
    const query = window.matchMedia(darkQuery)
    const onChange = () => setSystem(systemTheme())
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  // The shared SCSS reacts to data-theme on <html>
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    localStorage.setItem(STORAGE_KEY, next)
    setOverride(next)
  }

  return { theme, toggle }
}
