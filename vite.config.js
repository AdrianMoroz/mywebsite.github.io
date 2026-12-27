import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { injectMarkup } from './scripts/html.js';
import { getLocale } from './src/locales.js';

export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [
    react(),
    {
      name: 'prerender-homepage-in-dev',
      apply: 'serve',
      transformIndexHtml: {
        order: 'post',
        async handler(html, { server, path, originalUrl }) {
          const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
          const locale = getLocale(originalUrl ?? path);
          return injectMarkup(html, render(locale), locale);
        },
      },
    },
  ],
  build: { copyPublicDir: !isSsrBuild },
}));
