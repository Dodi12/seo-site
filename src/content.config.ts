import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro:content';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(60),
    description: z.string().max(160),
    slug: z.string(),
    primary_keyword: z.string(),
    cluster: z.string(),
    role: z.enum(['pillar', 'spoke']),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional()
  })
});

export const collections = { blog };