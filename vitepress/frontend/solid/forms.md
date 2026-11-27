# Forms and validation

The new and the edit page share one component, `TaskForm`. Solid has no form library in this project: the input values live in a **store**, validation is a plain function, and the form is checked when it is submitted.

## Props of the shared form

The form gets a task when it edits one, a label for the submit button, the cancel link, and a function that saves the data. The page decides what saving means.

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{6,11}-->
```

The new page creates a task and goes back to the list. The edit page gets the loaded task, updates it, and goes back to the detail page:

```tsx [frontend/solid/src/pages/NewTaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/NewTaskPage.tsx{8,11}-->
```

```tsx [frontend/solid/src/pages/EditTaskPage.tsx]
<!--@include: @/../frontend/solid/src/pages/EditTaskPage.tsx{13,16}-->
```

## Form state

The form keeps its values in a store. `createStore` is given a function, which fills the values from the task when editing and uses empty values otherwise. The field errors, a general error message and a "submitting" flag are signals.

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{13,20}-->
```

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{26,42}-->
```

## Inputs bound to the store

One handler factory serves all inputs. It updates the value of one field in the store through the setter's draft, and clears the error of that field, so an error disappears as soon as the user edits the input.

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{44,52}-->
```

Each input shows its value from the store, reports changes to the handler, and shows its error below:

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{92,100}-->
```

Selects and the date input work the same way. The options come from shared lists:

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{135,176}-->
```

## Validation

The rules are in a plain function that returns an object with one message per invalid field. They are the same rules and messages as the backend validates (required title, maximum lengths, valid date).

```ts [frontend/solid/src/lib/validation.ts]
<!--@include: @/../frontend/solid/src/lib/validation.ts{1,37}-->
```

## Submitting

`handleSubmit` stops the browser's own submit, validates the store, and stops if there are errors. Otherwise it calls the `onSubmit` prop with the data shaped for the API: the title is trimmed and blank optional strings become `null`.

The form element has `novalidate`, so the browser's built-in validation bubbles do not interfere with the form's own error display.

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{22,22}-->
```

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{54,82}-->
```

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{85,85}-->
```

## Errors from the API

If the backend rejects the data, the `ApiError` carries the list of field errors. The ones for known fields are put into the same `errors` signal, so they are shown next to the fields. Anything else (for example the server is not reachable) appears in an alert above the form:

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{63,81}-->
```

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{86,90}-->
```

## Submit and cancel

While the request runs the submit button is disabled and its label changes. Cancel is a link, not a button:

```tsx [frontend/solid/src/components/TaskForm.tsx]
<!--@include: @/../frontend/solid/src/components/TaskForm.tsx{178,185}-->
```
