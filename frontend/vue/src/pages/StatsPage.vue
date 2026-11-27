<script setup lang="ts">
import { getTasks, type Task } from '../api/tasks'
import ErrorState from '../components/ErrorState.vue'
import LoadingState from '../components/LoadingState.vue'
import { useFetch } from '../composables/useFetch'
import { priorityOptions, statusOptions } from '../lib/labels'

// Simulated loading delay (about 1 second) so the loading indicator is visible
async function loadTasksSlowly(): Promise<Task[]> {
  const [tasks] = await Promise.all([getTasks(), new Promise((resolve) => setTimeout(resolve, 1000))])
  return tasks
}

const { data: tasks, error, loading, reload } = useFetch(loadTasksSlowly)
</script>

<template>
  <div class="page">
    <h1>Statistics</h1>

    <LoadingState v-if="loading" message="Calculating statistics…" />

    <ErrorState v-if="error" :message="error.message" retryable @retry="reload" />

    <template v-if="tasks">
      <section class="stats-section">
        <h2>Total</h2>
        <div class="stats-grid">
          <div class="stat-card">
            <span class="stat-card__value">{{ tasks.length }}</span>
            <span class="stat-card__label">Tasks</span>
          </div>
        </div>
      </section>

      <section class="stats-section">
        <h2>By status</h2>
        <div class="stats-grid">
          <div v-for="option in statusOptions" :key="option.value" class="stat-card">
            <span class="stat-card__value">{{ tasks.filter((task) => task.status === option.value).length }}</span>
            <span class="stat-card__label">{{ option.label }}</span>
          </div>
        </div>
      </section>

      <section class="stats-section">
        <h2>By priority</h2>
        <div class="stats-grid">
          <div v-for="option in priorityOptions" :key="option.value" class="stat-card">
            <span class="stat-card__value">{{ tasks.filter((task) => task.priority === option.value).length }}</span>
            <span class="stat-card__label">{{ option.label }}</span>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>
