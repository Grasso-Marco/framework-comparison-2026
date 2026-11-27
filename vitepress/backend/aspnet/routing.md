# Routing and handlers

## Controller and attribute routes

Routes are declared with **attributes** on a controller class. `[Route("api/tasks")]` sets the prefix for the whole controller, and `[HttpGet]`, `[HttpPost]`, `[HttpPut]` and `[HttpDelete]` on the methods choose the HTTP method and, optionally, the rest of the path (`"{id}"`). `app.MapControllers()` in `Program.cs` registers all of them (see [Bootstrap and dependency injection](./bootstrap)).

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{10,19}-->
```

`[ApiController]` adds API conventions, in this project mainly the automatic validation of the request (see [Request validation](./validation)).

## Handlers

The methods of the controller are the handlers (called **actions**). A method may return the data directly, which ASP.NET serializes as JSON with status 200, or an `ActionResult` helper such as `NotFound(...)` for other status codes. The parameters are bound from the request: `id` from the path, `TaskInput` from the JSON body.

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{21,32}-->
```

## Status codes

Creating a task answers `201` with `CreatedAtAction`, which also sets the `Location` header to the new task. The creation date is set here on the server, never by the client:

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{34,45}-->
```

Updating replaces all editable fields and answers `404` if the task does not exist:

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{47,58}-->
```

Deleting answers `204` without a body, or `404`:

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{60,70}-->
```

The `[ProducesResponseType]` attributes list the possible status codes of each action. They do not change the behavior, they describe it for the generated API docs (see [CORS and API docs](./cors-and-docs)).

## Copying the input

Create and update share one helper that copies the validated input onto the entity. Blank optional strings become `null`:

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{72,83}-->
```
