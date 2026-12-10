import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // Sub-folder the site is served from. "/" for a normal domain; the GitHub Pages workflow sets VITE_BASE=/sages-website/
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  css: {
    modules: {
      // Readable class names in dev, short hashes in production.
      generateScopedName: process.env.NODE_ENV === 'production' ? '[hash:base64:6]' : '[name]__[local]__[hash:base64:4]',
    },
  },
  build: {
    target: 'es2019',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // Keep heavy vendor code in stable, cacheable chunks.
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          i18n: ['i18next', 'react-i18next', 'i18next-resources-to-backend'],
        },
      },
    },
  },
  server: { port: 5173 },
  preview: { port: 4173 },
});
