import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router'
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

// One form for creating and editing. Forms: controlled inputs, validation on submit,
// field errors from the client rules or from a 422 response of the API.
export default function TaskForm({ task, submitLabel, cancelTo, onSubmit }: TaskFormProps) {
  const [values, setValues] = useState<TaskFormValues>(() =>
    task
      ? {
          title: task.title,
          descriptionShort: task.descriptionShort ?? '',
          descriptionLong: task.descriptionLong ?? '',
          status: task.status,
          priority: task.priority,
          dueDate: task.dueDate ?? '',
        }
      : emptyValues,
  )
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleChange =
    (field: keyof TaskFormValues) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }))
      setErrors((current) => ({ ...current, [field]: undefined }))
    }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setFormError(null)

    const found = validateTask(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSubmitting(true)
    try {
      await onSubmit({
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
    <form className="form" onSubmit={handleSubmit} noValidate>
      {formError && (
        <div className="alert" role="alert">
          {formError}
        </div>
      )}

      <div className="field">
        <label className="field__label" htmlFor="title">
          Title *
        </label>
        <input
          id="title"
          className="input"
          value={values.title}
          onChange={handleChange('title')}
          aria-invalid={!!errors.title}
        />
        {errors.title && <p className="field__error">{errors.title}</p>}
      </div>

      <div className="field">
        <label className="field__label" htmlFor="descriptionShort">
          Short description
        </label>
        <input
          id="descriptionShort"
          className="input"
          value={values.descriptionShort}
          onChange={handleChange('descriptionShort')}
          aria-invalid={!!errors.descriptionShort}
        />
        {errors.descriptionShort && <p className="field__error">{errors.descriptionShort}</p>}
      </div>

      <div className="field">
        <label className="field__label" htmlFor="descriptionLong">
          Long description
        </label>
        <textarea
          id="descriptionLong"
          className="input"
          rows={6}
          value={values.descriptionLong}
          onChange={handleChange('descriptionLong')}
          aria-invalid={!!errors.descriptionLong}
        />
        {errors.descriptionLong && <p className="field__error">{errors.descriptionLong}</p>}
      </div>

      <div className="field-row">
        <div className="field">
          <label className="field__label" htmlFor="status">
            Status
          </label>
          <select id="status" className="input" value={values.status} onChange={handleChange('status')}>
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.status && <p className="field__error">{errors.status}</p>}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="priority">
            Priority
          </label>
          <select id="priority" className="input" value={values.priority} onChange={handleChange('priority')}>
            {priorityOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.priority && <p className="field__error">{errors.priority}</p>}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="dueDate">
            Due date
          </label>
          <input
            id="dueDate"
            type="date"
            className="input"
            value={values.dueDate}
            onChange={handleChange('dueDate')}
            aria-invalid={!!errors.dueDate}
          />
          {errors.dueDate && <p className="field__error">{errors.dueDate}</p>}
        </div>
      </div>

      <div className="form__actions">
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? 'Saving…' : submitLabel}
        </button>
        <Link to={cancelTo} className="btn">
          Cancel
        </Link>
      </div>
    </form>
  )
}
