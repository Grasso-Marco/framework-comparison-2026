# CORS and API docs

## CORS

The frontends run on other origins (`http://localhost:3001` to `3004`) than the API (`http://localhost:8000`), so the browser only allows the calls if the API sends CORS headers. In FastAPI CORS is a middleware. Only the four frontend origins are allowed:

```py [backend/fastapi/app/main.py]
<!--@include: @/../backend/fastapi/app/main.py{16,21}-->
```

## API documentation

FastAPI builds the OpenAPI document itself from the routes, the Pydantic models and the type hints, and serves it at `/openapi.json`. The built-in Swagger UI and ReDoc are switched off, and `scalar-fastapi` renders the document as interactive docs at `/docs`.

```py [backend/fastapi/app/main.py]
<!--@include: @/../backend/fastapi/app/main.py{13,14}-->
```

```py [backend/fastapi/app/main.py]
<!--@include: @/../backend/fastapi/app/main.py{26,27}-->
```

The `tags` of the router and the `summary`, `response_model` and `responses` of each route are what appear in the documentation:

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{14,15}-->
```

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{23,26}-->
```

Routes that take input add their error responses with these shared dictionaries:

```py [backend/fastapi/app/routers/tasks.py]
<!--@include: @/../backend/fastapi/app/routers/tasks.py{66,71}-->
```

The request and response bodies come from the Pydantic models (see [Request validation](./validation)). The error responses use the `ErrorBody` model (see [Error handling](./errors)).
