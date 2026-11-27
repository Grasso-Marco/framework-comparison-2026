# Data fetching

In Solid 2, a memo can return a promise and is then read like a plain value. The `Loading` and `Errored` boundaries show a fallback while the value is pending or when it failed. This project needs only an API client and one small component, `AsyncBoundary`, that combines both boundaries.

## The API client

All HTTP calls go through one function, `request`, in `api/tasks.ts`. It uses the browser's built-in `fetch`. The base URL comes from an environment variable of Vite and defaults to the local backend.

```ts [frontend/solid/src/api/tasks.ts]
<!--@include: @/../frontend/solid/src/api/tasks.ts{1,1}-->
```

The types describe the JSON of the API (camelCase). `TaskInput` is what the client sends: a task without `id` and `dateCreated`.

```ts [frontend/solid/src/api/tasks.ts]
<!--@include: @/../frontend/solid/src/api/tasks.ts{3,18}-->
```

Failures are turned into one error class. It carries the HTTP status and the list of field errors from the API's error body:

```ts [frontend/solid/src/api/tasks.ts]
<!--@include: @/../frontend/solid/src/api/tasks.ts{20,34}-->
```

`request` handles the three kinds of failure: the server cannot be reached (status `0`), the server answers with an error body, and success. A `204` answer has no body.

```ts [frontend/solid/src/api/tasks.ts]
<!--@include: @/../frontend/solid/src/api/tasks.ts{36,54}-->
```

One small function per endpoint is exported:

```ts [frontend/solid/src/api/tasks.ts]
<!--@include: @/../frontend/solid/src/api/tasks.ts{56,66}-->
```

## An async memo

A page loads its data with a memo that calls the API function. The memo returns a promise, but `tasks()` is read like a plain value in the rest of the page. There is no `loading` or `error` variable to check, the boundaries handle that.

```tsx [frontend/solid/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/TaskPage.tsx{9,10}-->
```

The detail page depends on a route parameter. The memo reads `params.id`, so the task is loaded again when the id changes:

```tsx [frontend/solid/src/pages/TaskDetailPage.tsx]
<!--@include: @/../frontend/solid/src/pages/TaskDetailPage.tsx{9,12}-->
```

## Loading, error and retry

`AsyncBoundary` puts a `Loading` boundary around an `Errored` boundary:

- `Loading` shows its `fallback` (the loading message) until the async values read inside have loaded.
- `Errored` shows its `fallback` when one of them fails. The fallback gets the error and a `reset` function that retries the failed requests.
- `Loading` sits outside, and its `on` prop follows an `attempt` signal, so a retry brings the loading message back.
- A missing task (`404`) has nothing to retry, so `onRetry` is `undefined` and the button is left out. The optional `errorExtra` content (a link) is shown below the message.

```tsx [frontend/solid/src/components/StateViews.tsx]
<!--@include: @/../frontend/solid/src/components/StateViews.tsx{34,72}-->
```

A page wraps the part that reads async values in the boundary. The edit page does it around its heading and form, and sets the loading message and the link for the error. The task list, the detail page and the statistics page do the same with their own content.

```tsx [frontend/solid/src/pages/EditTaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/EditTaskPage.tsx{18,26}-->
```

The layout has a `Loading` boundary of its own around the pages. A lazy page needs it for its first download (see [Entry point and routing](./routing)):

```tsx [frontend/solid/src/components/Layout.tsx]
<!--@include: @/../frontend/solid/src/components/Layout.tsx{37,40}-->
```

## An artificial delay

The statistics page has to show a loading indicator for about one second. The memo gets an `async` function that waits for the request and a timer at the same time with `Promise.all`:

```tsx [frontend/solid/src/pages/StatsPage.tsx]
<!--@include: @/../frontend/solid/src/pages/StatsPage.tsx{6,10}-->
```

```tsx [frontend/solid/src/pages/StatsPage.tsx]
<!--@include: @/../frontend/solid/src/pages/StatsPage.tsx{21,23}-->
```

The numbers are calculated from the task list in the page:

```tsx [frontend/solid/src/pages/StatsPage.tsx]
<!--@include: @/../frontend/solid/src/pages/StatsPage.tsx{37,46}-->
```

## Changing data

Writing is a plain `async` function in an event handler. The delete handler asks for confirmation, calls the API, and navigates back to the list. A failure is shown on the page instead of navigating:

```tsx [frontend/solid/src/pages/TaskDetailPage.tsx]
<!--@include: @/../frontend/solid/src/pages/TaskDetailPage.tsx{14,28}-->
```
