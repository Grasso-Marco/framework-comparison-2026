# Fastify

Fastify is a small, fast Node.js web framework. Its building block is the **plugin**: routes, hooks and decorators are all registered through plugins, and a plugin can be mounted under a URL prefix. This project uses Fastify 5 with TypeScript, [Zod](https://zod.dev) for validation and [Drizzle ORM](https://orm.drizzle.team) for database access.

All code on these pages is included from the real files in `backend/fastify`. The line numbers refer to those files.

## Pages

| Page                                                          | Concept                                              |
| ------------------------------------------------------------- | ---------------------------------------------------- |
| [Bootstrap and dependency injection](./bootstrap)             | building and starting the app, decorators            |
| [Routing and handlers](./routing)                             | route plugins, prefixes, handlers, status codes      |
| [Request validation](./validation)                            | Zod schemas for body and parameters                  |
| [Database access (ORM)](./database)                           | Drizzle table mapping and queries                    |
| [Error handling](./errors)                                    | one error body for every failure                     |
| [CORS and API docs](./cors-and-docs)                          | CORS plugin, OpenAPI document, Scalar                |

## Versions

| Package                         | Version |
| ------------------------------- | ------- |
| Node.js / npm                   | 24 / 12 |
| TypeScript                      | 7.0     |
| Fastify                         | 5.12    |
| Drizzle ORM (`libsql` driver)   | 0.45    |
| Zod                             | 4.6     |
| `fastify-type-provider-zod`     | 7.0     |
| `@fastify/cors`                 | 11.4    |
| `@fastify/swagger`              | 9.9     |
| `@scalar/fastify-api-reference` | 1.85    |

## Project structure

```
backend/fastify/
  src/
    server.ts          starts the server on port 8000
    app.ts             builds the app: validation, CORS, OpenAPI + Scalar, DI, routes
    errors.ts          404 and error handler -> { message, errors: [...] }
    db/
      schema.ts        Drizzle table mapping onto the existing `tasks` table
      client.ts        opens database/tasks.db
    tasks/
      schemas.ts       Zod schemas (validation + types + OpenAPI) and row mapping
      routes.ts        the five /api/tasks endpoints
```

## Running

```bash
cd backend/fastify
npm install
npm run dev        # http://localhost:8000, docs at http://localhost:8000/docs
```
