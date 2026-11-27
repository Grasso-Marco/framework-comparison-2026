# Bootstrap and dependency injection

## Creating and starting the app

The app is a module-level `FastAPI` object in `app/main.py`. There is no start script: `pyproject.toml` names the object as the entry point, and the `fastapi` command (`fastapi dev`) imports it and runs it with Uvicorn.

```toml [backend/fastapi/pyproject.toml]
<!--@include: @/../backend/fastapi/pyproject.toml{11,12}-->
```

`main.py` creates the app and then configures it step by step: CORS middleware, the error handlers, the task router and the API docs (see [CORS and API docs](./cors-and-docs), [Error handling](./errors) and [Routing and handlers](./routing)).

```py [backend/fastapi/app/main.py]
<!--@include: @/../backend/fastapi/app/main.py{10,27}-->
```

The title and version go into the OpenAPI document. `docs_url=None` and `redoc_url=None` switch off the built-in Swagger UI and ReDoc. The first lines lower the level of the `uvicorn.access` logger, so only startup messages and errors are logged.

## Dependency injection

FastAPI's dependency injection is built on `Depends`. A dependency is a plain function. FastAPI calls it for every request whose handler asks for it, and passes the result to the handler. In this project the dependency is `get_db`, which gives each request its own SQLAlchemy session:

```py [backend/fastapi/app/database.py]
<!--@include: @/../backend/fastapi/app/database.py{14,18}-->
```

`get_db` is a generator: the code after `yield` (here the end of the `with` block) runs when the request is finished, so the session is always closed.

The engine and the session factory it uses are created once, when the module is imported (see [Database access (ORM)](./database)).

```py [backend/fastapi/app/database.py]
<!--@include: @/../backend/fastapi/app/database.py{7,11}-->
```

The router file wraps the dependency in a type alias, so a handler only needs to declare a parameter of type `Db`:

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{17,18}-->
```

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{41,43}-->
```
