# Routing and handlers

## Controllers and the global prefix

Routes are declared in a **controller** class. `@Controller('tasks')` sets the base path of the class. The global prefix `api` is set once in `main.ts`, so every route starts with `/api/tasks`.

```ts [backend/nestjs/src/main.ts]
<!--@include: @/../backend/nestjs/src/main.ts{12,12}-->
```

```ts [backend/nestjs/src/tasks/tasks.controller.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.controller.ts{13,17}-->
```

## Handlers

Each method of the controller is a handler. A decorator with the HTTP method (`@Get`, `@Post`, `@Put`, `@Delete`) and an optional path connects it to a route.

- A handler returns the result (or a promise of it). Nest serializes it as JSON.
- `@Param('id', TaskIdPipe)` reads the path parameter and runs it through a pipe, `@Body()` reads the JSON body as a `TaskInputDto` (see [Request validation](./validation)).
- The handlers contain no logic. They call the `TasksService`, which does the work (see [Database access (ORM)](./database)).

```ts [backend/nestjs/src/tasks/tasks.controller.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.controller.ts{19,39}-->
```

## Status codes

The success status is set by the decorators. The handlers of `@Get`, `@Post` and `@Put` have no `@HttpCode`, so they use the status Nest picks by default for the method. Deleting answers `204` with `@HttpCode(204)`, the handler returns nothing:

```ts [backend/nestjs/src/tasks/tasks.controller.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.controller.ts{41,58}-->
```

Error statuses come from exceptions thrown in the pipe and the service, for example `NotFoundException` when a task does not exist (see [Error handling](./errors)).
