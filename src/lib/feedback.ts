import { MAX_IMPROVE_LENGTH, MAX_TOPIC_LENGTH, MIN_PUBLIC_REVIEWS, isRating, isUseful, type FeedbackAnswers, type FeedbackEntry, type FeedbackSession, type PublicRating } from './discussionOptions';
import { eventUrl, formatDate, formatStoredDate, getPastEvents } from './events';
import { trimmedText } from './json';

export function parseFeedback(data: Record<string, unknown>): FeedbackAnswers | { error: string } {
  const { rating } = data;
  const useful = isUseful(data.useful) ? data.useful : null;
  const improve = trimmedText(data.improve);
  const topic = trimmedText(data.topic);
  if (!isRating(rating)) return { error: 'Please give the session 1 to 5 stars.' };
  if (improve.length > MAX_IMPROVE_LENGTH) return { error: `Please keep your answer under ${MAX_IMPROVE_LENGTH} characters.` };
  if (topic.length > MAX_TOPIC_LENGTH) return { error: `Please keep your topic under ${MAX_TOPIC_LENGTH} characters.` };
  return { rating, useful, improve, topic };
}

export async function saveFeedback(db: D1Database, eventId: string, userId: string, { rating, useful, improve, topic }: FeedbackAnswers): Promise<void> {
  await db
    .prepare(
      `INSERT INTO session_feedback (event_id, user_id, rating, useful, improve, topic) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT (event_id, user_id) DO UPDATE SET
         rating = excluded.rating, useful = excluded.useful, improve = excluded.improve, topic = excluded.topic, updated_at = datetime('now')`,
    )
    .bind(eventId, userId, rating, useful, improve, topic)
    .run();
}

export async function getOwnFeedback(db: D1Database, eventId: string, userId: string): Promise<FeedbackAnswers | null> {
  return db
    .prepare('SELECT rating, useful, improve, topic FROM session_feedback WHERE event_id = ? AND user_id = ?')
    .bind(eventId, userId)
    .first<FeedbackAnswers>();
}

export async function getPublicRating(db: D1Database, eventId: string): Promise<PublicRating | null> {
  return db
    .prepare(
      `SELECT ROUND(AVG(rating), 1) AS average, COUNT(rating) AS reviews
       FROM session_feedback WHERE event_id = ?
       HAVING COUNT(rating) >= ?`,
    )
    .bind(eventId, MIN_PUBLIC_REVIEWS)
    .first<PublicRating>();
}

export async function listFeedbackSessions(db: D1Database): Promise<FeedbackSession[]> {
  const { results } = await db
    .prepare(
      `SELECT f.id, f.event_id AS eventId, f.rating, f.useful, f.improve, f.topic, COALESCE(f.updated_at, f.created_at) AS savedAt, u."name"
       FROM session_feedback f JOIN "user" u ON u."id" = f.user_id
       ORDER BY savedAt DESC, f.id DESC`,
    )
    .all<Omit<FeedbackEntry, 'date'> & { eventId: string; savedAt: string }>();

  return (await getPastEvents())
    .map((event) => ({
      id: event.id,
      href: eventUrl(event),
      title: event.data.title,
      date: formatDate(event.data.date),
      entries: results
        .filter((row) => row.eventId === event.id)
        .map(({ id, name, rating, useful, improve, topic, savedAt }) => ({ id, name, rating, useful, improve, topic, date: formatStoredDate(savedAt) })),
    }))
    .filter((session) => session.entries.length > 0);
}
