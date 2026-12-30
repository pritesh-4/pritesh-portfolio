import type { CloudflareConfig } from 'cf/config';

// Assets-only Worker: `npm run deploy` uploads dist/, no Worker script runs.
export default {
  worker: {
    name: 'persona-port',
    compatibilityDate: '2026-12-17',
    assets: {
      // Replaces a `/* /index.html 200` rule for React Router deep links.
      notFoundHandling: 'single-page-application',
    },
  },
} satisfies CloudflareConfig;
