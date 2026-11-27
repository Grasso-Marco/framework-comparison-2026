import { createSignal, createStore, For, Show } from 'solid-js'
import { ApiError, type Task, type TaskInput } from '../api/tasks'
import { priorityOptions, statusOptions } from '../lib/labels'
import { validateTask, type FieldErrors, type TaskFormValues } from '../lib/validation'

interface TaskFormProps {
  task?: Task // set when editing
  submitLabel: string
  cancelTo: string
  onSubmit: (input: TaskInput) => Promise<void>
}

const emptyValues: TaskFormValues = {
  title: '',
  descriptionShort: '',
  descriptionLong: '',
  status: 'new',
  priority: 'medium',
  dueDate: '',
}

const orNull = (value: string) => (value.trim() === '' ? null : value)

// One form for creating and editing. Forms: inputs bound to a store, validation on submit,
// field errors from the client rules or from a 422 response of the API.
export default function TaskForm(props: TaskFormProps) {
  // Stores: the form values are one object of fine-grained signals, pre-filled from the task when editing
  const [values, setValues] = createStore<TaskFormValues>(() =>
    props.task
      ? {
          title: props.task.title,
          descriptionShort: props.task.descriptionShort ?? '',
          descriptionLong: props.task.descriptionLong ?? '',
          status: props.task.status,
          priority: props.task.priority,
          dueDate: props.task.dueDate ?? '',
        }
      : emptyValues,
  )
  const [errors, setErrors] = createSignal<FieldErrors>({})
  const [formError, setFormError] = createSignal<string | null>(null)
  const [submitting, setSubmitting] = createSignal(false)

  const invalid = (field: keyof TaskFormValues) => (errors()[field] ? 'true' : 'false')

  const handleInput = (field: keyof TaskFormValues) => (event: Event & { currentTarget: { value: string } }) => {
    const value = event.currentTarget.value
    setValues((draft) => {
      Object.assign(draft, { [field]: value })
    })
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    setFormError(null)

    const found = validateTask(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSubmitting(true)
    try {
      await props.onSubmit({
        title: values.title.trim(),
        descriptionShort: orNull(values.descriptionShort),
        descriptionLong: orNull(values.descriptionLong),
        status: values.status,
        priority: values.priority,
        dueDate: values.dueDate || null,
      })
    } catch (error) {
      const apiError = error as ApiError
      const known = apiError.errors?.filter((e) => e.field in emptyValues) ?? []
      if (known.length > 0) {
        setErrors(Object.fromEntries(known.map((e) => [e.field, e.message])))
      } else {
        setFormError(apiError.message)
      }
      setSubmitting(false)
    }
  }

  return (
    <form class="form" onSubmit={handleSubmit} novalidate>
      <Show when={formError()}>
        <div class="alert" role="alert">
          {formError()}
        </div>
      </Show>

      <div class="field">
        <label class="field__label" for="title">
          Title *
        </label>
        <input id="title" class="input" value={values.title} onInput={handleInput('title')} aria-invalid={invalid('title')} />
        <Show when={errors().title}>
          <p class="field__error">{errors().title}</p>
        </Show>
      </div>

      <div class="field">
        <label class="field__label" for="descriptionShort">
          Short description
        </label>
        <input
          id="descriptionShort"
          class="input"
          value={values.descriptionShort}
          onInput={handleInput('descriptionShort')}
          aria-invalid={invalid('descriptionShort')}
        />
        <Show when={errors().descriptionShort}>
          <p class="field__error">{errors().descriptionShort}</p>
        </Show>
      </div>

      <div class="field">
        <label class="field__label" for="descriptionLong">
          Long description
        </label>
        <textarea
          id="descriptionLong"
          class="input"
          rows={6}
          value={values.descriptionLong}
          onInput={handleInput('descriptionLong')}
          aria-invalid={invalid('descriptionLong')}
        />
        <Show when={errors().descriptionLong}>
          <p class="field__error">{errors().descriptionLong}</p>
        </Show>
      </div>

      <div class="field-row">
        <div class="field">
          <label class="field__label" for="status">
            Status
          </label>
          <select id="status" class="input" value={values.status} onChange={handleInput('status')}>
            <For each={statusOptions}>{(option) => <option value={option.value}>{option.label}</option>}</For>
          </select>
          <Show when={errors().status}>
            <p class="field__error">{errors().status}</p>
          </Show>
        </div>

        <div class="field">
          <label class="field__label" for="priority">
            Priority
          </label>
          <select id="priority" class="input" value={values.priority} onChange={handleInput('priority')}>
            <For each={priorityOptions}>{(option) => <option value={option.value}>{option.label}</option>}</For>
          </select>
          <Show when={errors().priority}>
            <p class="field__error">{errors().priority}</p>
          </Show>
        </div>

        <div class="field">
          <label class="field__label" for="dueDate">
            Due date
          </label>
          <input
            id="dueDate"
            type="date"
            class="input"
            value={values.dueDate}
            onInput={handleInput('dueDate')}
            aria-invalid={invalid('dueDate')}
          />
          <Show when={errors().dueDate}>
            <p class="field__error">{errors().dueDate}</p>
          </Show>
        </div>
      </div>

      <div class="form__actions">
        <button type="submit" class="btn btn--primary" disabled={submitting()}>
          {submitting() ? 'Saving…' : props.submitLabel}
        </button>
        <a href={props.cancelTo} class="btn">
          Cancel
        </a>
      </div>
    </form>
  )
}
