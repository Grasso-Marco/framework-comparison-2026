# Components

A Solid component is a function that takes an object of **props** and returns JSX. In this project components never destructure their props, they always read `props.something`, so they stay reactive. The task list is built from a few small components that are used by the pages.

## Components with props

The badges are the smallest components. Each takes one typed prop and renders one element. The class name is built from the prop, so `status="done"` gives `badge badge--status-done`:

```tsx [frontend/solid/src/components/Badges.tsx]
<!--@include: @/../frontend/solid/src/components/Badges.tsx{1,9}-->
```

Props are described with a TypeScript type. The types of the values come from the API layer, so a badge cannot be given an invalid status.

## Optional props and children

`ErrorState` shows an error message. The retry button is optional: it only renders if the `onRetry` function prop was passed. `children` lets the caller add anything below the message, for example a link.

```tsx [frontend/solid/src/components/StateViews.tsx]
<!--@include: @/../frontend/solid/src/components/StateViews.tsx{14,32}-->
```

`AsyncBoundary` wraps loading and error handling (see [Data fetching](./data-fetching)). It has an `errorExtra` prop that ends up as the `children` of `ErrorState`. The edit page uses it to add a link, and passes the page content as its own `children`:

```tsx [frontend/solid/src/pages/EditTaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/EditTaskPage.tsx{18,26}-->
```

`LoadingState` is a plain component with a single `message` prop:

```tsx [frontend/solid/src/components/StateViews.tsx]
<!--@include: @/../frontend/solid/src/components/StateViews.tsx{5,12}-->
```

## Conditional rendering

Solid has a control flow component for conditions: `<Show>` renders its children when `when` is truthy and the `fallback` otherwise. The task page shows the list, or an empty state with a message that depends on whether filters are active. Loading and error are handled by the `AsyncBoundary` around it.

```tsx [frontend/solid/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/TaskPage.tsx{77,114}-->
```

`Show` without a `fallback` is used for optional parts, like the short description of a task card or the delete error on the detail page.

## Rendering lists

`<For each={...}>` renders a list. Its child is a function that is called once per item and receives the item. The status and priority filters build their options from the same arrays:

```tsx [frontend/solid/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/TaskPage.tsx{45,75}-->
```

The task cards are rendered with `For` over the filtered list:

```tsx [frontend/solid/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/TaskPage.tsx{89,112}-->
```

## Composition

Pages are made of components and plain elements. The statistics page defines a small component in the same file and reuses it for every card:

```tsx [frontend/solid/src/pages/StatsPage.tsx]
<!--@include: @/../frontend/solid/src/pages/StatsPage.tsx{12,19}-->
```

```tsx [frontend/solid/src/pages/StatsPage.tsx]
<!--@include: @/../frontend/solid/src/pages/StatsPage.tsx{29,58}-->
```

The form is one component, `TaskForm`, shared by the new and the edit page. The page decides what happens on submit by passing a function prop. See [Forms and validation](./forms).

```tsx [frontend/solid/src/pages/NewTaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/NewTaskPage.tsx{5,21}-->
```
