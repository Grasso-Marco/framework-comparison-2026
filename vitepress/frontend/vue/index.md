# Vue

Vue is a framework for building user interfaces from **single-file components**: one `.vue` file that holds the logic (`<script>`), the markup (`<template>`) and optionally styles. State is reactive, Vue tracks which values a template or function reads and updates them when they change. The Vue frontend looks and behaves like the [React reference implementation](../react/). It is a plain single page application built with Vite, Vue 3.5 (Composition API) and Vue Router 5, with only Vue's built-in state management.

All code on these pages is included from the real files in `frontend/vue`. The line numbers refer to those files.

## Pages

| Page                                              | Concept                                                        |
| ------------------------------------------------- | -------------------------------------------------------------- |
| [Entry point and routing](./routing)              | creating the app, route table, `<RouterView>`, lazy loading    |
| [Components](./components)                        | single-file components, props, emits, slots, `v-if`, `v-for`   |
| [State, reactivity and theme](./state)            | `ref`, `computed`, `watchEffect`, composable for the theme     |
| [Data fetching](./data-fetching)                  | API client, `useFetch` composable, loading, error and retry    |
| [Forms and validation](./forms)                   | `v-model`, validation on submit, API errors                    |

## Versions

| Package                | Version |
| ---------------------- | ------- |
| Node.js / npm          | 24 / 12 |
| Vue                    | 3.5 (Composition API, `<script setup lang="ts">`) |
| Vue Router             | 5.5     |
| Vite                   | 8.4     |
| `@vitejs/plugin-vue`   | 6.0     |
| TypeScript             | 6.0 (`vue-tsc` does not work with TypeScript 7 yet) |
| `vue-tsc`              | 3.3     |
| Sass                   | 1.108   |

## Project structure

```
frontend/vue/
  src/
    main.ts            creates the app, installs the router, imports the shared SCSS
    App.vue            layout: navbar + <RouterView>
    router.ts          route table, redirects, lazy StatsPage
    api/tasks.ts       fetch wrapper, Task types, ApiError
    composables/       useFetch (loading/error/reload), useTheme (light/dark)
    lib/               labels, date formatting, form validation
    components/        TaskForm, Badges, LoadingState, ErrorState
    pages/             TaskPage, TaskDetailPage, NewTaskPage, EditTaskPage, StatsPage
```

## Build tooling

The dev server is Vite with `@vitejs/plugin-vue`, which compiles the `.vue` files. The port is fixed, and `strictPort` makes it fail instead of silently choosing another port. `fs.allow` lets the app import the shared SCSS from `frontend/shared`.

```ts [frontend/vue/vite.config.ts]
<!--@include: @/../frontend/vue/vite.config.ts{1,12}-->
```

## Styling

All frontends use the same SCSS from `frontend/shared/styles`. The components have no styles of their own, they only use the global classes (`.btn`, `.card`, `.task-card`, ...). The entry point imports the shared styles once (see [Entry point and routing](./routing)).

```scss [frontend/shared/styles/main.scss]
<!--@include: @/../frontend/shared/styles/main.scss{1,3}-->
```

Light and dark colors are CSS custom properties. The shared SCSS switches them by the `data-theme` attribute on `<html>`, or by the system setting if no attribute is set (see [State, reactivity and theme](./state)).

```scss [frontend/shared/styles/_base.scss]
<!--@include: @/../frontend/shared/styles/_base.scss{12,27}-->
```

## Running

```bash
cd frontend/vue
npm install
npm run dev     # http://localhost:3002
```

The API URL defaults to `http://localhost:8000/api`. Set `VITE_API_BASE_URL` (copy `.env.example` to `.env.local`) to change it.
