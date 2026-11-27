# ASP.NET

ASP.NET Core is Microsoft's web framework for .NET. Requests flow through a **middleware pipeline** and end at an endpoint, here a **controller** whose methods are mapped to URLs with attributes. Services such as the database context are registered in a built-in dependency injection container. This project uses ASP.NET Core 10 with C# and [Entity Framework Core](https://learn.microsoft.com/ef/core/) for database access.

All code on these pages is included from the real files in `backend/aspnet`. The line numbers refer to those files.

## Pages

| Page                                                          | Concept                                              |
| ------------------------------------------------------------- | ---------------------------------------------------- |
| [Bootstrap and dependency injection](./bootstrap)             | `Program.cs`, builder and app, service registration  |
| [Routing and handlers](./routing)                             | controller, attribute routes, action results         |
| [Request validation](./validation)                            | DataAnnotations attributes on the request model      |
| [Database access (ORM)](./database)                           | EF Core mapping and queries                          |
| [Error handling](./errors)                                    | one error body for every failure                     |
| [CORS and API docs](./cors-and-docs)                          | CORS policy, OpenAPI document, Scalar                |

## Versions

| Package                                | Version        |
| -------------------------------------- | -------------- |
| .NET SDK / target framework            | 10.0 / net10.0 |
| C#                                     | 14             |
| ASP.NET Core                           | 10.0           |
| `Microsoft.EntityFrameworkCore.Sqlite` | 10.0.15        |
| `Microsoft.AspNetCore.OpenApi`         | 10.0.15        |
| `Scalar.AspNetCore`                    | 3.3            |

## Project structure

```
backend/aspnet/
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

## Running

```bash
cd backend/aspnet
dotnet run         # http://localhost:8000, docs at http://localhost:8000/docs
```

The port comes from `Properties/launchSettings.json`. `dotnet run` restores the packages itself.
