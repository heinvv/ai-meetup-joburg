import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';
import { satteri } from '@astrojs/markdown-satteri';

const externalLinksInNewTab = () => ({
  name: 'external-links-in-new-tab',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      if (!/^https?:\/\//.test(String(node.properties?.href ?? ''))) return;
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', 'noopener noreferrer');
    },
  },
});

export default defineConfig({
  site: 'https://aimeetup.joburg',
  build: { inlineStylesheets: 'always' },
  markdown: { processor: satteri({ hastPlugins: [externalLinksInNewTab] }) },
  image: { remotePatterns: [{ protocol: 'https' }] },
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/design-system/') && !page.includes('/demo/') && !page.includes('/account/') && !page.includes('/dashboard/') })],
  adapter: cloudflare({ imageService: 'compile', prerenderEnvironment: 'node' }),
  vite: {
    ssr: {
      noExternal: ['@mui/material', '@mui/system', '@mui/utils', '@mui/styled-engine'],
      optimizeDeps: { exclude: ['@resvg/resvg-js', 'satori', 'sharp'] },
    },
  },
});
