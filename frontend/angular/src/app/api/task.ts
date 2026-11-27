export type TaskStatus = 'new' | 'doing' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: number;
  title: string;
  descriptionShort: string | null;
  descriptionLong: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dateCreated: string;
  dueDate: string | null;
}

// What the client sends. id and dateCreated are never sent.
export type TaskInput = Omit<Task, 'id' | 'dateCreated'>;

export interface FieldError {
  field: string;
  message: string;
}

export class ApiError extends Error {
  readonly status: number;
  readonly errors: FieldError[];

  constructor(message: string, status: number, errors: FieldError[] = []) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}
