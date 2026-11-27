<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from './composables/useTheme'

const { theme, toggle } = useTheme()
const next = computed(() => (theme.value === 'dark' ? 'light' : 'dark'))
</script>

<template>
  <!-- Routing: <RouterLink> gets the "active" class on an exact match of the current route,
       <RouterView> renders the page of the matched route. -->
  <header class="navbar">
    <nav class="navbar__inner">
      <RouterLink to="/tasks" class="navbar__brand">ToDo</RouterLink>
      <div class="navbar__links">
        <RouterLink to="/tasks" class="navbar__link" exact-active-class="active">Tasks</RouterLink>
        <RouterLink to="/tasks/new" class="navbar__link" exact-active-class="active">New task</RouterLink>
        <RouterLink to="/stats" class="navbar__link" exact-active-class="active">Stats</RouterLink>
      </div>
      <button type="button" class="btn" :aria-label="`Switch to ${next} mode`" @click="toggle">
        {{ theme === 'dark' ? '☀ Light' : '☾ Dark' }}
      </button>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>
