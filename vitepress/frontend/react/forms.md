# Forms and validation

The new and the edit page share one component, `TaskForm`. React has no form library in this project: the inputs are **controlled** (their value lives in state), validation is a plain function, and the form is checked when it is submitted.

## Props of the shared form

The form gets a task when it edits one, a label for the submit button, the cancel link, and a function that saves the data. The page decides what saving means.

```tsx [frontend/react/src/components/TaskForm.tsx]
<!--@include: @/../frontend/react/src/components/TaskForm.tsx{7,12}-->
```

The new page creates a task and goes back to the list. The edit page gets the loaded task, updates it, and goes back to the detail page:

```tsx [frontend/react/src/pages/NewTaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/NewTaskPage.tsx{12,19}-->
```

```tsx [frontend/react/src/pages/EditTaskPage.tsx]
<!--@include: @/../frontend/react/src/pages/EditTaskPage.tsx{30,38}-->
```

## Form state

The form keeps its values, the field errors, a general error message and a "submitting" flag as state. The lazy initializer of `useState` fills the values from the task when editing:

```tsx [frontend/react/src/components/TaskForm.tsx]
<!--@include: @/../frontend/react/src/components/TaskForm.tsx{14,42}-->
```

## Controlled inputs

One handler factory serves all inputs. It updates the value of one field and clears the error of that field, so an error disappears as soon as the user edits the input.

```tsx [frontend/react/src/components/TaskForm.tsx]
<!--@include: @/../frontend/react/src/components/TaskForm.tsx{44,48}-->
```

Each input shows its value from state, reports changes to the handler, and shows its error below:

```tsx [frontend/react/src/components/TaskForm.tsx]
<!--@include: @/../frontend/react/src/components/TaskForm.tsx{88,100}-->
```

Selects and the date input work the same way. The options come from shared lists:

```tsx [frontend/react/src/components/TaskForm.tsx]
<!--@include: @/../frontend/react/src/components/TaskForm.tsx{131,144}-->
```

## Validation

The rules are in a plain function that returns an object with one message per invalid field. They are the same rules and messages as the backend validates (required title, maximum lengths, valid date).

```ts [frontend/react/src/lib/validation.ts]
<!--@include: @/../frontend/react/src/lib/validation.ts{1,37}-->
```

## Submitting

`handleSubmit` stops the browser's own submit, validates, and stops if there are errors. Otherwise it calls the `onSubmit` prop with the data shaped for the API: the title is trimmed and blank optional strings become `null`.

The form element has `noValidate`, so the browser's built-in validation bubbles do not interfere with the form's own error display.

```tsx [frontend/react/src/components/TaskForm.tsx]
<!--@include: @/../frontend/react/src/components/TaskForm.tsx{23,23}-->
```

```tsx [frontend/react/src/components/TaskForm.tsx]
<!--@include: @/../frontend/react/src/components/TaskForm.tsx{50,78}-->
```

## Errors from the API

If the backend rejects the data, the `ApiError` carries the list of field errors. They are put into the same `errors` state, so they are shown next to the fields. Anything else (for example the server is not reachable) appears in an alert above the form:

```tsx [frontend/react/src/components/TaskForm.tsx]
<!--@include: @/../frontend/react/src/components/TaskForm.tsx{68,78}-->
```

```tsx [frontend/react/src/components/TaskForm.tsx]
<!--@include: @/../frontend/react/src/components/TaskForm.tsx{80,86}-->
```

## Submit and cancel

While the request runs the submit button is disabled and its label changes. Cancel is a link, not a button:

```tsx [frontend/react/src/components/TaskForm.tsx]
<!--@include: @/../frontend/react/src/components/TaskForm.tsx{176,184}-->
```
