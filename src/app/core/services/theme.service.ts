import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { Theme } from '../models/portfolio.models';

const STORAGE_KEY = 'codemsa_theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);

  private readonly _theme = signal<Theme>(this.readInitialTheme());
  private hasExplicitPreference = this.hasSavedPreference();

  readonly theme = this._theme.asReadonly();
  readonly isDark = computed<boolean>(() => this._theme() === 'dark');

  constructor() {
    effect(() => {
      const current = this._theme();
      const root = this.document.documentElement;

      if (root) {
        if (current === 'dark') {
          root.classList.add('dark');
        } else {
          root.classList.remove('dark');
        }
      }

      const themeMeta = this.document.querySelector('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.setAttribute('content', current === 'dark' ? '#0B1120' : '#F8FAFC');
      }

      if (isPlatformBrowser(this.platformId) && this.hasExplicitPreference) {
        try {
          window.localStorage.setItem(STORAGE_KEY, current);
        } catch {
          // Ignore storage errors in restricted environments
        }
      }
    });
  }

  setTheme(theme: Theme): void {
    this.hasExplicitPreference = true;
    if (this._theme() !== theme) {
      this._theme.set(theme);
    } else if (isPlatformBrowser(this.platformId)) {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // Ignore storage errors
      }
    }
  }

  toggleTheme(): void {
    this.hasExplicitPreference = true;
    this._theme.update((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  private hasSavedPreference(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'dark' || saved === 'light';
    } catch {
      return false;
    }
  }

  private readInitialTheme(): Theme {
    if (!isPlatformBrowser(this.platformId)) {
      return 'dark';
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
      if (
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-color-scheme: light)').matches
      ) {
        return 'light';
      }
    } catch {
      // Fallback to default dark theme
    }
    return 'dark';
  }
}
