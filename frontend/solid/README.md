# Frontend: Solid

Same look and behavior as the React reference implementation. Built with **Solid 2**, which changes several APIs compared to Solid 1.x (async primitives, `Loading` / `Errored` boundaries, two-phase effects, a new router API).

## Versions

| Package           | Version |
| ----------------- | ------- |
| Node.js / npm     | 24 / 12 |
| `solid-js`        | 2.0     |
| `@solidjs/web`    | 2.0 (`render`, JSX types) |
| `@solidjs/router` | 2.0     |
| `@solidjs/vite-plugin` | 3.0 (replaces `vite-plugin-solid`) |
| Vite              | 8.4     |
| TypeScript        | 7.0     |
| Sass              | 1.108   |

## Run

```bash
npm install
npm run dev     # http://localhost:3004 (fails if the port is taken)
npm run build
```

`npm install` may print a warning that the install script of `@parcel/watcher` was blocked (npm 12 default). It is an optional part of Sass used only for `sass --watch` and can be ignored.

The API URL defaults to `http://localhost:8000/api`. To change it, copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL`.

## Structure

```
src/
  index.tsx          renders <Router> with the Layout, imports ../../shared/styles/main.scss
  router.tsx         route table (createRouter + defineRoutes), redirects, lazy StatsPage
  api/tasks.ts       fetch wrapper, Task types, ApiError
  hooks/useTheme.ts  light/dark theme
  lib/               labels, date formatting, form validation
  components/        Layout (navbar), TaskForm, Badges, StateViews (LoadingState, ErrorState, AsyncBoundary)
  pages/             TaskPage, TaskDetailPage, NewTaskPage, EditTaskPage, StatsPage
```

## Concepts

- **Routing**: `createRouter({ routes: defineRoutes([...]) })` returns a `Router` component. Its function child is the layout, which renders the matched page as `props.children`. Plain `<a href>` links are handled by the router, `useLinkState` marks the active nav link, `useParams` reads `:id`, `useNavigate` navigates after saving or deleting. `/` and unknown paths (`*404`) redirect to `/tasks`.
- **Lazy loading**: the `/stats` route uses `lazy(() => import(...))`, so the Stats chunk is downloaded on first visit. The page waits about one second to show the loading indicator.
- **Reactivity / state**: `createSignal` for filters and theme, `createMemo` for the filtered list. A memo that returns a promise reads like a plain value (async reactivity). `<Loading>` shows a fallback while it is pending and `<Errored>` shows one when it fails (`AsyncBoundary` combines both, the Retry button resets it). Components never destructure props, so they stay reactive.
- **Forms**: `createStore` holds the form values (derived from the task when editing). Validation runs on submit with the same rules as the backend. `422` field errors from the API are mapped back onto the fields. `TaskForm` is shared by the new and edit pages.
- **Effects**: `createEffect(compute, apply)` has two phases. The first tracks the signals, the second applies the side effect (setting `data-theme`). `onSettled` replaces `onMount`.
- **Theme**: `useTheme` follows `prefers-color-scheme` by default. A manual toggle is stored in `localStorage` (`theme`) and sets `data-theme` on `<html>`, which the shared SCSS reacts to.
- **Styles**: only the shared SCSS from `frontend/shared/styles`. The components have no styles of their own.
