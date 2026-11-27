# Backend: FastAPI

REST API for the task list, built with FastAPI and SQLAlchemy on the shared SQLite file.

## Versions

| Package                  | Version |
| ------------------------ | ------- |
| Python / uv              | 3.13 / 0.12 |
| FastAPI                  | 0.165   |
| Pydantic                 | 2.14    |
| SQLAlchemy (sync)        | 2.1     |
| Uvicorn                  | 0.54    |
| `scalar-fastapi`         | 1.12    |

## Run

```bash
uv sync
uv run fastapi dev --port 8000   # http://localhost:8000, docs at http://localhost:8000/docs
```

`fastapi dev` restarts on file changes. It listens on `127.0.0.1` only.

## Structure

```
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

## Concepts

- **Routing**: `routers/tasks.py` is an `APIRouter` with the prefix `/api/tasks`, included in `main.py`.
- **Validation**: Pydantic models (`TaskInput`) validate the body, the same models produce the OpenAPI document. Failed body validation becomes `422`, an invalid id (not a number, negative, too large) or broken JSON `400` (see `errors.py`).
- **Dependency injection**: `Depends(get_db)` gives every request its own SQLAlchemy session and closes it afterwards.
- **ORM mapping**: `models.Task` maps snake_case attributes onto the table. It only describes the table, the schema comes from `database/schema.sql` (there is no `create_all`). The Pydantic models turn the names into camelCase with an alias generator (`description_short` -> `descriptionShort`).
- **OpenAPI**: FastAPI generates the spec (`/openapi.json`), Scalar renders it at `/docs`. The built-in Swagger UI and ReDoc are switched off.

## Notes

- The routes are plain `def` functions with a synchronous session. FastAPI runs them in a thread pool, so no async driver is needed.
- Dates are mapped as plain strings, because the database stores ISO text and the API uses the same format.
- `status` is optional in the input model, the default `new` is applied by the model.
- The uvicorn access log is switched off in `main.py`, so only startup and errors are logged.
