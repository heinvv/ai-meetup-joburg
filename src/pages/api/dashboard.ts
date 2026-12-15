import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { listFeedbackSessions } from '../../lib/feedback';
import { privateJson } from '../../lib/json';
import { getViewer } from '../../lib/viewer';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const viewer = await getViewer(env, request);
  if (!viewer) return privateJson({ error: 'Please sign in first.' }, 401);
  if (!viewer.codeOwner) return privateJson({ error: 'Only code owners can see this page.' }, 403);
  return privateJson({ sessions: await listFeedbackSessions(env.DB) });
};
