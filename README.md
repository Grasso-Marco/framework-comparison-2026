# FrameworkComparison2026

The same ToDo task list application, built once per framework, to compare the core frontend and backend concepts of each one. All implementations behave identically and expose the same API, so any difference in the code comes from the framework and not from the requirements.

| Layer    | Frameworks                                               | ORM / data access                                          |
| -------- | -------------------------------------------------------- | ---------------------------------------------------------- |
| Frontend | React, Vue, Angular, Solid (all TypeScript)              | none (built-in `fetch`, built-in state management only)    |
| Backend  | Fastify, FastAPI, NestJS, ASP.NET (C#), Symfony (PHP), Django, Laravel (PHP) | Drizzle, SQLAlchemy, TypeORM, Entity Framework Core, Doctrine, Django ORM, Eloquent |

Every frontend works with every backend. Pick one of each and start them.

> **Status:** Done: database, all seven backends, all four frontends (React as the reference, Vue, Angular, Solid) the shared SCSS and the VitePress documentation.

## Folder layout

```
FrameworkComparison2026/
  README.md
  AGENTS.md
  LICENSE
  .gitignore
  database/
    schema.sql          the one and only schema definition
    seed.sh             resets tasks.db from schema.sql plus test data
    tasks.db            shared SQLite file (committed)
  backend/
    fastify/  fastapi/  nestjs/  aspnet/  symfony/  django/  laravel/
  frontend/
    react/  vue/  angular/  solid/
    shared/             shared SCSS (variables, base styles)
  vitepress/            documentation site: the core concepts of every framework
```

Each backend and frontend folder has its own `README.md` with framework-specific notes.

## Prerequisites

| Tool                    | Needed for                                  |
| ----------------------- | ------------------------------------------- |
| Node.js (current LTS) and npm | all frontends, Fastify, NestJS        |
| uv (and Python)         | FastAPI, Django                             |
| PHP and Composer        | Symfony, Laravel                            |
| .NET SDK                | ASP.NET                                     |
| bash and the `sqlite3` CLI | `database/seed.sh`                       |

You only need the tools of the backend and frontend you want to run. On Windows run `seed.sh` from Git Bash or WSL.

Exact framework versions are listed in the README of each folder.

## Database setup

All backends share one SQLite file, `database/tasks.db`. It is committed, so you can skip this step and start right away. To (re)create it with fresh test data:

```bash
bash database/seed.sh
```

The script drops and recreates the table from `database/schema.sql` and inserts 20 test tasks covering all statuses and priorities (some without due date or description). The file is reset in place, not deleted, so it can be run as often as you like, even while a backend is running (ids restart at 1).

Rules:

- The schema is defined **only** in `database/schema.sql`.
- No ORM creates, migrates or syncs the schema. Every ORM maps onto the existing `tasks` table.
- The `-wal` and `-shm` files SQLite creates at runtime are git-ignored. `tasks.db` is not.

### Table `tasks`

| Column              | Type     | Notes                                           |
| ------------------- | -------- | ----------------------------------------------- |
| `id`                | integer  | primary key, autoincrement                      |
| `title`             | text     | required, not blank                             |
| `description_short` | text     | optional                                        |
| `description_long`  | text     | optional                                        |
| `status`            | text     | `new` \| `doing` \| `done`, default `new`       |
| `priority`          | text     | `low` \| `medium` \| `high`, required           |
| `date_created`      | datetime | set by the backend, never by the client         |
| `due_date`          | date     | optional                                        |

## Ports

| Component | Port | URL                              |
| --------- | ---- | -------------------------------- |
| Backend (any of the seven, one at a time) | 8000 | http://localhost:8000 |
| React     | 3001 | http://localhost:3001            |
| Vue       | 3002 | http://localhost:3002            |
| Angular   | 3003 | http://localhost:3003            |
| Solid     | 3004 | http://localhost:3004            |

All seven backends use port 8000, so start only one at a time. Frontend ports are fixed and the dev server fails instead of picking another port if one is taken, so several frontends can run side by side.

Interactive API docs (Scalar) are served by every backend at http://localhost:8000/docs.

## Starting a backend

Run the commands from the backend's folder. All seven backends are implemented. Symfony needs PHP 8.4 or newer and Laravel PHP 8.3 or newer. `php -S` and `php artisan serve` print their own request lines. A short install and start guide for every backend is in [`backend/README.md`](backend/README.md).

| Backend | Commands                                                        |
| ------- | --------------------------------------------------------------- |
| Fastify | `npm install` then `npm run dev`                                |
| FastAPI | `uv sync` then `uv run fastapi dev --port 8000`                 |
| NestJS  | `npm install` then `npm run start:dev`                          |
| ASP.NET | `dotnet run`                                                    |
| Symfony | `composer install` then `php -S localhost:8000 -t public` |
| Django  | `uv sync` then `uv run python manage.py runserver 8000`     |
| Laravel | `composer install` then `php artisan serve`                 |

npm 12 blocks dependency install scripts by default. The projects therefore only use packages with prebuilt binaries (for example `@libsql/client` instead of `better-sqlite3` in Fastify).

## Starting a frontend

All four frontends use the same commands, run from the frontend's folder (for example `frontend/react`):

```bash
npm install
npm run dev
```

The API base URL is read from an environment variable and defaults to `http://localhost:8000/api`. The Vite based frontends use `VITE_API_BASE_URL` (see `.env.example` in the frontend folder, copy it to `.env.local` to override). Angular has no `.env` mechanism: its URL is set in `src/environments/environment.ts` (`apiBaseUrl`).

Routes: `/` and any unknown path redirect to `/tasks`; `/tasks`, `/tasks/new`, `/tasks/:id`, `/tasks/:id/edit` (reuses the form of the new page) and `/stats` (lazy loaded, about 1 second simulated delay).

The backends allow CORS for `http://localhost:3001` to `http://localhost:3004`.

## API contract summary

Base path: `/api`. JSON uses camelCase. Dates are ISO 8601.

### Task object

```json
{
  "id": 1,
  "title": "Write API contract",
  "descriptionShort": "Document endpoints, payloads and error format",
  "descriptionLong": null,
  "status": "doing",
  "priority": "high",
  "dateCreated": "2026-10-08T10:30:00Z",
  "dueDate": "2026-10-15"
}
```

- `dateCreated`: UTC date and time (`YYYY-MM-DDTHH:mm:ssZ`), set by the backend.
- `dueDate`: date only (`YYYY-MM-DD`) or `null`.
- Optional fields are returned as `null` when empty.

### Endpoints

| Method | Path              | Description        | Success          | Errors        |
| ------ | ----------------- | ------------------ | ---------------- | ------------- |
| GET    | `/api/tasks`      | list all tasks     | 200 task array   |               |
| POST   | `/api/tasks`      | create a task      | 201 task         | 400, 422      |
| GET    | `/api/tasks/{id}` | get one task       | 200 task         | 400, 404      |
| PUT    | `/api/tasks/{id}` | update a task      | 200 task         | 400, 404, 422 |
| DELETE | `/api/tasks/{id}` | delete a task      | 204 no content   | 400, 404      |

`GET /api/tasks` returns all tasks ordered by `id` ascending (filtering and sorting happen in the frontend).

### Request body (POST and PUT)

PUT replaces the whole task, so it takes the same body as POST.

| Field              | Type            | Rules                                            |
| ------------------ | --------------- | ------------------------------------------------ |
| `title`            | string          | required, not blank, at most 120 characters      |
| `descriptionShort` | string or null  | optional, at most 255 characters                 |
| `descriptionLong`  | string or null  | optional, at most 5000 characters                |
| `status`           | string          | `new`, `doing` or `done`, defaults to `new`      |
| `priority`         | string          | required, `low`, `medium` or `high`              |
| `dueDate`          | string or null  | optional, valid date `YYYY-MM-DD`                |

`id` and `dateCreated` sent by the client are ignored. Blank optional strings are stored as `null`. The title is trimmed.

### Error body

All errors, including 404, use the same shape:

```json
{
  "message": "Validation failed",
  "errors": [
    { "field": "title", "message": "Title is required" }
  ]
}
```

- `422`: validation failed (`errors` lists each invalid field).
- `400`: malformed request (invalid JSON or a non-numeric `id`); `errors` is empty.
- `404`: task not found; `errors` is empty.

## Documentation

The `vitepress/` folder is a [VitePress](https://vitepress.dev) site with a backend and a frontend section. Every framework has its own pages (bootstrap, routing, validation, ORM, errors, CORS and docs for backends; routing, components, state, data fetching, forms for frontends). All code on the pages is included from the real source files. Nothing is made up for the documentation.

```bash
cd vitepress
npm install
npm run dev       # http://localhost:5173
```

## More information

- Rules for AI coding agents: [AGENTS.md](AGENTS.md)
- License: [MIT](LICENSE)
