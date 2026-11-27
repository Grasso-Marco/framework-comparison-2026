# Backend: Symfony

REST API for the task list, built with Symfony and Doctrine ORM on the shared SQLite file.

## Versions

| Package                          | Version |
| -------------------------------- | ------- |
| PHP / Composer                   | 8.6 / 2.11 (PHP 8.4 or newer is required) |
| Symfony (`framework-bundle`, ...) | 8.1    |
| Doctrine ORM / DBAL              | 3.8 / 4.6 |
| `doctrine/doctrine-bundle`       | 3.4     |
| `nelmio/api-doc-bundle` (OpenAPI + Scalar) | 5.14 |
| `nelmio/cors-bundle`             | 2.6     |

PHP needs the extensions `pdo_sqlite`, `mbstring`, `intl`, `ctype`, `iconv` and `tokenizer`.

## Run

```bash
composer install
php -S localhost:8000 -t public   # http://localhost:8000, docs at http://localhost:8000/docs
```

The project was created with `composer create-project symfony/skeleton` and `composer require` for the packages above, then reduced to what the API needs.

## Structure

```
.env                              APP_ENV and DATABASE_URL (the shared SQLite file)
composer.json
bin/console                       Symfony console
public/index.php                  front controller
config/
  bundles.php                     registered bundles
  services.yaml                   autowiring for src/, logger that only logs errors
  packages/doctrine.yaml          connection and entity mapping
  packages/nelmio_cors.yaml       CORS (localhost:3001 to 3004)
  packages/nelmio_api_doc.yaml    OpenAPI info and the Error schema
  routes/nelmio_api_doc.yaml      /docs (Scalar) and /docs/openapi.json
src/
  Controller/TaskController.php   the five /api/tasks endpoints
  Dto/TaskInput.php               request body with validation constraints
  Entity/Task.php                 Doctrine mapping onto the existing `tasks` table
  EventListener/ApiExceptionListener.php   every error -> { message, errors: [...] }
```

## Concepts

- **Routing**: `#[Route]` attributes on the controller class and methods, discovered automatically (`config/routes.yaml`).
- **Dependency injection**: services in `src/` are autowired (`config/services.yaml`), the controller gets the `EntityManagerInterface` and the listener the logger through their constructors.
- **Validation**: `TaskInput` carries `Assert\...` attributes. `#[MapRequestPayload]` in the controller deserializes the JSON body into it and runs the validator, a failure becomes `422`. Property hooks (PHP 8.4) trim the title and the due date.
- **Event listener**: `ApiExceptionListener` (`#[AsEventListener]`) catches every exception and writes the shared error body, with `422` and the field list for validation failures, `404` for unknown routes and `500` for unexpected errors. An invalid id (not a number, negative, too large) is rejected in the controller with `400`.
- **ORM mapping**: `Task` maps camelCase properties onto the snake_case columns (`descriptionShort` -> `description_short`) with `#[ORM\Column(name: ...)]`. It only describes the table, the schema comes from `database/schema.sql` (no `doctrine:schema:update`, no migrations).
- **Serialization**: the entity has public properties named like the JSON fields, so `$this->json($task)` produces the API format.
- **OpenAPI**: NelmioApiDocBundle builds the document from the routes, the `#[OA\...]` attributes and the models. It is served at `/docs/openapi.json` and rendered by Scalar at `/docs`. The Scalar script comes with the bundle (`assets_mode: offline`), no CDN is needed.

## Notes

- `php -S` is PHP's built-in development server, it prints one line per request itself. Symfony's own logger is set to errors only (`config/services.yaml`).
- `.env` is committed on purpose (Symfony's convention for defaults), the root `.gitignore` has an exception for it. It only contains non-secret values.
- Dates are mapped as plain strings, because the database stores ISO text and the API uses the same format.
- If a property has the wrong JSON type (for example `"descriptionShort": 5`), the serializer reports it and the other constraints are not checked until it is fixed.
- The Nelmio bundle has no Flex recipe that is installed automatically, so it is registered in `config/bundles.php` and routed in `config/routes/nelmio_api_doc.yaml` by hand.
