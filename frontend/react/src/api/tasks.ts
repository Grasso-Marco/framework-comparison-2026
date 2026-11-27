const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api'

export type TaskStatus = 'new' | 'doing' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'

export interface Task {
  id: number
  title: string
  descriptionShort: string | null
  descriptionLong: string | null
  status: TaskStatus
  priority: TaskPriority
  dateCreated: string
  dueDate: string | null
}

// What the client sends. id and dateCreated are never sent.
export type TaskInput = Omit<Task, 'id' | 'dateCreated'>

export interface FieldError {
  field: string
  message: string
}

export class ApiError extends Error {
  status: number
  errors: FieldError[]

  constructor(message: string, status: number, errors: FieldError[] = []) {
    super(message)
    this.status = status
    this.errors = errors
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: init?.body ? { 'Content-Type': 'application/json' } : undefined,
    })
  } catch {
    throw new ApiError('Cannot reach the server. Is the backend running?', 0)
  }

  if (!response.ok) {
    // Every backend answers with { message, errors: [{ field, message }] }
    const body = await response.json().catch(() => null)
    throw new ApiError(body?.message ?? `Request failed (${response.status})`, response.status, body?.errors ?? [])
  }

  return response.status === 204 ? (undefined as T) : response.json()
}

export const getTasks = () => request<Task[]>('/tasks')

export const getTask = (id: number | string) => request<Task>(`/tasks/${id}`)

export const createTask = (input: TaskInput) =>
  request<Task>('/tasks', { method: 'POST', body: JSON.stringify(input) })

export const updateTask = (id: number | string, input: TaskInput) =>
  request<Task>(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(input) })

export const deleteTask = (id: number | string) => request<void>(`/tasks/${id}`, { method: 'DELETE' })
