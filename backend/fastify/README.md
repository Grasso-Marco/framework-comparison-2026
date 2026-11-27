# Backend: Fastify

REST API for the task list, built with Fastify and Drizzle ORM on the shared SQLite file.

## Versions

| Package                        | Version |
| ------------------------------ | ------- |
| Node.js / npm                  | 24 / 12 |
| TypeScript                     | 7.0     |
| Fastify                        | 5.12    |
| Drizzle ORM (`libsql` driver)  | 0.45    |
| `@libsql/client`               | 0.18    |
| Zod                            | 4.6     |
| `fastify-type-provider-zod`    | 7.0     |
| `@fastify/cors`                | 11.4    |
| `@fastify/swagger`             | 9.9     |
| `@scalar/fastify-api-reference`| 1.85    |
| tsx (runs the TypeScript)      | 4.23    |

## Run

```bash
npm install
npm run dev        # http://localhost:8000, docs at http://localhost:8000/docs
npm run typecheck  # tsc --noEmit
```

## Structure

```
src/
  server.ts          starts the server on port 8000
  app.ts             builds the app: validation, CORS, OpenAPI + Scalar, DI, routes
  errors.ts          404 and error handler -> { message, errors: [...] }
  db/
    schema.ts        Drizzle table mapping onto the existing `tasks` table
    client.ts        opens ../../database/tasks.db
  tasks/
    schemas.ts       Zod schemas (validation + types + OpenAPI) and row mapping
    routes.ts        the five /api/tasks endpoints
```

## Concepts

- **Routing**: `tasks/routes.ts` is a Fastify plugin that `app.ts` registers with the prefix `/api/tasks`.
- **Validation**: Zod schemas are attached to the routes. One schema gives runtime validation, TypeScript types and the OpenAPI document. A failed body validation becomes `422`, an invalid id `400` (see `errors.ts`).
- **Dependency injection**: Fastify has no container. The database is added with `app.decorate('db', ...)` and plugins read `app.db`.
- **ORM mapping**: Drizzle maps camelCase properties to the snake_case columns (`descriptionShort` -> `description_short`). It only describes the table, the schema comes from `database/schema.sql`.
- **OpenAPI**: `@fastify/swagger` builds the spec from the route schemas, Scalar renders it at `/docs` (raw spec at `/docs/openapi.json`).

## Notes

- **libsql instead of better-sqlite3**: npm 12 blocks dependency install scripts by default and `better-sqlite3` needs a C++ toolchain to build, so a plain `npm install` failed. `@libsql/client` ships prebuilt binaries and works with Drizzle. Stable Drizzle 0.45 has no `node:sqlite` driver.
- `status` is optional in the request schema, the default `new` is applied when mapping to the row. This keeps the input and output JSON schemas identical, which `fastify-type-provider-zod` requires for named components.
