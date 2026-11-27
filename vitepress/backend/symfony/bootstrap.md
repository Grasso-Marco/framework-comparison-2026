# Bootstrap and dependency injection

## Front controller and kernel

Every request enters through `public/index.php`, the front controller. It only creates the `Kernel` for the current environment. The kernel boots the bundles and the service container and then handles the request.

```php [backend/symfony/public/index.php]
<!--@include: @/../backend/symfony/public/index.php{1,9}-->
```

The `Kernel` class is almost empty. It uses `MicroKernelTrait` from the framework bundle, and the list of allowed environments is the only thing the project adds.

```php [backend/symfony/src/Kernel.php]
<!--@include: @/../backend/symfony/src/Kernel.php{8,19}-->
```

## Bundles

Features come from **bundles**. In this project these are the framework itself, Doctrine, the Nelmio CORS and API doc bundles, and Twig. Each bundle is configured by a file in `config/packages/` (see [Database access (ORM)](./database) and [CORS and API docs](./cors-and-docs)).

```php [backend/symfony/config/bundles.php]
<!--@include: @/../backend/symfony/config/bundles.php{3,9}-->
```

## Service container and autowiring

`config/services.yaml` configures the service container. With `autowire: true` the container works out the constructor arguments of a service from their type hints. The `App\` entry registers every class in `src/` as a service, so none of the project's classes needs to be declared by hand.

```yaml [backend/symfony/config/services.yaml]
<!--@include: @/../backend/symfony/config/services.yaml{11,25}-->
```

The `logger` service is replaced by one that only logs errors. Without it Symfony would log every route match and SQL statement.

## Constructor injection

A class asks for a dependency with a typed constructor parameter, the container passes the matching service. The controller receives the Doctrine `EntityManagerInterface` (see [Routing and handlers](./routing)):

```php [backend/symfony/src/Controller/TaskController.php]
<!--@include: @/../backend/symfony/src/Controller/TaskController.php{24,28}-->
```

The exception listener receives the logger in the same way (see [Error handling](./errors)):

```php [backend/symfony/src/EventListener/ApiExceptionListener.php]
<!--@include: @/../backend/symfony/src/EventListener/ApiExceptionListener.php{16,23}-->
```
