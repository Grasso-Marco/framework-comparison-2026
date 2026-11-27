# Entry point and routing

## Entry point

`index.tsx` renders the app into the `<div id="root">` of `index.html` with `render` from `@solidjs/web`. In this project the router component is the root of the tree. Its function child is the layout, which receives the router's props and renders the matched page. The shared SCSS is imported here once, so it applies to the whole app.

```tsx [frontend/solid/src/index.tsx]
<!--@include: @/../frontend/solid/src/index.tsx{1,7}-->
```

## The route table

In this project `createRouter` creates one router instance from a route table, and `defineRoutes` describes the routes as an array of objects. The result is the `Router` component used in the entry point.

```tsx [frontend/solid/src/router.tsx]
<!--@include: @/../frontend/solid/src/router.tsx{17,29}-->
```

- `component` is the page component of a route.
- `:id` is a **route parameter**.
- `/` and every unknown path (`*404`) use a `Redirect` component that navigates to `/tasks`.

## Redirects

`Redirect` calls the function from `useNavigate()` with `replace: true`, so the redirecting URL does not stay in the browser history, and renders nothing.

```tsx [frontend/solid/src/router.tsx]
<!--@include: @/../frontend/solid/src/router.tsx{11,15}-->
```

## Layout

The layout component renders what every page shares, the navigation bar. The page of the matched route arrives as `props.children`. The `Loading` boundary around it is explained on the [Data fetching](./data-fetching) page.

`NavLink` is a small component around a plain `<a href>`, which the router handles. `useLinkState` tells whether the link points at the current route, and the component sets the `active` class from that. `end: true` makes `/tasks` inactive on `/tasks/new`.

```tsx [frontend/solid/src/components/Layout.tsx]
<!--@include: @/../frontend/solid/src/components/Layout.tsx{5,13}-->
```

```tsx [frontend/solid/src/components/Layout.tsx]
<!--@include: @/../frontend/solid/src/components/Layout.tsx{15,43}-->
```

## Route parameters and navigation

The detail page reads the `:id` of the URL with `useParams()`. After a delete it navigates to the list with the function from `useNavigate()`:

```tsx [frontend/solid/src/pages/TaskDetailPage.tsx]
<!--@include: @/../frontend/solid/src/pages/TaskDetailPage.tsx{9,28}-->
```

The edit page uses the same hooks, and navigates back to the detail page after saving:

```tsx [frontend/solid/src/pages/EditTaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/EditTaskPage.tsx{7,16}-->
```

## Lazy loading

The statistics page is loaded lazily. `lazy` from `solid-js` takes a function that imports the module, so its code is split into its own file by Vite and only downloaded when the user first opens `/stats`. The lazy component is then used like any other as the `component` of the route.

```tsx [frontend/solid/src/router.tsx]
<!--@include: @/../frontend/solid/src/router.tsx{8,9}-->
```

The page is the default export of its module, which is what `lazy` picks up:

```tsx [frontend/solid/src/pages/StatsPage.tsx]
<!--@include: @/../frontend/solid/src/pages/StatsPage.tsx{21,23}-->
```

The first download of a lazy page needs a `Loading` boundary above it, which the layout provides (see above). The page also waits about one second before it shows its data, so the loading indicator is visible. How that works is on the [Data fetching](./data-fetching) page.
