# Angular

Angular is a framework for building user interfaces from **components**: TypeScript classes with a decorator and an HTML template. Unlike React, Angular ships the router, the HTTP client, forms and dependency injection itself. The Angular frontend is a plain single page application built with Angular 22, using **signals** for state, **Signal Forms** for the form and no external state library. It looks and behaves like the React reference.

All code on these pages is included from the real files in `frontend/angular`. The line numbers refer to those files.

## Pages

| Page                                              | Concept                                                        |
| ------------------------------------------------- | -------------------------------------------------------------- |
| [Entry point and routing](./routing)              | `bootstrapApplication`, providers, route table, `<router-outlet>`, lazy loading |
| [Components](./components)                        | components, inputs, outputs, content projection, `@if` / `@for` |
| [State, reactivity and theme](./state)            | `signal`, `computed`, `effect`, injectable theme service       |
| [Data fetching](./data-fetching)                  | `HttpClient`, `TaskService`, `rxResource`, loading, error and retry |
| [Forms and validation](./forms)                   | Signal Forms, validation rules, API errors, `submit()`         |

## Versions

| Package           | Version |
| ----------------- | ------- |
| Node.js / npm     | 24 / 12 |
| Angular (core, router, forms, common) | 22.3 |
| Angular CLI / `@angular/build` | 22.3 |
| RxJS              | 7.8 (only used internally by `HttpClient`) |
| TypeScript        | 6.0 (the version supported by Angular 22) |
| Sass              | built into `@angular/build` |

## Project structure

```
frontend/angular/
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

## Build tooling

The project is built and served by the Angular CLI with the `@angular/build` builders. The port of the dev server is set in `angular.json`, and the server does not switch to another port if it is taken.

```json [frontend/angular/angular.json]
<!--@include: @/../frontend/angular/angular.json{82,96}-->
```

Angular has no `.env` mechanism. The API base URL is a constant in `src/environments/environment.ts`, which the API service imports (see [Data fetching](./data-fetching)).

```ts [frontend/angular/src/environments/environment.ts]
<!--@include: @/../frontend/angular/src/environments/environment.ts{1,4}-->
```

## Styling

All frontends use the same SCSS from `frontend/shared/styles`. The components have no styles of their own, they only use the global classes (`.btn`, `.card`, `.task-card`, ...). The global `styles.scss` imports the shared styles once and adds one rule for the root element, because component host elements are inline by default.

```scss [frontend/angular/src/styles.scss]
<!--@include: @/../frontend/angular/src/styles.scss{1,6}-->
```

Light and dark colors are CSS custom properties. The shared SCSS switches them by the `data-theme` attribute on `<html>`, or by the system setting if no attribute is set (see [State, reactivity and theme](./state)).

```scss [frontend/shared/styles/_base.scss]
<!--@include: @/../frontend/shared/styles/_base.scss{12,27}-->
```

## Running

```bash
cd frontend/angular
npm install
npm run dev     # ng serve, http://localhost:3003
```

The API URL defaults to `http://localhost:8000/api`. Edit `src/environments/environment.ts` to change it.
