# Error handling

Every error must leave the API in the same shape:

```json
{ "message": "string", "errors": [{ "field": "string", "message": "string" }] }
```

In this project that shape is a C# record. The second constructor creates a body with an empty `errors` list:

```csharp [backend/aspnet/Models/ErrorResponse.cs]
<!--@include: @/../backend/aspnet/Models/ErrorResponse.cs{3,9}-->
```

Three places in `Program.cs` produce it: the factory for failed validation, the status code pages for unknown routes, and the exception handler for unexpected errors (see [Bootstrap and dependency injection](./bootstrap) for the pipeline).

## Failed validation: 400 and 422

`InvalidModelStateResponseFactory` is called when `[ApiController]` finds problems in the request (see [Request validation](./validation)). The factory sorts them into the two status codes:

```csharp [backend/aspnet/Program.cs]
<!--@include: @/../backend/aspnet/Program.cs{56,81}-->
```

- A problem with the `id` parameter becomes `400` with an empty `errors` list.
- Invalid JSON, or a missing body, also becomes `400`.
- Everything else becomes `422` with one entry per invalid field. The key of the entry is the C# property name, which is turned into camelCase for the `field`.

The factory is plugged in when the controllers are added. `SuppressMapClientErrors` keeps ASP.NET from replacing other client errors with its own `ProblemDetails` body:

```csharp [backend/aspnet/Program.cs]
<!--@include: @/../backend/aspnet/Program.cs{20,24}-->
```

## Task not found

A missing task is not an exception. The action answers with the same body shape directly:

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{19,19}-->
```

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{28,32}-->
```

## Unknown routes and unexpected errors

Unknown routes and methods are answered by ASP.NET with an empty `404` or `405`. `UseStatusCodePages` fills these empty responses with the error body, and a `405` is reported as `404`. The exception handler turns anything unexpected into a generic `500` without details:

```csharp [backend/aspnet/Program.cs]
<!--@include: @/../backend/aspnet/Program.cs{31,47}-->
```

## Describing errors in the API docs

The controller lists the error body for its error status codes, so the shape also appears in the generated documentation (see [CORS and API docs](./cors-and-docs)):

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{47,58}-->
```
