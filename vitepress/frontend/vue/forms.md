# Forms and validation

The new and the edit page share one component, `TaskForm`. Vue has no form library in this project: the inputs are bound with `v-model`, validation is a plain function, and the form is checked when it is submitted.

## Props of the shared form

The form gets a task when it edits one, a label for the submit button, the cancel link, and a function that saves the data. The page decides what saving means.

```vue [frontend/vue/src/components/TaskForm.vue]
<!--@include: @/../frontend/vue/src/components/TaskForm.vue{7,12}-->
```

The new page creates a task and goes back to the list. The edit page gets the loaded task, updates it, and goes back to the detail page:

```vue [frontend/vue/src/pages/NewTaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/NewTaskPage.vue{6,11}-->
```

```vue [frontend/vue/src/pages/EditTaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/EditTaskPage.vue{9,17}-->
```

```vue [frontend/vue/src/pages/EditTaskPage.vue]
<!--@include: @/../frontend/vue/src/pages/EditTaskPage.vue{29,34}-->
```

## Form state

The form keeps its values in one `reactive` object, and the field errors, a general error message and a "submitting" flag in refs. The initial values are filled from the task when editing:

```vue [frontend/vue/src/components/TaskForm.vue]
<!--@include: @/../frontend/vue/src/components/TaskForm.vue{16,28}-->
```

## Inputs with `v-model`

`v-model` binds an input to a field of the reactive object in both directions, without a handler for each input. A small function clears the error of one field, and each input calls it, so an error disappears as soon as the user edits the input.

```vue [frontend/vue/src/components/TaskForm.vue]
<!--@include: @/../frontend/vue/src/components/TaskForm.vue{30,32}-->
```

Each input shows its value from the object, has its error shown below, and calls the function on input:

```vue [frontend/vue/src/components/TaskForm.vue]
<!--@include: @/../frontend/vue/src/components/TaskForm.vue{68,72}-->
```

Selects and the date input work the same way. The options come from shared lists:

```vue [frontend/vue/src/components/TaskForm.vue]
<!--@include: @/../frontend/vue/src/components/TaskForm.vue{99,128}-->
```

## Validation

The rules are in a plain function that returns an object with one message per invalid field. They are the same rules and messages as the backend validates (required title, maximum lengths, valid date).

```ts [frontend/vue/src/lib/validation.ts]
<!--@include: @/../frontend/vue/src/lib/validation.ts{1,37}-->
```

## Submitting

`@submit.prevent` stops the browser's own submit and calls `handleSubmit`. It validates and stops if there are errors. Otherwise it calls the `save` prop with the data shaped for the API: the title is trimmed and blank optional strings become `null`.

The form element has `novalidate`, so the browser's built-in validation bubbles do not interfere with the form's own error display.

```vue [frontend/vue/src/components/TaskForm.vue]
<!--@include: @/../frontend/vue/src/components/TaskForm.vue{65,65}-->
```

```ts [frontend/vue/src/components/TaskForm.vue]
<!--@include: @/../frontend/vue/src/components/TaskForm.vue{14,14}-->
```

```ts [frontend/vue/src/components/TaskForm.vue]
<!--@include: @/../frontend/vue/src/components/TaskForm.vue{34,61}-->
```

## Errors from the API

If the backend rejects the data, the `ApiError` carries the list of field errors. The ones that belong to a field of the form are put into the same `errors` ref, so they are shown next to the fields. Anything else (for example the server is not reachable) appears in an alert above the form:

```ts [frontend/vue/src/components/TaskForm.vue]
<!--@include: @/../frontend/vue/src/components/TaskForm.vue{42,60}-->
```

```vue [frontend/vue/src/components/TaskForm.vue]
<!--@include: @/../frontend/vue/src/components/TaskForm.vue{66,66}-->
```

## Submit and cancel

While the request runs the submit button is disabled and its label changes. Cancel is a `<RouterLink>`, not a button:

```vue [frontend/vue/src/components/TaskForm.vue]
<!--@include: @/../frontend/vue/src/components/TaskForm.vue{130,135}-->
```
