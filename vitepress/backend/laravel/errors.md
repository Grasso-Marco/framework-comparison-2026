# Error handling

Every error must leave the API in the same shape:

```json
{ "message": "string", "errors": [{ "field": "string", "message": "string" }] }
```

Laravel renders exceptions through its exception handler. In this project `bootstrap/app.php` hands every exception to one class, `Errors::render` (see [Bootstrap and dependency injection](./bootstrap)). `shouldRenderJsonWhen(fn () => true)` makes Laravel render errors as JSON for every request.

```php [backend/laravel/bootstrap/app.php]
<!--@include: @/../backend/laravel/bootstrap/app.php{19,23}-->
```

## Which error becomes which status

`Errors` turns an exception into the error body:

```php [backend/laravel/app/Http/Errors.php]
<!--@include: @/../backend/laravel/app/Http/Errors.php{13,48}-->
```

- A `ValidationException` (thrown by the form request) becomes `422` with one entry per invalid field. The first message of the field is used.
- A `BadRequestHttpException` becomes `400` with an empty `errors` list. The project throws it for a broken JSON body and for a bad id.
- A `NotFoundHttpException` with the message `Task not found` becomes `404`. Any other not-found or method-not-allowed exception is an unknown route and becomes `404` with `Route not found`.
- Everything else is answered with a generic `500`, without leaking details.

## Malformed requests

Broken JSON is detected in the form request before the validation runs (see [Request validation](./validation)):

```php [backend/laravel/app/Http/Requests/TaskRequest.php]
<!--@include: @/../backend/laravel/app/Http/Requests/TaskRequest.php{45,50}-->
```

## Task not found

The controller throws the exceptions that `Errors` knows. `findTask` rejects an id that is not a plain integer with `400` and a missing task with `404`:

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{72,80}-->
```

## Describing errors in the API docs

`ErrorBody` is never used at runtime. It only describes the error body for the OpenAPI document, and the `ApiResponse` attributes on the controller methods list it for their error status codes (see [CORS and API docs](./cors-and-docs)).

```php [backend/laravel/app/Http/ErrorBody.php]
<!--@include: @/../backend/laravel/app/Http/ErrorBody.php{5,12}-->
```

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{25,31}-->
```
