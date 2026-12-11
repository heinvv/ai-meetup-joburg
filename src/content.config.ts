import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      location: z.string().default('Online'),
      videoUrl: z.url().optional(),
      summary: z.string(),
      speakers: z.array(reference('speakers')).default([]),
      sponsors: z.array(reference('sponsors')).default([]),
      meetupUrl: z.url().optional(),
      rsvp: z.enum(['site', 'meetup']).default('site'),
      rsvps: z.number().int().optional(),
      banner: image().optional(),
      recording: z.url().optional(),
      recordingPoster: image().optional(),
      slides: z.string().optional(),
      notes: z.url().optional(),
      code: z.url().optional(),
      draft: z.boolean().default(false),
    }),
});

const speakers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/speakers' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    photo: image().optional(),
    role: z.string().optional(),
    company: z.string().optional(),
    linkedin: z.url().optional(),
    website: z.url().optional(),
  }),
});

const sponsors = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sponsors' }),
  schema: z.object({
    name: z.string(),
    website: z.url(),
    since: z.string().optional(),
  }),
});

export const collections = { events, speakers, sponsors };
