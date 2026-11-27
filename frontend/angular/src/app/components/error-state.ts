import { booleanAttribute, Component, input, output } from '@angular/core';

// The retry button is only shown when `retryable` is set.
// <ng-content> takes extra content (for example a link) from the parent.
@Component({
  selector: 'app-error-state',
  host: { class: 'state state--error', role: 'alert' },
  template: `
    <p>{{ message() }}</p>
    @if (retryable()) {
      <button type="button" class="btn" (click)="retry.emit()">Retry</button>
    }
    <ng-content />
  `,
})
export class ErrorState {
  readonly message = input.required<string>();
  readonly retryable = input(false, { transform: booleanAttribute });
  readonly retry = output();
}
