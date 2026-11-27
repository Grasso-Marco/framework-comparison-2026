<script setup lang="ts">
import { useRouter } from 'vue-router'
import { createTask, type TaskInput } from '../api/tasks'
import TaskForm from '../components/TaskForm.vue'

const router = useRouter()

async function save(input: TaskInput) {
  await createTask(input)
  await router.push('/tasks')
}
</script>

<template>
  <div class="page">
    <h1>New task</h1>
    <div class="card">
      <TaskForm submit-label="Create task" cancel-to="/tasks" :save="save" />
    </div>
  </div>
</template>
