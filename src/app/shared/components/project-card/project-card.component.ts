import { Component, Input } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { Project } from '../../../core/models/project.model';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [UpperCasePipe],
  template: `
    <article
      class="group glass-card overflow-hidden hover:shadow-2xl hover:shadow-primary-500/10
             transform hover:-translate-y-1 transition-all duration-500"
      [class.md:col-span-2]="project.featured"
    >
      <!-- Image -->
      <div class="relative overflow-hidden aspect-video bg-gradient-to-br from-primary-500/20 to-accent-500/20">
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="text-6xl font-bold text-primary-500/20 dark:text-primary-400/20">
            {{ project.title.charAt(0) }}
          </div>
        </div>
        <!-- Overlay -->
        <div class="absolute inset-0 bg-gradient-to-t from-surface-900/90 via-surface-900/20 to-transparent
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
          <p class="text-white text-sm leading-relaxed line-clamp-3">{{ project.description }}</p>
        </div>
        <!-- Category badge -->
        <div class="absolute top-3 right-3">
          <span class="px-2.5 py-1 text-xs font-semibold rounded-full backdrop-blur-md
                       bg-white/20 text-white border border-white/20">
            {{ project.category | uppercase }}
          </span>
        </div>
      </div>

      <!-- Content -->
      <div class="p-5 space-y-4">
        <h3 class="text-lg font-bold text-surface-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {{ project.title }}
        </h3>

        <p class="text-sm text-surface-600 dark:text-surface-400 line-clamp-2">
          {{ project.description }}
        </p>

        <!-- Tech tags -->
        <div class="flex flex-wrap gap-1.5">
          @for (tech of project.techStack; track tech) {
            <span class="tag text-[11px]">{{ tech }}</span>
          }
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-3 pt-2">
          @if (project.githubUrl) {
            <a [href]="project.githubUrl" target="_blank" rel="noopener noreferrer"
               class="inline-flex items-center gap-1.5 text-sm font-medium text-surface-600 dark:text-surface-400
                      hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              Code
            </a>
          }
          @if (project.liveUrl) {
            <a [href]="project.liveUrl" target="_blank" rel="noopener noreferrer"
               class="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 dark:text-primary-400
                      hover:text-primary-500 transition-colors">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
              Live Demo
            </a>
          }
        </div>
      </div>
    </article>
  `,
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
}
