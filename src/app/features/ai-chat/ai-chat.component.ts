import { Component, inject, signal, ElementRef, viewChild, afterNextRender } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AiChatService } from '../../core/services/ai-chat.service';
import { TypingIndicatorComponent } from '../../shared/components/typing-indicator/typing-indicator.component';
import { chatPanelAnimation, messageAnimation } from '../../core/animations';

@Component({
  selector: 'app-ai-chat',
  standalone: true,
  imports: [FormsModule, TypingIndicatorComponent],
  animations: [chatPanelAnimation, messageAnimation],
  templateUrl: './ai-chat.component.html',
})
export class AiChatComponent {
  protected readonly chat = inject(AiChatService);
  readonly userInput = signal('');

  private readonly messagesContainer = viewChild<ElementRef>('messagesContainer');

  constructor() {
    afterNextRender(() => {
      // Auto-scroll on new messages
    });
  }

  send(): void {
    const msg = this.userInput().trim();
    if (!msg) return;
    this.userInput.set('');
    this.chat.sendMessage(msg);
    this.scrollToBottom();
  }

  askSuggested(question: string): void {
    this.chat.sendMessage(question);
    this.scrollToBottom();
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.send();
    }
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const el = this.messagesContainer()?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    }, 100);
  }
}
