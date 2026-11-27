# Data fetching

React has no built-in way to load data in a component without a library or a framework, so the project has two small pieces: an API client and a `useFetch` hook.

## The API client

All HTTP calls go through one function, `request`, in `api/tasks.ts`. It uses the browser's built-in `fetch`. The base URL comes from an environment variable of Vite and defaults to the local backend.

```ts [frontend/react/src/api/tasks.ts]
<!--@include: @/../frontend/react/src/api/tasks.ts{1,1}-->
```

The types describe the JSON of the API (camelCase). `TaskInput` is what the client sends: a task without `id` and `dateCreated`.

```ts [frontend/react/src/api/tasks.ts]
<!--@include: @/../frontend/react/src/api/tasks.ts{3,18}-->
```

Failures are turned into one error class. It carries the HTTP status and the list of field errors from the API's error body:

```ts [frontend/react/src/api/tasks.ts]
<!--@include: @/../frontend/react/src/api/tasks.ts{20,34}-->
```

`request` handles the three kinds of failure: the server cannot be reached (status `0`), the server answers with an error body, and success. A `204` answer has no body.

```ts [frontend/react/src/api/tasks.ts]
<!--@include: @/../frontend/react/src/api/tasks.ts{36,54}-->
```

One small function per endpoint is exported:

```ts [frontend/react/src/api/tasks.ts]
<!--@include: @/../frontend/react/src/api/tasks.ts{56,66}-->
```

## The `useFetch` hook

`useFetch` loads data when the component mounts and exposes `data`, `error`, `loading` and a `reload` function. The effect runs again when `load` changes (for example a different task id) or when `reload()` is called.

The `ignore` flag in the cleanup function makes sure an old request cannot overwrite the result of a newer one, or update a page that was left.

```ts [frontend/react/src/hooks/useFetch.ts]
<!--@include: @/../frontend/react/src/hooks/useFetch.ts{4,28}-->
```

## Loading, error and retry in the pages

A page calls the hook and renders the matching state. The task list shows the loading indicator, or the error with a retry button that calls `reload`:

```tsx [frontend/react/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskPage.tsx{10,11}-->
```

```tsx [frontend/react/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskPage.tsx{86,88}-->
```

The detail page depends on a route parameter. `useCallback` gives `load` a stable identity per id, so the hook only reloads when the id changes:

```tsx [frontend/react/src/pages/TaskDetailPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskDetailPage.tsx{10,14}-->
```

A missing task (`404`) has nothing to retry, so the retry button is left out:

```tsx [frontend/react/src/pages/TaskDetailPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskDetailPage.tsx{32,41}-->
```

## An artificial delay

The statistics page has to show a loading indicator for about one second. It waits for the request and a timer at the same time with `Promise.all`:

```tsx [frontend/react/src/pages/StatsPage.tsx]
<!--@include: @/../frontend/react/src/pages/StatsPage.tsx{6,10}-->
```

The numbers are calculated from the task list in the page:

```tsx [frontend/react/src/pages/StatsPage.tsx]
<!--@include: @/../frontend/react/src/pages/StatsPage.tsx{22,31}-->
```

## Changing data

Writing is a plain `async` function in an event handler. The delete handler asks for confirmation, calls the API, and navigates back to the list. A failure is shown on the page instead of navigating:

```tsx [frontend/react/src/pages/TaskDetailPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskDetailPage.tsx{16,30}-->
```
