import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: z.object({
    name: z.string(),
    location: z.string().optional(),
    occupation: z.string().optional(),
    rating: z.number().min(1).max(5),
    photo: z.string().optional(),
  }),
});

export const collections = { testimonials };
