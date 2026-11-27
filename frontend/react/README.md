# Frontend: React

Reference implementation of the task list SPA. All other frontends must look and behave like this one.

## Versions

| Package           | Version |
| ----------------- | ------- |
| Node.js / npm     | 24 / 12 |
| React / React DOM | 19.3    |
| React Router      | 8.5 (data router, `react-router`) |
| Vite              | 8.4     |
| `@vitejs/plugin-react` | 6.3 |
| TypeScript        | 7.0     |
| Sass              | 1.108   |

## Run

```bash
npm install
npm run dev     # http://localhost:3001 (fails if the port is taken)
npm run build
```

`npm install` may print a warning that the install script of `@parcel/watcher` was blocked (npm 12 default). It is an optional part of Sass used only for `sass --watch` and can be ignored.

The API URL defaults to `http://localhost:8000/api`. To change it, copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL`.

## Structure

```
src/
  main.tsx           mounts <RouterProvider>, imports ../../shared/styles/main.scss
  router.tsx         route table, redirects, lazy StatsPage
  api/tasks.ts       fetch wrapper, Task types, ApiError
  hooks/             useFetch (loading/error/reload), useTheme (light/dark)
  lib/               labels, date formatting, form validation
  components/        Layout (navbar + Outlet), TaskForm, Badges, StateViews
  pages/             TaskPage, TaskDetailPage, NewTaskPage, EditTaskPage, StatsPage
```

## Concepts

- **Routing**: `createBrowserRouter` with a layout route (`Layout` renders the navbar and an `<Outlet>`). `<NavLink>` sets the `active` class, `useParams` reads `:id`, `useNavigate` navigates after saving or deleting. `/` and unknown paths redirect to `/tasks`.
- **Lazy loading**: the `stats` route uses `lazy: () => import(...)`, so the Stats chunk is downloaded on first visit. The page waits about one second (`Promise.all` with a timer) to show the loading indicator.
- **Reactivity / state**: `useState` for filters, form values and theme, `useMemo` for the filtered list, a custom `useFetch` hook for loading, error and retry.
- **Forms**: controlled inputs in `TaskForm`, which is shared by the new and edit pages. Validation runs on submit with the same rules as the backend. `422` field errors from the API are mapped back onto the fields.
- **Theme**: `useTheme` follows `prefers-color-scheme` by default. A manual toggle is stored in `localStorage` (`theme`) and sets `data-theme` on `<html>`, which the shared SCSS reacts to.
- **Styles**: only the shared SCSS from `frontend/shared/styles` (plain global classes such as `.btn`, `.card`, `.task-card`). The components have no styles of their own, so every frontend can reuse the same markup classes.
