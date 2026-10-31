import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const translated = z.object({ es: z.string().min(1), en: z.string().min(1) });
const projects = defineCollection({
  loader: file('src/content/projects.json'),
  schema: z.object({
    order: z.number(),
    title: translated,
    description: translated,
    images: z.array(z.string()).min(1),
    tech: z.array(z.string()),
    demo: z.url().optional(),
    repository: z.url().optional(),
  }),
});
const experience = defineCollection({
  loader: file('src/content/experience.json'),
  schema: z.object({
    order: z.number(),
    company: translated,
    role: translated,
    description: translated,
    start: z.string(),
    end: z.string(),
    dateLabel: translated,
    logo: z.string(),
    tech: z.array(z.string()),
    url: z.url().optional(),
    needsConfirmation: z.boolean(),
  }),
});
const certifications = defineCollection({
  loader: file('src/content/certifications.json'),
  schema: z.object({
    order: z.number(),
    title: translated,
    issuer: translated,
    date: z.string(),
    dateLabel: translated,
    image: z.string(),
    url: z.url(),
    needsConfirmation: z.boolean(),
  }),
});
const skills = defineCollection({
  loader: file('src/content/skills.json'),
  schema: z.object({
    name: translated,
    icon: z.string(),
    category: z.enum(['frontend', 'backend', 'others']),
    order: z.number(),
  }),
});
export const collections = { projects, experience, certifications, skills };
