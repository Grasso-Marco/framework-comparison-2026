import { Component, computed, inject, input, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ApiError } from '../api/task';
import { Badges } from '../components/badges';
import { ErrorState } from '../components/error-state';
import { LoadingState } from '../components/loading-state';
import { formatDateTime, formatDueDate } from '../lib/format';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-detail-page',
  imports: [Badges, ErrorState, LoadingState, RouterLink],
  host: { class: 'page' },
  templateUrl: './task-detail-page.html',
})
export class TaskDetailPage {
  private readonly api = inject(TaskService);
  private readonly router = inject(Router);
  protected readonly formatDateTime = formatDateTime;
  protected readonly formatDueDate = formatDueDate;

  // Routing: the :id parameter of the URL arrives as a signal input (withComponentInputBinding)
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

  protected readonly deleting = signal(false);
  protected readonly deleteError = signal<string | null>(null);

  protected async handleDelete() {
    if (!window.confirm('Delete this task? This cannot be undone.')) return;
    this.deleting.set(true);
    this.deleteError.set(null);
    try {
      await firstValueFrom(this.api.delete(this.id()));
      await this.router.navigate(['/tasks']); // Routing: programmatic navigation
    } catch (e) {
      this.deleteError.set((e as Error).message);
      this.deleting.set(false);
    }
  }
}
