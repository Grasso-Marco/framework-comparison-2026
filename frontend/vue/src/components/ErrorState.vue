<script setup lang="ts">
// The retry button is only shown when `retryable` is set.
// The default slot takes extra content (for example a link).
defineProps<{ message: string; retryable?: boolean }>()
defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="state state--error" role="alert">
    <p>{{ message }}</p>
    <button v-if="retryable" type="button" class="btn" @click="$emit('retry')">Retry</button>
    <slot />
  </div>
</template>
