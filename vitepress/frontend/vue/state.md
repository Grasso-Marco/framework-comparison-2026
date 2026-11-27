# State, reactivity and theme

Vue tracks which reactive values a template, a `computed` or an effect reads, and re-runs only those when a value changes. State is created with `ref`, derived values with `computed`, and side effects with `watchEffect` and lifecycle hooks such as `onMounted`. Only Vue's built-in tools are used, no state library.

## State with `ref`

The filters of the task list are three refs. `ref` wraps a value in an object, the value is read and written with `.value` in the script (templates unwrap it automatically). Changing it updates everything that depends on it:

```vue [frontend/vue/src/pages/TaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskPage.vue{13,17}-->
```

`v-model` binds the inputs to the refs in both directions: it shows the value and updates it when the user types or selects.

```vue [frontend/vue/src/pages/TaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskPage.vue{45,62}-->
```

"Clear filters" sets all three back to their initial value:

```vue [frontend/vue/src/pages/TaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskPage.vue{31,35}-->
```

## Derived state with `computed`

The filtered list is **not** stored in state. It is calculated from the loaded tasks and the three filters. A `computed` value caches its result and tracks its dependencies by itself, there is no dependency list as in React. That is how the filters apply instantly without a submit button.

```vue [frontend/vue/src/pages/TaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/TaskPage.vue{19,27}-->
```

## Effects with `watchEffect`

`watchEffect` runs a function immediately and again whenever a reactive value it read changes. Its callback gets an `onCleanup` function. `useFetch` uses it to load data (see [Data fetching](./data-fetching)). The theme composable uses `watchEffect` to write the theme to the page, and `onMounted` / `onUnmounted` to add and remove a listener for the system setting:

```ts [frontend/vue/src/composables/useTheme.ts]
<!--@include: @/../frontend/vue/src/composables/useTheme.ts{21,29}-->
```

## Theme: a composable

The light/dark theme is a **composable**, a function that uses the Composition API and can be reused by any component. The rules:

1. The system setting (`prefers-color-scheme`) is the default.
2. A manual choice overrides it and is saved in `localStorage` under the key `theme`.

Two helper functions read the two sources:

```ts [frontend/vue/src/composables/useTheme.ts]
<!--@include: @/../frontend/vue/src/composables/useTheme.ts{3,13}-->
```

The composable keeps both as refs and **derives** the active theme with a `computed`: `override ?? system`. `watchEffect` writes it to `data-theme` on `<html>`, which the shared SCSS reacts to. `toggle` saves the choice and updates the ref. The composable returns what the component needs:

```ts [frontend/vue/src/composables/useTheme.ts]
<!--@include: @/../frontend/vue/src/composables/useTheme.ts{15,38}-->
```

The root component calls the composable and shows the toggle button. `next` is another `computed` value, used for the accessible label:

```vue [frontend/vue/src/App.vue]
<!--@include: @/../frontend/vue/src/App.vue{1,7}-->
```

```vue [frontend/vue/src/App.vue]
<!--@include: @/../frontend/vue/src/App.vue{20,22}-->
```
