import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const base =
  process.env.VITE_BASE_PATH ??
  (process.env.GITHUB_ACTIONS === 'true' ? '/prompt-atlas/' : '/');

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    strictPort: false,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/scheduler/')
          ) {
            return 'react-vendor';
          }
          if (id.includes('node_modules/three/')) return 'three';
          if (id.includes('node_modules/framer-motion/')) return 'motion';
          if (id.includes('node_modules/lucide-react/')) return 'lucide';
          if (id.includes('node_modules/jszip/')) return 'jszip';
          if (
            id.includes('/src/data/promptsPart1') ||
            id.includes('/src/data/promptsPart2') ||
            id.includes('/src/data/promptsPart3') ||
            id.includes('/src/data/promptsPart4')
          ) {
            return 'prompts-core';
          }
          if (
            id.includes('/src/data/promptsPart') ||
            id.includes('/src/data/seedPrompts')
          ) {
            return 'prompts-extended';
          }
          return undefined;
        },
      },
    },
  },
});
