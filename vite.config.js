import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Link previews (WhatsApp, Facebook, X) need absolute URLs. Netlify sets URL to the
// site's main address (the custom domain once one is added); SITE_URL overrides it.
const siteUrl = (process.env.SITE_URL || process.env.URL || 'http://localhost:5174').replace(/\/$/, '');

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: {
        order: 'pre',
        handler: (html) => html.replaceAll('%SITE_URL%', siteUrl),
      },
    },
  ],
  server: { port: 5174 },
});
