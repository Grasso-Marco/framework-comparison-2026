# Frontend: Vue

Same look and behavior as the React reference implementation.

## Versions

| Package           | Version |
| ----------------- | ------- |
| Node.js / npm     | 24 / 12 |
| Vue               | 3.5 (Composition API, `<script setup lang="ts">`) |
| Vue Router        | 5.5     |
| Vite              | 8.4     |
| `@vitejs/plugin-vue` | 6.0  |
| TypeScript        | 6.0 (`vue-tsc` does not work with TypeScript 7 yet) |
| `vue-tsc`         | 3.3     |
| Sass              | 1.108   |

## Run

```bash
npm install
npm run dev     # http://localhost:3002 (fails if the port is taken)
npm run build
```

`npm install` may print a warning that the install script of `@parcel/watcher` was blocked (npm 12 default). It is an optional part of Sass used only for `sass --watch` and can be ignored.

The API URL defaults to `http://localhost:8000/api`. To change it, copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL`.

## Structure

```
src/
  main.ts            creates the app, installs the router, imports ../../shared/styles/main.scss
  App.vue            layout: navbar + <RouterView>
  router.ts          route table, redirects, lazy StatsPage
  api/tasks.ts       fetch wrapper, Task types, ApiError
  composables/       useFetch (loading/error/reload), useTheme (light/dark)
  lib/               labels, date formatting, form validation
  components/        TaskForm, Badges, LoadingState, ErrorState
  pages/             TaskPage, TaskDetailPage, NewTaskPage, EditTaskPage, StatsPage
```

## Concepts

- **Routing**: `createRouter` with `createWebHistory`. `App.vue` renders the navbar and a `<RouterView>`. `<RouterLink>` sets the `active` class (`exact-active-class`), `useRoute` reads `:id`, `useRouter().push` navigates after saving or deleting. `/` and unknown paths redirect to `/tasks`.
- **Lazy loading**: the `stats` route uses `component: () => import(...)`, so the Stats chunk is downloaded on first visit. The page waits about one second to show the loading indicator.
- **Reactivity / state**: `ref` for filters, form values and theme, `computed` for the filtered list, a `useFetch` composable for loading, error and retry. Props go down (`defineProps`), the form receives its save function as the `save` prop.
- **Forms**: `v-model` on the inputs in `TaskForm`, which is shared by the new and edit pages. Validation runs on submit with the same rules as the backend. `422` field errors from the API are mapped back onto the fields.
- **Theme**: `useTheme` follows `prefers-color-scheme` by default. A manual toggle is stored in `localStorage` (`theme`) and sets `data-theme` on `<html>`, which the shared SCSS reacts to.
- **Styles**: only the shared SCSS from `frontend/shared/styles`. The components have no styles of their own.
