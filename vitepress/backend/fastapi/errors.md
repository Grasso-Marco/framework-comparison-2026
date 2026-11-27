# Error handling

Every error must leave the API in the same shape:

```json
{ "message": "string", "errors": [{ "field": "string", "message": "string" }] }
```

FastAPI lets you register an **exception handler** per exception type. In this project three handlers do the work: one for failed validation, one for HTTP errors (such as `404`) and one for everything else. They are registered once in `main.py` (`register_error_handlers(app)`, see [Bootstrap and dependency injection](./bootstrap)).

```py [backend/fastapi/app/errors.py]
<!--@include: @/../backend/fastapi/app/errors.py{24,51}-->
```

## Which error becomes which status

- A failed validation of the **body** becomes `422` with one entry per invalid field. The field name is taken from the location of the problem. For a missing required field, the message comes from `MISSING_MESSAGES` instead of Pydantic's default text.
- Invalid JSON becomes `400` with an empty `errors` list.
- A failed validation of anything else (the `id` in the path) becomes `400` with an empty `errors` list.
- An `HTTPException` keeps its status code. An unknown route answers `404` with the message `Route not found`.
- Everything else is answered with a generic `500`, without details.

## The error body

The body is built in one helper, so all handlers produce the same shape:

```py [backend/fastapi/app/errors.py]
<!--@include: @/../backend/fastapi/app/errors.py{20,21}-->
```

## Task not found

A missing task raises an `HTTPException`. The handler above turns it into the common body:

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{29,33}-->
```

## Describing errors in the API docs

The error body has its own Pydantic models. The routes list them for their error status codes, so the shape also appears in the generated documentation:

```py [backend/fastapi/app/errors.py]
<!--@include: @/../backend/fastapi/app/errors.py{10,17}-->
```

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{23,26}-->
```
