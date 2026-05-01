import { Component, Input, signal, ElementRef, inject, afterNextRender } from '@angular/core';
import { Skill } from '../../../core/models/skill.model';

@Component({
  selector: 'app-skill-badge',
  standalone: true,
  template: `
    <div class="group relative p-4 rounded-xl bg-white dark:bg-surface-800/50 border border-surface-200/50 dark:border-surface-700/50
                hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300">
      <div class="flex items-center justify-between mb-3">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 flex items-center justify-center rounded-lg bg-primary-500/10 text-primary-600 dark:text-primary-400
                      group-hover:bg-primary-500/20 transition-colors duration-300">
            <span class="text-sm font-bold">{{ skill.name.charAt(0) }}</span>
          </div>
          <span class="font-semibold text-sm text-surface-800 dark:text-surface-200">{{ skill.name }}</span>
        </div>
        <span class="text-xs font-mono font-semibold text-primary-600 dark:text-primary-400">{{ skill.proficiency }}%</span>
      </div>
      <div class="relative h-1.5 rounded-full bg-surface-200 dark:bg-surface-700 overflow-hidden">
        <div
          class="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary-600 to-accent-500 transition-all duration-1000 ease-out"
          [style.width]="animated() ? skill.proficiency + '%' : '0%'"
        ></div>
      </div>
    </div>
  `,
})
export class SkillBadgeComponent {
  @Input({ required: true }) skill!: Skill;

  readonly animated = signal(false);
  private readonly el = inject(ElementRef);

  constructor() {
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => this.animated.set(true), 100);
            observer.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(this.el.nativeElement);
    });
  }
}
