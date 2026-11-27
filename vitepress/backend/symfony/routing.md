# Routing and handlers

## Route attributes

Routes are declared with `#[Route]` attributes directly on the controller. `config/routes.yaml` only tells Symfony to discover all attributes in the project controllers, so there is no list of routes to maintain.

```yaml [backend/symfony/config/routes.yaml]
<!--@include: @/../backend/symfony/config/routes.yaml{10,11}-->
```

The attribute on the class sets the prefix `/api/tasks` for all its methods. The `#[OA\...]` attributes only describe the endpoints for the OpenAPI document (see [CORS and API docs](./cors-and-docs)).

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{18,28}-->
```

## Handlers

A controller method is a public method with its own `#[Route]` attribute. The path is added to the class prefix, so the list route uses the empty path `''` and the detail routes use `/{id}`. `methods` restricts the HTTP method. A method returns a `Response`, `$this->json(...)` builds a JSON response with status 200 from the entity (see [Database access (ORM)](./database)).

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{30,46}-->
```

The route placeholder `{id}` is passed to the method argument of the same name. It is declared as a `string` and checked by hand (see [Request validation](./validation)).

## Status codes

Without an explicit status the response is `200`. Creating a task answers `201` with `Response::HTTP_CREATED`. The creation date is set here on the server, never by the client:

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{48,63}-->
```

Updating replaces all editable fields and answers `200`:

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{65,78}-->
```

Deleting answers `204` with an empty response:

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{80,91}-->
```

The `400` and `404` answers are not returned by the handlers. They throw exceptions that are turned into the error body (see [Error handling](./errors)).
