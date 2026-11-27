<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { getTask, updateTask, type TaskInput } from '../api/tasks'
import ErrorState from '../components/ErrorState.vue'
import LoadingState from '../components/LoadingState.vue'
import TaskForm from '../components/TaskForm.vue'
import { useFetch } from '../composables/useFetch'

// Reuses the form of NewTaskPage, pre-filled with the loaded task
const route = useRoute()
const router = useRouter()
const { data: task, error, loading, reload } = useFetch(() => getTask(route.params.id as string))

async function save(input: TaskInput) {
  await updateTask(route.params.id as string, input)
  await router.push(`/tasks/${route.params.id}`)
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
    <h1>Edit task</h1>
    <div class="card">
      <TaskForm :task="task" submit-label="Save changes" :cancel-to="`/tasks/${task.id}`" :save="save" />
    </div>
  </div>
</template>
