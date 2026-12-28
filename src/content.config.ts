import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { projectTopics } from './data/projectTopics';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) => {
    const screenshot = z.object({
      src: image(),
      alt: z.string().min(1),
      caption: z.string().min(1),
    });
    return z.object({
      title: z.string().min(1),
      date: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use a quoted YYYY-MM date.'),
      order: z.number().int().nonnegative(),
      category: z.string().min(1),
      topics: z.array(z.enum(projectTopics.map(topic => topic.id))).min(1),
      summary: z.string().min(1),
      tags: z.array(z.string().min(1)).min(1),
      card: z.object({
        description: z.string().min(1), image: image().optional(), darkImage: image().optional(),
      }).optional(),
      preview: z.object({
        intro: z.string().min(1), heading: z.string().min(1), body: z.string().min(1),
        image: image().optional(), alt: z.string().min(1).optional(), caption: z.string().min(1).optional(),
      }).optional(),
      cover: screenshot,
      companion: z.object({ src: image(), alt: z.string().min(1) }).optional(),
      gallery: z.array(screenshot).min(1),
      links: z.array(z.object({ label: z.string().min(1), url: z.url() })).default([]),
      presentation: z.string().min(1).optional(),
      walkthrough: z.object({
        src: z.string().min(1),
        poster: z.string().min(1),
        caption: z.string().min(1),
      }).optional(),
    });
  },
});

export const collections = { projects };
