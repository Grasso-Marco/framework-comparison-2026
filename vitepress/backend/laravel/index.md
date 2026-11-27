# Laravel

Laravel is a full-featured PHP framework with a service container, an expressive router, form requests and the Eloquent ORM. This project uses Laravel 13 with [Eloquent](https://laravel.com/docs/eloquent) for database access, [Scramble](https://scramble.dedoc.co) to generate the OpenAPI document and [Scalar](https://scalar.com) for the interactive docs. The project was created with `composer create-project laravel/laravel` and then reduced to what the API needs (no web routes, views, migrations, auth, sessions or frontend tooling).

All code on these pages is included from the real files in `backend/laravel`. The line numbers refer to those files.

## Pages

| Page                                                          | Concept                                              |
| ------------------------------------------------------------- | ---------------------------------------------------- |
| [Bootstrap and dependency injection](./bootstrap)             | `bootstrap/app.php`, service providers, injection    |
| [Routing and handlers](./routing)                             | `routes/api.php`, controllers, resources, status codes |
| [Request validation](./validation)                            | form request with rules and messages                 |
| [Database access (ORM)](./database)                           | Eloquent model and queries                           |
| [Error handling](./errors)                                    | one error body for every failure                     |
| [CORS and API docs](./cors-and-docs)                          | CORS config, OpenAPI document, Scalar                |

## Versions

| Package                        | Version |
| ------------------------------ | ------- |
| PHP / Composer                 | 8.6 / 2.11 (PHP 8.3 or newer is required) |
| `laravel/framework`            | 13.44   |
| `dedoc/scramble` (OpenAPI)     | 0.13    |
| `scalar/laravel` (Scalar UI)   | 0.4     |

## Project structure

```
backend/laravel/
  .env                              environment defaults (committed on purpose, no secrets)
  artisan
  composer.json
  bootstrap/app.php                 routing, middleware and the exception rendering
  routes/api.php                    the five /api/tasks routes
  config/
    database.php                    the shared SQLite file
    cors.php                        CORS (localhost:3001 to 3004)
    scramble.php, scalar.php        OpenAPI document and the Scalar page at /docs
  app/
    Models/Task.php                 Eloquent mapping onto the existing `tasks` table
    Http/Controllers/TaskController.php
    Http/Requests/TaskRequest.php   body validation and normalization (POST and PUT)
    Http/Resources/TaskResource.php JSON shape of a task (camelCase)
    Http/Errors.php                 every error -> { message, errors: [...] }
    Http/ErrorBody.php              describes the error body in the OpenAPI document only
    Providers/AppServiceProvider.php
```

## Running

```bash
cd backend/laravel
composer install
php artisan serve   # http://localhost:8000, docs at http://localhost:8000/docs
```
