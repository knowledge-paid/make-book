import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const chaptersCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/chapters' }),
  schema: z.object({
    title: z.string(),
    chapter: z.number(),
    description: z.string(),
    freeUntil: z.enum(['free', 'logged_in', 'paid']).default('free'),
  }),
});

export const collections = {
  chapters: chaptersCollection,
};
