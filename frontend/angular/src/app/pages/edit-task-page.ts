import { Component, computed, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ApiError, TaskInput } from '../api/task';
import { ErrorState } from '../components/error-state';
import { LoadingState } from '../components/loading-state';
import { TaskForm } from '../components/task-form';
import { TaskService } from '../services/task.service';

// Reuses the form of NewTaskPage, pre-filled with the loaded task
@Component({
  selector: 'app-edit-task-page',
  imports: [ErrorState, LoadingState, RouterLink, TaskForm],
  host: { class: 'page' },
  templateUrl: './edit-task-page.html',
})
export class EditTaskPage {
  private readonly api = inject(TaskService);
  private readonly router = inject(Router);

  readonly id = input.required<string>();

  private readonly resource = rxResource({
    params: () => this.id(),
    stream: ({ params }) => this.api.get(params),
  });
  protected readonly loading = this.resource.isLoading;
  protected readonly error = computed(() => this.resource.error() as ApiError | undefined);
  protected readonly task = computed(() => (this.resource.hasValue() ? this.resource.value() : null));
  protected reload() {
    this.resource.reload();
  }

  protected readonly save = async (input: TaskInput) => {
    await firstValueFrom(this.api.update(this.id(), input));
    await this.router.navigate(['/tasks', this.id()]);
  };
}
