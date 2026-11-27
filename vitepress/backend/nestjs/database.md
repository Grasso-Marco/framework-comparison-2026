# Database access (ORM)

[TypeORM](https://typeorm.io) maps a TypeScript class onto the **existing** `tasks` table. It never creates or migrates the table, the schema lives only in `database/schema.sql`.

## Table mapping

The `Task` entity is the mapping. The property names are camelCase (what the API exposes), the `name` option of `@Column` points to the snake_case column of the database. Only the columns whose names differ need it. The same class is returned as JSON, so no extra converters are needed.

```ts [backend/nestjs/src/tasks/task.entity.ts]
<!--@include: @/../backend/nestjs/src/tasks/task.entity.ts{9,38}-->
```

The allowed values of `status` and `priority` are defined once in the same file and reused by the DTO (see [Request validation](./validation)):

```ts [backend/nestjs/src/tasks/task.entity.ts]
<!--@include: @/../backend/nestjs/src/tasks/task.entity.ts{3,7}-->
```

## Connection

The connection is configured in the root module. It opens the shared SQLite file relative to the source file and uses the `better-sqlite3` driver. `fileMustExist` makes it fail instead of creating an empty file, and `synchronize: false` keeps TypeORM away from the schema.

```ts [backend/nestjs/src/app.module.ts]
<!--@include: @/../backend/nestjs/src/app.module.ts{6,23}-->
```

`autoLoadEntities` registers the entities that feature modules list in `forFeature`. The `Task` repository is then injected into the service (see [Bootstrap and dependency injection](./bootstrap)).

## Queries

Queries go through the injected `Repository<Task>`. Rows come back as `Task` objects with camelCase keys and can be returned as JSON as they are.

List all tasks, ordered by id:

```ts [backend/nestjs/src/tasks/tasks.service.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.service.ts{29,31}-->
```

Find one task. A missing row gives `null`, which the service turns into a `NotFoundException` (`404`):

```ts [backend/nestjs/src/tasks/tasks.service.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.service.ts{33,39}-->
```

Create a task and save it. The creation date is set here on the server, never by the client:

```ts [backend/nestjs/src/tasks/tasks.service.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.service.ts{21,22}-->
```

```ts [backend/nestjs/src/tasks/tasks.service.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.service.ts{41,43}-->
```

Update loads the task first (so a missing one gives `404`), copies the new values onto it and saves. Delete loads the task the same way and removes it:

```ts [backend/nestjs/src/tasks/tasks.service.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.service.ts{45,53}-->
```
