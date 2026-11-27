# CORS and API docs

## CORS

The frontends run on other origins (`http://localhost:3001` to `3004`) than the API (`http://localhost:8000`), so the browser only allows the calls if the API sends CORS headers. In Django this is done by the `django-cors-headers` middleware, which is added to `MIDDLEWARE` and installed as an app. Only the four frontend origins are allowed:

```py [backend/django/config/settings.py]
<!--@include: @/../backend/django/config/settings.py{14,23}-->
```

```py [backend/django/config/settings.py]
<!--@include: @/../backend/django/config/settings.py{41,44}-->
```

## The OpenAPI document

`drf-spectacular` builds the OpenAPI document from the viewset and the serializer. It is selected as the schema class in `REST_FRAMEWORK` and configured in `SPECTACULAR_SETTINGS` (see [Bootstrap and dependency injection](./bootstrap)):

```py [backend/django/config/settings.py]
<!--@include: @/../backend/django/config/settings.py{58,63}-->
```

The `summary` and the `responses` of each action come from the `@extend_schema_view` decorator of the viewset, the fields and their types come from the serializer (see [Request validation](./validation)):

```py [backend/django/tasks/views.py]
<!--@include: @/../backend/django/tasks/views.py{18,30}-->
```

Descriptions of special fields are added with a decorator on the field class, for example `@extend_schema_field` for the due date:

```py [backend/django/tasks/serializers.py]
<!--@include: @/../backend/django/tasks/serializers.py{36,38}-->
```

## Scalar at /docs

The document is served as JSON at `/docs/openapi.json` by the view of drf-spectacular. `/docs` is a small HTML page that loads the Scalar script from a CDN and points it to that document, so the page needs internet access while `openapi.json` works offline.

```py [backend/django/config/urls.py]
<!--@include: @/../backend/django/config/urls.py{12,25}-->
```

The page is returned by a plain view function and both routes are added to `urlpatterns` (see [Routing and handlers](./routing)):

```py [backend/django/config/urls.py]
<!--@include: @/../backend/django/config/urls.py{28,36}-->
```
