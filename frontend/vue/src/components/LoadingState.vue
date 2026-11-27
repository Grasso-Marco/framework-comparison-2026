<script setup lang="ts">
defineProps<{ message: string }>()
</script>

<template>
  <div class="state" role="status">
    <div class="spinner" aria-hidden="true" />
    <p>{{ message }}</p>
  </div>
</template>
