# Request validation

In Django REST framework a **serializer** does two jobs in one class: it validates the request body and it turns a model object into JSON. This project has one `TaskSerializer`, used for the body of POST and PUT and for every task in a response. A failed validation is turned into a `422` response (see [Error handling](./errors)).

## The serializer

`TaskSerializer` is a `ModelSerializer` for the `Task` model (see [Database access (ORM)](./database)). The field names are the camelCase JSON names, and `source` points to the snake_case model attribute. Every rule has its own error message, which ends up in the `errors` list of the `422` response.

```py [backend/django/tasks/serializers.py]
<!--@include: @/../backend/django/tasks/serializers.py{54,82}-->
```

## Choices and read-only fields

`status` and `priority` are `ChoiceField`s with the allowed values. `status` is optional with the default `new`, `priority` is required. `dateCreated` is `read_only`, so a value sent by the client is ignored, and `dueDate` uses a custom field.

```py [backend/django/tasks/serializers.py]
<!--@include: @/../backend/django/tasks/serializers.py{83,100}-->
```

The messages of a choice field are shared through a small helper:

```py [backend/django/tasks/serializers.py]
<!--@include: @/../backend/django/tasks/serializers.py{12,13}-->
```

## Custom fields

The standard `CharField` would accept a number and turn it into text. `StrictCharField` accepts only real strings.

```py [backend/django/tasks/serializers.py]
<!--@include: @/../backend/django/tasks/serializers.py{16,22}-->
```

`OptionalTextField` builds on it for the optional descriptions: a missing, null or blank value becomes `None`, which is stored as `NULL`.

```py [backend/django/tasks/serializers.py]
<!--@include: @/../backend/django/tasks/serializers.py{25,33}-->
```

`DueDateField` additionally checks that the text is a real `YYYY-MM-DD` date.

```py [backend/django/tasks/serializers.py]
<!--@include: @/../backend/django/tasks/serializers.py{36,51}-->
```

## Invalid bodies

A body that is not a JSON object is treated like an empty one, so the response lists the missing required fields:

```py [backend/django/tasks/serializers.py]
<!--@include: @/../backend/django/tasks/serializers.py{102,104}-->
```

## The id parameter

The id in the URL is not validated by a serializer. The view checks it in `get_object` and answers `400` for a malformed id (see [Routing and handlers](./routing)).
