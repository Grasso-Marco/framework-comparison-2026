import { Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { form, FormField } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { Badges } from '../components/badges';
import { ErrorState } from '../components/error-state';
import { LoadingState } from '../components/loading-state';
import { formatDate, formatDueDate } from '../lib/format';
import { priorityOptions, statusOptions } from '../lib/labels';
import { TaskService } from '../services/task.service';

const noFilters = { search: '', status: '', priority: '' };

@Component({
  selector: 'app-task-page',
  imports: [Badges, ErrorState, FormField, LoadingState, RouterLink],
  host: { class: 'page' },
  templateUrl: './task-page.html',
})
export class TaskPage {
  protected readonly statusOptions = statusOptions;
  protected readonly priorityOptions = priorityOptions;
  protected readonly formatDate = formatDate;
  protected readonly formatDueDate = formatDueDate;

  // Reactivity: a resource exposes the loaded value, the error, the loading state and reload() as signals
  private readonly api = inject(TaskService);
  private readonly tasks = rxResource({ stream: () => this.api.getAll() });
  protected readonly loading = this.tasks.isLoading;
  protected readonly error = computed(() => this.tasks.error() as Error | undefined);
  protected readonly all = computed(() => (this.tasks.hasValue() ? this.tasks.value() : null));
  protected reload() {
    this.tasks.reload();
  }

  // Reactivity: the filters are a signal form, the filtered list is a computed signal derived from them.
  // Every keystroke or selection updates the list, no submit button needed.
  private readonly filterModel = signal({ ...noFilters });
  protected readonly filters = form(this.filterModel);

  protected readonly filtered = computed(() => {
    const { search, status, priority } = this.filterModel();
    const term = search.trim().toLowerCase();
    return (this.all() ?? []).filter(
      (task) =>
        (!term || task.title.toLowerCase().includes(term) || (task.descriptionShort ?? '').toLowerCase().includes(term)) &&
        (!status || task.status === status) &&
        (!priority || task.priority === priority),
    );
  });

  protected readonly hasFilters = computed(() => Object.values(this.filterModel()).some((value) => value !== ''));

  protected clearFilters() {
    this.filterModel.set({ ...noFilters });
  }
}
