# CORS and API docs

## CORS

The frontends run on other origins (`http://localhost:3001` to `3004`) than the API (`http://localhost:8000`), so the browser only allows the calls if the API sends CORS headers. In Nest, CORS is switched on with `app.enableCors(...)`. Only the four frontend origins are allowed:

```ts [backend/nestjs/src/main.ts]
<!--@include: @/../backend/nestjs/src/main.ts{13,17}-->
```

## API documentation

`@nestjs/swagger` builds the OpenAPI document from the app: `DocumentBuilder` sets the title and version, `SwaggerModule.createDocument` reads the controllers and classes. The built-in Swagger UI is turned off (`ui: false`), the JSON document is served at `/docs/openapi.json`. `@scalar/nestjs-api-reference` renders it as interactive docs at `/docs`.

```ts [backend/nestjs/src/main.ts]
<!--@include: @/../backend/nestjs/src/main.ts{37,41}-->
```

## What appears in the documentation

The `@nestjs/swagger` compiler plugin is enabled in `nest-cli.json`. It reads the DTO and entity classes and the controllers at build time, so request and response shapes need almost no decorators.

```json [backend/nestjs/nest-cli.json]
<!--@include: @/../backend/nestjs/nest-cli.json{5,8}-->
```

The decorators that remain add what the plugin cannot know: tags, a summary per operation and the error responses (see [Error handling](./errors)).

```ts [backend/nestjs/src/tasks/tasks.controller.ts]
<!--@include: @/../backend/nestjs/src/tasks/tasks.controller.ts{19,31}-->
```

The request body of `POST` and `PUT` is described by the validation DTO (see [Request validation](./validation)), the response by the `Task` entity (see [Database access (ORM)](./database)).
