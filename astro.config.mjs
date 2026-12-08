import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aimeetup.joburg',
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/design-system/') })],
  vite: {
    ssr: { noExternal: ['@mui/material', '@mui/system', '@mui/utils', '@mui/styled-engine'] },
  },
});
