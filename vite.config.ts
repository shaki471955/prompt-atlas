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
          if (id.includes('/src/data/packs/engineeringPack')) {
            return 'pack-engineering';
          }
          if (id.includes('/src/data/packs/graphicsPack')) {
            return 'pack-graphics';
          }
          if (id.includes('/src/data/packs/productBusinessPack')) {
            return 'pack-product';
          }
          if (id.includes('/src/data/packs/writingContentPack')) {
            return 'pack-writing';
          }
          if (id.includes('/src/data/packs/researchDataPack')) {
            return 'pack-research';
          }
          if (id.includes('/src/data/packs/aiAgentsPack')) {
            return 'pack-ai-agents';
          }
          if (id.includes('/src/data/packs/officeSlidesPack')) {
            return 'pack-office';
          }
          if (id.includes('/src/data/packs/learningCareerPack')) {
            return 'pack-learning';
          }
          if (id.includes('/src/data/packs/gameDevPack')) {
            return 'pack-game-dev';
          }
          if (id.includes('/src/data/packs/artBlenderAssetPack')) {
            return 'pack-art-blender';
          }
          if (id.includes('/src/data/packs/graphicDesignPack')) {
            return 'pack-graphic-design';
          }
          if (id.includes('/src/data/packs/gameAssetAiFreePack')) {
            return 'pack-game-ai-free';
          }
          if (id.includes('/src/data/packs/gameVibesStylesPack')) {
            return 'pack-game-vibes';
          }
          if (id.includes('/src/data/packs/gameVfxAnimCharPack')) {
            return 'pack-game-vfx-anim';
          }
          if (id.includes('/src/data/packs/gameCloudDualTrackPack')) {
            return 'pack-game-cloud-dual';
          }
          if (
            id.includes('/src/data/promptsPart1') ||
            id.includes('/src/data/promptsPart2') ||
            id.includes('/src/data/promptsPart3') ||
            id.includes('/src/data/promptsPart4') ||
            id.includes('/src/data/packs/packBuilder')
          ) {
            return 'prompts-core';
          }
          if (id.includes('/src/data/assetBibleTemplates')) {
            return 'asset-bible-data';
          }
          if (id.includes('/src/utils/colabNotebookBuilder')) {
            return 'colab-builder';
          }
          if (id.includes('/src/data/workflows')) {
            return 'workflows-data';
          }
          if (
            id.includes('/src/data/skillsCatalog') ||
            id.includes('/src/data/skillsIndex')
          ) {
            return 'skills-data';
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
