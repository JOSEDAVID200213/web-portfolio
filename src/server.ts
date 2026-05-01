import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

// ─── Parse JSON for API routes ───
app.use(express.json());

// ─── AI Chat Proxy Endpoint ───
app.post('/api/chat', async (req, res) => {
  const apiKey = process.env['GROQ_API_KEY'];

  if (!apiKey) {
    res.status(500).json({ error: 'GROQ_API_KEY not configured' });
    return;
  }

  try {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const knowledgeBase = {
      name: 'José',
      title: 'Systems Engineer & AI Master\'s Student',
      skills: ['Angular', 'TypeScript', 'TailwindCSS', 'NestJS', 'Node.js', 'Python', 'PyTorch', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'Docker', 'PostgreSQL', 'Git'],
      projects: [
        { name: 'AI Image Classifier', description: 'Deep learning for medical image classification using EfficientNet, ConvNeXt, GradCAM', technologies: ['Python', 'PyTorch'] },
        { name: 'AI Portfolio', description: 'Portfolio with AI chatbot, SSR, streaming responses', technologies: ['Angular', 'Claude API'] },
        { name: 'REST API Microservices', description: 'Scalable microservices with NestJS', technologies: ['NestJS', 'PostgreSQL', 'Docker'] },
        { name: 'NLP Sentiment Analyzer', description: 'Sentiment analysis with BERT fine-tuning', technologies: ['Python', 'HuggingFace', 'BERT'] },
      ],
      education: [
        { degree: 'Master\'s in AI', institution: 'University', year: '2024 - Present' },
        { degree: 'BSc Systems Engineering', institution: 'University', year: '2019 - 2023' },
      ],
      contact: { email: 'jose@example.com', github: 'https://github.com/username', linkedin: 'https://linkedin.com/in/username' },
      availability: 'Open to freelance and full-time opportunities',
    };

    const systemPrompt = `You are an AI assistant on ${knowledgeBase.name}'s portfolio website. Answer ONLY about the portfolio owner's profile, skills, projects, education, and experience. Be friendly, professional, and concise. If asked unrelated topics, politely redirect.\n\nKNOWLEDGE BASE:\n${JSON.stringify(knowledgeBase, null, 2)}`;

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama3-8b-8192',
        messages: [
          { role: 'system', content: systemPrompt },
          ...(req.body.messages || [])
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Groq API error:', errorText);
      res.write(`data: ${JSON.stringify({ error: 'API request failed' })}\n\n`);
      res.end();
      return;
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) {
      res.write(`data: ${JSON.stringify({ error: 'No response stream' })}\n\n`);
      res.end();
      return;
    }

    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6).trim();
          if (data === '[DONE]') continue;

          try {
            const event = JSON.parse(data);
            if (event.choices?.[0]?.delta?.content) {
              res.write(`data: ${JSON.stringify({ text: event.choices[0].delta.content })}\n\n`);
            }
          } catch {
            // Skip malformed lines
          }
        }
      }
    }

    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error) {
    console.error('Chat proxy error:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error' });
    } else {
      res.write(`data: ${JSON.stringify({ error: 'Stream interrupted' })}\n\n`);
      res.end();
    }
  }
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

/**
 * Start the server if this module is the main entry point.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (dev-server and during build).
 */
export const reqHandler = createNodeRequestHandler(app);
