# Entry point and routing

## Entry point

`main.ts` starts the app with `bootstrapApplication`. It takes the root component, `App`, and an application config with the providers. The shared SCSS is not imported here: it is listed as a global style in `angular.json` and imported by `styles.scss`.

```ts [frontend/angular/src/main.ts]
<!--@include: @/../frontend/angular/src/main.ts{1,6}-->
```

## Application config

`appConfig` lists the **providers** that are available in the whole app. In this project these are the HTTP client (which uses the browser's `fetch`) and the router. `withComponentInputBinding()` makes the router pass route parameters such as `:id` to components as inputs.

```ts [frontend/angular/src/app/app.config.ts]
<!--@include: @/../frontend/angular/src/app/app.config.ts{6,14}-->
```

## The route table

The routes are a plain array of objects, passed to `provideRouter`. In this project:

- `component` is the page component of a route.
- `:id` is a **route parameter**.
- `/` and every unknown path (`**`) **redirect** to `/tasks`. `pathMatch: 'full'` makes the empty path match only the exact root.

```ts [frontend/angular/src/app/app.routes.ts]
<!--@include: @/../frontend/angular/src/app/app.routes.ts{7,20}-->
```

## The root component and `<router-outlet>`

The root component renders what every page shares, the navigation bar, and a `<router-outlet>` where the component of the matched route is rendered. There is no separate layout route as in React.

`routerLink` creates the links. `routerLinkActive="active"` adds the `active` class when the link points at the current route, and `exact: true` makes `/tasks` inactive on `/tasks/new`.

```html [frontend/angular/src/app/app.html]
<!--@include: @/../frontend/angular/src/app/app.html{1,16}-->
```

The component lists `RouterLink`, `RouterLinkActive` and `RouterOutlet` in its `imports`, so the template can use them:

```ts [frontend/angular/src/app/app.ts]
<!--@include: @/../frontend/angular/src/app/app.ts{5,15}-->
```

## Route parameters and navigation

Because of `withComponentInputBinding()`, the `:id` of the URL arrives in the detail page as a **signal input** with the same name. After a delete the page navigates to the list with the injected `Router`:

```ts [frontend/angular/src/app/pages/task-detail-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/task-detail-page.ts{18,25}-->
```

```ts [frontend/angular/src/app/pages/task-detail-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/task-detail-page.ts{41,52}-->
```

The edit page uses the same input, and navigates back to the detail page after saving:

```ts [frontend/angular/src/app/pages/edit-task-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/edit-task-page.ts{22,22}-->
```

```ts [frontend/angular/src/app/pages/edit-task-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/edit-task-page.ts{35,38}-->
```

## Lazy loading

The statistics page is loaded lazily. `loadComponent` is a function that imports the module, so its code is split into its own chunk and only downloaded when the user first opens `/stats`.

```ts [frontend/angular/src/app/app.routes.ts]
<!--@include: @/../frontend/angular/src/app/app.routes.ts{14,18}-->
```

The page is exported by name from its module, which is what the `then` callback picks up:

```ts [frontend/angular/src/app/pages/stats-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/stats-page.ts{10,17}-->
```

The page also waits about one second before it shows its data, so the loading indicator is visible. How that works is on the [Data fetching](./data-fetching) page.
