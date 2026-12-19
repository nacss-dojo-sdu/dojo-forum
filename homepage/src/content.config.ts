import { docsLoader } from '@astrojs/starlight/loaders';
import { defineCollection, z } from 'astro:content';

const docs = defineCollection({
  loader: docsLoader(),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

export const collections = { docs };
