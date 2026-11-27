# Bootstrap and dependency injection

## Building and starting the app

The app is created in a factory function, `buildApp()`, and started in a separate file. Everything that configures the app (validation, CORS, API docs, routes) is registered in the factory. Keeping the factory separate from `listen()` means the app could be built without opening a port.

```ts [backend/fastify/src/server.ts]
<!--@include: @/../backend/fastify/src/server.ts{1,10}-->
```

```ts [backend/fastify/src/app.ts]
<!--@include: @/../backend/fastify/src/app.ts{18,28}-->
```

`Fastify({ logger: true })` switches on the built-in logger. The per-request log lines are turned off with `LogController`, so only startup messages and errors are logged.

Everything else is added with `app.register(...)`. Each call loads a plugin: the CORS plugin, the Swagger plugin and the Scalar plugin, and finally the task routes (see [Routing and handlers](./routing)).

```ts [backend/fastify/src/app.ts]
<!--@include: @/../backend/fastify/src/app.ts{30,43}-->
```

## Dependency injection

Fastify has no container. Shared objects are attached to the app instance with `decorate`, and every plugin registered on that instance can read them. Here the database is created once and attached as `app.db`.

```ts [backend/fastify/src/app.ts]
<!--@include: @/../backend/fastify/src/app.ts{45,46}-->
```

TypeScript is told about the new property with a module augmentation of the `FastifyInstance` interface:

```ts [backend/fastify/src/app.ts]
<!--@include: @/../backend/fastify/src/app.ts{10,14}-->
```

The route plugin then reads the decorator when it is registered:

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{12,15}-->
```

The `Database` type used in the augmentation comes from the file that creates the connection:

```ts [backend/fastify/src/db/client.ts]
<!--@include: @/../backend/fastify/src/db/client.ts{3,10}-->
```
