import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { privateJson } from '../../lib/json';
import { getViewer } from '../../lib/viewer';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const viewer = await getViewer(env, request);
  return privateJson({ codeOwner: viewer?.codeOwner ?? false });
};
