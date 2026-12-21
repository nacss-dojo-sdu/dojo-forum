// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// NACSS SDU Dojo — built on the official `npm create astro@latest` basics template.
// Same GitHub Pages project path as docs/ so links and the deploy URL stay /dojo-forum.
export default defineConfig({
  site: 'https://nacss-dojo-sdu.github.io',
  base: '/dojo-forum',
  build: { format: 'directory' },
  integrations: [mdx()],
});
