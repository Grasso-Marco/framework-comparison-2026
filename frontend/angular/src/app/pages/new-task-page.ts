import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { TaskInput } from '../api/task';
import { TaskForm } from '../components/task-form';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-new-task-page',
  imports: [TaskForm],
  host: { class: 'page' },
  template: `
    <h1>New task</h1>
    <div class="card">
      <app-task-form submitLabel="Create task" cancelTo="/tasks" [save]="save" />
    </div>
  `,
})
export class NewTaskPage {
  private readonly api = inject(TaskService);
  private readonly router = inject(Router);

  protected readonly save = async (input: TaskInput) => {
    await firstValueFrom(this.api.create(input));
    await this.router.navigate(['/tasks']);
  };
}
