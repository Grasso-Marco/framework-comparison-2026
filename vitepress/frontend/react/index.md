# React

React is a library for building user interfaces from **components**: functions that take props and return JSX. The React frontend is the **reference implementation** of the task list. All other frontends have to look and behave like this one. It is a plain single page application built with Vite, React 19 and React Router 8, with only React's built-in state management.

All code on these pages is included from the real files in `frontend/react`. The line numbers refer to those files.

## Pages

| Page                                              | Concept                                                        |
| ------------------------------------------------- | -------------------------------------------------------------- |
| [Entry point and routing](./routing)              | mounting the app, route table, layout route, lazy loading      |
| [Components](./components)                        | function components, props, children, conditional rendering, lists |
| [State, reactivity and theme](./state)            | `useState`, `useMemo`, `useEffect`, custom hook for the theme  |
| [Data fetching](./data-fetching)                  | API client, `useFetch` hook, loading, error and retry          |
| [Forms and validation](./forms)                   | controlled inputs, validation on submit, API errors            |

## Versions

| Package                | Version |
| ---------------------- | ------- |
| Node.js / npm          | 24 / 12 |
| React / React DOM      | 19.3    |
| React Router           | 8.5 (data router, package `react-router`) |
| Vite                   | 8.4     |
| `@vitejs/plugin-react` | 6.3     |
| TypeScript             | 7.0     |
| Sass                   | 1.108   |

## Project structure

```
frontend/react/
  src/
    main.tsx           mounts <RouterProvider>, imports the shared SCSS
    router.tsx         route table, redirects, lazy StatsPage
    api/tasks.ts       fetch wrapper, Task types, ApiError
    hooks/             useFetch (loading/error/reload), useTheme (light/dark)
    lib/               labels, date formatting, form validation
    components/        Layout (navbar + Outlet), TaskForm, Badges, StateViews
    pages/             TaskPage, TaskDetailPage, NewTaskPage, EditTaskPage, StatsPage
```

## Build tooling

The dev server is Vite. The port is fixed, and `strictPort` makes it fail instead of silently choosing another port. `fs.allow` lets the app import the shared SCSS from `frontend/shared`.

```ts [frontend/react/vite.config.ts]
<!--@include: @/../frontend/react/vite.config.ts{1,12}-->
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
cd frontend/react
npm install
npm run dev     # http://localhost:3001
```

The API URL defaults to `http://localhost:8000/api`. Set `VITE_API_BASE_URL` (copy `.env.example` to `.env.local`) to change it.
