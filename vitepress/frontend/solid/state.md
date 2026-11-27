# State, reactivity and theme

In Solid, state is held in **signals**. Code that reads a signal inside JSX, a memo or an effect is tracked, and only that part runs again when the signal changes. Derived values are **memos**, side effects go into **effects**, and objects of values can be held in a **store**. Only Solid's built-in tools are used, no state library.

## Signals with `createSignal`

The filters of the task list are three signals. Each `createSignal` returns a getter and a setter. Reading the value means calling the getter, `search()`. Typing in the search box or choosing a value calls the setter:

```tsx [frontend/solid/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/TaskPage.tsx{12,16}-->
```

The inputs are bound to those signals: `value` shows the signal, `onInput` or `onChange` updates it.

```tsx [frontend/solid/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/TaskPage.tsx{46,62}-->
```

"Clear filters" sets all three back to their initial value. `hasFilters` is a plain function that reads the signals, so it is tracked wherever it is called:

```tsx [frontend/solid/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/TaskPage.tsx{28,34}-->
```

## Derived state with `createMemo`

The filtered list is **not** stored in a signal. It is a memo calculated from the loaded tasks and the three filters. It re-calculates when one of the signals it read changes, and Solid tracks them without a dependency list. That is how the filters apply instantly without a submit button.

```tsx [frontend/solid/src/pages/TaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/TaskPage.tsx{18,26}-->
```

`createMemo` is also used for the loaded tasks themselves, a memo that returns a promise (see [Data fetching](./data-fetching)).

## Effects

In Solid 2 an effect has **two phases**. `createEffect` takes a first function that tracks the signals it reads, and a second function that receives its result and runs the side effect. The theme hook uses one to write the active theme to `data-theme` on `<html>`, which the shared SCSS reacts to:

```ts [frontend/solid/src/hooks/useTheme.ts]
<!--@include: @/../frontend/solid/src/hooks/useTheme.ts{28,32}-->
```

`onSettled` is used where other code would mount something. It runs after the component has been set up, and its returned function is the cleanup. The theme hook listens to the system setting and removes the listener in the cleanup:

```ts [frontend/solid/src/hooks/useTheme.ts]
<!--@include: @/../frontend/solid/src/hooks/useTheme.ts{21,26}-->
```

## Store with `createStore`

A store holds an object of values as fine-grained signals. The task form keeps its values in one store, filled from the task when editing, and changes them through a setter function that receives a draft. How the inputs use it is on the [Forms and validation](./forms) page.

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{26,42}-->
```

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{46,52}-->
```

## Theme: a custom function

The light/dark theme is a plain function, `useTheme`, that uses signals, a memo and effects and can be called by any component. The rules:

1. The system setting (`prefers-color-scheme`) is the default.
2. A manual choice overrides it and is saved in `localStorage` under the key `theme`.

Two helper functions read the two sources:

```ts [frontend/solid/src/hooks/useTheme.ts]
<!--@include: @/../frontend/solid/src/hooks/useTheme.ts{3,13}-->
```

The hook keeps both as signals and **derives** the active theme with a memo, `override() ?? system()`. The effect shown above writes it to `data-theme`. `toggle` saves the choice and updates the signal. The hook returns the `theme` memo and `toggle`:

```ts [frontend/solid/src/hooks/useTheme.ts]
<!--@include: @/../frontend/solid/src/hooks/useTheme.ts{15,41}-->
```

The layout component calls the hook and shows the toggle button:

```tsx [frontend/solid/src/components/Layout.tsx]
<!--@include: @/../frontend/solid/src/components/Layout.tsx{16,18}-->
```

```tsx [frontend/solid/src/components/Layout.tsx]
<!--@include: @/../frontend/solid/src/components/Layout.tsx{32,34}-->
```
