# Database access (ORM)

[Drizzle ORM](https://orm.drizzle.team) maps TypeScript objects onto the **existing** `tasks` table. It never creates or migrates the table, the schema lives only in `database/schema.sql`.

## Table mapping

The property names are camelCase (what the API exposes), the string arguments are the snake_case columns of the database. This is the whole mapping layer: no extra converters are needed.

```ts [backend/fastify/src/db/schema.ts]
<!--@include: @/../backend/fastify/src/db/schema.ts{1,18}-->
```

The allowed values of `status` and `priority` are defined once here and reused by the Zod schemas (see [Request validation](./validation)).

## Connection

The connection opens the shared SQLite file relative to the source file. It uses the `libsql` driver, because it ships prebuilt binaries.

```ts [backend/fastify/src/db/client.ts]
<!--@include: @/../backend/fastify/src/db/client.ts{1,10}-->
```

The connection is created once in `app.ts` and shared through a decorator (see [Bootstrap and dependency injection](./bootstrap)).

## Queries

Queries are written with Drizzle's query builder. Because the table object carries the column mapping, rows come back with camelCase keys and can be returned as JSON as they are.

List all tasks, ordered by id:

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{27,27}-->
```

Find one task. A missing row gives `undefined`, which the handler turns into a `404`:

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{40,43}-->
```

Insert and return the new row:

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{56,62}-->
```

Update and delete use `where` with `eq`, and `returning()` to learn whether a row was affected:

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{76,83}-->
```

```ts [backend/fastify/src/tasks/routes.ts]
<!--@include: @/../backend/fastify/src/tasks/routes.ts{96,100}-->
```
