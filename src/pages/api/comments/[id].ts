import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { deleteComment, editComment, parseCommentBody } from '../../../lib/comments';
import { privateJson, readJsonObject } from '../../../lib/json';
import { getViewer } from '../../../lib/viewer';

export const prerender = false;

const notFound = () => privateJson({ error: 'That comment was not found.' }, 404);
const signInFirst = () => privateJson({ error: 'Please sign in first.' }, 401);

export const PATCH: APIRoute = async ({ params, request }) => {
  const viewer = await getViewer(env, request);
  if (!viewer) return signInFirst();
  const comment = parseCommentBody((await readJsonObject(request)).body);
  if ('error' in comment) return privateJson(comment, 400);
  return (await editComment(env.DB, Number(params.id), viewer, comment.body)) ? privateJson({ saved: true }) : notFound();
};

export const DELETE: APIRoute = async ({ params, request }) => {
  const viewer = await getViewer(env, request);
  if (!viewer) return signInFirst();
  return (await deleteComment(env.DB, Number(params.id), viewer)) ? privateJson({ deleted: true }) : notFound();
};
