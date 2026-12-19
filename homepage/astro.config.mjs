// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: 'NACSS',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/nacss' },
      ],
      sidebar: [
        {
          label: 'Learn',
          items: [
            { label: 'Roadmap', link: '/roadmap/' },
            { label: 'Resources', link: '/resources/' },
            { label: 'Standards', link: '/standards/' },
          ],
        },
        {
          label: 'Announcements',
          items: [
            { label: 'All Announcements', link: '/announcements/' },
          ],
        },
      ],
    }),
  ],
});
