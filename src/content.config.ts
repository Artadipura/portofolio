import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const TODO_PATTERN = /^\[\[TODO[^\]]*\]\]$/;
const isTodo = (value: string) => TODO_PATTERN.test(value.trim());

const month = z
  .string()
  .refine((value) => /^\d{4}-(0[1-9]|1[0-2])$/.test(value) || isTodo(value), {
    message: 'Expected YYYY-MM or [[TODO: ...]]',
  });

const url = z
  .string()
  .refine((value) => /^https?:\/\/\S+$/.test(value) || isTodo(value), {
    message: 'Expected an http(s) URL or [[TODO: ...]]',
  });

const image = z.object({
  src: z.string().min(1),
  alt: z.string().trim().min(1, 'alt text is required'),
  caption: z.string().optional(),
});

const withIndex = (text: string) => {
  const items = JSON.parse(text) as Record<string, unknown>[];
  return items.map((item, index) => ({ id: String(index).padStart(2, '0'), ...item }));
};

const site = defineCollection({
  loader: file('src/content/site.json', {
    parser: (text) => ({ site: JSON.parse(text) as Record<string, unknown> }),
  }),
  schema: z
    .object({
      name: z.string(),
      title: z.string(),
      intro: z.string(),
      photo: image,
      about: z.array(z.string()).min(1),
      contact: z
        .object({ email: z.string(), linkedin: url, github: url })
        .strict(),
      seo: z.object({ title: z.string(), description: z.string() }),
    })
    .strict(),
});

const education = defineCollection({
  loader: file('src/content/education.json', { parser: withIndex }),
  schema: z.object({
    institution: z.string(),
    logo: z.string().optional(),
    program: z.string(),
    start: month,
    end: month.nullable(),
    score: z.object({
      type: z.enum(['gpa', 'final_grade', 'average_grade']),
      value: z.string(),
      scale: z.string(),
    }),
    note: z.string().optional(),
  }),
});

const role = z.object({
  title: z.string(),
  start: month.optional(),
  end: month.nullable().optional(),
  location: z.string().optional(),
  description: z.string().optional(),
  bullets: z.array(z.string()).optional(),
  media: z.string().optional(),
});

const experience = defineCollection({
  loader: file('src/content/experience.json', { parser: withIndex }),
  schema: z.object({
    category: z.enum(['work', 'organization', 'volunteer']),
    org: z.string(),
    logo: z.string().optional(),
    unit: z.string().optional(),
    location: z.string().optional(),
    start: month,
    end: month.nullable(),
    roles: z.array(role).min(1),
    news: url.optional(),
    images: z.array(image).optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  schema: z
    .object({
      name: z.string(),
      order: z.number().int().positive(),
      start: month,
      end: month.nullable(),
      summary: z.string(),
      problem: z.string(),
      role: z.string(),
      contribution: z.array(z.string()).min(1),
      stack: z.array(z.string()).min(1),
      results: z.array(z.object({ label: z.string(), value: z.string(), note: z.string().optional() })),
      limits: z.array(z.string()),
      badge: z.string().nullable(),
      confidential: z.boolean(),
      links: z.object({ repo: url.optional(), live: url.optional() }).strict(),
      images: z.array(image),
    })
    .superRefine((project, ctx) => {
      if (project.confidential && (project.links.repo || project.links.live)) {
        ctx.addIssue({ code: 'custom', path: ['links'], message: 'Confidential projects cannot have links' });
      }
    }),
});

const awards = defineCollection({
  loader: file('src/content/awards.json', { parser: withIndex }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    event: z.string(),
    organizer: z.string(),
    rank: z.string().optional(),
    honors: z.array(z.string()).optional(),
    date: month,
    description: z.string().optional(),
    project: z.string().optional(),
    images: z.array(image),
  }),
});

const certifications = defineCollection({
  loader: file('src/content/certifications.json', { parser: withIndex }),
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    date: month,
    topic: z.string(),
    valid_until: month.optional(),
    image: image.optional(),
    credential_url: url.optional(),
  }),
});

const skills = defineCollection({
  loader: file('src/content/skills.json', { parser: withIndex }),
  schema: z.object({
    name: z.string(),
    items: z.array(z.object({ name: z.string(), logo: z.string().optional() })).min(1),
  }),
});

export const collections = { site, education, experience, projects, awards, certifications, skills };
