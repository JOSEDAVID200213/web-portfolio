# AI Portfolio 🚀

A modern, production-ready personal portfolio web application built with Angular 17+, featuring an AI chat assistant powered by Anthropic's Claude.

## Features

- **Standalone Components & Signals:** Built entirely with modern Angular primitives.
- **Server-Side Rendering (SSR):** Optimized for SEO and initial load times.
- **Anthropic Claude Integration:** An integrated AI chat widget that streams responses using Server-Sent Events (SSE).
- **TailwindCSS:** A dark-first, premium glassmorphism design system.
- **PWA Ready:** Installable offline experience using `@angular/pwa`.
- **Storybook & Vitest:** Component documentation and blazing-fast unit testing.

## Getting Started

### Prerequisites
- Node.js v20 or higher
- npm v10 or higher
- Anthropic API Key (for the AI Chatbot)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
Create a `.env` file in the root directory based on `.env.example`:
```bash
ANTHROPIC_API_KEY=your_api_key_here
PORT=4000
```

### Development Server

Run the development server with SSR:
```bash
npm run start
```
Navigate to `http://localhost:4200/`.

### Storybook

Run the component explorer:
```bash
npm run storybook
```

### Testing

Run the Vitest test suite:
```bash
npm run test
```

## Production Build

Build the application for production:
```bash
npm run build
```

The build artifacts will be stored in the `dist/ai-portfolio` directory. To run the built server locally:
```bash
node dist/ai-portfolio/server/server.mjs
```

## License
MIT License.
