# Routing and handlers

## Routers and prefixes

Routes are declared with decorators on handler functions. An `APIRouter` groups related routes and gives them a common prefix, so every route in `app/routers/tasks.py` starts with `/api/tasks`. The `tags` value groups the routes in the API docs.

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{14,15}-->
```

`main.py` mounts the router on the app:

```py [backend/fastapi/app/main.py]
<!--@include: @/../backend/fastapi/app/main.py{23,24}-->
```

Inside the router the list route therefore uses the path `""` and the detail routes use `"/{id}"`.

## Handlers

Each handler is a plain `def` function. The decorator (`@router.get`, `@router.post`, `@router.put`, `@router.delete`) sets the HTTP method and path.

- The parameters of a handler are filled in by FastAPI from their names and types: `id` comes from the path, `body` is the parsed and validated JSON body, `db` is injected (see [Bootstrap and dependency injection](./bootstrap)).
- A handler returns the object directly. FastAPI converts it with the `response_model` and sends JSON with status 200.
- `status_code=...` in the decorator sets a different success status.

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{41,48}-->
```

The handlers are synchronous because the SQLAlchemy session is synchronous. FastAPI runs such functions in a thread pool.

## Status codes

Creating a task answers `201`. The creation date is set here on the server, never by the client:

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{36,38}-->
```

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{51,63}-->
```

Updating replaces all editable fields. A missing task answers `404`:

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{66,77}-->
```

Deleting answers `204` without a body, or `404`:

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{80,83}-->
```

The `404` comes from `find_task`, which is shared by the detail, update and delete handlers (see [Error handling](./errors)).
