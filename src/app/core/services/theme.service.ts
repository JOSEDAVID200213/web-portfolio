import { Injectable, signal, computed, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly theme = signal<'dark' | 'light'>(this.getInitialTheme());
  readonly isDark = computed(() => this.theme() === 'dark');

  constructor() {
    // Sync theme to DOM and localStorage
    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        const isDark = this.theme() === 'dark';
        document.documentElement.classList.toggle('dark', isDark);
        localStorage.setItem('portfolio-theme', this.theme());

        // Update meta theme-color
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
          metaTheme.setAttribute('content', isDark ? '#020617' : '#ffffff');
        }
      }
    });
  }

  toggleTheme(): void {
    this.theme.update(current => current === 'dark' ? 'light' : 'dark');
  }

  private getInitialTheme(): 'dark' | 'light' {
    if (isPlatformBrowser(inject(PLATFORM_ID))) {
      const stored = localStorage.getItem('portfolio-theme');
      if (stored === 'light' || stored === 'dark') return stored;
      // Check system preference
      if (window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
    }
    return 'dark'; // Default to dark
  }
}
