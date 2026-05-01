import { Component, inject, signal, afterNextRender, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ThemeService } from '../../../core/services/theme.service';
import { mobileMenuAnimation } from '../../../core/animations';

@Component({
  selector: 'app-navbar',
  standalone: true,
  animations: [mobileMenuAnimation],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  protected readonly themeService = inject(ThemeService);
  private readonly platformId = inject(PLATFORM_ID);

  readonly mobileMenuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly activeSection = signal('hero');

  protected readonly navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];

  constructor() {
    afterNextRender(() => {
      if (isPlatformBrowser(this.platformId)) {
        window.addEventListener('scroll', () => {
          this.scrolled.set(window.scrollY > 50);
        }, { passive: true });

        const sections = document.querySelectorAll('section[id]');
        const observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                this.activeSection.set(entry.target.id);
              }
            }
          },
          { rootMargin: '-40% 0px -60% 0px' }
        );
        sections.forEach(section => observer.observe(section));
      }
    });
  }
}
