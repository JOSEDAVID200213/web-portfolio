import { Component } from '@angular/core';

@Component({
  selector: 'app-typing-indicator',
  standalone: true,
  template: `
    <div class="flex items-center gap-1 px-4 py-3">
      <div class="flex gap-1.5">
        <span class="w-2 h-2 rounded-full bg-surface-400 dark:bg-surface-500 animate-typing-dot"></span>
        <span class="w-2 h-2 rounded-full bg-surface-400 dark:bg-surface-500 animate-typing-dot animate-delay-200"></span>
        <span class="w-2 h-2 rounded-full bg-surface-400 dark:bg-surface-500 animate-typing-dot animate-delay-400"></span>
      </div>
    </div>
  `,
})
export class TypingIndicatorComponent {}
