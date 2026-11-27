# Database access (ORM)

[SQLAlchemy](https://www.sqlalchemy.org) maps a Python class onto the **existing** `tasks` table. It never creates or migrates the table, the schema lives only in `database/schema.sql`. There is no `create_all` call anywhere in the project.

## Table mapping

The attribute names are the snake_case column names of the database. The type annotations (`Mapped[...]`) give the column types, and `| None` marks the optional columns.

```py [backend/fastapi/app/models.py]
<!--@include: @/../backend/fastapi/app/models.py{8,22}-->
```

The model only describes the table. Dates are mapped as plain strings, because the database stores ISO text and the API uses the same format.

## camelCase JSON

The JSON of the API is camelCase, but the model is snake_case. The translation is done by the Pydantic models, not by the ORM: the alias generator turns `description_short` into `descriptionShort` (see [Request validation](./validation)). `TaskOutput` reads the attributes of the SQLAlchemy object directly:

```py [backend/fastapi/app/schemas.py]
<!--@include: @/../backend/fastapi/app/schemas.py{100,111}-->
```

## Connection

The engine opens the shared SQLite file. The path is built from the location of the source file, so it does not depend on the directory the server is started from. `sessionmaker` creates sessions bound to the engine.

```py [backend/fastapi/app/database.py]
<!--@include: @/../backend/fastapi/app/database.py{7,11}-->
```

A session is handed to each handler through a dependency (see [Bootstrap and dependency injection](./bootstrap)).

## Queries

Handlers use the session they receive as `db`.

List all tasks, ordered by id:

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{41,43}-->
```

Find one task by primary key. A missing row gives `None`, which `find_task` turns into a `404` (see [Error handling](./errors)):

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{29,33}-->
```

Insert: the model is built from the validated input and the server-side creation date, added to the session and committed. `model_dump()` yields snake_case names, which are the attribute names of the ORM class.

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{51,63}-->
```

Update and delete work on the loaded object. Setting attributes marks the row as changed, and `commit()` writes it:

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{66,77}-->
```

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{80,83}-->
```
