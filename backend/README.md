# Backends

Seven backends implement the same API (see the root `README.md`). Install and start one of them, from its own folder. All of them listen on port **8000**, so only one runs at a time. The interactive API docs are at http://localhost:8000/docs.

The database file `database/tasks.db` is part of the repository. To reset it, run `bash database/seed.sh` from the project root.

| Backend | Needs                | Install            | Start                                       |
| ------- | -------------------- | ------------------ | ------------------------------------------- |
| Fastify | Node.js, npm         | `npm install`      | `npm run dev`                               |
| FastAPI | Python, uv           | `uv sync`          | `uv run fastapi dev --port 8000`            |
| NestJS  | Node.js, npm         | `npm install`      | `npm run start:dev`                         |
| ASP.NET | .NET SDK             | (restored by `dotnet run`) | `dotnet run`                        |
| Symfony | PHP 8.4+, Composer   | `composer install` | `php -S localhost:8000 -t public`           |
| Django  | Python, uv           | `uv sync`          | `uv run python manage.py runserver 8000`    |
| Laravel | PHP 8.3+, Composer   | `composer install` | `php artisan serve`                         |

Example:

```bash
cd backend/fastify
npm install
npm run dev
```

Versions, project structure and the framework concepts of each backend are described in the `README.md` of its folder.