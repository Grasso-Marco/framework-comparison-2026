# Database access (ORM)

The Django ORM maps a Python class onto the **existing** `tasks` table. In this project it never creates or migrates the table, the schema lives only in `database/schema.sql`.

## Model mapping

`Task` has one attribute per column, with the snake_case column names. `db_table = "tasks"` names the existing table and `managed = False` tells Django never to create, alter or migrate it, so `makemigrations` and `migrate` are not used. The date columns are plain text, because the database stores ISO strings and so does the API.

```py [backend/django/tasks/models.py]
<!--@include: @/../backend/django/tasks/models.py{4,18}-->
```

The camelCase names of the JSON are not part of the model. The serializer translates them with `source=` (see [Request validation](./validation)).

## Connection

The connection is configured in the `DATABASES` setting. The file is located relative to the settings file and opened with `?mode=rw`, so SQLite fails instead of creating an empty file. `detect_types: 0` keeps the stored ISO text for the date columns instead of converting them into Python objects.

```py [backend/django/config/settings.py]
<!--@include: @/../backend/django/config/settings.py{29,39}-->
```

## Queries

Queries use the model's manager, `Task.objects`. The viewset declares the list query once, ordered by id (see [Routing and handlers](./routing)):

```py [backend/django/tasks/views.py]
<!--@include: @/../backend/django/tasks/views.py{39,40}-->
```

Finding one task uses `get`. A missing row raises `Task.DoesNotExist`, which the view turns into a `404`:

```py [backend/django/tasks/views.py]
<!--@include: @/../backend/django/tasks/views.py{48,51}-->
```

Create, update and delete are provided by the mixins of the viewset, so the project has no query code for them. Only the creation date is added by this project, the rest of the data comes from the validated serializer:

```py [backend/django/tasks/views.py]
<!--@include: @/../backend/django/tasks/views.py{53,55}-->
```

In responses the serializer reads the model attributes (through `source=`) and outputs them under their camelCase names, so no snake_case leaks into the JSON.
