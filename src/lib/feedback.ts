import { MAX_IMPROVE_LENGTH, MAX_TOPIC_LENGTH, isUseful, type FeedbackAnswers, type FeedbackEntry, type FeedbackSession } from './discussionOptions';
import { eventUrl, formatDate, formatStoredDate, getPastEvents } from './events';
import { trimmedText } from './json';

export function parseFeedback(data: Record<string, unknown>): FeedbackAnswers | { error: string } {
  const { useful } = data;
  const improve = trimmedText(data.improve);
  const topic = trimmedText(data.topic);
  if (!isUseful(useful)) return { error: 'Please tell us if the session was useful.' };
  if (improve.length > MAX_IMPROVE_LENGTH) return { error: `Please keep your answer under ${MAX_IMPROVE_LENGTH} characters.` };
  if (topic.length > MAX_TOPIC_LENGTH) return { error: `Please keep your topic under ${MAX_TOPIC_LENGTH} characters.` };
  return { useful, improve, topic };
}

export async function saveFeedback(db: D1Database, eventId: string, userId: string, { useful, improve, topic }: FeedbackAnswers): Promise<void> {
  await db
    .prepare(
      `INSERT INTO session_feedback (event_id, user_id, useful, improve, topic) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT (event_id, user_id) DO UPDATE SET
         useful = excluded.useful, improve = excluded.improve, topic = excluded.topic, updated_at = datetime('now')`,
    )
    .bind(eventId, userId, useful, improve, topic)
    .run();
}

export async function getOwnFeedback(db: D1Database, eventId: string, userId: string): Promise<FeedbackAnswers | null> {
  return db
    .prepare('SELECT useful, improve, topic FROM session_feedback WHERE event_id = ? AND user_id = ?')
    .bind(eventId, userId)
    .first<FeedbackAnswers>();
}

export async function listFeedbackSessions(db: D1Database): Promise<FeedbackSession[]> {
  const { results } = await db
    .prepare(
      `SELECT f.id, f.event_id AS eventId, f.useful, f.improve, f.topic, COALESCE(f.updated_at, f.created_at) AS savedAt, u."name"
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
        .map(({ id, name, useful, improve, topic, savedAt }) => ({ id, name, useful, improve, topic, date: formatStoredDate(savedAt) })),
    }))
    .filter((session) => session.entries.length > 0);
}
