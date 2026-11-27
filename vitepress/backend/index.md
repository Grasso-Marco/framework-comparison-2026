# Backend

Seven backends implement the same REST API (see [The Task project](../introduction)) on the same SQLite file. Each section has the same pages:

| Page                                 | Concept                                                  |
| ------------------------------------ | -------------------------------------------------------- |
| Overview                             | versions, project structure, how to run                  |
| Bootstrap and dependency injection   | how the app starts, how shared objects reach the code    |
| Routing and handlers                 | URLs to code, status codes                               |
| Request validation                   | rules for body and parameters                            |
| Database access (ORM)                | mapping onto the existing `tasks` table, queries         |
| Error handling                       | one error body for every failure                         |
| CORS and API docs                    | allowed origins, OpenAPI document, Scalar at `/docs`     |

## Frameworks

| Framework                          | Language   | ORM                  | Validation                  |
| ---------------------------------- | ---------- | -------------------- | --------------------------- |
| [Fastify](./fastify/)              | TypeScript | Drizzle              | Zod schemas                 |
| [FastAPI](./fastapi/)              | Python     | SQLAlchemy           | Pydantic models             |
| [NestJS](./nestjs/)                | TypeScript | TypeORM              | DTO classes (class-validator) |
| [ASP.NET](./aspnet/)               | C#         | Entity Framework Core | data annotations           |
| [Symfony](./symfony/)              | PHP        | Doctrine ORM         | Validator constraints       |
| [Django](./django/)                | Python     | Django ORM           | serializers                 |
| [Laravel](./laravel/)              | PHP        | Eloquent             | Form Requests               |

All backends listen on port 8000, so only one runs at a time.
