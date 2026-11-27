# Error handling

Every error must leave the API in the same shape:

```json
{ "message": "string", "errors": [{ "field": "string", "message": "string" }] }
```

Two global handlers do that: one for unknown routes and one for every error thrown while handling a request. They are registered once in `app.ts` (`registerErrorHandlers(app)`, see [Bootstrap and dependency injection](./bootstrap)).

```ts [backend/fastify/src/errors.ts]
<!--@include: @/../backend/fastify/src/errors.ts{4,32}-->
```

## Which error becomes which status

- A failed validation of the **body** becomes `422` with one entry per invalid field. The field name is taken from the path of the validation issue.
- A failed validation of anything else (the `:id` parameter) becomes `400` with an empty `errors` list.
- Other client errors raised by Fastify itself, such as invalid JSON, keep their status code (`400`).
- Everything else is logged and answered with a generic `500`, without leaking details.

## Task not found

A missing task is not an exception. The route handler answers with the same body shape directly:

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{7,7}-->
```

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{40,43}-->
```

## Describing errors in the API docs

The error body has its own schema. The routes list it for their error status codes, so the shape also appears in the generated documentation:

```ts [backend/fastify/src/tasks/schemas.ts]
<!--@include: @/../backend/fastify/src/tasks/schemas.ts{67,70}-->
```
