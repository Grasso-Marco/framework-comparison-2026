# CORS and API docs

## CORS

The frontends run on other origins (`http://localhost:3001` to `3004`) than the API (`http://localhost:8000`), so the browser only allows the calls if the API sends CORS headers. In Symfony this is done by the `nelmio/cors-bundle`, configured in `config/packages/nelmio_cors.yaml`. Only the four frontend origins are allowed, matched with a regular expression, and only for paths that start with `/api/`:

```yaml [backend/symfony/config/packages/nelmio_cors.yaml]
<!--@include: @/../backend/symfony/config/packages/nelmio_cors.yaml{1,10}-->
```

The bundle is registered in `config/bundles.php` (see [Bootstrap and dependency injection](./bootstrap)).

## API documentation

`nelmio/api-doc-bundle` builds the OpenAPI document from the routes, the `#[OA\...]` attributes and the models. The configuration sets the title and version, defines the shared `Error` schema, and limits the document to paths that start with `/api`. `assets_mode: offline` means the Scalar script is part of the bundle, so no CDN is needed.

```yaml [backend/symfony/config/packages/nelmio_api_doc.yaml]
<!--@include: @/../backend/symfony/config/packages/nelmio_api_doc.yaml{1,9}-->
```

```yaml [backend/symfony/config/packages/nelmio_api_doc.yaml]
<!--@include: @/../backend/symfony/config/packages/nelmio_api_doc.yaml{25,28}-->
```

In this project the two routes of the docs are declared by hand (the bundle has no recipe that does it): the OpenAPI document as JSON at `/docs/openapi.json` and Scalar, which renders it, at `/docs`. Each route points to a controller service of the bundle.

```yaml [backend/symfony/config/routes/nelmio_api_doc.yaml]
<!--@include: @/../backend/symfony/config/routes/nelmio_api_doc.yaml{1,9}-->
```

## Describing the endpoints

`#[OA\Tag]` and `#[OA\Response]` on the controller class apply to all methods. Each method adds a summary and its responses. `Model(type: Task::class)` makes the bundle derive the response schema from the `Task` entity (see [Database access (ORM)](./database)).

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{18,24}-->
```

Methods that take an id add a path parameter, and every method lists its other status codes:

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{65,71}-->
```
