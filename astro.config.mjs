// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aimeet.joburg',
  integrations: [react(), sitemap()],
  vite: {
    // MUI and Emotion must be bundled for server rendering to share one Emotion instance.
    ssr: { noExternal: ['@mui/material', '@mui/system', '@mui/utils', '@mui/styled-engine'] },
  },
});
