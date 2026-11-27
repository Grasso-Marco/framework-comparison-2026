# AGENTS.md

Rules for AI coding agents working in this repository.

## Purpose

This project builds the same ToDo task list application several times, once per framework, to compare the core frontend and backend concepts of each framework. All implementations must behave identically and expose the same API, so differences in the code come from the frameworks, not from the requirements.

- Frontends: React, Vue, Angular, Solid (TypeScript, plain SPAs)
- Backends: Fastify, FastAPI, NestJS, ASP.NET (C#), Symfony (PHP), Django (Python), Laravel (PHP)

## Principles

- **Keep it simple. Do not over-engineer.** No extra layers, abstractions, libraries or features beyond what is specified.
- Write idiomatic code for each framework. Add short comments where a core concept shows up (reactivity, routing, forms, dependency injection, validation, ORM mapping). Otherwise keep comments sparse.
- Use the latest stable versions available and check the official documentation instead of relying on memory. Record the version used in each folder's README.
- Update `README.md` and this file whenever something relevant changes.
- Out of scope: authentication, pagination, Docker, deployment, SSR, meta-frameworks, external state management libraries.

## Folder layout

```
FrameworkComparison2026/
  README.md  AGENTS.md  LICENSE  .gitignore   (one .gitignore for everything)
  database/    schema.sql, seed.sh, tasks.db
  backend/     fastify, fastapi, nestjs, aspnet, symfony, django, laravel   (plus a short README.md: install and start only)
  frontend/    react, vue, angular, solid, shared
  vitepress/   documentation site (VitePress)
```

- `frontend/shared/` holds the shared SCSS (variables, base styles) used by all frontends.
- Every backend and frontend folder has a short `README.md` (version used, project structure, how the framework concepts were applied).
- Do not add `.gitignore` files in subfolders. (Laravel needs `storage/framework/views` and `bootstrap/cache` to exist: they hold a `.gitkeep`, and the root `.gitignore` ignores their generated files.)

## Tooling

- TypeScript projects (all frontends, Fastify, NestJS): TypeScript, npm
- FastAPI, Django: Python, uv
- Symfony, Laravel: PHP, Composer
- ASP.NET: C#, dotnet CLI
- Frontends use SCSS, never plain CSS files. They use each framework's official router and only built-in state management.

## Database rules

- One shared SQLite file: `database/tasks.db`. It is committed to git. Only `database/*.db-wal` and `database/*.db-shm` are ignored.
- **The schema is only changed in `database/schema.sql`.** Never create, migrate or auto-sync the schema from an ORM or from application code (no `synchronize`, `create_all`, `EnsureCreated`, `schema:update`, migrations, or similar).
- Every ORM maps onto the existing `tasks` table: Drizzle (Fastify), SQLAlchemy (FastAPI), TypeORM (NestJS), Entity Framework Core (ASP.NET), Doctrine ORM (Symfony), Django ORM (Django), Eloquent (Laravel).
- `database/seed.sh` (bash and `sqlite3`) resets the database in place (the file is not deleted, so it works while a backend runs; `schema.sql` drops and recreates the table) from `schema.sql` and inserts about 20 test tasks. After changing `schema.sql` or the seed data, run it and commit the new `tasks.db`.
- Backends locate the file relative to their own folder (`../../database/tasks.db`).
- `date_created` is set by the backend and never by the client.

Table `tasks`:

| Column              | Type     | Notes                                     |
| ------------------- | -------- | ----------------------------------------- |
| `id`                | integer  | primary key, autoincrement                |
| `title`             | text     | required, not blank                       |
| `description_short` | text     | optional                                  |
| `description_long`  | text     | optional                                  |
| `status`            | text     | `new` / `doing` / `done`, default `new`   |
| `priority`          | text     | `low` / `medium` / `high`, required       |
| `date_created`      | datetime | set by the backend                        |
| `due_date`          | date     | optional                                  |

## Naming conventions

- JSON (API): **camelCase** (`descriptionShort`, `dateCreated`, `dueDate`).
- Database: **snake_case** (`description_short`, `date_created`, `due_date`).
- The ORM mapping layer translates between the two. Do not leak snake_case into JSON.
- Folder names are lowercase. Follow each framework's own file and class naming conventions inside its project.

## API contract

Base path `/api`. All backends must behave identically, including status codes, validation and the error body.

| Method | Path              | Success         | Errors        |
| ------ | ----------------- | --------------- | ------------- |
| GET    | `/api/tasks`      | 200 task array (ordered by `id`) | |
| POST   | `/api/tasks`      | 201 task        | 400, 422      |
| GET    | `/api/tasks/{id}` | 200 task        | 400, 404      |
| PUT    | `/api/tasks/{id}` | 200 task        | 400, 404, 422 |
| DELETE | `/api/tasks/{id}` | 204 no content  | 400, 404      |

Task JSON: `id`, `title`, `descriptionShort`, `descriptionLong`, `status`, `priority`, `dateCreated`, `dueDate`.

- `dateCreated`: UTC, `YYYY-MM-DDTHH:mm:ssZ`. `dueDate`: `YYYY-MM-DD` or `null`. Empty optional fields are `null`.
- POST and PUT take the same body (PUT replaces the whole task): `title` (required, not blank, max 120, trimmed), `descriptionShort` (optional, max 255), `descriptionLong` (optional, max 5000), `status` (`new`/`doing`/`done`, default `new`), `priority` (required, `low`/`medium`/`high`), `dueDate` (optional, valid `YYYY-MM-DD`).
- `id` and `dateCreated` from the client are ignored. Blank optional strings are stored as `null`.
- Every error response, including 404, has the body `{ "message": string, "errors": [ { "field": string, "message": string } ] }`.
  - `422` validation failed (one entry per invalid field)
  - `400` malformed request (invalid JSON, non-numeric id), `errors` is empty
  - `404` task not found, `errors` is empty
- Every backend serves interactive API docs with Scalar at `/docs`, generated from an OpenAPI spec.
- CORS allows exactly `http://localhost:3001` to `http://localhost:3004`.

If the contract changes, change it in `README.md` and here, then in all backends and frontends.

## Ports

| Component | Port |
| --------- | ---- |
| All backends (only one runs at a time) | 8000 |
| React     | 3001 |
| Vue       | 3002 |
| Angular   | 3003 |
| Solid     | 3004 |

Frontend ports are fixed. The dev server must fail instead of switching to another port if it is taken (for Vite: `strictPort: true`).

## Start commands

Database (re)creation, from the project root: `bash database/seed.sh`

Frontends, identical for all four, run from the frontend folder: `npm install` then `npm run dev`.

Documentation site, from the `vitepress/` folder: `npm install` then `npm run dev` (http://localhost:5173), `npm run build` to check it.

Backends (all confirmed, keep in sync with `README.md`). npm 12 blocks dependency install scripts, so prefer packages with prebuilt binaries (Fastify uses `@libsql/client`, not `better-sqlite3`):

| Backend | Commands                                                  |
| ------- | --------------------------------------------------------- |
| Fastify | `npm install`, `npm run dev`                              |
| NestJS  | `npm install`, `npm run start:dev`                        |
| FastAPI | `uv sync`, `uv run fastapi dev --port 8000`               |
| ASP.NET | `dotnet run`                                              |
| Symfony | `composer install`, `php -S localhost:8000 -t public`     |
| Django  | `uv sync`, `uv run python manage.py runserver 8000`     |
| Laravel | `composer install`, `php artisan serve`                 |

The API base URL is read by the frontends from an environment variable and defaults to `http://localhost:8000/api`. Vite based frontends (React, Vue, Solid) use `VITE_API_BASE_URL` and ship a `.env.example`. Angular has no `.env` mechanism: it uses `src/environments/environment.ts` (`apiBaseUrl`) and its port 3003 is set in `angular.json`.

Framework versions to keep in mind: Solid is v2 (`solid-js` 2, `@solidjs/web`, `@solidjs/router` 2, `@solidjs/vite-plugin`), Vue uses the Composition API, Angular uses signals and Signal Forms. Vue and Angular use TypeScript 6 (their tooling does not support TypeScript 7 yet).

## Documentation rules (`vitepress/`)

- VitePress site with a backend and a frontend section. Every framework has its own folder with the same pages: backends `index`, `bootstrap`, `routing`, `validation`, `database`, `errors`, `cors-and-docs`; frontends `index`, `routing`, `components`, `state`, `data-fetching`, `forms`. `index.md` is the table of contents. Sidebars are generated in `.vitepress/config.ts`.
- **Only real code, never copied.** A snippet is a fenced block that includes lines of a project file, titled with the project-relative path: `<!--@include: @/../backend/fastify/src/app.ts{18,28}-->`. Only explain concepts the project actually uses.
- When source code changes, check the line ranges of the pages that include it, and run `npm run build` in `vitepress/` (dead links and ranges past the end of a file fail the build).

## Frontend rules

**All frontends must look and behave identically.** React is the reference implementation. When a frontend differs from React in appearance or behavior, fix the frontend (or update React and all others together).

- Plain SPAs, official router, built-in state management only, SCSS, shared styles from `frontend/shared/`.
- Navigation bar on all pages with links and a light/dark toggle. The default is the system setting. A manual toggle overrides it and is persisted in `localStorage`.
- Routes: `/` redirects to `/tasks`; `/tasks` (TaskPage); `/tasks/new` (NewTaskPage); `/tasks/:id` (TaskDetailPage); `/tasks/:id/edit` (edit page, same form as NewTaskPage); unknown paths redirect to `/tasks`; `/stats` (StatsPage, lazy loaded, with an artificial delay of about 1 second and a loading indicator).
- TaskPage: list with title, short description, status, priority, due date and creation date. Text search (title and short description), status filter and priority filter, applied instantly on the client, no submit button, one "Clear filters" button. Loading state and empty state.
- TaskDetailPage: all details including the long description; Edit and Delete buttons; delete asks for confirmation and then returns to the list; Edit reuses the form of NewTaskPage.
- NewTaskPage: form with validation and error display; redirects to the list on success.
- StatsPage: total, counts per status and per priority, calculated from the task list.
- All pages handle API errors gracefully (message, and a retry where sensible).
