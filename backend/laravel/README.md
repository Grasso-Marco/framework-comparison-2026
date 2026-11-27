# Backend: Laravel

REST API for the task list, built with Laravel and Eloquent on the shared SQLite file.

## Versions

| Package                        | Version |
| ------------------------------ | ------- |
| PHP / Composer                 | 8.6 / 2.11 (PHP 8.3 or newer is required) |
| `laravel/framework`            | 13.44   |
| `dedoc/scramble` (OpenAPI)     | 0.13    |
| `scalar/laravel` (Scalar UI)   | 0.4     |

PHP needs the extensions `pdo_sqlite`, `mbstring`, `openssl`, `fileinfo`, `curl` and `zip` (for Composer).

## Run

```bash
composer install
php artisan serve   # http://localhost:8000, docs at http://localhost:8000/docs
```

The project was created with `composer create-project laravel/laravel` and then reduced to what the API needs (no web routes, views, migrations, auth, sessions or frontend tooling).

## Structure

```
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

## Concepts

- **Routing**: explicit routes in `routes/api.php`, Laravel adds the `/api` prefix. An `apiResource` would also add PATCH, but PUT replaces the whole task.
- **Dependency injection**: the service container injects `TaskRequest` into the controller methods.
- **Validation**: `TaskRequest` is a form request. It validates before the controller runs, the rules and messages are in the class and a failure becomes `422`. `prepareForValidation` trims the title, defaults the status and turns a blank due date into `null`.
- **Middleware**: Laravel trims strings and turns `""` into `null` by default. The contract only trims the title, so both middleware are removed in `bootstrap/app.php`.
- **Error handling**: `bootstrap/app.php` renders every exception through `Errors::render`, which writes the shared error body (`422` for validation, `400` for broken JSON or a bad id, `404` for unknown tasks and routes, `500` otherwise).
- **ORM mapping**: `Task` is an Eloquent model for the existing table, with no timestamps and no migrations. `TaskResource` maps the snake_case attributes to the camelCase JSON, `JsonResource::withoutWrapping()` removes the `{ "data": ... }` wrapper.
- **OpenAPI**: Scramble generates the document from the routes, the form request and the resource. It is served at `/docs/openapi.json` and rendered by Scalar at `/docs`.

## Notes

- `php artisan serve` prints one line per request itself. Laravel's own log is set to errors only, written to the console (`LOG_CHANNEL=stderr`).
- `.env` is committed on purpose, the root `.gitignore` has an exception for it. There is no `APP_KEY`: the API has no sessions, cookies or encryption.
- The default `web` middleware group (sessions) is not used: the docs routes are configured without middleware in `config/scalar.php` and `config/scramble.php`, and Scramble's default "local environment only" gate is removed there.
- The Scalar page loads its script from a CDN (`cdn.jsdelivr.net`), so `/docs` needs internet access. `/docs/openapi.json` works offline.
- The database path is set in `config/database.php` (`base_path('../../database/tasks.db')`), so it does not depend on the working directory.
- A request with another content type than JSON is not rejected, the body counts as empty and gives `422` with the required fields.
- An id with leading zeros (`007`) is answered with `400`.