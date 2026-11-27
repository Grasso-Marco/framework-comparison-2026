import { computed, effect, Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const darkQuery = '(prefers-color-scheme: dark)';

const systemTheme = (): Theme => (window.matchMedia(darkQuery).matches ? 'dark' : 'light');

function storedTheme(): Theme | null {
  const value = localStorage.getItem(STORAGE_KEY);
  return value === 'light' || value === 'dark' ? value : null;
}

// Dependency injection: a service is a singleton class that components get with inject().
// The system setting is the default, a manual choice (persisted in localStorage) overrides it.
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly override = signal<Theme | null>(storedTheme());
  private readonly system = signal<Theme>(systemTheme());
  readonly theme = computed(() => this.override() ?? this.system());

  constructor() {
    window.matchMedia(darkQuery).addEventListener('change', () => this.system.set(systemTheme()));

    // The shared SCSS reacts to data-theme on <html>
    effect(() => {
      document.documentElement.dataset['theme'] = this.theme();
    });
  }

  toggle() {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    localStorage.setItem(STORAGE_KEY, next);
    this.override.set(next);
  }
}
