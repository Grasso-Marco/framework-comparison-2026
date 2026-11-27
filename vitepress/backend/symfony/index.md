# Symfony

Symfony is a set of PHP components with a full-stack framework on top. Its building blocks are **bundles** (packages that add services and configuration), a **service container** with autowiring, and **events** that bundles and your own code can listen to. This project uses Symfony 8.1 with PHP attributes for routing and validation, [Doctrine ORM](https://www.doctrine-project.org/projects/orm.html) for database access, and the Nelmio bundles for CORS and the OpenAPI/Scalar docs.

All code on these pages is included from the real files in `backend/symfony`. The line numbers refer to those files.

## Pages

| Page                                                          | Concept                                              |
| ------------------------------------------------------------- | ---------------------------------------------------- |
| [Bootstrap and dependency injection](./bootstrap)             | front controller, kernel, bundles, autowiring        |
| [Routing and handlers](./routing)                             | `#[Route]` attributes, controller methods, status codes |
| [Request validation](./validation)                            | `#[MapRequestPayload]` and constraint attributes     |
| [Database access (ORM)](./database)                           | Doctrine entity mapping and queries                  |
| [Error handling](./errors)                                    | one error body from an event listener                |
| [CORS and API docs](./cors-and-docs)                          | Nelmio CORS bundle, OpenAPI document, Scalar         |

## Versions

| Package                                    | Version                                   |
| ------------------------------------------ | ----------------------------------------- |
| PHP / Composer                             | 8.6 / 2.11 (PHP 8.4 or newer is required) |
| Symfony (`framework-bundle`, ...)          | 8.1                                       |
| Doctrine ORM / DBAL                        | 3.8 / 4.6                                 |
| `doctrine/doctrine-bundle`                 | 3.4                                       |
| `nelmio/api-doc-bundle` (OpenAPI + Scalar) | 5.14                                      |
| `nelmio/cors-bundle`                       | 2.6                                       |

## Project structure

```
backend/symfony/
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

## Running

```bash [backend/symfony/README.md]
<!--@include: @/../backend/symfony/README.md{21,22}-->
```
