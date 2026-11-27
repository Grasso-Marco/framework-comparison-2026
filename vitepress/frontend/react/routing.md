# Entry point and routing

## Entry point

`main.tsx` mounts the app into the `<div id="root">` of `index.html`. The router is the root of the component tree, and the shared SCSS is imported here once, so it applies to the whole app.

```tsx [frontend/react/src/main.tsx]
<!--@include: @/../frontend/react/src/main.tsx{1,11}-->
```

## The route table

React Router 8 is used as a **data router**. `createBrowserRouter` takes the route table as an array of objects. There is one parent route, `/`, whose component is the layout. All pages are its `children`.

```tsx [frontend/react/src/router.tsx]
<!--@include: @/../frontend/react/src/router.tsx{8,28}-->
```

- `Component` is the page component of a route.
- `:id` is a **route parameter**. `tasks/new` is listed before `tasks/:id`, but React Router ranks static segments higher in any case.
- `/` and every unknown path (`*`) **redirect** to `/tasks`. A `loader` that returns `redirect(...)` does this before anything is rendered.

## Layout route

The layout component renders what every page shares, the navigation bar, and an `<Outlet>` where the matched child route is rendered.

`<NavLink>` is a link that knows whether it points at the current route and adds the `active` class. `end` makes `/tasks` inactive on `/tasks/new`. `<Link>` is a link without that feature.

```tsx [frontend/react/src/components/Layout.tsx]
<!--@include: @/../frontend/react/src/components/Layout.tsx{4,38}-->
```

## Route parameters and navigation

The detail page reads the `:id` of the URL with `useParams()`. After a delete it navigates to the list with the function from `useNavigate()`:

```tsx [frontend/react/src/pages/TaskDetailPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskDetailPage.tsx{9,30}-->
```

The edit page uses the same hook, and navigates back to the detail page after saving:

```tsx [frontend/react/src/pages/EditTaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/EditTaskPage.tsx{9,13}-->
```

```tsx [frontend/react/src/pages/EditTaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/EditTaskPage.tsx{30,38}-->
```

## Lazy loading

The statistics page is loaded lazily. The `lazy` property of a route is an async function that imports the module, so its code is split into its own file by Vite and only downloaded when the user first opens `/stats`.

```tsx [frontend/react/src/router.tsx]
<!--@include: @/../frontend/react/src/router.tsx{20,24}-->
```

The page is exported by name from its module, which is what the route's `lazy` function picks up:

```tsx [frontend/react/src/pages/StatsPage.tsx]
<!--@include: @/../frontend/react/src/pages/StatsPage.tsx{21,23}-->
```

The page also waits about one second before it shows its data, so the loading indicator is visible. How that works is on the [Data fetching](./data-fetching) page.
