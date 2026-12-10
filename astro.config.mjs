import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://aimeetup.joburg',
  image: { domains: ['i.ytimg.com', 'lh3.googleusercontent.com'] },
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/design-system/') && !page.includes('/demo/') })],
  adapter: cloudflare({ imageService: 'compile', prerenderEnvironment: 'node' }),
  vite: {
    ssr: { noExternal: ['@mui/material', '@mui/system', '@mui/utils', '@mui/styled-engine'] },
  },
});
