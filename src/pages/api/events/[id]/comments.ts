import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { createComment, findThreadId, listComments, parseCommentBody, postedTooManyComments } from '../../../../lib/comments';
import { getPublishedPastEvent } from '../../../../lib/events';
import { privateJson, readJsonObject } from '../../../../lib/json';
import { getViewer } from '../../../../lib/viewer';

export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  const event = await getPublishedPastEvent(params.id);
  if (!event) return privateJson({ error: 'This event has no comments.' }, 404);
  return privateJson({ threads: await listComments(env.DB, event.id, await getViewer(env, request), env.CODE_OWNER_EMAILS) });
};

export const POST: APIRoute = async ({ params, request }) => {
  const viewer = await getViewer(env, request);
  if (!viewer) return privateJson({ error: 'Please sign in to comment.' }, 401);
  if (!viewer.name) return privateJson({ error: 'Please add your name first.' }, 400);

  const event = await getPublishedPastEvent(params.id);
  if (!event) return privateJson({ error: 'Comments are closed for this event.' }, 404);

  const data = await readJsonObject(request);
  const comment = parseCommentBody(data.body);
  if ('error' in comment) return privateJson(comment, 400);

  const parentId = typeof data.replyTo === 'number' ? await findThreadId(env.DB, event.id, data.replyTo) : undefined;
  if (data.replyTo != null && !parentId) return privateJson({ error: 'The comment you replied to was deleted.' }, 409);

  if (await postedTooManyComments(env.DB, viewer.id)) {
    return privateJson({ error: 'You posted a few comments already. Please wait 10 minutes.' }, 429);
  }

  await createComment(env.DB, { eventId: event.id, userId: viewer.id, body: comment.body, parentId });
  return privateJson({ posted: true }, 201);
};
