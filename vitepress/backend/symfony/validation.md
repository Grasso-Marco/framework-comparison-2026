# Request validation

Validation is declared with **constraint attributes** (`#[Assert\...]`) on a plain class, the `TaskInput` DTO. Symfony's validator checks the object, and a failure becomes a `422` response (see [Error handling](./errors)).

## Mapping the body onto the DTO

`#[MapRequestPayload]` on a controller argument deserializes the JSON body into that class and runs the validator before the method is called. If validation fails, the method does not run.

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{48,53}-->
```

The update method uses the same DTO, so POST and PUT validate identically:

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{71,71}-->
```

## The constraints

`TaskInput` holds all the rules of the API contract: a required title with a maximum length, maximum lengths for the descriptions, allowed values for status and priority, and a valid `YYYY-MM-DD` date. The messages are constants because they are part of the API contract.

```php [backend/symfony/src/Dto/TaskInput.php]
<!--@include: @/../backend/symfony/src/Dto/TaskInput.php{7,14}-->
```

```php [backend/symfony/src/Dto/TaskInput.php]
<!--@include: @/../backend/symfony/src/Dto/TaskInput.php{26,53}-->
```

## Property hooks

The title and the due date use PHP 8.4 **property hooks**. The `set` hook runs whenever the property is assigned, so the value is already trimmed when the constraints are checked. This is the hook of the due date:

```php [backend/symfony/src/Dto/TaskInput.php]
<!--@include: @/../backend/symfony/src/Dto/TaskInput.php{49,53}-->
```

## Wrong JSON types

If a property has the wrong JSON type (for example a number instead of a string), the serializer reports it before the constraints run. `WRONG_TYPE` maps such a property to the message of the API contract:

```php [backend/symfony/src/Dto/TaskInput.php]
<!--@include: @/../backend/symfony/src/Dto/TaskInput.php{16,24}-->
```

## The id parameter

The id is not a DTO, it is checked in the controller. Anything that is not a plain non-negative integer is a malformed request and answers `400`:

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{93,102}-->
```

## From input to the entity

Valid input is copied onto the entity by `apply`. It stores blank optional strings as `NULL`:

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{104,115}-->
```
