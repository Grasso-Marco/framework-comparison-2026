import type { TaskPriority, TaskStatus } from '../api/tasks'

export const statusOptions: { value: TaskStatus; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'doing', label: 'Doing' },
  { value: 'done', label: 'Done' },
]

export const priorityOptions: { value: TaskPriority; label: string }[] = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
]
