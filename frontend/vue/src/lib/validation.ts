import type { TaskPriority, TaskStatus } from '../api/tasks'

export interface TaskFormValues {
  title: string
  descriptionShort: string
  descriptionLong: string
  status: TaskStatus
  priority: TaskPriority
  dueDate: string
}

export type FieldErrors = Partial<Record<keyof TaskFormValues, string>>

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

// Same rules and messages as the backend (see the API contract in README.md)
export function validateTask(values: TaskFormValues): FieldErrors {
  const errors: FieldErrors = {}
  const title = values.title.trim()

  if (!title) errors.title = 'Title is required'
  else if (title.length > 120) errors.title = 'Title must be at most 120 characters'

  if (values.descriptionShort.length > 255)
    errors.descriptionShort = 'Short description must be at most 255 characters'

  if (values.descriptionLong.length > 5000)
    errors.descriptionLong = 'Long description must be at most 5000 characters'

  if (values.dueDate && !isValidDate(values.dueDate)) errors.dueDate = 'Due date must be a valid date (YYYY-MM-DD)'

  return errors
}
