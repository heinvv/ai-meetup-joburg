import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aimeetup.joburg',
  image: { domains: ['i.ytimg.com', 'lh3.googleusercontent.com'] },
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/design-system/') })],
  vite: {
    ssr: { noExternal: ['@mui/material', '@mui/system', '@mui/utils', '@mui/styled-engine'] },
  },
});
