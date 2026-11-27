# Database access (ORM)

[Eloquent](https://laravel.com/docs/eloquent) is the ORM of Laravel. In this project the `Task` model maps onto the **existing** `tasks` table. Eloquent never creates or migrates it, the schema lives only in `database/schema.sql` (the project has no migrations).

## Model mapping

A model is a class that extends `Model`. `$table` names the table, `$timestamps = false` tells Eloquent that there are no `created_at` / `updated_at` columns, and `$fillable` lists the attributes that may be set in bulk (`new Task([...])`, `update([...])`).

```php [backend/laravel/app/Models/Task.php]
<!--@include: @/../backend/laravel/app/Models/Task.php{7,18}-->
```

The attributes of the model are the snake_case columns. The date columns are plain text: the database stores ISO strings and so does the API, so no casts are needed.

## camelCase JSON

The API uses camelCase, the database snake_case. The mapping happens in the API resource, which reads the snake_case attributes and returns the camelCase fields:

```php [backend/laravel/app/Http/Resources/TaskResource.php]
<!--@include: @/../backend/laravel/app/Http/Resources/TaskResource.php{12,25}-->
```

The reverse direction is done by the form request, whose `taskAttributes()` returns the column names as keys (see [Request validation](./validation)). `JsonResource::withoutWrapping()` in the service provider removes the `{ "data": ... }` wrapper (see [Bootstrap and dependency injection](./bootstrap)).

## Connection

The `sqlite` connection points to the shared file. `base_path()` is the project folder, so the path does not depend on the working directory. `.env` selects this connection.

```php [backend/laravel/config/database.php]
<!--@include: @/../backend/laravel/config/database.php{35,45}-->
```

```ini [backend/laravel/.env]
<!--@include: @/../backend/laravel/.env{9,10}-->
```

## Queries

Queries use the static methods and the query builder of the model. List all tasks, ordered by id:

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{19,23}-->
```

Find one task by primary key. `find()` returns `null` for a missing row, which the controller turns into a `404`:

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{72,80}-->
```

Insert: create the model from the fillable attributes, set the creation date and `save()`:

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{42,45}-->
```

Update and delete work on the loaded model:

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{56,57}-->
```

```php [backend/laravel/app/Http/Controllers/TaskController.php]
<!--@include: @/../backend/laravel/app/Http/Controllers/TaskController.php{67,67}-->
```
