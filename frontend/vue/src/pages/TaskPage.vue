<script setup lang="ts">
import { computed, ref } from 'vue'
import { getTasks, type TaskPriority, type TaskStatus } from '../api/tasks'
import Badges from '../components/Badges.vue'
import ErrorState from '../components/ErrorState.vue'
import LoadingState from '../components/LoadingState.vue'
import { useFetch } from '../composables/useFetch'
import { formatDate, formatDueDate } from '../lib/format'
import { priorityOptions, statusOptions } from '../lib/labels'

const { data: tasks, error, loading, reload } = useFetch(getTasks)

// Reactivity: the filters are refs, the filtered list is a computed value derived from them.
// Every keystroke or selection updates the list, no submit button needed.
const search = ref('')
const status = ref<TaskStatus | ''>('')
const priority = ref<TaskPriority | ''>('')

const filtered = computed(() => {
  const term = search.value.trim().toLowerCase()
  return (tasks.value ?? []).filter(
    (task) =>
      (!term || task.title.toLowerCase().includes(term) || (task.descriptionShort ?? '').toLowerCase().includes(term)) &&
      (!status.value || task.status === status.value) &&
      (!priority.value || task.priority === priority.value),
  )
})

const hasFilters = computed(() => search.value !== '' || status.value !== '' || priority.value !== '')

function clearFilters() {
  search.value = ''
  status.value = ''
  priority.value = ''
}
</script>

<template>
  <div class="page">
    <div class="page__header">
      <h1>Tasks</h1>
      <RouterLink to="/tasks/new" class="btn btn--primary">New task</RouterLink>
    </div>

    <div class="filters">
      <input
        v-model="search"
        type="search"
        class="input"
        placeholder="Search title or description…"
        aria-label="Search tasks"
      />
      <select v-model="status" class="input" aria-label="Filter by status">
        <option value="">All statuses</option>
        <option v-for="option in statusOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
      </select>
      <select v-model="priority" class="input" aria-label="Filter by priority">
        <option value="">All priorities</option>
        <option v-for="option in priorityOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
      </select>
      <button type="button" class="btn" @click="clearFilters">Clear filters</button>
    </div>

    <LoadingState v-if="loading" message="Loading tasks…" />

    <ErrorState v-if="error" :message="error.message" retryable @retry="reload" />

    <div v-if="tasks && filtered.length === 0" class="state">
      <p>{{ hasFilters ? 'No tasks match your filters.' : 'No tasks yet. Create your first task!' }}</p>
    </div>

    <template v-if="tasks && filtered.length > 0">
      <p class="muted">Showing {{ filtered.length }} of {{ tasks.length }} tasks</p>
      <ul class="task-list">
        <li v-for="task in filtered" :key="task.id">
          <RouterLink :to="`/tasks/${task.id}`" class="task-card">
            <div class="task-card__header">
              <span class="task-card__title">{{ task.title }}</span>
              <div class="badges">
                <Badges :status="task.status" :priority="task.priority" />
              </div>
            </div>
            <p v-if="task.descriptionShort" class="muted">{{ task.descriptionShort }}</p>
            <div class="task-card__meta">
              <span>{{ task.dueDate ? `Due ${formatDueDate(task.dueDate)}` : 'No due date' }}</span>
              <span>Created {{ formatDate(task.dateCreated) }}</span>
            </div>
          </RouterLink>
        </li>
      </ul>
    </template>
  </div>
</template>
