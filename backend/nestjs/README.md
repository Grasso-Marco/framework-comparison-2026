# Backend: NestJS

REST API for the task list, built with NestJS and TypeORM on the shared SQLite file.

## Versions

| Package                          | Version |
| -------------------------------- | ------- |
| Node.js / npm                    | 24 / 12 |
| TypeScript                       | 6.0     |
| NestJS (`core`, `common`, Express) | 12.6  |
| TypeORM                          | 1.1     |
| `@nestjs/typeorm`                | 12.0    |
| `better-sqlite3`                 | 13.2    |
| `class-validator` / `class-transformer` | 0.15 / 0.5 |
| `@nestjs/swagger`                | 12.1    |
| `@scalar/nestjs-api-reference`   | 1.2     |

## Run

```bash
npm install
npm run start:dev  # http://localhost:8000, docs at http://localhost:8000/docs
npm run typecheck  # tsc --noEmit
```

`npm install` prints a warning about blocked install scripts, it can be ignored (see Notes). The project was created with `nest new` (ESM, the default in Nest 12) and then reduced to what the API needs.

## Structure

```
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

## Concepts

- **Modules and routing**: `TasksModule` groups the controller and the service, `AppModule` imports it. `@Controller('tasks')` plus the global prefix `api` (set in `main.ts`) gives `/api/tasks`.
- **Dependency injection**: services are injected through constructors. The `Task` repository comes from `TypeOrmModule.forFeature([Task])` and `@InjectRepository(Task)`.
- **Validation**: `TaskInputDto` carries `class-validator` decorators, the global `ValidationPipe` checks every body. Failed validation becomes `422` through its `exceptionFactory`. `TaskIdPipe` rejects ids that are not plain numbers with `400`.
- **Exception filter**: `AllExceptionsFilter` turns every error (including unknown routes, invalid JSON and unexpected errors) into the shared error body.
- **ORM mapping**: `Task` maps camelCase properties onto the snake_case columns (`descriptionShort` -> `description_short`). It only describes the table, the schema comes from `database/schema.sql` (`synchronize: false`, no migrations).
- **OpenAPI**: the `@nestjs/swagger` compiler plugin (`nest-cli.json`) reads the DTO and entity classes and the controllers, so almost no decorators are needed. The spec is served at `/docs/openapi.json` and rendered by Scalar at `/docs`.

## Notes

- **TypeScript 6, not 7**: the Nest CLI, schematics and `@nestjs/swagger` only support TypeScript 6 so far, the other TypeScript projects use 7.
- **better-sqlite3 13**: TypeORM 1.1 only lists `better-sqlite3` ^12 as peer dependency, and version 12 needs an install script that npm 12 blocks. Version 13 ships prebuilt binaries inside the package, so the `overrides` entry in `package.json` lets TypeORM use it. npm still warns that its `node-gyp rebuild` script was blocked, the prebuilt binary is used anyway.
- `status` is optional in the DTO (default `new` is applied in the service), but an explicit `null` is rejected.
- Nest logs the mapped routes once at startup, it does not log requests.
