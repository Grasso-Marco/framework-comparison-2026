# Solid

Solid is a library for building user interfaces with JSX and **fine-grained reactivity**: state lives in signals, and the parts of the page that read a signal update when it changes. The Solid frontend is a plain single page application built with Vite, **Solid 2** and `@solidjs/router` 2, with only Solid's built-in state management. Solid 2 changes several APIs compared to Solid 1.x (async primitives, `Loading` / `Errored` boundaries, two-phase effects, a new router API), so these pages only show what this project uses.

All code on these pages is included from the real files in `frontend/solid`. The line numbers refer to those files.

## Pages

| Page                                              | Concept                                                        |
| ------------------------------------------------- | -------------------------------------------------------------- |
| [Entry point and routing](./routing)              | rendering the app, route table, layout, lazy loading           |
| [Components](./components)                        | function components, props, children, `Show` and `For`         |
| [State, reactivity and theme](./state)            | signals, memos, effects, store, theme                          |
| [Data fetching](./data-fetching)                  | API client, async memo, `Loading` and `Errored`, retry         |
| [Forms and validation](./forms)                   | store-bound inputs, validation on submit, API errors           |

## Versions

| Package                | Version |
| ---------------------- | ------- |
| Node.js / npm          | 24 / 12 |
| `solid-js`             | 2.0     |
| `@solidjs/web`         | 2.0 (`render`, JSX types) |
| `@solidjs/router`      | 2.0     |
| `@solidjs/vite-plugin` | 3.0 (replaces `vite-plugin-solid`) |
| Vite                   | 8.4     |
| TypeScript             | 7.0     |
| Sass                   | 1.108   |

## Project structure

```
frontend/solid/
  src/
    index.tsx          renders <Router> with the Layout, imports the shared SCSS
    router.tsx         route table (createRouter + defineRoutes), redirects, lazy StatsPage
    api/tasks.ts       fetch wrapper, Task types, ApiError
    hooks/useTheme.ts  light/dark theme
    lib/               labels, date formatting, form validation
    components/        Layout (navbar), TaskForm, Badges, StateViews (LoadingState, ErrorState, AsyncBoundary)
    pages/             TaskPage, TaskDetailPage, NewTaskPage, EditTaskPage, StatsPage
```

## Build tooling

The dev server is Vite with `@solidjs/vite-plugin`. The port is fixed, and `strictPort` makes it fail instead of silently choosing another port. `fs.allow` lets the app import the shared SCSS from `frontend/shared`.

```ts [frontend/solid/vite.config.ts]
<!--@include: @/../frontend/solid/vite.config.ts{1,12}-->
```

## Styling

All frontends use the same SCSS from `frontend/shared/styles`. The components have no styles of their own, they only use the global classes (`.btn`, `.card`, `.task-card`, ...). The entry point imports the shared styles once (see [Entry point and routing](./routing)).

```scss [frontend/shared/styles/main.scss]
<!--@include: @/../frontend/shared/styles/main.scss{1,3}-->
```

Light and dark colors are CSS custom properties. The shared SCSS switches them by the `data-theme` attribute on `<html>`, or by the system setting if no attribute is set (see [State, reactivity and theme](./state)).

```scss [frontend/shared/styles/_base.scss]
<!--@include: @/../frontend/shared/styles/_base.scss{12,27}-->
```

## Running

```bash
cd frontend/solid
npm install
npm run dev     # http://localhost:3004
```

The API URL defaults to `http://localhost:8000/api`. Set `VITE_API_BASE_URL` (copy `.env.example` to `.env.local`) to change it.
