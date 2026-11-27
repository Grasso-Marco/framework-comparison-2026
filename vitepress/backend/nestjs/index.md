# NestJS

NestJS is a structured Node.js framework built around **modules**, **controllers** and **providers**, with decorators and constructor-based dependency injection. This project uses NestJS 12 with Express, TypeScript, [class-validator](https://github.com/typestack/class-validator) for validation and [TypeORM](https://typeorm.io) for database access.

All code on these pages is included from the real files in `backend/nestjs`. The line numbers refer to those files.

## Pages

| Page                                                          | Concept                                              |
| ------------------------------------------------------------- | ---------------------------------------------------- |
| [Bootstrap and dependency injection](./bootstrap)             | creating the app, modules, providers, injection      |
| [Routing and handlers](./routing)                             | controllers, route decorators, status codes          |
| [Request validation](./validation)                            | DTO classes, validation pipe, id pipe                |
| [Database access (ORM)](./database)                           | TypeORM entity mapping and repository queries        |
| [Error handling](./errors)                                    | one error body for every failure                     |
| [CORS and API docs](./cors-and-docs)                          | `enableCors`, OpenAPI document, Scalar               |

## Versions

| Package                                 | Version    |
| --------------------------------------- | ---------- |
| Node.js / npm                           | 24 / 12    |
| TypeScript                              | 6.0        |
| NestJS (`core`, `common`, Express)      | 12.6       |
| TypeORM                                 | 1.1        |
| `@nestjs/typeorm`                       | 12.0       |
| `better-sqlite3`                        | 13.2       |
| `class-validator` / `class-transformer` | 0.15 / 0.5 |
| `@nestjs/swagger`                       | 12.1       |
| `@scalar/nestjs-api-reference`          | 1.2        |

## Project structure

```
backend/nestjs/
  src/
    main.ts                    bootstrap: prefix, CORS, validation, error filter, OpenAPI + Scalar
    app.module.ts              root module: TypeORM connection to ../../database/tasks.db
    errors/
      all-exceptions.filter.ts every error -> { message, errors: [...] }
      error.dto.ts             error body classes (only for the OpenAPI document)
    tasks/
      tasks.module.ts          feature module
      tasks.controller.ts      the five /api/tasks endpoints
      tasks.service.ts         business logic, uses the repository
      task.entity.ts           TypeORM mapping onto the existing `tasks` table
      task-input.dto.ts        request body with validation rules
      task-id.pipe.ts          validates the :id parameter
```

## Running

```bash
cd backend/nestjs
npm install
npm run start:dev  # http://localhost:8000, docs at http://localhost:8000/docs
```
