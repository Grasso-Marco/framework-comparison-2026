import { Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { forkJoin, map, timer } from 'rxjs';
import { Task } from '../api/task';
import { ErrorState } from '../components/error-state';
import { LoadingState } from '../components/loading-state';
import { priorityOptions, statusOptions } from '../lib/labels';
import { TaskService } from '../services/task.service';

// Exported by name; the router loads this component lazily (see app.routes.ts)
@Component({
  selector: 'app-stats-page',
  imports: [ErrorState, LoadingState],
  host: { class: 'page' },
  templateUrl: './stats-page.html',
})
export class StatsPage {
  protected readonly statusOptions = statusOptions;
  protected readonly priorityOptions = priorityOptions;

  // Simulated loading delay (about 1 second) so the loading indicator is visible
  private readonly api = inject(TaskService);
  private readonly resource = rxResource({
    stream: () => forkJoin([this.api.getAll(), timer(1000)]).pipe(map(([tasks]) => tasks)),
  });
  protected readonly loading = this.resource.isLoading;
  protected readonly error = computed(() => this.resource.error() as Error | undefined);
  protected readonly tasks = computed(() => (this.resource.hasValue() ? this.resource.value() : null));
  protected reload() {
    this.resource.reload();
  }

  protected count(tasks: Task[], field: 'status' | 'priority', value: string) {
    return tasks.filter((task) => task[field] === value).length;
  }
}
