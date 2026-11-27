# Error handling

Every error must leave the API in the same shape:

```json
{ "message": "string", "errors": [{ "field": "string", "message": "string" }] }
```

One global **exception filter** does that. `@Catch()` without arguments catches every exception, including unknown routes. It is registered once in `main.ts` with `app.useGlobalFilters(...)` (see [Bootstrap and dependency injection](./bootstrap)).

```ts [backend/nestjs/src/main.ts]
<!--@include: @/../backend/nestjs/src/main.ts{18,18}-->
```

```ts [backend/nestjs/src/errors/all-exceptions.filter.ts]
<!--@include: @/../backend/nestjs/src/errors/all-exceptions.filter.ts{5,35}-->
```

## Which error becomes which status

- Nest's own `HttpException`s keep their status. The `message` and `errors` fields are taken from the exception, `errors` is an empty list if there is none.
- A failed body validation is a `422`. The validation pipe throws an `UnprocessableEntityException` that carries the `errors` list (see [Request validation](./validation)).
- An invalid id is a `400`: `TaskIdPipe` throws `BadRequestException`.
- An unknown route is a `404`. Nest's default text `Cannot GET /path` is replaced by `Route not found`.
- Other client errors raised by Express itself, such as invalid JSON, keep their status code (`400`).
- Everything else is logged and answered with a generic `500`, without leaking details.

## Task not found

A missing task is an exception thrown by the service. The filter turns it into the `404` body with an empty `errors` list:

```ts [backend/nestjs/src/tasks/tasks.service.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.service.ts{33,39}-->
```

## Describing errors in the API docs

The error body has classes of its own. They are never used at runtime, they only describe the shape for the generated documentation:

```ts [backend/nestjs/src/errors/error.dto.ts]
<!--@include: @/../backend/nestjs/src/errors/error.dto.ts{1,10}-->
```

The controller lists them for its error status codes with the `@ApiBadRequestResponse`, `@ApiNotFoundResponse` and `@ApiUnprocessableEntityResponse` decorators:

```ts [backend/nestjs/src/tasks/tasks.controller.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.controller.ts{9,11}-->
```
