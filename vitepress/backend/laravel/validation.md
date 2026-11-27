# Request validation

Validation is done by a **form request**: a class that extends `FormRequest`, holds the rules and messages of one request, and is validated by Laravel **before** the controller method runs. `TaskRequest` is used for both `POST` and `PUT`. A failed validation throws a `ValidationException`, which is rendered as `422` (see [Error handling](./errors)).

## Rules

The `rules()` method holds the rules of the API contract for each body field: a required title with a maximum length, optional descriptions, allowed values for status and priority, and a `YYYY-MM-DD` due date. `bail` stops at the first failing rule of a field, so there is at most one message per field.

```php [backend/laravel/app/Http/Requests/TaskRequest.php]
<!--@include: @/../backend/laravel/app/Http/Requests/TaskRequest.php{8,24}-->
```

## Messages

The `messages()` method sets the message of each rule. A key without a rule name (for example `title`) applies to every rule of that field. The messages end up in the `errors` list of the `422` response.

```php [backend/laravel/app/Http/Requests/TaskRequest.php]
<!--@include: @/../backend/laravel/app/Http/Requests/TaskRequest.php{26,39}-->
```

## Preparing the input

`prepareForValidation()` runs before the rules. Here it rejects broken JSON with a `400`, trims the title, defaults the status to `new` and treats a blank due date as missing.

```php [backend/laravel/app/Http/Requests/TaskRequest.php]
<!--@include: @/../backend/laravel/app/Http/Requests/TaskRequest.php{41,60}-->
```

Laravel normally trims every string and turns `""` into `null` in two global middleware. The contract only trims the title, so this project removes both middleware in `bootstrap/app.php` (see [Bootstrap and dependency injection](./bootstrap)) and does the work here instead.

```php [backend/laravel/bootstrap/app.php]
<!--@include: @/../backend/laravel/bootstrap/app.php{14,18}-->
```

## From input to database values

After validation, `taskAttributes()` returns only the validated fields, so an `id` or `dateCreated` sent by the client is ignored. It maps the camelCase body keys to the column names and stores blank optional strings as `null`.

```php [backend/laravel/app/Http/Requests/TaskRequest.php]
<!--@include: @/../backend/laravel/app/Http/Requests/TaskRequest.php{62,77}-->
```

## Using the form request

A controller method only has to type-hint the form request. If validation fails, the method body is never executed.

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{54,60}-->
```
