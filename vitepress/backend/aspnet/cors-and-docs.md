# CORS and API docs

## CORS

The frontends run on other origins (`http://localhost:3001` to `3004`) than the API (`http://localhost:8000`), so the browser only allows the calls if the API sends CORS headers. In ASP.NET a CORS **policy** is registered as a service and then switched on in the pipeline with `UseCors()`. Only the four frontend origins, the four methods of the API and the `Content-Type` header are allowed:

```csharp [backend/aspnet/Program.cs]
<!--@include: @/../backend/aspnet/Program.cs{15,18}-->
```

```csharp [backend/aspnet/Program.cs]
<!--@include: @/../backend/aspnet/Program.cs{49,49}-->
```

`UseCors()` comes before `MapControllers()`, so the policy applies to the endpoints (see [Bootstrap and dependency injection](./bootstrap)).

## API documentation

`AddOpenApi()` registers the generator of the OpenAPI document, which reads the controllers. `MapOpenApi` serves the document as JSON, and `MapScalarApiReference` from `Scalar.AspNetCore` renders it as interactive docs at `/docs`. The Scalar page is told where to find the document with `WithOpenApiRoutePattern`.

```csharp [backend/aspnet/Program.cs]
<!--@include: @/../backend/aspnet/Program.cs{26,27}-->
```

```csharp [backend/aspnet/Program.cs]
<!--@include: @/../backend/aspnet/Program.cs{50,52}-->
```

## What appears in the docs

The attributes on the controller are what appear in the documentation: the routes, the JSON content type and the possible response types and status codes.

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{13,23}-->
```

The request body of POST and PUT is the model class `TaskInput`, which carries the validation attributes (see [Request validation](./validation)):

```csharp [backend/aspnet/Models/TaskInput.cs]
<!--@include: @/../backend/aspnet/Models/TaskInput.cs{32,55}-->
```
