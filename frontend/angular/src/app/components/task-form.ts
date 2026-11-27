import { Component, input, linkedSignal, signal } from '@angular/core';
import { form, FormField, submit, validate } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { ApiError, Task, TaskInput } from '../api/task';
import { priorityOptions, statusOptions } from '../lib/labels';
import { validateTask, TaskFormValues } from '../lib/validation';

const emptyValues: TaskFormValues = {
  title: '',
  descriptionShort: '',
  descriptionLong: '',
  status: 'new',
  priority: 'medium',
  dueDate: '',
};

const orNull = (value: string) => (value.trim() === '' ? null : value);

// One form for creating and editing. Forms: Signal Forms. The model is a signal, form() builds a
// field tree from it and [formField] binds the inputs. Validation rules are declared in the schema,
// field errors from a 422 response of the API are returned from the submit action.
@Component({
  selector: 'app-task-form',
  imports: [FormField, RouterLink],
  host: { style: 'display: block' },
  templateUrl: './task-form.html',
})
export class TaskForm {
  readonly task = input<Task>(); // set when editing
  readonly submitLabel = input.required<string>();
  readonly cancelTo = input.required<string>();
  readonly save = input.required<(input: TaskInput) => Promise<void>>();

  protected readonly statusOptions = statusOptions;
  protected readonly priorityOptions = priorityOptions;

  // Starts from the task being edited (or empty values) and stays writable for the form
  private readonly model = linkedSignal<TaskFormValues>(() => {
    const task = this.task();
    return task
      ? {
          title: task.title,
          descriptionShort: task.descriptionShort ?? '',
          descriptionLong: task.descriptionLong ?? '',
          status: task.status,
          priority: task.priority,
          dueDate: task.dueDate ?? '',
        }
      : { ...emptyValues };
  });

  // Same rules and messages as the backend, see lib/validation.ts
  protected readonly taskForm = form(this.model, (path) => {
    for (const field of ['title', 'descriptionShort', 'descriptionLong', 'dueDate'] as const) {
      validate(path[field], ({ valueOf }) => {
        const message = validateTask(valueOf(path))[field];
        return message ? { kind: field, message } : undefined;
      });
    }
  });

  // Client errors are only shown after the first submit attempt
  protected readonly attempted = signal(false);
  protected readonly formError = signal<string | null>(null);

  protected async handleSubmit(event: Event) {
    event.preventDefault();
    this.formError.set(null);
    this.attempted.set(true);

    // submit() marks all fields as touched, stops if a rule fails and otherwise runs the action
    await submit(this.taskForm, async (field) => {
      const values = field().value();
      try {
        await this.save()({
          title: values.title.trim(),
          descriptionShort: orNull(values.descriptionShort),
          descriptionLong: orNull(values.descriptionLong),
          status: values.status,
          priority: values.priority,
          dueDate: values.dueDate || null,
        });
        return undefined;
      } catch (error) {
        const apiError = error as ApiError;
        const known = apiError.errors?.filter((e) => e.field in emptyValues) ?? [];
        if (known.length === 0) {
          this.formError.set(apiError.message);
          return undefined;
        }
        // Errors returned from the action are shown on their fields and cleared when the field changes
        return known.map((e) => ({
          kind: 'server',
          message: e.message,
          fieldTree: field[e.field as keyof TaskFormValues],
        }));
      }
    });
  }
}
