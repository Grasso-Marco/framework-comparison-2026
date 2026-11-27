# Request validation

Validation is declared once with [Zod](https://zod.dev) schemas. The same schema validates the request at runtime, gives the TypeScript type of `request.body`, and is turned into the OpenAPI document (see [CORS and API docs](./cors-and-docs)).

## Using Zod in Fastify

Fastify is told to validate requests and serialize responses with the Zod schemas of the routes:

```ts [backend/fastify/src/app.ts]
<!--@include: @/../backend/fastify/src/app.ts{25,27}-->
```

A schema is attached to a route in its `schema` option, with one entry per part of the request or response:

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{46,55}-->
```

## The body schema

The schema of the request body holds all the rules of the API contract: a required and trimmed title, maximum lengths, allowed values for status and priority, and a valid `YYYY-MM-DD` date. Every rule has its own error message, which ends up in the `errors` list of the `422` response.

```ts [backend/fastify/src/tasks/schemas.ts]
<!--@include: @/../backend/fastify/src/tasks/schemas.ts{7,35}-->
```

The TypeScript type of a valid input is derived from the schema, so it cannot get out of sync:

```ts [backend/fastify/src/tasks/schemas.ts]
<!--@include: @/../backend/fastify/src/tasks/schemas.ts{37,37}-->
```

## The id parameter

The id in the URL is validated by its own schema. `z.coerce.number()` turns the path string into a number, anything that is not a number fails validation (the error handler turns that into `400`, see [Error handling](./errors)).

```ts [backend/fastify/src/tasks/schemas.ts]
<!--@include: @/../backend/fastify/src/tasks/schemas.ts{63,65}-->
```

## From input to database values

Valid input is converted to database values by `toRowValues`. It applies the default status and stores blank optional strings as `NULL`:

```ts [backend/fastify/src/tasks/schemas.ts]
<!--@include: @/../backend/fastify/src/tasks/schemas.ts{39,50}-->
```

## Response schemas

Responses have schemas too. They describe the JSON the API returns (camelCase) and are used to serialize and to document the response:

```ts [backend/fastify/src/tasks/schemas.ts]
<!--@include: @/../backend/fastify/src/tasks/schemas.ts{52,61}-->
```
