<script setup lang="ts">
import type { TaskPriority, TaskStatus } from '../api/tasks'

// Renders both badges of a task
defineProps<{ status: TaskStatus; priority: TaskPriority }>()
</script>

<template>
  <span :class="`badge badge--status-${status}`">{{ status }}</span>
  <span :class="`badge badge--priority-${priority}`">{{ priority }}</span>
</template>
