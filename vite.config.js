import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// Injects a hashed <link rel="preload"> for the initial Hero AVIF LCP image at build time
const preloadHeroAvif = () => ({
  name: 'preload-hero-avif',
  transformIndexHtml: {
    order: 'post',
    handler(_html, ctx) {
      if (!ctx.bundle) return [];
      const keys = Object.keys(ctx.bundle);
      const sm = keys.find((k) => k.includes('hero-salon-720-') && k.endsWith('.avif'));
      const lg = keys.find((k) => k.includes('hero-salon-1280-') && k.endsWith('.avif'));
      if (!sm || !lg) return [];
      return [
        {
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'image',
            type: 'image/avif',
            imagesrcset: `/${sm} 720w, /${lg} 1280w`,
            imagesizes: '(max-width: 639px) 92vw, (max-width: 1023px) 460px, 565px',
            fetchpriority: 'high',
          },
          injectTo: 'head',
        },
      ];
    },
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), preloadHeroAvif()],
  build: {
    // Emit legacy-compatible CSS media syntax & JS targeting Chrome, Edge, Brave & Safari 15+
    target: ['es2020', 'safari15', 'chrome109', 'edge109'],
    cssTarget: ['safari15', 'chrome109', 'edge109'],
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-router')) return 'router';
            if (id.includes('lucide-react')) return 'icons';
            if (id.includes('react-dom') || id.includes('/react/')) return 'react-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
