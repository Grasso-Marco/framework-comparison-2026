# Forms and validation

The new and the edit page share one component, `TaskForm`. The project uses **Signal Forms** (`@angular/forms/signals`): the form is built from a model that is a signal, the inputs are bound with the `[formField]` directive, and validation rules are declared when the form is created.

## Inputs of the shared form

The form gets a task when it edits one, a label for the submit button, the cancel link, and a function that saves the data. The page decides what saving means.

```ts [frontend/angular/src/app/components/task-form.ts]
<!--@include: @/../frontend/angular/src/app/components/task-form.ts{19,32}-->
```

The new page creates a task and goes back to the list. The edit page gets the loaded task, updates it, and goes back to the detail page:

```ts [frontend/angular/src/app/pages/new-task-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/new-task-page.ts{19,27}-->
```

```html [frontend/angular/src/app/pages/edit-task-page.html]
<!--@include: @/../frontend/angular/src/app/pages/edit-task-page.html{8,11}-->
```

```ts [frontend/angular/src/app/pages/edit-task-page.ts]
<!--@include: @/../frontend/angular/src/app/pages/edit-task-page.ts{35,38}-->
```

## The form model

The values of the form live in a `linkedSignal`. It is computed from the `task` input, so it starts with the values of the task being edited (or empty values), but it is also writable, so the form can change it. Blank optional fields are empty strings in the model, because the inputs work with strings.

```ts [frontend/angular/src/app/components/task-form.ts]
<!--@include: @/../frontend/angular/src/app/components/task-form.ts{8,15}-->
```

```ts [frontend/angular/src/app/components/task-form.ts]
<!--@include: @/../frontend/angular/src/app/components/task-form.ts{37,50}-->
```

## Binding the inputs

`form()` builds a tree of fields from the model signal. Each input is bound to its field with `[formField]`: the value is shown from the model and typing writes it back. The error of a field is read from `errors()` of that field, and shown below the input once the form was submitted.

```html [frontend/angular/src/app/components/task-form.html]
<!--@include: @/../frontend/angular/src/app/components/task-form.html{1,12}-->
```

Selects and the date input work the same way. The options come from shared lists:

```html [frontend/angular/src/app/components/task-form.html]
<!--@include: @/../frontend/angular/src/app/components/task-form.html{30,56}-->
```

## Validation

The rules are in a plain function that returns an object with one message per invalid field. They are the same rules and messages as the backend validates (required title, maximum lengths, valid date).

```ts [frontend/angular/src/app/lib/validation.ts]
<!--@include: @/../frontend/angular/src/app/lib/validation.ts{1,37}-->
```

The second argument of `form()` is a schema function. For each field with a rule, `validate()` registers a validator that calls the function above and returns an error with a `kind` and the `message`, or nothing if the field is valid. Errors are only shown after the first submit attempt, tracked by the `attempted` signal.

```ts [frontend/angular/src/app/components/task-form.ts]
<!--@include: @/../frontend/angular/src/app/components/task-form.ts{52,64}-->
```

## Submitting

`handleSubmit` stops the browser's own submit and marks the form as attempted. `submit()` marks all fields as touched, stops if a rule fails and otherwise runs the action. The action calls the `save` input with the data shaped for the API: the title is trimmed and blank optional strings become `null`.

The form element has `novalidate`, so the browser's built-in validation bubbles do not interfere with the form's own error display.

```ts [frontend/angular/src/app/components/task-form.ts]
<!--@include: @/../frontend/angular/src/app/components/task-form.ts{17,17}-->
```

```ts [frontend/angular/src/app/components/task-form.ts]
<!--@include: @/../frontend/angular/src/app/components/task-form.ts{66,99}-->
```

## Errors from the API

If the backend rejects the data, the `ApiError` carries the list of field errors. The action returns them as errors of the matching fields, so they are shown next to the inputs (and removed when the field changes). Anything else (for example the server is not reachable) is put in the `formError` signal and appears in an alert above the form. This is the body of the `catch` block above:

```ts [frontend/angular/src/app/components/task-form.ts]
<!--@include: @/../frontend/angular/src/app/components/task-form.ts{85,96}-->
```

## Submit and cancel

While the request runs, `submitting()` of the form is true: the submit button is disabled and its label changes. Cancel is a link, not a button:

```html [frontend/angular/src/app/components/task-form.html]
<!--@include: @/../frontend/angular/src/app/components/task-form.html{58,64}-->
```
