import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ChatMessage } from '../models/chat-message.model';
import { KnowledgeBase } from '../models/knowledge-base.model';

@Injectable({ providedIn: 'root' })
export class AiChatService {
  private readonly platformId = inject(PLATFORM_ID);

  // ─── State ───
  readonly messages = signal<ChatMessage[]>([]);
  readonly isLoading = signal(false);
  readonly isOpen = signal(false);
  readonly error = signal<string | null>(null);

  // ─── Computed ───
  readonly hasMessages = computed(() => this.messages().length > 0);
  readonly lastMessage = computed(() => {
    const msgs = this.messages();
    return msgs.length > 0 ? msgs[msgs.length - 1] : null;
  });

  // ─── Suggested Questions ───
  readonly suggestedQuestions = signal([
    'What are your strongest skills?',
    'Tell me about your AI projects',
    'What technologies do you use?',
    'Are you available for work?',
  ]);

  // ─── Knowledge Base ───
  private readonly knowledgeBase: KnowledgeBase = {
    name: 'José',
    title: 'Systems Engineer & AI Master\'s Student',
    bio: 'Passionate Systems Engineer currently pursuing a Master\'s degree in Artificial Intelligence. Experienced in full-stack web development with Angular and NestJS, and deeply focused on deep learning, computer vision, and transfer learning for medical image analysis.',
    skills: [
      'Angular', 'TypeScript', 'TailwindCSS', 'NestJS', 'Node.js',
      'Python', 'PyTorch', 'Machine Learning', 'Deep Learning',
      'Computer Vision', 'Transfer Learning', 'Docker', 'PostgreSQL',
      'Git', 'REST APIs', 'HTML/CSS', 'JavaScript',
    ],
    projects: [
      {
        name: 'AI Image Classifier',
        description: 'Deep learning model for medical image classification using transfer learning with EfficientNet, ConvNeXt, and Inception architectures. Includes GradCAM visualizations for model interpretability.',
        technologies: ['Python', 'PyTorch', 'EfficientNet', 'ConvNeXt', 'GradCAM'],
        role: 'Lead Researcher & Developer',
      },
      {
        name: 'AI Portfolio',
        description: 'Modern portfolio web application with integrated AI chatbot using Claude API, server-side rendering, and real-time streaming.',
        technologies: ['Angular', 'TailwindCSS', 'Claude API', 'SSR', 'Express'],
        role: 'Full-Stack Developer',
      },
      {
        name: 'REST API Microservices',
        description: 'Scalable microservices architecture with authentication, rate limiting, and API documentation.',
        technologies: ['NestJS', 'TypeScript', 'PostgreSQL', 'Docker', 'Swagger'],
        role: 'Backend Developer',
      },
      {
        name: 'NLP Sentiment Analyzer',
        description: 'Sentiment analysis tool using transformer models and BERT fine-tuning for customer review analysis.',
        technologies: ['Python', 'HuggingFace', 'BERT', 'FastAPI'],
        role: 'ML Engineer',
      },
    ],
    education: [
      {
        degree: 'Master\'s in Artificial Intelligence',
        institution: 'University',
        year: '2024 - Present',
        description: 'Specializing in deep learning, computer vision, and NLP. Thesis on medical image classification using transfer learning.',
      },
      {
        degree: 'Bachelor\'s in Systems Engineering',
        institution: 'University',
        year: '2019 - 2023',
        description: 'Strong foundation in software engineering, data structures, algorithms, and web development.',
      },
    ],
    experience: [
      {
        company: 'Tech Company',
        role: 'Full-Stack Developer',
        period: '2023 - Present',
        description: 'Developing web applications with Angular and NestJS. Leading frontend architecture decisions.',
      },
      {
        company: 'AI Research Lab',
        role: 'ML Research Assistant',
        period: '2022 - 2023',
        description: 'Research on deep learning for image classification using transfer learning.',
      },
    ],
    contact: {
      email: 'jose@example.com',
      linkedin: 'https://linkedin.com/in/username',
      github: 'https://github.com/username',
    },
    interests: ['Deep Learning', 'Computer Vision', 'Web Development', 'Open Source'],
    languages: ['Spanish (Native)', 'English (Professional)'],
    availability: 'Open to freelance and full-time opportunities in AI/ML and full-stack development.',
  };

  // ─── Methods ───

  toggleChat(): void {
    this.isOpen.update(v => !v);
  }

  openChat(): void {
    this.isOpen.set(true);
  }

  closeChat(): void {
    this.isOpen.set(false);
  }

  clearHistory(): void {
    this.messages.set([]);
    this.error.set(null);
  }

  async sendMessage(content: string): Promise<void> {
    if (!content.trim() || this.isLoading()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };
    this.messages.update(msgs => [...msgs, userMessage]);
    this.isLoading.set(true);
    this.error.set(null);

    // Create assistant placeholder
    const assistantId = crypto.randomUUID();
    const assistantMessage: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isStreaming: true,
    };
    this.messages.update(msgs => [...msgs, assistantMessage]);

    try {
      // Build message history for API
      const apiMessages = this.messages()
        .filter(m => !m.isStreaming)
        .map(m => ({ role: m.role, content: m.content }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      // Read streaming response
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) throw new Error('No response stream');

      let fullContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim();
            if (data === '[DONE]') break;

            try {
              const parsed = JSON.parse(data);
              if (parsed.text) {
                fullContent += parsed.text;
                // Update message content in real-time
                this.messages.update(msgs =>
                  msgs.map(m =>
                    m.id === assistantId
                      ? { ...m, content: fullContent }
                      : m
                  )
                );
              }
            } catch {
              // Skip malformed JSON lines
            }
          }
        }
      }

      // Mark streaming as complete
      this.messages.update(msgs =>
        msgs.map(m =>
          m.id === assistantId
            ? { ...m, isStreaming: false }
            : m
        )
      );
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'An unexpected error occurred';
      this.error.set(errorMsg);

      // Update assistant message with error fallback
      this.messages.update(msgs =>
        msgs.map(m =>
          m.id === assistantId
            ? {
                ...m,
                content: 'I\'m sorry, I couldn\'t process your request right now. Please try again later.',
                isStreaming: false,
              }
            : m
        )
      );
    } finally {
      this.isLoading.set(false);
    }
  }

  /** Expose knowledge base for the server-side proxy */
  getKnowledgeBase(): KnowledgeBase {
    return this.knowledgeBase;
  }

  getSystemPrompt(): string {
    return `You are an AI assistant embedded in ${this.knowledgeBase.name}'s personal portfolio website. Your role is to answer questions about ${this.knowledgeBase.name}'s professional profile, skills, projects, education, and experience.

IMPORTANT RULES:
1. Only answer questions related to ${this.knowledgeBase.name}'s professional profile and portfolio.
2. If asked about topics unrelated to the portfolio owner, politely redirect the conversation.
3. Be friendly, professional, and concise.
4. Use the knowledge base below as your source of truth.
5. If you don't have specific information, say so honestly.

KNOWLEDGE BASE:
${JSON.stringify(this.knowledgeBase, null, 2)}`;
  }
}
