# Bootstrap and dependency injection

## Configuring the application

`bootstrap/app.php` creates the application. `Application::configure()` returns a builder, and each `with...` call sets up one part of the app: routing, middleware and exception rendering. The result of the file is the application object that `public/index.php` runs.

```php [backend/laravel/bootstrap/app.php]
<!--@include: @/../backend/laravel/bootstrap/app.php{11,23}-->
```

In this project:

- `withRouting(api: ...)` loads only `routes/api.php`, served under `/api` (see [Routing and handlers](./routing)).
- `withMiddleware` removes two default middleware, `TrimStrings` and `ConvertEmptyStringsToNull`, because the contract only trims the title (see [Request validation](./validation)).
- `withExceptions` renders every exception through one class (see [Error handling](./errors)).

## Service providers

Service providers register and boot the services of the app. The list of providers is a plain array in `bootstrap/providers.php`. This project has only one, `AppServiceProvider`.

```php [backend/laravel/bootstrap/providers.php]
<!--@include: @/../backend/laravel/bootstrap/providers.php{5,7}-->
```

The provider does two things in `boot()`: it turns off the `{ "data": ... }` wrapper of API resources, and it configures the OpenAPI generator (see [CORS and API docs](./cors-and-docs)).

```php [backend/laravel/app/Providers/AppServiceProvider.php]
<!--@include: @/../backend/laravel/app/Providers/AppServiceProvider.php{10,23}-->
```

## Dependency injection

Laravel has a **service container** that builds objects and their dependencies. In this project it injects the form request into the controller methods: a method that type-hints `TaskRequest` receives a ready, already validated instance. The `$id` parameter comes from the route (see [Routing and handlers](./routing)).

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{40,48}-->
```

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{54,60}-->
```

The project does not use route model binding. The id arrives as a string and is looked up by hand, so a malformed id can be answered with `400` (see [Error handling](./errors)).
