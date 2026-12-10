import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { getGoingCount } from '../../../../lib/rsvp';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const count = await getGoingCount(env.DB, params.id ?? '');
  return new Response(JSON.stringify(count), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=60' },
  });
};
