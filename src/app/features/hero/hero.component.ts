import { Component, signal, afterNextRender, inject, PLATFORM_ID, ElementRef } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AiChatService } from '../../core/services/ai-chat.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly chatService = inject(AiChatService);
  private readonly elRef = inject(ElementRef);

  readonly currentTitle = signal('');
  readonly showCursor = signal(true);

  private readonly titles = [
    'Systems Engineer',
    'AI Developer',
    'Full-Stack Developer',
    'ML Researcher',
  ];
  private titleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;

  constructor() {
    afterNextRender(() => {
      if (isPlatformBrowser(this.platformId)) {
        this.startTypingAnimation();
        this.initParticleCanvas();
      }
    });
  }

  openChat(): void {
    this.chatService.openChat();
  }

  scrollToProjects(): void {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  }

  private startTypingAnimation(): void {
    const type = () => {
      const current = this.titles[this.titleIndex];
      if (!this.isDeleting) {
        this.currentTitle.set(current.substring(0, this.charIndex + 1));
        this.charIndex++;
        if (this.charIndex === current.length) {
          this.isDeleting = true;
          setTimeout(type, 2000);
          return;
        }
        setTimeout(type, 80);
      } else {
        this.currentTitle.set(current.substring(0, this.charIndex - 1));
        this.charIndex--;
        if (this.charIndex === 0) {
          this.isDeleting = false;
          this.titleIndex = (this.titleIndex + 1) % this.titles.length;
          setTimeout(type, 500);
          return;
        }
        setTimeout(type, 40);
      }
    };
    type();

    // Cursor blinking
    setInterval(() => this.showCursor.update(v => !v), 530);
  }

  private initParticleCanvas(): void {
    const canvas = this.elRef.nativeElement.querySelector('#particle-canvas') as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface Particle { x: number; y: number; vx: number; vy: number; size: number; opacity: number; }
    const particles: Particle[] = [];
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.documentElement.classList.contains('dark');
      const color = isDark ? '99, 102, 241' : '79, 70, 229'; // primary colors

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${p.opacity})`;
        ctx.fill();
      }

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${color}, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    };
    animate();
  }
}
