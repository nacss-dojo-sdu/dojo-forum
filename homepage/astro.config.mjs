// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const SITE_URL = 'https://nacss.dojo.college';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  integrations: [
    starlight({
      title: 'NACSS',
      head: [],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/nacss' },
      ],
      sidebar: [
        {
          label: 'Learn',
          items: [
            { slug: 'roadmap' },
            { slug: 'resources' },
            { slug: 'standards' },
          ],
        },
        {
          label: 'Announcements',
          items: [
            { slug: 'announcements' },
          ],
        },
        {
          label: 'Welcome',
          items: [
            { slug: 'welcome' },
          ],
        },
      ],
    }),
  ],
});
