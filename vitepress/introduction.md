# The Task project

The project builds the same ToDo task list application several times, once per framework. All implementations behave identically and use the same API, so differences in the code come from the frameworks and not from the requirements.

| Part     | Frameworks                                                   |
| -------- | ------------------------------------------------------------ |
| Backend  | Fastify, FastAPI, NestJS, ASP.NET, Symfony, Django, Laravel  |
| Frontend | React, Vue, Angular, Solid                                   |

Any frontend works with any backend. All backends listen on port 8000 (only one runs at a time), the frontends use the ports 3001 (React), 3002 (Vue), 3003 (Angular) and 3004 (Solid).

## The database

All backends share one SQLite file, `database/tasks.db`. The schema is only defined in `database/schema.sql`. No ORM creates or migrates it, each ORM only **maps** onto the existing `tasks` table.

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

The database uses snake_case, the JSON of the API uses camelCase. The ORM mapping layer translates between the two.

## The API

Base path `/api`. All backends return the same status codes, validation messages and error body.

| Method | Path              | Success         | Errors        |
| ------ | ----------------- | --------------- | ------------- |
| GET    | `/api/tasks`      | 200 task array  |               |
| POST   | `/api/tasks`      | 201 task        | 400, 422      |
| GET    | `/api/tasks/{id}` | 200 task        | 400, 404      |
| PUT    | `/api/tasks/{id}` | 200 task        | 400, 404, 422 |
| DELETE | `/api/tasks/{id}` | 204 no content  | 400, 404      |

A task looks like this:

```json
{
  "id": 1,
  "title": "Set up project repository",
  "descriptionShort": "Create the repo and agree on branching rules",
  "descriptionLong": "Initialize the repository, add the license and document the branching strategy (trunk-based with short-lived feature branches).",
  "status": "done",
  "priority": "high",
  "dateCreated": "2026-10-05T08:15:00Z",
  "dueDate": "2026-10-12"
}
```

POST and PUT take the same body (`title`, `descriptionShort`, `descriptionLong`, `status`, `priority`, `dueDate`). `id` and `dateCreated` from the client are ignored. Every error response has the same body:

```json
{ "message": "Validation failed", "errors": [{ "field": "title", "message": "Title is required" }] }
```

| Status | Meaning                                                                      |
| ------ | ---------------------------------------------------------------------------- |
| `422`  | validation failed, one entry in `errors` per invalid field                   |
| `400`  | malformed request (invalid JSON, non-numeric id), `errors` is empty          |
| `404`  | task not found, `errors` is empty                                            |

Every backend also serves interactive API docs with [Scalar](https://scalar.com) at `/docs`, and allows CORS only for the four frontend origins.

## The frontend

All four frontends are plain single page applications in TypeScript. They look and behave identically, React is the reference. Each one has:

- a navigation bar with a light/dark toggle (the system setting is the default, a manual choice is saved in `localStorage`)
- a **task list** with instant text search, status and priority filters
- a **detail page**, a **form** to create and edit tasks, and a **statistics page** that is lazy loaded
- loading, empty and error states

The shared styles live in `frontend/shared/styles`. The components have no styles of their own.

## How these pages are organized

Every framework has its own section with the same set of pages in the same order, so a concept can be compared across frameworks. Each section starts with an overview page that has a table of contents. Where a framework does not use a concept in this project, the page says how the project solves it instead.

**Backend pages:** overview, bootstrap and dependency injection, routing and handlers, request validation, database access (ORM), error handling, CORS and API docs.

**Frontend pages:** overview, entry point and routing (including lazy loading), components, state, reactivity and theme, data fetching, forms and validation.

All code is included from the real files of the project, with the file path as the title of each block. Nothing is written just for the documentation.
