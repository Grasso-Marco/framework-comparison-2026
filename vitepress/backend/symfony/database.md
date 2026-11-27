# Database access (ORM)

[Doctrine ORM](https://www.doctrine-project.org/projects/orm.html) maps PHP objects onto the **existing** `tasks` table. It never creates or migrates the table, the schema lives only in `database/schema.sql`. This project does not use `doctrine:schema:update` or migrations.

## Entity mapping

The `Task` entity describes the table with attributes. The property names are camelCase (what the API exposes), `name:` points to the snake_case column. Dates are plain text columns, because the database stores ISO strings and the API uses the same format.

```php [backend/symfony/src/Entity/Task.php]
<!--@include: @/../backend/symfony/src/Entity/Task.php{8,41}-->
```

The properties are public and named like the JSON fields, so `$this->json($task)` in the controller produces the API format without a separate serializer class or converter.

## Connection and mapping configuration

Doctrine is configured in `config/packages/doctrine.yaml`. The connection URL comes from the `DATABASE_URL` environment variable, the `App` mapping tells Doctrine to read the attributes of the classes in `src/Entity`.

```yaml [backend/symfony/config/packages/doctrine.yaml]
<!--@include: @/../backend/symfony/config/packages/doctrine.yaml{1,14}-->
```

The variable is set in `.env` and points to the shared SQLite file, relative to the project folder:

```ini [backend/symfony/.env]
<!--@include: @/../backend/symfony/.env{9,10}-->
```

## Queries

The `EntityManagerInterface` is injected into the controller (see [Bootstrap and dependency injection](./bootstrap)). Because the entity carries the column mapping, results are objects with camelCase properties that can be returned as JSON as they are.

List all tasks, ordered by id:

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{33,36}-->
```

Find one task by its primary key. `find` returns `null` for a missing row, which the controller turns into a `404`:

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{93,102}-->
```

Insert: `persist` registers the new object, `flush` writes the changes to the database.

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{55,62}-->
```

Update and delete work on the loaded entity. Changing its properties and calling `flush` writes an update, `remove` followed by `flush` deletes the row:

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{71,78}-->
```

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{85,91}-->
```
