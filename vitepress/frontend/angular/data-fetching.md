# Data fetching

Angular has a built-in HTTP client, `HttpClient`, which it hands out by **dependency injection**. The project wraps it in one service, `TaskService`, and uses `rxResource` to turn a request into signals for the pages. RxJS is only used for what `HttpClient` returns (`Observable`).

## The API types

The types describe the JSON of the API (camelCase). `TaskInput` is what the client sends: a task without `id` and `dateCreated`.

```ts [frontend/angular/src/app/api/task.ts]
<!--@include: @/../frontend/angular/src/app/api/task.ts{1,16}-->
```

Failures are turned into one error class. It carries the HTTP status and the list of field errors from the API's error body:

```ts [frontend/angular/src/app/api/task.ts]
<!--@include: @/../frontend/angular/src/app/api/task.ts{18,32}-->
```

## The `TaskService`

`HttpClient` is made available by `provideHttpClient` in the app config (see [Entry point and routing](./routing)). The service gets it with `inject()`. `@Injectable({ providedIn: 'root' })` makes the service a singleton that components get with `inject(TaskService)`. The base URL comes from the environment file (see [Overview](./)).

One small method per endpoint is exposed. Each returns an `Observable`, a request that is only sent when something subscribes.

```ts [frontend/angular/src/app/services/task.service.ts]
<!--@include: @/../frontend/angular/src/app/services/task.service.ts{7,32}-->
```

`handle` handles the failures: the server cannot be reached (status `0`), or the server answers with an error body. In both cases an `ApiError` is thrown.

```ts [frontend/angular/src/app/services/task.service.ts]
<!--@include: @/../frontend/angular/src/app/services/task.service.ts{34,47}-->
```

## `rxResource`

`rxResource` runs a function that returns an `Observable` and exposes the result as signals: `value`, `isLoading`, `error`, and a `reload()` method. The task list starts the request when the component is created. The page then reads the signals in its template:

```ts [frontend/angular/src/app/pages/task-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/task-page.ts{26,34}-->
```

## Loading, error and retry in the pages

The template renders the matching state. The task list shows the loading indicator, or the error with a retry button that calls `reload()` (the first two branches of the `@if` chain):

```html [frontend/angular/src/app/pages/task-page.html]
<!--@include: @/../frontend/angular/src/app/pages/task-page.html{23,26}-->
```

The detail page depends on a route parameter. The `params` function of the resource reads the `id` signal input, so the request is sent again whenever the id changes:

```ts [frontend/angular/src/app/pages/task-detail-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/task-detail-page.ts{24,36}-->
```

A missing task (`404`) has nothing to retry, so the retry button is left out:

```html [frontend/angular/src/app/pages/task-detail-page.html]
<!--@include: @/../frontend/angular/src/app/pages/task-detail-page.html{4,6}-->
```

## An artificial delay

The statistics page has to show a loading indicator for about one second. `forkJoin` waits for the request and a one second `timer` at the same time, and `map` keeps only the tasks:

```ts [frontend/angular/src/app/pages/stats-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/stats-page.ts{21,31}-->
```

The numbers are calculated from the task list in the template. The total is the length of the list, the counts per status and priority use a method of the class (see [Components](./components)):

```html [frontend/angular/src/app/pages/stats-page.html]
<!--@include: @/../frontend/angular/src/app/pages/stats-page.html{8,16}-->
```

## Changing data

Writing is a plain `async` method. `firstValueFrom` turns the `Observable` into a `Promise`, so it can be awaited. The delete handler asks for confirmation, calls the API, and navigates back to the list. A failure is shown on the page instead of navigating:

```ts [frontend/angular/src/app/pages/task-detail-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/task-detail-page.ts{38,53}-->
```
