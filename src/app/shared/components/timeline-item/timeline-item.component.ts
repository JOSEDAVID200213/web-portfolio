import { Component, Input, signal, ElementRef, inject, afterNextRender } from '@angular/core';
import { Experience } from '../../../core/models/experience.model';

@Component({
  selector: 'app-timeline-item',
  standalone: true,
  template: `
    <div
      class="relative flex gap-6 md:gap-10 pb-12 last:pb-0"
      [class.opacity-0]="!visible()"
      [class.translate-y-8]="!visible()"
      [class.opacity-100]="visible()"
      [class.translate-y-0]="visible()"
      [style.transition]="'all 0.6s cubic-bezier(0.35, 0, 0.25, 1) ' + (index * 150) + 'ms'"
    >
      <!-- Timeline line & dot -->
      <div class="flex flex-col items-center">
        <div class="w-4 h-4 rounded-full border-[3px] border-primary-500 bg-white dark:bg-surface-900 z-10
                    shadow-lg shadow-primary-500/20"></div>
        @if (!isLast) {
          <div class="w-0.5 flex-1 bg-gradient-to-b from-primary-500/50 to-surface-300/30 dark:to-surface-700/30 mt-2"></div>
        }
      </div>

      <!-- Content card -->
      <div class="flex-1 glass-card p-5 md:p-6 -mt-1 group hover:border-primary-500/30 transition-all duration-300">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
          <h3 class="text-lg font-bold text-surface-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {{ experience.role }}
          </h3>
          <span class="text-xs font-mono font-semibold text-primary-600 dark:text-primary-400 bg-primary-500/10 px-2.5 py-1 rounded-full w-fit">
            {{ experience.startDate }} — {{ experience.endDate }}
          </span>
        </div>
        <p class="text-sm font-semibold text-surface-500 dark:text-surface-400 mb-3">{{ experience.company }}</p>
        <p class="text-sm text-surface-600 dark:text-surface-300 leading-relaxed mb-4">{{ experience.description }}</p>
        <div class="flex flex-wrap gap-1.5">
          @for (tech of experience.techStack; track tech) {
            <span class="tag text-[11px]">{{ tech }}</span>
          }
        </div>
      </div>
    </div>
  `,
})
export class TimelineItemComponent {
  @Input({ required: true }) experience!: Experience;
  @Input() index = 0;
  @Input() isFirst = false;
  @Input() isLast = false;

  readonly visible = signal(false);
  private readonly el = inject(ElementRef);

  constructor() {
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.visible.set(true);
            observer.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(this.el.nativeElement);
    });
  }
}
