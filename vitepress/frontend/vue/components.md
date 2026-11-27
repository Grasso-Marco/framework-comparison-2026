# Components

A Vue component is a **single-file component** (`.vue`): a `<script setup lang="ts">` block with the logic and a `<template>` block with the markup. Everything declared in `<script setup>` is available in the template, and imported components can be used as tags without registering them. The task list is built from a few small components that are used by the pages.

## Components with props

The badges are the smallest components. `defineProps` declares the props with a TypeScript type, and the template uses them directly. The class name is built from the prop, so `status="done"` gives `badge badge--status-done`:

```vue [frontend/vue/src/components/Badges.vue]
<!--@include: @/../frontend/vue/src/components/Badges.vue{1,11}-->
```

The types of the values come from the API layer, so a badge cannot be given an invalid status.

## Optional props, emits and slots

`ErrorState` shows an error message. The `retryable` prop is optional (`?`): the retry button only renders if it is set. Clicking the button does not retry by itself, it **emits** a `retry` event that the parent listens to. The default `<slot />` lets the caller add anything below the message, for example a link.

```vue [frontend/vue/src/components/ErrorState.vue]
<!--@include: @/../frontend/vue/src/components/ErrorState.vue{1,14}-->
```

The detail page uses all three: it hides the retry for a `404`, listens to the event with `@retry`, and passes a link as the content of the slot:

```vue [frontend/vue/src/pages/TaskDetailPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskDetailPage.vue{34,40}-->
```

`LoadingState` is a plain component with a single `message` prop:

```vue [frontend/vue/src/components/LoadingState.vue]
<!--@include: @/../frontend/vue/src/components/LoadingState.vue{1,10}-->
```

## Conditional rendering

The `v-if`, `v-else-if` and `v-else` directives render an element only when the condition is true. The task page uses separate `v-if`s for the loading state, the error and the empty state (the list follows below), and the detail page (see above) chains `v-if`, `v-else-if` and `v-else` so that exactly one of three blocks is rendered:

```vue [frontend/vue/src/pages/TaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskPage.vue{64,70}-->
```

## Rendering lists

`v-for` renders an element for every item of an array. Every element needs a stable `:key`, here the task id. The status and priority filters build their options from the same arrays:

```vue [frontend/vue/src/pages/TaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskPage.vue{72,91}-->
```

```vue [frontend/vue/src/pages/TaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskPage.vue{53,60}-->
```

## Composition

Pages are made of components and plain elements. The statistics page repeats the same card with `v-for` for every status and priority:

```vue [frontend/vue/src/pages/StatsPage.vue]
<!--@include: @/../frontend/vue/src/pages/StatsPage.vue{25,55}-->
```

The form is one component, `TaskForm`, shared by the new and the edit page. The page decides what happens on submit by passing a function as the `save` prop. See [Forms and validation](./forms).

```vue [frontend/vue/src/pages/NewTaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/NewTaskPage.vue{1,21}-->
```
