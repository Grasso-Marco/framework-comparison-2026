# Backend: ASP.NET

REST API for the task list, built with ASP.NET Core (controllers) and Entity Framework Core on the shared SQLite file.

## Versions

| Package                               | Version |
| ------------------------------------- | ------- |
| .NET SDK / target framework           | 10.0 / net10.0 |
| C#                                    | 14      |
| ASP.NET Core                          | 10.0    |
| `Microsoft.EntityFrameworkCore.Sqlite`| 10.0.15 |
| `Microsoft.AspNetCore.OpenApi`        | 10.0.15 |
| `Scalar.AspNetCore`                   | 3.3     |

## Run

```bash
dotnet run   # http://localhost:8000, docs at http://localhost:8000/docs
```

The port comes from `Properties/launchSettings.json`. `dotnet run` restores the packages itself.

## Structure

```
TasksApi.csproj          target framework and packages
Program.cs               services, middleware pipeline, error handling, OpenAPI + Scalar
appsettings.json         log levels (only startup and errors are logged)
Controllers/
  TasksController.cs     the five /api/tasks endpoints
Data/
  AppDbContext.cs        EF Core mapping onto the existing `tasks` table
Models/
  TaskItem.cs            the entity
  TaskInput.cs           request body with validation attributes and messages
  ErrorResponse.cs       error body { message, errors }
```

## Concepts

- **Routing**: attribute routes on `TasksController` (`[Route("api/tasks")]`, `[HttpGet("{id}")]`, ...), registered with `MapControllers()`.
- **Dependency injection**: `AddDbContext<AppDbContext>` registers the context, the controller receives it through its primary constructor.
- **Middleware pipeline**: `Program.cs` builds it in order: exception handler, status code pages, CORS, endpoints.
- **Validation**: `TaskInput` carries DataAnnotations attributes (`[Required]`, `[MaxLength]`, `[AllowedValues]` and the custom `[DueDate]`). `[ApiController]` validates automatically, `InvalidModelStateResponseFactory` in `Program.cs` turns failures into `422` (invalid fields) or `400` (invalid id, broken JSON).
- **ORM mapping**: `AppDbContext.OnModelCreating` maps the properties onto the snake_case columns (`DescriptionShort` -> `description_short`). It only describes the table, the schema comes from `database/schema.sql` (no `EnsureCreated`, no migrations). `Mode=ReadWrite` makes SQLite fail instead of creating a missing file.
- **JSON**: ASP.NET serializes camelCase by default, so the entity can be returned as it is.
- **OpenAPI**: `AddOpenApi()` generates the document from the controllers, `MapOpenApi("/docs/openapi.json")` serves it and `MapScalarApiReference("/docs")` renders it with Scalar.

## Notes

- The database path is resolved from the content root (the project folder), so `dotnet run` works from `backend/aspnet`.
- Dates are mapped as plain strings, because the database stores ISO text and the API uses the same format.
- A body that is not a JSON object (for example `[]`) answers `400`, the other backends answer `422` for it.
- If a property has the wrong JSON type (for example `"priority": 5`), the body cannot be bound at all. Only that property is reported, other invalid fields appear after it is fixed.
- The default log level is `Warning`, so neither requests nor EF Core's SQL are logged.
