import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { getStartedEvent } from '../../../../lib/events';
import { getPublicRating } from '../../../../lib/feedback';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const event = await getStartedEvent(params.id);
  const rating = event ? await getPublicRating(env.DB, event.id) : null;
  return Response.json({ rating }, { headers: { 'Cache-Control': 'public, max-age=60' } });
};
