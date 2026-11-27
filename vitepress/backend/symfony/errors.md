# Error handling

Every error must leave the API in the same shape:

```json
{ "message": "string", "errors": [{ "field": "string", "message": "string" }] }
```

In Symfony every exception thrown while handling a request is dispatched as an `ExceptionEvent`. This project listens to that event in one class, `ApiExceptionListener`. `#[AsEventListener]` registers it, no configuration file is needed (see [Bootstrap and dependency injection](./bootstrap)).

```php [backend/symfony/src/EventListener/ApiExceptionListener.php]
<!--@include: @/../backend/symfony/src/EventListener/ApiExceptionListener.php{16,52}-->
```

## Which error becomes which status

- A failed validation of the request body (a `ValidationFailedException` raised by `#[MapRequestPayload]`, see [Request validation](./validation)) becomes `422` with the message `Validation failed` and one entry per invalid field.
- Invalid JSON becomes `400` with the message `Invalid JSON body`. Other HTTP exceptions keep their own status code and message.
- An unknown route or method becomes `404` with the message `Route not found`.
- Everything else is logged and answered with a generic `500`, without leaking details.

## Field errors

The validator can report several violations for one property. The listener keeps the first one per field, so the list has one entry per invalid field. Violations without a constraint come from the serializer (wrong JSON type), their message is taken from `TaskInput::WRONG_TYPE`.

```php [backend/symfony/src/EventListener/ApiExceptionListener.php]
<!--@include: @/../backend/symfony/src/EventListener/ApiExceptionListener.php{54,71}-->
```

## Invalid id and task not found

The controller throws HTTP exceptions, the listener turns them into the error body. An invalid id throws `BadRequestHttpException` (`400`), a missing task throws `NotFoundHttpException` (`404`). In both cases `errors` is empty.

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{93,102}-->
```

## Describing errors in the API docs

The error body has its own schema in the OpenAPI configuration. The controller refers to it for its error status codes, so the shape also appears in the generated documentation (see [CORS and API docs](./cors-and-docs)):

```yaml [backend/symfony/config/packages/nelmio_api_doc.yaml]
<!--@include: @/../backend/symfony/config/packages/nelmio_api_doc.yaml{10,24}-->
```

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{38,46}-->
```
