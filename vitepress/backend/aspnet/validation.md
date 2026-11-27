# Request validation

Validation is declared with **DataAnnotations** attributes on the request model. With `[ApiController]` on the controller, ASP.NET checks the model automatically before the action runs. If a rule fails, the action is not called at all.

## The request model

`TaskInput` is the body of POST and PUT. Each property carries the rules of the API contract: a required and trimmed title, maximum lengths, allowed values for status and priority, and a valid date. Every rule has its own error message, which ends up in the `errors` list of the `422` response.

```csharp [backend/aspnet/Models/TaskInput.cs]
<!--@include: @/../backend/aspnet/Models/TaskInput.cs{30,55}-->
```

The title is trimmed in its `init` accessor with the C# 14 `field` keyword. Because the properties are `init` only, a bound input cannot be changed afterwards.

## Messages

The messages are collected as constants, because they are part of the API contract. `WrongType` provides a message for a property with the wrong JSON type, for example a number instead of a string.

```csharp [backend/aspnet/Models/TaskInput.cs]
<!--@include: @/../backend/aspnet/Models/TaskInput.cs{6,28}-->
```

## A custom attribute

The date rule has no built-in attribute, so the project defines `[DueDate]`. It derives from `ValidationAttribute` and overrides `IsValid`: `null` and blank are allowed, anything else must be a real `YYYY-MM-DD` date.

```csharp [backend/aspnet/Models/TaskInput.cs]
<!--@include: @/../backend/aspnet/Models/TaskInput.cs{57,66}-->
```

## The id parameter

The id in the URL is validated with a `[Range]` attribute on the action parameter. A value that is not a number cannot be bound to the `int` and fails as well. Both cases become `400` (see [Error handling](./errors)).

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{25,32}-->
```

## From failed validation to the error body

When validation fails, `[ApiController]` collects the problems in the `ModelState`. The project replaces the default response with its own factory, so the error body has the same shape as in every other backend:

```csharp [backend/aspnet/Program.cs]
<!--@include: @/../backend/aspnet/Program.cs{20,24}-->
```

The factory is described on the [Error handling](./errors) page.

## From input to the entity

Valid input is copied onto the entity by `Apply`. The default status comes from the property initializer of `TaskInput`, and blank optional strings are stored as `null` (see [Routing and handlers](./routing)).

```csharp [backend/aspnet/Controllers/TasksController.cs]
<!--@include: @/../backend/aspnet/Controllers/TasksController.cs{72,83}-->
```
