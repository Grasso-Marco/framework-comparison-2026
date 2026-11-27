# State, reactivity and theme

Angular's reactivity is built on **signals**: values that notify everything that reads them when they change. `signal()` holds state, `computed()` derives values from other signals, and `effect()` runs a side effect when the signals it reads change. A template that reads a signal is updated when that signal changes. Only Angular's built-in tools are used, no state library.

## State with `signal`

The filters of the task list are one signal that holds an object with the three values. The model is turned into a Signal Form (see [Forms and validation](./forms)), so the inputs write into it:

```ts [frontend/angular/src/app/pages/task-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/task-page.ts{12,12}-->
```

```ts [frontend/angular/src/app/pages/task-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/task-page.ts{36,39}-->
```

The inputs are bound to that state with the `[formField]` directive. Typing or choosing a value updates the signal:

```html [frontend/angular/src/app/pages/task-page.html]
<!--@include: @/../frontend/angular/src/app/pages/task-page.html{6,21}-->
```

"Clear filters" sets the signal back to its initial value:

```ts [frontend/angular/src/app/pages/task-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/task-page.ts{54,56}-->
```

## Derived state with `computed`

The filtered list is **not** stored in state. It is a `computed` signal that reads the loaded tasks and the filter model. Angular caches the result and recalculates it when one of the signals it read changes, without a list of dependencies. That is how the filters apply instantly without a submit button.

```ts [frontend/angular/src/app/pages/task-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/task-page.ts{41,52}-->
```

Other pages derive their view state the same way from the loaded data (see [Data fetching](./data-fetching)). The template reads a signal by calling it, for example `filtered()`.

## State from the router

The `:id` of the URL is not read from the router by hand: it arrives as a signal input, and the resource reloads when it changes (see [Entry point and routing](./routing)).

```ts [frontend/angular/src/app/pages/task-detail-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/task-detail-page.ts{24,30}-->
```

Local UI state of the detail page, like the deleting flag and the delete error, is plain signals that the template reads:

```ts [frontend/angular/src/app/pages/task-detail-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/task-detail-page.ts{38,39}-->
```

## Theme: an injectable service

The light/dark theme is a **service**, a singleton class with `providedIn: 'root'` that any component gets with `inject()`. The rules:

1. The system setting (`prefers-color-scheme`) is the default.
2. A manual choice overrides it and is saved in `localStorage` under the key `theme`.

Two helper functions read the two sources:

```ts [frontend/angular/src/app/services/theme.service.ts]
<!--@include: @/../frontend/angular/src/app/services/theme.service.ts{3,13}-->
```

The service keeps both as signals and **derives** the active theme with `computed`: `override() ?? system()`. A listener updates the system signal when the setting changes. An `effect` writes the active theme to `data-theme` on `<html>`, which the shared SCSS reacts to. `toggle` saves the choice and updates the signal:

```ts [frontend/angular/src/app/services/theme.service.ts]
<!--@include: @/../frontend/angular/src/app/services/theme.service.ts{15,37}-->
```

The root component injects the service and shows the toggle button. The label of the button is derived with another `computed`:

```ts [frontend/angular/src/app/app.ts]
<!--@include: @/../frontend/angular/src/app/app.ts{12,15}-->
```

```html [frontend/angular/src/app/app.html]
<!--@include: @/../frontend/angular/src/app/app.html{9,11}-->
```
