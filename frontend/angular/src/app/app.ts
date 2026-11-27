import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ThemeService } from './services/theme.service';

// Routing: routerLinkActive adds the "active" class for the current route,
// <router-outlet> renders the page of the matched route.
@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  protected readonly themeService = inject(ThemeService);
  protected readonly next = computed(() => (this.themeService.theme() === 'dark' ? 'light' : 'dark'));
}
