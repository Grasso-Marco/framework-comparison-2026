# Bootstrap and dependency injection

## Creating and starting the app

The app is created in `main.ts` with `NestFactory.create(AppModule)`. The root module is the entry point: Nest starts from it and finds everything else through its imports. Everything that configures the app (global prefix, CORS, error filter, validation, API docs) is set on the created `app` before it starts listening on port 8000.

```ts [backend/nestjs/src/main.ts]
<!--@include: @/../backend/nestjs/src/main.ts{9,45}-->
```

The single configuration steps are explained on the other pages: [Request validation](./validation), [Error handling](./errors) and [CORS and API docs](./cors-and-docs).

## Modules

A **module** groups related controllers and providers. `AppModule` is the root module. It imports the TypeORM connection and the feature module `TasksModule`.

```ts [backend/nestjs/src/app.module.ts]
<!--@include: @/../backend/nestjs/src/app.module.ts{9,23}-->
```

`TasksModule` declares the controller and the service of the task feature. `TypeOrmModule.forFeature([Task])` registers the `Task` repository so it can be injected inside this module (see [Database access (ORM)](./database)).

```ts [backend/nestjs/src/tasks/tasks.module.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.module.ts{7,13}-->
```

## Dependency injection

Nest has a built-in container. A class marked with `@Injectable()` and listed in `providers` is created once by Nest. Classes receive their dependencies as constructor parameters, Nest looks them up by type.

The controller gets the service this way:

```ts [backend/nestjs/src/tasks/tasks.controller.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.controller.ts{13,17}-->
```

The service gets the repository of the `Task` entity. A repository is not a class of its own, so `@InjectRepository(Task)` tells Nest which one to inject:

```ts [backend/nestjs/src/tasks/tasks.service.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.service.ts{24,27}-->
```
