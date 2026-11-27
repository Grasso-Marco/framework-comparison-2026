# Backend: Django

REST API for the task list, built with Django, Django REST framework and the Django ORM on the shared SQLite file.

## Versions

| Package                | Version |
| ---------------------- | ------- |
| Python / uv            | 3.13 / 0.12 |
| Django                 | 6.1     |
| Django REST framework  | 3.18    |
| `drf-spectacular` (OpenAPI) | 0.30 |
| `django-cors-headers`  | 4.9     |

## Run

```bash
uv sync
uv run python manage.py runserver 8000   # http://localhost:8000, docs at http://localhost:8000/docs
```

`runserver` restarts on file changes. It listens on `127.0.0.1` only.

## Structure

```
manage.py
pyproject.toml, uv.lock
config/
  settings.py        installed apps, database, CORS, REST framework, logging
  urls.py            router, /docs (Scalar) and /docs/openapi.json
tasks/
  models.py          Task: ORM mapping onto the existing `tasks` table
  serializers.py     TaskSerializer: validation and JSON output (camelCase)
  views.py           TaskViewSet: the five /api/tasks endpoints
  errors.py          every error -> { message, errors: [...] }
```

## Concepts

- **Routing**: a `SimpleRouter` turns the `TaskViewSet` into `/api/tasks` and `/api/tasks/<id>` (`config/urls.py`).
- **ViewSet and mixins**: `TaskViewSet` combines the list, create, retrieve, update and destroy mixins. PATCH is switched off because PUT replaces the whole task.
- **Validation**: `TaskSerializer` declares the rules and the messages. The field names are the camelCase JSON names, `source=` points to the snake_case model attribute. A failure becomes `422`.
- **Error handling**: `api_exception_handler` (`REST_FRAMEWORK["EXCEPTION_HANDLER"]`) maps every exception to the shared error body. `handler404` and `handler500` do the same for routes outside of the API views. An invalid id (not a number, negative, too large) is rejected in `get_object` with `400`.
- **ORM mapping**: `Task` has `managed = False` and `db_table = "tasks"`, so Django only describes the table from `database/schema.sql`. There are no migrations (`makemigrations` and `migrate` are not used) and no admin, auth or sessions apps.
- **Settings**: `DEBUG = False` on purpose, with it on, unknown routes and server errors answer with HTML debug pages instead of the JSON error body.
- **OpenAPI**: drf-spectacular generates the document from the viewset and the serializer. It is served at `/docs/openapi.json` and rendered by Scalar at `/docs`.

## Notes

- The Scalar page at `/docs` is a small HTML view that loads the Scalar script from a CDN (`cdn.jsdelivr.net`), so it needs internet access. `/docs/openapi.json` works offline.
- The date columns are declared as `date` and `datetime`, but the sqlite3 module would turn them into Python objects. `OPTIONS: {"detect_types": 0}` in `settings.py` keeps the stored ISO text, which is exactly the API format.
- The database file is opened with `?mode=rw`: SQLite fails instead of creating an empty file when `database/tasks.db` is missing.
- A request with another content type than JSON is answered with `415` (DRF's own message). A missing body gives `422` with the required fields.
- `runserver` prints its startup banner, the request log is switched off (`LOGGING` in `settings.py`), only errors are logged.