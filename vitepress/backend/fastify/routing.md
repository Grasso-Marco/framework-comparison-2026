# Routing and handlers

## Route plugins and prefixes

Routes live in a **plugin**: an async function that receives the app and registers routes on it. `app.ts` mounts the plugin with a prefix, so every route inside it starts with `/api/tasks`.

```ts [backend/fastify/src/app.ts]
<!--@include: @/../backend/fastify/src/app.ts{48,48}-->
```

Inside the plugin the list route therefore uses the path `''` (not `'/'`, which would change the URL) and the detail routes use `/:id`:

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{12,44}-->
```

## Handlers

Each route is declared with a method function (`app.get`, `app.post`, `app.put`, `app.delete`), a path, an options object with a `schema`, and a handler.

- A handler returns the response body directly (`return task`, or the rows of the query). Fastify serializes it as JSON with status 200.
- `reply.code(...).send(...)` is used when the status code is not 200.
- Path parameters are available as `request.params`, the JSON body as `request.body`. Both are typed by the route's schema (see [Request validation](./validation)).

## Status codes

Creating a task answers `201`. The creation date is set here on the server, never by the client:

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{9,10}-->
```

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{46,63}-->
```

Updating replaces all editable fields and answers `404` if no row was changed:

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{65,84}-->
```

Deleting answers `204` without a body, or `404`:

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{86,102}-->
```
