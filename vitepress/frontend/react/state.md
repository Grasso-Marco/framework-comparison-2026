# State, reactivity and theme

React re-runs a component function whenever its state changes. State is created with `useState`, derived values are calculated during the render (and cached with `useMemo`), and side effects with the outside world go into `useEffect`. Only React's built-in tools are used, no state library.

## State with `useState`

The filters of the task list are three pieces of state. Typing in the search box or choosing a value calls the setter, which re-renders the component:

```tsx [frontend/react/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskPage.tsx{13,17}-->
```

The inputs are bound to that state (a controlled input): `value` shows the state, `onChange` updates it.

```tsx [frontend/react/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskPage.tsx{46,54}-->
```

"Clear filters" sets all three back to their initial value:

```tsx [frontend/react/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskPage.tsx{29,35}-->
```

## Derived state with `useMemo`

The filtered list is **not** stored in state. It is calculated from the loaded tasks and the three filters. `useMemo` caches the result until one of the listed dependencies changes. That is how the filters apply instantly without a submit button.

```tsx [frontend/react/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/TaskPage.tsx{19,27}-->
```

## Effects with `useEffect`

An effect runs after the render and can return a cleanup function. `useFetch` uses one to load data (see [Data fetching](./data-fetching)). The theme hook uses one to listen to the system setting, and removes the listener in its cleanup:

```ts [frontend/react/src/hooks/useTheme.ts]
<!--@include: @/../frontend/react/src/hooks/useTheme.ts{16,26}-->
```

## Theme: a custom hook

The light/dark theme is a **custom hook**, a function that uses other hooks and can be reused by any component. The rules:

1. The system setting (`prefers-color-scheme`) is the default.
2. A manual choice overrides it and is saved in `localStorage` under the key `theme`.

Two helper functions read the two sources:

```ts [frontend/react/src/hooks/useTheme.ts]
<!--@include: @/../frontend/react/src/hooks/useTheme.ts{3,13}-->
```

The hook keeps both as state and **derives** the active theme with `override ?? system`. A second effect, `useLayoutEffect`, writes it to `data-theme` on `<html>`, which the shared SCSS reacts to. `toggle` saves the choice and updates the state:

```ts [frontend/react/src/hooks/useTheme.ts]
<!--@include: @/../frontend/react/src/hooks/useTheme.ts{15,40}-->
```

The layout component calls the hook and shows the toggle button:

```tsx [frontend/react/src/components/Layout.tsx]
<!--@include: @/../frontend/react/src/components/Layout.tsx{6,8}-->
```

```tsx [frontend/react/src/components/Layout.tsx]
<!--@include: @/../frontend/react/src/components/Layout.tsx{28,30}-->
```
