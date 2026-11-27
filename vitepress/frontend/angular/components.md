# Components

An Angular component is a TypeScript class with a `@Component` decorator. The decorator holds the selector, the template and the other components, directives and pipes the template uses (`imports`). The task list is built from a few small components that are used by the pages.

## Components with inputs

The badges are the smallest components. Each value is an **input**, declared with the `input()` function, and the template reads it by calling it like a function (inputs are signals). The class name is built from the input, so `status="done"` gives `badge badge--status-done`:

```ts [frontend/angular/src/app/components/badges.ts]
<!--@include: @/../frontend/angular/src/app/components/badges.ts{4,16}-->
```

The `host` property sets attributes of the component's own element, here the shared `.badges` class. Inputs are typed with the types of the API layer, so a badge cannot be given an invalid status. A parent passes them with property binding:

```html [frontend/angular/src/app/pages/task-page.html]
<!--@include: @/../frontend/angular/src/app/pages/task-page.html{40,40}-->
```

`LoadingState` is a component with a single required `message` input:

```ts [frontend/angular/src/app/components/loading-state.ts]
<!--@include: @/../frontend/angular/src/app/components/loading-state.ts{3,13}-->
```

## Outputs and content projection

`ErrorState` shows an error message. The retry button is optional: it only renders if the `retryable` input is set. The input uses the `booleanAttribute` transform, so `retryable` can be written as a plain attribute. Clicking the button emits the `retry` **output**. `<ng-content />` lets the parent add anything below the message, for example a link.

```ts [frontend/angular/src/app/components/error-state.ts]
<!--@include: @/../frontend/angular/src/app/components/error-state.ts{3,20}-->
```

The task page listens to the output with event binding:

```html [frontend/angular/src/app/pages/task-page.html]
<!--@include: @/../frontend/angular/src/app/pages/task-page.html{26,26}-->
```

The detail page uses all of it: it hides the retry for a `404` by binding `retryable` to a condition, and passes a link as projected content:

```html [frontend/angular/src/app/pages/task-detail-page.html]
<!--@include: @/../frontend/angular/src/app/pages/task-detail-page.html{4,6}-->
```

## Conditional rendering

Templates use the built-in **control flow** blocks `@if`, `@else if` and `@else`. The task page shows exactly one of loading, error, empty and list. The `as` alias keeps the value of the checked signal for use inside the block:

```html [frontend/angular/src/app/pages/task-page.html]
<!--@include: @/../frontend/angular/src/app/pages/task-page.html{23,54}-->
```

## Rendering lists

Lists are rendered with `@for`. `track` is required and tells Angular how to identify an item, here the task id. The status and priority filters build their options from the same arrays that the template gets from the class:

```html [frontend/angular/src/app/pages/task-page.html]
<!--@include: @/../frontend/angular/src/app/pages/task-page.html{34,52}-->
```

```html [frontend/angular/src/app/pages/task-page.html]
<!--@include: @/../frontend/angular/src/app/pages/task-page.html{8,13}-->
```

## Composition

Pages are made of components and plain elements. The statistics page does not define a component for a card, it repeats the markup in `@for` blocks and calls a small method of the class for the numbers:

```html [frontend/angular/src/app/pages/stats-page.html]
<!--@include: @/../frontend/angular/src/app/pages/stats-page.html{18,28}-->
```

```ts [frontend/angular/src/app/pages/stats-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/stats-page.ts{33,35}-->
```

The form is one component, `TaskForm`, shared by the new and the edit page. The page decides what happens on submit by passing a function as an input. This component has an inline template instead of a `templateUrl`. See [Forms and validation](./forms).

```ts [frontend/angular/src/app/pages/new-task-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/new-task-page.ts{8,27}-->
```

The components get services with `inject()` instead of constructor parameters, see [State, reactivity and theme](./state) and [Data fetching](./data-fetching).
