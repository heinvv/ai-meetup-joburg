import { matchesCodeOwner } from './codeOwners';
import { MAX_COMMENT_LENGTH, type CommentData, type CommentThreadData } from './discussionOptions';
import { formatStoredDate } from './events';
import { trimmedText } from './json';
import type { Viewer } from './viewer';

const RECENT_COMMENT_LIMIT = 5;
const DELETED_AUTHOR = 'Former member';

interface CommentRow {
  id: number;
  parentId: number | null;
  userId: string | null;
  body: string;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
  name: string | null;
  email: string | null;
  emailVerified: number | null;
  githubId: string | null;
}

export function parseCommentBody(value: unknown): { body: string } | { error: string } {
  const body = trimmedText(value);
  if (!body) return { error: 'Please write a comment.' };
  if (body.length > MAX_COMMENT_LENGTH) return { error: `Please keep your comment under ${MAX_COMMENT_LENGTH} characters.` };
  return { body };
}

function toCommentData(row: CommentRow, viewer: Viewer | undefined, codeOwnerEmails: string | undefined): CommentData {
  const deleted = row.deletedAt !== null;
  const own = !deleted && viewer !== undefined && row.userId === viewer.id;
  return {
    id: row.id,
    author: row.name || DELETED_AUTHOR,
    organiser: matchesCodeOwner({ email: row.email, emailVerified: Boolean(row.emailVerified), githubId: row.githubId }, codeOwnerEmails),
    date: formatStoredDate(row.createdAt),
    edited: row.updatedAt !== null,
    deleted,
    body: row.body,
    own,
    canDelete: own || (!deleted && Boolean(viewer?.codeOwner)),
  };
}

export async function listComments(db: D1Database, eventId: string, viewer: Viewer | undefined, codeOwnerEmails: string | undefined): Promise<CommentThreadData[]> {
  const { results } = await db
    .prepare(
      `SELECT c.id, c.parent_id AS parentId, c.user_id AS userId, c.body, c.created_at AS createdAt,
              c.updated_at AS updatedAt, c.deleted_at AS deletedAt, u."name", u."email", u."emailVerified",
              (SELECT a."accountId" FROM "account" a WHERE a."userId" = c.user_id AND a."providerId" = 'github' LIMIT 1) AS githubId
       FROM comments c LEFT JOIN "user" u ON u."id" = c.user_id
       WHERE c.event_id = ?
       ORDER BY c.created_at, c.id`,
    )
    .bind(eventId)
    .all<CommentRow>();

  const toData = (row: CommentRow) => toCommentData(row, viewer, codeOwnerEmails);
  return results
    .filter((row) => row.parentId === null)
    .map((row) => ({
      ...toData(row),
      replies: results.filter((reply) => reply.parentId === row.id && reply.deletedAt === null).map(toData),
    }))
    .filter((thread) => !thread.deleted || thread.replies.length > 0)
    .reverse();
}

export async function postedTooManyComments(db: D1Database, userId: string): Promise<boolean> {
  const row = await db
    .prepare(`SELECT COUNT(*) AS recent FROM comments WHERE user_id = ? AND created_at > datetime('now', '-10 minutes')`)
    .bind(userId)
    .first<{ recent: number }>();
  return (row?.recent ?? 0) >= RECENT_COMMENT_LIMIT;
}

export async function findThreadId(db: D1Database, eventId: string, commentId: number): Promise<number | undefined> {
  const row = await db
    .prepare('SELECT COALESCE(parent_id, id) AS threadId FROM comments WHERE id = ? AND event_id = ? AND deleted_at IS NULL')
    .bind(commentId, eventId)
    .first<{ threadId: number }>();
  return row?.threadId;
}

export async function createComment(db: D1Database, comment: { eventId: string; userId: string; body: string; parentId?: number }): Promise<void> {
  await db
    .prepare('INSERT INTO comments (event_id, parent_id, user_id, body) VALUES (?, ?, ?, ?)')
    .bind(comment.eventId, comment.parentId ?? null, comment.userId, comment.body)
    .run();
}

export async function editComment(db: D1Database, id: number, viewer: Viewer, body: string): Promise<boolean> {
  const { meta } = await db
    .prepare(`UPDATE comments SET body = ?, updated_at = datetime('now') WHERE id = ? AND user_id = ? AND deleted_at IS NULL`)
    .bind(body, id, viewer.id)
    .run();
  return meta.changes > 0;
}

export async function deleteComment(db: D1Database, id: number, viewer: Viewer): Promise<boolean> {
  const { meta } = await db
    .prepare(`UPDATE comments SET body = '', deleted_at = datetime('now') WHERE id = ? AND deleted_at IS NULL AND (user_id = ? OR ?)`)
    .bind(id, viewer.id, viewer.codeOwner ? 1 : 0)
    .run();
  return meta.changes > 0;
}

export async function deleteCommentsByUser(db: D1Database, userId: string): Promise<void> {
  await db
    .prepare(`UPDATE comments SET body = '', deleted_at = datetime('now') WHERE user_id = ? AND deleted_at IS NULL`)
    .bind(userId)
    .run();
}
