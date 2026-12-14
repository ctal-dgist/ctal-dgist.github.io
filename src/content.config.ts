import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { roles, paperTypes } from './config';

const field = z.string().trim().min(1);
const id = field.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const web = z.url({ protocol: /^https?$/ });
const year = z.number().int().min(1900).max(2100);
const topics = z.array(id).default([]);

// Reject missing or repeated IDs before the file loader can skip or overwrite an entry.
const records = z.array(z.looseObject({ id }));
const loader = (name: string) => file('./src/content/' + name + '.json', {
  parser(text) {
    const entries: Record<string, Record<string, unknown>> = {};
    for (const { id, ...data } of records.parse(JSON.parse(text))) {
      if (Object.hasOwn(entries, id)) throw new Error(name + '.json: duplicate id "' + id + '"');
      entries[id] = data;
    }
    return entries;
  },
});

const people = defineCollection({
  loader: loader('people'),
  schema: ({ image }) => z.strictObject({
    name: field,
    nameKo: field.optional(),
    role: z.enum(keysOf(roles)),
    status: z.enum(['active', 'alumni']),
    order: z.number().int().default(100),
    photo: image().optional(),
    position: field.optional(),
    affiliation: field.optional(),
    bio: field.optional(),
    interests: z.array(field).default([]),
    research: topics,
    links: z.strictObject({
      homepage: web.optional(),
      scholar: web.optional(),
      dgistScholar: web.optional(),
      github: web.optional(),
      blog: web.optional(),
      email: z.email().optional(),
    }).optional(),
    graduated: year.optional(),
    internshipYear: year.optional(),
    current: field.optional(),
  }),
});

const publications = defineCollection({
  loader: loader('publications'),
  schema: z.strictObject({
    title: field,
    authors: z.array(z.preprocess(
      author => typeof author === 'string' ? { name: author } : author,
      z.strictObject({ name: field, member: id.optional() }),
    )).min(1),
    year,
    type: z.enum(keysOf(paperTypes)),
    venue: field,
    shortVenue: field.optional(),
    volume: field.optional(),
    issue: field.optional(),
    pages: field.optional(),
    doi: field.regex(/^10\.\d{4,9}\/\S+$/, 'Enter a DOI without https://doi.org/').optional(),
    url: web.optional(),
    pdf: z.union([web, field.regex(/^\/files\/[\w./-]+\.pdf$/i)]).optional(),
    code: web.optional(),
    bibtex: field.optional(),
    featured: z.boolean().default(false),
    research: topics,
  }),
});

const news = defineCollection({
  loader: loader('news'),
  schema: ({ image }) => z.strictObject({
    title: field,
    date: z.union([z.iso.date(), z.string().regex(/^[1-9]\d{3}(-(?:0[1-9]|1[0-2]))?$/)]),
    category: z.enum(['publication', 'award', 'graduation', 'career', 'welcome', 'event', 'announcement']),
    content: field.optional(),
    image: image().optional(),
    alt: field.optional(),
    link: web.optional(),
  }).refine(item => !item.image || item.alt, 'Add alt text for the news image.'),
});

const research = defineCollection({
  loader: loader('research'),
  schema: z.strictObject({
    title: field,
    description: field,
    order: z.number().int(),
    diagram: z.enum(['geometry', 'sensors', 'signals', 'infrastructure']),
    keywords: z.array(field).min(1),
  }),
});

function keysOf<T extends Record<string, string>>(map: T) {
  return Object.keys(map) as [keyof T & string, ...(keyof T & string)[]];
}

export const collections = { people, publications, research, news };
