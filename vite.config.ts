import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { PRERENDERED_ROUTES, routeHtml } from './src/lib/routeHtml.ts';

/** Writes about.html, projects.html and so on, so each URL has its own metadata before any script runs. */
const routePages = (): Plugin => ({
  name: 'route-pages',
  apply: 'build',
  generateBundle: {
    order: 'post',
    handler(_options, bundle) {
      const index = bundle['index.html'];
      if (index?.type !== 'asset') throw new Error('route-pages: index.html is missing from the bundle');
      const html = String(index.source);
      for (const route of PRERENDERED_ROUTES) {
        if (route === '/') index.source = routeHtml(html, route);
        else this.emitFile({ type: 'asset', fileName: `${route.slice(1)}.html`, source: routeHtml(html, route) });
      }
    },
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), routePages()],
  // Relative base path ensures deployment compatibility across GitHub Pages, Cloudflare Pages, and custom domains
  base: process.env.VITE_BASE_PATH || './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // three.js + R3F stay in their own lazy chunk (loaded only by the WebGL sea)
            if (id.includes('/three/') || id.includes('@react-three') || id.includes('\\three\\')) {
              return 'vendor-three';
            }
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
              return 'vendor-react';
            }
            if (id.includes('framer-motion')) {
              return 'vendor-framer';
            }
          }
        },
      },
    },
  },
});
