# Error handling

Every error must leave the API in the same shape:

```json
{ "message": "string", "errors": [{ "field": "string", "message": "string" }] }
```

Django REST framework calls one **exception handler** for every exception raised inside an API view. This project installs its own in the settings, so the handler is found by its dotted path (see [Bootstrap and dependency injection](./bootstrap)):

```py [backend/django/config/settings.py]
<!--@include: @/../backend/django/config/settings.py{53,54}-->
```

The handler and the helper that builds the body:

```py [backend/django/tasks/errors.py]
<!--@include: @/../backend/django/tasks/errors.py{15,32}-->
```

## Which error becomes which status

- A `ValidationError` from the serializer becomes `422` with one entry per invalid field, using the first message of each field.
- A `ParseError` (invalid JSON) becomes `400` with an empty `errors` list.
- A `MethodNotAllowed` becomes `404` with the message "Route not found".
- Any other `APIException` keeps its own status code and message.
- Everything else is logged and answered with a generic `500`, without leaking details.

## Invalid id and task not found

An invalid id is its own exception class with status `400`:

```py [backend/django/tasks/errors.py]
<!--@include: @/../backend/django/tasks/errors.py{10,12}-->
```

`get_object` raises it for a malformed id and DRF's `NotFound` for a missing task, and the handler turns both into the error body (see [Routing and handlers](./routing)):

```py [backend/django/tasks/views.py]
<!--@include: @/../backend/django/tasks/views.py{43,51}-->
```

## Routes outside of the API views

The handler above only sees errors from API views. Unknown routes and unhandled errors elsewhere go through Django's `handler404` and `handler500`, which this project points to two functions that return the same body:

```py [backend/django/config/urls.py]
<!--@include: @/../backend/django/config/urls.py{38,40}-->
```

```py [backend/django/tasks/errors.py]
<!--@include: @/../backend/django/tasks/errors.py{35,40}-->
```

These only work with `DEBUG = False`. With `DEBUG` on, Django would answer with HTML debug pages.

## Describing errors in the API docs

The error body has its own serializer. The viewset lists it for the error status codes, so the shape also appears in the generated documentation:

```py [backend/django/tasks/serializers.py]
<!--@include: @/../backend/django/tasks/serializers.py{107,115}-->
```
