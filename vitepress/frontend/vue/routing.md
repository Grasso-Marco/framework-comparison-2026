# Entry point and routing

## Entry point

`main.ts` creates the application from the root component `App.vue`, installs the router as a plugin with `use` and mounts the app into the `<div id="app">` of `index.html`. The shared SCSS is imported here once, so it applies to the whole app.

```ts [frontend/vue/src/main.ts]
<!--@include: @/../frontend/vue/src/main.ts{1,6}-->
```

## The route table

Vue Router is created with `createRouter`. The route table is an array of objects, each with a `path` and a `component`. `createWebHistory` uses the browser's history API, so the URLs have no `#`. In contrast to React there is no parent route here, the layout is the root component (see below).

```ts [frontend/vue/src/router.ts]
<!--@include: @/../frontend/vue/src/router.ts{7,20}-->
```

- `component` is the page component of a route.
- `:id` is a **route parameter**. `tasks/new` is listed before `tasks/:id`, but Vue Router ranks static segments higher in any case.
- `/` and every unknown path (`/:pathMatch(.*)*`, a catch-all) **redirect** to `/tasks`. In this project this is the `redirect` property of a route, no loader is needed.

## Layout

`App.vue` is the root component and the layout. It renders what every page shares, the navigation bar, and a `<RouterView>` where the component of the matched route is rendered.

`<RouterLink>` is a link that knows whether it points at the current route. `exact-active-class="active"` adds the `active` class only on an exact match, so `/tasks` is inactive on `/tasks/new`.

```vue [frontend/vue/src/App.vue]
<!--@include: @/../frontend/vue/src/App.vue{9,28}-->
```

## Route parameters and navigation

The detail page reads the `:id` of the URL from `useRoute()`. After a delete it navigates to the list with `router.push`, the function of `useRouter()`:

```vue [frontend/vue/src/pages/TaskDetailPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskDetailPage.vue{11,30}-->
```

The edit page uses the same two composables, and navigates back to the detail page after saving:

```vue [frontend/vue/src/pages/EditTaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/EditTaskPage.vue{9,17}-->
```

## Lazy loading

The statistics page is loaded lazily. The `component` of a route can be a function that returns a dynamic `import()`, so its code is split into its own file by Vite and only downloaded when the user first opens `/stats`. All other pages are imported at the top of `router.ts`.

```ts [frontend/vue/src/router.ts]
<!--@include: @/../frontend/vue/src/router.ts{16,17}-->
```

The page also waits about one second before it shows its data, so the loading indicator is visible. How that works is on the [Data fetching](./data-fetching) page.
