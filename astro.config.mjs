import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aimeet.joburg',
  integrations: [react(), sitemap()],
  vite: {
    ssr: { noExternal: ['@mui/material', '@mui/system', '@mui/utils', '@mui/styled-engine'] },
  },
});
