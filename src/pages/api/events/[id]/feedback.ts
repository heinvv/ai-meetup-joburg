import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { getPublishedPastEvent } from '../../../../lib/events';
import { getOwnFeedback, parseFeedback, saveFeedback } from '../../../../lib/feedback';
import { privateJson, readJsonObject } from '../../../../lib/json';
import { getViewer } from '../../../../lib/viewer';

export const prerender = false;

const signInFirst = () => privateJson({ error: 'Please sign in to leave feedback.' }, 401);

export const GET: APIRoute = async ({ params, request }) => {
  const viewer = await getViewer(env, request);
  if (!viewer) return signInFirst();
  return privateJson({ feedback: await getOwnFeedback(env.DB, params.id ?? '', viewer.id) });
};

export const PUT: APIRoute = async ({ params, request }) => {
  const viewer = await getViewer(env, request);
  if (!viewer) return signInFirst();

  const event = await getPublishedPastEvent(params.id);
  if (!event) return privateJson({ error: 'Feedback is closed for this event.' }, 404);

  const feedback = parseFeedback(await readJsonObject(request));
  if ('error' in feedback) return privateJson(feedback, 400);

  await saveFeedback(env.DB, event.id, viewer.id, feedback);
  return privateJson({ saved: true });
};
