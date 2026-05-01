import { Component, inject, effect } from '@angular/core';
import { ThemeService } from './core/services/theme.service';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { HeroComponent } from './features/hero/hero.component';
import { AboutComponent } from './features/about/about.component';
import { ProjectsComponent } from './features/projects/projects.component';
import { SkillsComponent } from './features/skills/skills.component';
import { ContactComponent } from './features/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    FooterComponent,
    HeroComponent,
    AboutComponent,
    ProjectsComponent,
    SkillsComponent,
    ContactComponent,
  ],
  template: `
    <app-navbar />

    <main>
      <app-hero />

      @defer (on viewport) {
        <app-about />
      } @placeholder {
        <div class="h-96"></div>
      }

      @defer (on viewport) {
        <app-projects />
      } @placeholder {
        <div class="h-96"></div>
      }

      @defer (on viewport) {
        <app-skills />
      } @placeholder {
        <div class="h-96"></div>
      }



      @defer (on viewport) {
        <app-contact />
      } @placeholder {
        <div class="h-96"></div>
      }
    </main>

    <app-footer />
  `,
  styles: `
    :host {
      display: block;
      min-height: 100vh;
    }
  `,
})
export class App {
  private readonly themeService = inject(ThemeService);

  constructor() {
    // ThemeService effect handles DOM class toggling
  }
}
