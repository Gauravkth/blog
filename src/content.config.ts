import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    /** URL ka last part: /box-office/{slug}/ — khali chhodo to title se auto ban jayega. */
    slug: z.string().optional(),
    seoTitle: z.string().optional(),
    description: z.string(),
    category: z.enum(['News', 'Box Office', 'Reviews', 'Features']),
    author: z.string().default('Apna Bollywood'),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    featuredImage: z.string().optional(),
    imageAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
