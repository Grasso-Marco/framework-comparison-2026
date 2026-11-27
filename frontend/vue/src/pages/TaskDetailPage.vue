<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { deleteTask, getTask } from '../api/tasks'
import Badges from '../components/Badges.vue'
import ErrorState from '../components/ErrorState.vue'
import LoadingState from '../components/LoadingState.vue'
import { useFetch } from '../composables/useFetch'
import { formatDateTime, formatDueDate } from '../lib/format'

// Routing: read the :id parameter of the URL, the task reloads when it changes
const route = useRoute()
const router = useRouter()
const { data: task, error, loading, reload } = useFetch(() => getTask(route.params.id as string))

const deleting = ref(false)
const deleteError = ref<string | null>(null)

async function handleDelete() {
  if (!window.confirm('Delete this task? This cannot be undone.')) return
  deleting.value = true
  deleteError.value = null
  try {
    await deleteTask(route.params.id as string)
    await router.push('/tasks') // Routing: programmatic navigation
  } catch (e) {
    deleteError.value = (e as Error).message
    deleting.value = false
  }
}
</script>

<template>
  <div v-if="loading" class="page"><LoadingState message="Loading task…" /></div>

  <div v-else-if="error || !task" class="page">
    <ErrorState :message="error?.message ?? 'Task not found'" :retryable="error?.status !== 404" @retry="reload">
      <RouterLink to="/tasks">Back to tasks</RouterLink>
    </ErrorState>
  </div>

  <div v-else class="page">
    <article class="card">
      <div class="detail__header">
        <h1>{{ task.title }}</h1>
        <div class="badges">
          <Badges :status="task.status" :priority="task.priority" />
        </div>
      </div>

      <dl class="detail-list">
        <dt>Short description</dt>
        <dd>{{ task.descriptionShort ?? '—' }}</dd>
        <dt>Long description</dt>
        <dd>{{ task.descriptionLong ?? '—' }}</dd>
        <dt>Due date</dt>
        <dd>{{ task.dueDate ? formatDueDate(task.dueDate) : '—' }}</dd>
        <dt>Created</dt>
        <dd>{{ formatDateTime(task.dateCreated) }}</dd>
      </dl>

      <div v-if="deleteError" class="alert" role="alert">{{ deleteError }}</div>

      <div class="detail__actions">
        <RouterLink :to="`/tasks/${task.id}/edit`" class="btn btn--primary">Edit</RouterLink>
        <button type="button" class="btn btn--danger" :disabled="deleting" @click="handleDelete">
          {{ deleting ? 'Deleting…' : 'Delete' }}
        </button>
        <RouterLink to="/tasks" class="btn">Back to list</RouterLink>
      </div>
    </article>
  </div>
</template>
