# Database access (ORM)

[Entity Framework Core](https://learn.microsoft.com/ef/core/) (EF Core) maps C# classes onto the **existing** `tasks` table. It never creates or migrates the table, the schema lives only in `database/schema.sql`.

## The entity

`TaskItem` is a plain class, one object per row of the table. The property names are PascalCase. ASP.NET serializes JSON as camelCase by default, so the entity can be returned from the controller as it is and the API gets `descriptionShort`, `dateCreated` and so on.

```csharp [backend/aspnet/Models/TaskItem.cs]
<!--@include: @/../backend/aspnet/Models/TaskItem.cs{3,15}-->
```

The dates are plain strings, because the database stores ISO text and the API uses the same format.

## Table mapping

The `DbContext` is the entry point of EF Core. `DbSet<TaskItem>` is the `tasks` collection, and `OnModelCreating` describes the mapping. The table name and the four snake_case column names are set explicitly. This is the whole mapping layer: no extra converters are needed.

```csharp [backend/aspnet/Data/AppDbContext.cs]
<!--@include: @/../backend/aspnet/Data/AppDbContext.cs{6,23}-->
```

## Connection

The context is registered with the SQLite provider in `Program.cs`. The path to the shared file is built from the content root (the project folder). `Mode=ReadWrite` makes SQLite fail instead of creating a missing file, so the database is only ever created by `database/seed.sh`.

```csharp [backend/aspnet/Program.cs]
<!--@include: @/../backend/aspnet/Program.cs{10,13}-->
```

The context is injected into the controller (see [Bootstrap and dependency injection](./bootstrap)).

## Queries

Queries are written with LINQ on the `DbSet`. EF Core translates them to SQL. `AsNoTracking()` skips change tracking for read-only queries.

List all tasks, ordered by id:

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{21,23}-->
```

Find one task by primary key. A missing row gives `null`, which the action turns into a `404`:

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{28,32}-->
```

## Saving changes

EF Core tracks the entities it has loaded. `Add` and `Remove` mark entities, a changed property marks the entity as modified, and `SaveChangesAsync()` writes everything in one go. Insert:

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{37,45}-->
```

Update loads the entity, changes its properties and saves:

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{51,58}-->
```

Delete:

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{63,70}-->
```
