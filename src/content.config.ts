import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Start time, with offset, e.g. 2026-01-13T19:00:00+02:00 */
      date: z.coerce.date(),
      location: z.string().default('Online'),
      summary: z.string(),
      speakers: z.array(reference('speakers')).default([]),
      sponsors: z.array(reference('sponsors')).default([]),
      /** RSVP / original event page on Meetup */
      meetupUrl: z.url().optional(),
      attendees: z.number().int().optional(),
      /** Banner image, relative to this file */
      banner: image().optional(),
      /** Recording: a YouTube or Google Drive link */
      recording: z.url().optional(),
      /** Slides: a PDF in /public (e.g. /slides/2026-01-devops.pdf), a Google Drive or Gamma link, or any web page */
      slides: z.string().optional(),
      /** Meeting notes, e.g. a Google Doc */
      notes: z.url().optional(),
      /** Link to demo code, if any */
      code: z.url().optional(),
      /** Drafts show in `npm run dev` only */
      draft: z.boolean().default(false),
    }),
});

const speakers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/speakers' }),
  schema: z.object({
    name: z.string(),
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
