import { computed, onMounted, onUnmounted, shallowRef, watchEffect } from 'vue'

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
  const override = shallowRef<Theme | null>(storedTheme())
  const system = shallowRef<Theme>(systemTheme())
  const theme = computed(() => override.value ?? system.value)

  const query = window.matchMedia(darkQuery)
  const onChange = () => (system.value = systemTheme())
  onMounted(() => query.addEventListener('change', onChange))
  onUnmounted(() => query.removeEventListener('change', onChange))

  // The shared SCSS reacts to data-theme on <html>
  watchEffect(() => {
    document.documentElement.dataset.theme = theme.value
  })

  function toggle() {
    const next: Theme = theme.value === 'dark' ? 'light' : 'dark'
    localStorage.setItem(STORAGE_KEY, next)
    override.value = next
  }

  return { theme, toggle }
}
