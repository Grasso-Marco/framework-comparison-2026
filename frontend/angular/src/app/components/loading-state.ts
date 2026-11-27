import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-state',
  host: { class: 'state', role: 'status' },
  template: `
    <div class="spinner" aria-hidden="true"></div>
    <p>{{ message() }}</p>
  `,
})
export class LoadingState {
  readonly message = input.required<string>();
}
