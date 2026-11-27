# CORS and API docs

## CORS

The frontends run on other origins (`http://localhost:3001` to `3004`) than the API (`http://localhost:8000`), so the browser only allows the calls if the API sends CORS headers. In Fastify CORS is a plugin. Only the four frontend origins are allowed:

```ts [backend/fastify/src/app.ts]
<!--@include: @/../backend/fastify/src/app.ts{16,16}-->
```

```ts [backend/fastify/src/app.ts]
<!--@include: @/../backend/fastify/src/app.ts{30,33}-->
```

## API documentation

`@fastify/swagger` builds the OpenAPI document from the route schemas. The `transform` option (`jsonSchemaTransform`) converts the Zod schemas to JSON Schema. `@scalar/fastify-api-reference` renders the document as interactive docs at `/docs`.

```ts [backend/fastify/src/app.ts]
<!--@include: @/../backend/fastify/src/app.ts{35,43}-->
```

The `tags`, `summary` and `response` schemas of each route are what appear in the documentation:

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{18,28}-->
```

Routes that take input add `params` or `body`, and list their error responses:

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{65,75}-->
```

Descriptions of single fields come from the Zod schema, for example `.describe(...)` and `.meta(...)` on `status` and `dueDate`:

```ts [backend/fastify/src/tasks/schemas.ts]
<!--@include: @/../backend/fastify/src/tasks/schemas.ts{23,34}-->
```
