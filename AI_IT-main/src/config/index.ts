export const config = {
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 
             (import.meta.env.PROD ? 'https://your-backend-url.vercel.app' : 'http://localhost:3001'),
    timeout: 30000,
  },
  app: {
    name: 'AI Daily Digest Crew',
    version: '1.0.0',
    description: 'Intelligent daily digest system powered by AI agents',
  },
  features: {
    autoRefresh: true,
    refreshInterval: 60000, // 1 minute
    maxRetries: 3,
  },
  ui: {
    theme: 'light',
    itemsPerPage: 10,
    animationDuration: 300,
  },
} as const;
