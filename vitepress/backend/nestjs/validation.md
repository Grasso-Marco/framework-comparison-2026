# Request validation

Validation is declared with decorators from [class-validator](https://github.com/typestack/class-validator) on a **DTO** class (data transfer object). A global `ValidationPipe` checks every request body against the DTO of the handler parameter.

## The validation pipe

The pipe is registered once for the whole app. `transform: true` turns the plain JSON into an instance of the DTO class, which also runs the `@Transform` decorators. `whitelist: true` removes properties that have no decorator, so `id` and `dateCreated` sent by the client are dropped. `stopAtFirstError` reports one message per property.

```ts [backend/nestjs/src/main.ts]
<!--@include: @/../backend/nestjs/src/main.ts{20,35}-->
```

The `exceptionFactory` builds the `422` response: one `{ field, message }` entry per invalid property (see [Error handling](./errors)).

## The body DTO

`TaskInputDto` holds the rules of the API contract: a required and trimmed title, maximum lengths, allowed values for status and priority, and a valid `YYYY-MM-DD` date. Every rule has its own message, which ends up in the `errors` list of the `422` response. Optional fields use `@IsOptional()`, and `status` and `dueDate` use `@ValidateIf` to decide when their rules apply.

```ts [backend/nestjs/src/tasks/task-input.dto.ts]
<!--@include: @/../backend/nestjs/src/tasks/task-input.dto.ts{15,53}-->
```

The handlers use the DTO as the type of the body parameter, that is how the pipe knows which class to validate against:

```ts [backend/nestjs/src/tasks/tasks.controller.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.controller.ts{33,39}-->
```

## The id parameter

The id in the URL is checked by a **pipe** of its own. A pipe transforms or validates a value before the handler runs. `TaskIdPipe` accepts only plain integers, converts the string to a number, and throws `BadRequestException` otherwise (the filter turns that into `400`, see [Error handling](./errors)).

```ts [backend/nestjs/src/tasks/task-id.pipe.ts]
<!--@include: @/../backend/nestjs/src/tasks/task-id.pipe.ts{4,15}-->
```

## From input to database values

The service converts a valid DTO to column values. It applies the default status and stores blank optional strings as `NULL`:

```ts [backend/nestjs/src/tasks/tasks.service.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.service.ts{7,19}-->
```
