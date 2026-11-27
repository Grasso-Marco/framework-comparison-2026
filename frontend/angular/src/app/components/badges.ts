import { Component, input } from '@angular/core';
import { TaskPriority, TaskStatus } from '../api/task';

// The host element is the shared ".badges" container
@Component({
  selector: 'app-badges',
  host: { class: 'badges' },
  template: `
    <span [class]="'badge badge--status-' + status()">{{ status() }}</span>
    <span [class]="'badge badge--priority-' + priority()">{{ priority() }}</span>
  `,
})
export class Badges {
  readonly status = input.required<TaskStatus>();
  readonly priority = input.required<TaskPriority>();
}
