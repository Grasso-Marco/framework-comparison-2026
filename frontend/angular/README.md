# Frontend: Angular

Same look and behavior as the React reference implementation.

## Versions

| Package           | Version |
| ----------------- | ------- |
| Node.js / npm     | 24 / 12 |
| Angular (core, router, forms, common) | 22.3 |
| Angular CLI / `@angular/build` | 22.3 |
| RxJS              | 7.8 (only used internally by `HttpClient`) |
| TypeScript        | 6.0 (the version supported by Angular 22) |
| Sass              | built into `@angular/build` |

## Run

```bash
npm install
npm run dev     # ng serve, http://localhost:3003 (fails if the port is taken)
npm run build
```

`npm install` may print a warning that an install script (`@parcel/watcher`) was blocked (npm 12 default). It is optional and can be ignored.

The port 3003 is set in `angular.json` (`serve.options.port`). The API URL defaults to `http://localhost:8000/api` and is set in `src/environments/environment.ts` (`apiBaseUrl`). Angular has no `.env` mechanism, so edit that file to point at another backend.

## Structure

```
src/
  main.ts                    bootstraps the app
  styles.scss                imports ../../shared/styles/main.scss
  environments/              environment.ts (API base URL)
  app/
    app.ts, app.html         root component: navbar + <router-outlet>
    app.config.ts            providers (router, HttpClient)
    app.routes.ts            route table, redirects, lazy StatsPage
    api/task.ts              Task types, ApiError
    services/                TaskService (HttpClient), ThemeService
    lib/                     labels, date formatting, form validation
    components/              TaskForm, badges, loading-state, error-state
    pages/                   task-page, task-detail-page, new-task-page, edit-task-page, stats-page
```

## Concepts

- **Routing**: `provideRouter` with a route table. The root component renders the navbar and a `<router-outlet>`. `routerLinkActive="active"` sets the active class. `withComponentInputBinding()` passes `:id` to the page as a signal input, `Router.navigate` navigates after saving or deleting. `/` and unknown paths redirect to `/tasks`.
- **Lazy loading**: the `stats` route uses `loadComponent: () => import(...)`, so the Stats chunk is downloaded on first visit. The page waits about one second to show the loading indicator.
- **Reactivity / state**: signals (`signal`, `computed`, `input`) for filters, theme and derived data. `rxResource` loads data and exposes `value`, `isLoading`, `error` and `reload()`.
- **Dependency injection**: `inject()` gets `TaskService` (providedIn root, wraps `HttpClient`) and `ThemeService`.
- **Forms**: Signal Forms (`@angular/forms/signals`): `form()` over a model signal, the `[formField]` directive on the inputs, `validate()` rules with the same messages as the backend, `submit()` on submit. `422` field errors from the API are mapped back onto the fields. `TaskForm` is shared by the new and edit pages.
- **Theme**: `ThemeService` follows `prefers-color-scheme` by default. A manual toggle is stored in `localStorage` (`theme`) and sets `data-theme` on `<html>`, which the shared SCSS reacts to.
- **Styles**: only the shared SCSS from `frontend/shared/styles`. The components have no styles of their own.
