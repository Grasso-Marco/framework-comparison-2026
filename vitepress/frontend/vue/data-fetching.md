# Data fetching

Vue has no built-in way to load data in a component, so the project has two small pieces: an API client and a `useFetch` composable.

## The API client

All HTTP calls go through one function, `request`, in `api/tasks.ts`. It uses the browser's built-in `fetch`. The base URL comes from an environment variable of Vite and defaults to the local backend.

```ts [frontend/vue/src/api/tasks.ts]
<!--@include: @/../frontend/vue/src/api/tasks.ts{1,1}-->
```

The types describe the JSON of the API (camelCase). `TaskInput` is what the client sends: a task without `id` and `dateCreated`.

```ts [frontend/vue/src/api/tasks.ts]
<!--@include: @/../frontend/vue/src/api/tasks.ts{3,18}-->
```

Failures are turned into one error class. It carries the HTTP status and the list of field errors from the API's error body:

```ts [frontend/vue/src/api/tasks.ts]
<!--@include: @/../frontend/vue/src/api/tasks.ts{20,34}-->
```

`request` handles the three kinds of failure: the server cannot be reached (status `0`), the server answers with an error body, and success. A `204` answer has no body.

```ts [frontend/vue/src/api/tasks.ts]
<!--@include: @/../frontend/vue/src/api/tasks.ts{36,54}-->
```

One small function per endpoint is exported:

```ts [frontend/vue/src/api/tasks.ts]
<!--@include: @/../frontend/vue/src/api/tasks.ts{56,66}-->
```

## The `useFetch` composable

`useFetch` takes a function that returns a promise and exposes `data`, `error`, `loading` and a `reload` function, all as refs (`shallowRef`, because the loaded data does not need deep reactivity). `watchEffect` runs the load immediately. It runs again when a reactive value read inside `load` changes (for example the route param of a different task id) or when `reload()` bumps the `attempt` counter.

The `ignore` flag, set in `onCleanup`, makes sure an old request cannot overwrite the result of a newer one, or update a page that was left.

```ts [frontend/vue/src/composables/useFetch.ts]
<!--@include: @/../frontend/vue/src/composables/useFetch.ts{4,36}-->
```

## Loading, error and retry in the pages

A page calls the composable and renders the matching state. The task list shows the loading indicator, or the error with a retry button that calls `reload`:

```vue [frontend/vue/src/pages/TaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskPage.vue{11,11}-->
```

```vue [frontend/vue/src/pages/TaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskPage.vue{64,66}-->
```

The detail page depends on a route parameter. Because `load` reads `route.params.id` inside the `watchEffect`, the task is reloaded when the id changes, no extra code is needed:

```vue [frontend/vue/src/pages/TaskDetailPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskDetailPage.vue{11,14}-->
```

A missing task (`404`) has nothing to retry, so the retry button is left out:

```vue [frontend/vue/src/pages/TaskDetailPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskDetailPage.vue{34,40}-->
```

## An artificial delay

The statistics page has to show a loading indicator for about one second. It waits for the request and a timer at the same time with `Promise.all`:

```vue [frontend/vue/src/pages/StatsPage.vue]
<!--@include: @/../frontend/vue/src/pages/StatsPage.vue{8,14}-->
```

The numbers are calculated from the task list in the template:

```vue [frontend/vue/src/pages/StatsPage.vue]
<!--@include: @/../frontend/vue/src/pages/StatsPage.vue{36,44}-->
```

## Changing data

Writing is a plain `async` function used as an event handler. The delete handler asks for confirmation, calls the API, and navigates back to the list. A failure is shown on the page instead of navigating:

```vue [frontend/vue/src/pages/TaskDetailPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskDetailPage.vue{16,30}-->
```
