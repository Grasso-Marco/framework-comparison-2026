# FastAPI

FastAPI is a Python web framework built on type hints. Routes are plain functions, and the type annotations of their parameters are used to read, validate and document the request. This project uses FastAPI with [Pydantic](https://docs.pydantic.dev) for validation and [SQLAlchemy](https://www.sqlalchemy.org) for database access.

All code on these pages is included from the real files in `backend/fastapi`. The line numbers refer to those files.

## Pages

| Page                                                          | Concept                                              |
| ------------------------------------------------------------- | ---------------------------------------------------- |
| [Bootstrap and dependency injection](./bootstrap)             | creating the app, `Depends`, the database session    |
| [Routing and handlers](./routing)                             | `APIRouter`, prefixes, handlers, status codes        |
| [Request validation](./validation)                            | Pydantic models for body and parameters              |
| [Database access (ORM)](./database)                           | SQLAlchemy table mapping and queries                 |
| [Error handling](./errors)                                    | one error body for every failure                     |
| [CORS and API docs](./cors-and-docs)                          | CORS middleware, OpenAPI document, Scalar            |

## Versions

| Package                  | Version     |
| ------------------------ | ----------- |
| Python / uv              | 3.13 / 0.12 |
| FastAPI                  | 0.165       |
| Pydantic                 | 2.14        |
| SQLAlchemy (sync)        | 2.1         |
| Uvicorn                  | 0.54        |
| `scalar-fastapi`         | 1.12        |

## Project structure

```
backend/fastapi/
  pyproject.toml       dependencies and the app entry point ([tool.fastapi])
  app/
    main.py            builds the app: CORS, error handlers, routes, OpenAPI + Scalar
    errors.py          error handlers -> { message, errors: [...] }
    database.py        engine for ../../database/tasks.db and the get_db dependency
    models.py          SQLAlchemy mapping onto the existing `tasks` table
    schemas.py         Pydantic models (validation, camelCase JSON, OpenAPI)
    routers/
      tasks.py         the five /api/tasks endpoints
```

## Running

```bash
cd backend/fastapi
uv sync
uv run fastapi dev --port 8000   # http://localhost:8000, docs at http://localhost:8000/docs
```
