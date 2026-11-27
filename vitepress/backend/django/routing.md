# Routing and handlers

## URL configuration and router

Django maps URLs to code in `config/urls.py` (the module named by `ROOT_URLCONF`). In this project a DRF `SimpleRouter` generates the task URLs from a ViewSet, so no path is written for each endpoint. `trailing_slash=False` gives `/api/tasks` instead of `/api/tasks/`.

```py [backend/django/config/urls.py]
<!--@include: @/../backend/django/config/urls.py{8,10}-->
```

`urlpatterns` mounts the router under the prefix `api/`, so the routes are `/api/tasks` and `/api/tasks/<id>`. The two other paths belong to the API docs (see [CORS and API docs](./cors-and-docs)).

```py [backend/django/config/urls.py]
<!--@include: @/../backend/django/config/urls.py{32,36}-->
```

## The ViewSet

A **ViewSet** groups the handlers of one resource in a class. The five mixins provide the actions `list`, `create`, `retrieve`, `update` and `destroy`, so the handlers do not have to be written by hand. `http_method_names` leaves out PATCH because PUT replaces the whole task.

```py [backend/django/tasks/views.py]
<!--@include: @/../backend/django/tasks/views.py{31,41}-->
```

| Method | Path              | Action     |
| ------ | ----------------- | ---------- |
| GET    | `/api/tasks`      | `list`     |
| POST   | `/api/tasks`      | `create`   |
| GET    | `/api/tasks/{id}` | `retrieve` |
| PUT    | `/api/tasks/{id}` | `update`   |
| DELETE | `/api/tasks/{id}` | `destroy`  |

Request bodies are checked by the serializer (see [Request validation](./validation)) and the queryset comes from the ORM (see [Database access (ORM)](./database)).

## Finding one task

The detail actions (`retrieve`, `update`, `destroy`) load the task with `get_object`. This project overrides it to check the id first: anything that is not a plain non-negative integer that fits into SQLite is a malformed request and answers `400`. A missing row answers `404` (see [Error handling](./errors)).

```py [backend/django/tasks/views.py]
<!--@include: @/../backend/django/tasks/views.py{43,51}-->
```

## Status codes

The status codes come from the mixins: `200` for list, retrieve and update, `201` for create and `204` without a body for destroy. They are also listed in the `@extend_schema_view` decorator, which feeds the API docs:

```py [backend/django/tasks/views.py]
<!--@include: @/../backend/django/tasks/views.py{18,30}-->
```

Creating a task sets the creation date on the server. The hook `perform_create` passes it to `serializer.save()`, so the client can never send it:

```py [backend/django/tasks/views.py]
<!--@include: @/../backend/django/tasks/views.py{53,55}-->
```
