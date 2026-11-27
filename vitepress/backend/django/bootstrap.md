# Bootstrap and dependency injection

## Starting the app

Django is started through `manage.py`. In this project it is used to run the development server (`python manage.py runserver 8000`). The script only selects the settings module and hands the command line to Django.

```py [backend/django/manage.py]
<!--@include: @/../backend/django/manage.py{7,18}-->
```

`DJANGO_SETTINGS_MODULE` points to `config.settings`, so the `config` folder is the Django **project**. There is no factory function like in other frameworks: Django reads the settings module and builds everything from it.

## Settings

`config/settings.py` is one plain Python module with the whole configuration. This project keeps it small: only what the API needs, without admin, auth, sessions or migrations.

```py [backend/django/config/settings.py]
<!--@include: @/../backend/django/config/settings.py{5,26}-->
```

- `INSTALLED_APPS` registers the third-party packages (CORS, REST framework, drf-spectacular) and the `tasks` app.
- `MIDDLEWARE` holds only the CORS middleware (see [CORS and API docs](./cors-and-docs)).
- `ROOT_URLCONF` names the module with the URL patterns (see [Routing and handlers](./routing)).
- `DEBUG` is off on purpose, so unknown routes and server errors answer with the JSON error body (see [Error handling](./errors)).

## REST framework configuration

DRF reads its defaults from the `REST_FRAMEWORK` setting. Here it allows only JSON, switches authentication and permissions off, installs the global exception handler and selects the OpenAPI schema class.

```py [backend/django/config/settings.py]
<!--@include: @/../backend/django/config/settings.py{46,56}-->
```

## The tasks app

The `tasks` app is a Python package with the model, serializer, views and error handlers, and its class is declared in `apps.py`.

```py [backend/django/tasks/apps.py]
<!--@include: @/../backend/django/tasks/apps.py{1,5}-->
```

## Dependency injection

Django has no dependency injection container. In this project the pieces are connected by names and imports:

- `settings.py` refers to the exception handler by its dotted path (`"tasks.errors.api_exception_handler"`).
- `urls.py` imports `TaskViewSet` and registers it with a router.
- The view sets `queryset` and `serializer_class` as class attributes and uses the ORM through the module-level `Task.objects`.

```py [backend/django/tasks/views.py]
<!--@include: @/../backend/django/tasks/views.py{16,17}-->
```

```py [backend/django/tasks/views.py]
<!--@include: @/../backend/django/tasks/views.py{39,41}-->
```
