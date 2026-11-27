# Components

A React component is a function that takes an object of **props** and returns JSX. The task list is built from a few small components that are used by the pages.

## Components with props

The badges are the smallest components. Each takes one typed prop and renders one element. The class name is built from the prop, so `status="done"` gives `badge badge--status-done`:

```tsx [frontend/react/src/components/Badges.tsx]
<!--@include: @/../frontend/react/src/components/Badges.tsx{1,9}-->
```

Props are described with a TypeScript type. The types of the values come from the API layer, so a badge cannot be given an invalid status.

## Optional props and children

`ErrorState` shows an error message. The retry button is optional: it only renders if the `onRetry` function prop was passed. `children` lets the caller add anything below the message, for example a link.

```tsx [frontend/react/src/components/StateViews.tsx]
<!--@include: @/../frontend/react/src/components/StateViews.tsx{12,30}-->
```

The detail page uses both: it hides the retry for a `404` by passing `undefined`, and passes a link as `children`:

```tsx [frontend/react/src/pages/TaskDetailPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskDetailPage.tsx{34,41}-->
```

`LoadingState` is a plain component with a single `message` prop:

```tsx [frontend/react/src/components/StateViews.tsx]
<!--@include: @/../frontend/react/src/components/StateViews.tsx{3,10}-->
```

## Conditional rendering

JSX has no `if`. The pages use `&&` and the ternary operator inside the markup. The task page shows exactly one of loading, error, empty and list:

```tsx [frontend/react/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskPage.tsx{86,94}-->
```

Early `return` is used when a whole page depends on the loaded data (see the detail page above).

## Rendering lists

Lists are rendered by mapping an array to elements. Every element needs a stable `key`, here the task id. The status and priority filters build their options from the same arrays:

```tsx [frontend/react/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskPage.tsx{96,122}-->
```

```tsx [frontend/react/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskPage.tsx{55,67}-->
```

## Composition

Pages are made of components and plain elements. The statistics page defines a small component in the same file and reuses it for every card:

```tsx [frontend/react/src/pages/StatsPage.tsx]
<!--@include: @/../frontend/react/src/pages/StatsPage.tsx{12,19}-->
```

```tsx [frontend/react/src/pages/StatsPage.tsx]
<!--@include: @/../frontend/react/src/pages/StatsPage.tsx{33,60}-->
```

The form is one component, `TaskForm`, shared by the new and the edit page. The page decides what happens on submit by passing a function prop. See [Forms and validation](./forms).

```tsx [frontend/react/src/pages/NewTaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/NewTaskPage.tsx{5,23}-->
```
