# Django

Django is a full-featured Python web framework. A **project** (the `config` folder) holds the settings and the root URL configuration, and it is split into **apps** (here the `tasks` folder) with models, views and serializers. This project uses Django 6.1 with [Django REST framework](https://www.django-rest-framework.org) (DRF) for the API, `drf-spectacular` for the OpenAPI document and the Django ORM for database access.

All code on these pages is included from the real files in `backend/django`. The line numbers refer to those files.

## Pages

| Page                                                          | Concept                                              |
| ------------------------------------------------------------- | ---------------------------------------------------- |
| [Bootstrap and dependency injection](./bootstrap)             | settings, project and app, `manage.py`               |
| [Routing and handlers](./routing)                             | router, ViewSet, status codes                        |
| [Request validation](./validation)                            | DRF serializer with field rules and messages         |
| [Database access (ORM)](./database)                           | unmanaged model and queries                          |
| [Error handling](./errors)                                    | one error body for every failure                     |
| [CORS and API docs](./cors-and-docs)                          | CORS middleware, drf-spectacular, Scalar             |

## Versions

| Package                     | Version     |
| --------------------------- | ----------- |
| Python / uv                 | 3.13 / 0.12 |
| Django                      | 6.1         |
| Django REST framework       | 3.18        |
| `drf-spectacular` (OpenAPI) | 0.30        |
| `django-cors-headers`       | 4.9         |

## Project structure

```
backend/django/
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

## Running

```bash
cd backend/django
uv sync
uv run python manage.py runserver 8000   # http://localhost:8000, docs at http://localhost:8000/docs
```
