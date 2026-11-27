# Bootstrap and dependency injection

## Builder and app

Everything starts in `Program.cs`, which uses top-level statements (no `Main` method). `WebApplication.CreateBuilder` creates the **builder**, where services are registered. `builder.Build()` turns it into the **app**, where the middleware pipeline and the endpoints are configured. `app.Run()` starts the server.

```csharp [backend/aspnet/Program.cs]
<!--@include: @/../backend/aspnet/Program.cs{8,8}-->
```

```csharp [backend/aspnet/Program.cs]
<!--@include: @/../backend/aspnet/Program.cs{29,29}-->
```

## Service registration

In this project the services are registered on `builder.Services`: the database context, the CORS policy, the controllers and the OpenAPI generator. `AddControllers` is also where the automatic validation response is customized (see [Request validation](./validation) and [Error handling](./errors)).

```csharp [backend/aspnet/Program.cs]
<!--@include: @/../backend/aspnet/Program.cs{10,27}-->
```

## Middleware pipeline

After `Build()` the app is configured as a pipeline. The order matters: each `Use...` call wraps the following ones. Here the order is exception handler, status code pages, CORS and finally the endpoints (controllers and API docs, see [CORS and API docs](./cors-and-docs)).

```csharp [backend/aspnet/Program.cs]
<!--@include: @/../backend/aspnet/Program.cs{31,54}-->
```

## Dependency injection

The database context is registered once with `AddDbContext<AppDbContext>` (see above). ASP.NET creates an instance per request and passes it to whoever asks for it in a constructor. The controller declares it in its **primary constructor**, so no `new` and no lookup code are needed:

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{10,17}-->
```

The context itself receives its options (the SQLite connection string) the same way, through its constructor (see [Database access](./database)):

```csharp [backend/aspnet/Data/AppDbContext.cs]
<!--@include: @/../backend/aspnet/Data/AppDbContext.cs{6,6}-->
```
