# Request validation

Validation is declared once with [Pydantic](https://docs.pydantic.dev) models. The same model validates the request at runtime, gives the type of the handler's `body` parameter, and is turned into the OpenAPI document (see [CORS and API docs](./cors-and-docs)).

## Using Pydantic in FastAPI

A handler only declares a parameter whose type is a Pydantic model. FastAPI then parses the JSON body, validates it and passes the finished object in. If validation fails, the handler is not called (the error handler answers instead, see [Error handling](./errors)).

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{51,63}-->
```

## The body model

`TaskInput` holds the fields of the API contract: a required priority, a default status, and optional descriptions and due date. The alias generator `to_camel` maps the Python names (`description_short`) to the camelCase JSON names (`descriptionShort`).

```py [backend/fastapi/app/schemas.py]
<!--@include: @/../backend/fastapi/app/schemas.py{22,33}-->
```

The allowed values of `status` and `priority` are `Literal` types, defined once at the top of the file together with their messages:

```py [backend/fastapi/app/schemas.py]
<!--@include: @/../backend/fastapi/app/schemas.py{8,19}-->
```

## Field rules

The rules are written as `field_validator` methods. They run in `mode="before"`, so they see the raw value and can raise a custom error message. Every message ends up in the `errors` list of the `422` response. The title is required, trimmed and limited to 120 characters:

```py [backend/fastapi/app/schemas.py]
<!--@include: @/../backend/fastapi/app/schemas.py{35,43}-->
```

The descriptions share a helper. It checks the maximum length and turns a blank string into `None`, which is stored as `NULL`:

```py [backend/fastapi/app/schemas.py]
<!--@include: @/../backend/fastapi/app/schemas.py{45,53}-->
```

```py [backend/fastapi/app/schemas.py]
<!--@include: @/../backend/fastapi/app/schemas.py{89,97}-->
```

Status and priority must be one of the allowed values:

```py [backend/fastapi/app/schemas.py]
<!--@include: @/../backend/fastapi/app/schemas.py{55,67}-->
```

The due date must be a real `YYYY-MM-DD` date:

```py [backend/fastapi/app/schemas.py]
<!--@include: @/../backend/fastapi/app/schemas.py{69,86}-->
```

## The id parameter

The id in the URL is validated by its type. `int` rejects anything that is not a number, and `Path(ge=0, le=...)` limits the range. A failure here becomes `400` (see [Error handling](./errors)).

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{20,21}-->
```

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{46,48}-->
```

## Response model

Responses have a model too. `TaskOutput` describes the JSON the API returns (camelCase) and is used to serialize and to document the response. With `from_attributes` it can be built directly from the SQLAlchemy object (see [Database access (ORM)](./database)).

```py [backend/fastapi/app/schemas.py]
<!--@include: @/../backend/fastapi/app/schemas.py{100,111}-->
```
