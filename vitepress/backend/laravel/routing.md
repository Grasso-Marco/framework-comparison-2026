# Routing and handlers

## Routes

Routes are declared in `routes/api.php`. Because the file is loaded with `withRouting(api: ...)` in `bootstrap/app.php` (see [Bootstrap and dependency injection](./bootstrap)), Laravel adds the `/api` prefix to every route. So `/tasks` here is `/api/tasks`.

```php [backend/laravel/routes/api.php]
<!--@include: @/../backend/laravel/routes/api.php{6,11}-->
```

Each route maps a method and a path to `[Controller::class, 'method']`. The five routes are written out instead of using `Route::apiResource`, which would also add `PATCH`, but `PUT` replaces the whole task here.

## Controller handlers

The controller is a normal class. A handler returns a value and Laravel turns it into the HTTP response: a resource or a collection becomes JSON with status 200.

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{19,31}-->
```

The id of the URL is received as a string (`{id}` in the route, `string $id` in the method). `findTask` checks it and loads the task (see [Error handling](./errors)).

## Resources

A resource class defines the JSON shape of a model. `TaskResource` maps the snake_case attributes of the model to the camelCase fields of the API (see [Database access (ORM)](./database)).

```php [backend/laravel/app/Http/Resources/TaskResource.php]
<!--@include: @/../backend/laravel/app/Http/Resources/TaskResource.php{12,25}-->
```

## Status codes

Creating a task answers `201`. The resource is turned into a response, and the status is set on it. `store` also sets the creation date on the server, never from the client:

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{33,48}-->
```

Updating replaces all editable fields and returns the task with `200`:

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{50,60}-->
```

Deleting answers `204` without a body. A missing task never reaches the return statement, `findTask` throws a `404`:

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{62,70}-->
```
