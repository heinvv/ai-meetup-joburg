import { eventEmail } from './email';
import { eventUrl, formatDate, formatTime, getUpcomingEvents, type EventEntry } from './events';
import { sendReminders, syncMeetupCounts, type JobEnv } from './jobs';
import type { DemoData, DemoEvent, DemoRsvp } from './types';

export const DEMO_JOBS = ['reminders', 'meetup-sync', 'reset-reminders'] as const;
export type DemoJob = (typeof DEMO_JOBS)[number];

const DEMO_RECIPIENT = { name: 'Thandi', email: 'thandi@example.com' };

export function isDemoJob(value: string | undefined): value is DemoJob {
  return DEMO_JOBS.includes(value as DemoJob);
}

async function toDemoEvent(db: D1Database, event: EventEntry): Promise<DemoEvent> {
  const { results } = await db
    .prepare(
      `SELECT id, name, email, created_at AS createdAt, reminder_sent_at AS reminderSentAt
       FROM rsvps WHERE event_id = ? ORDER BY created_at DESC`,
    )
    .bind(event.id)
    .all<DemoRsvp & { reminderSentAt: string | null }>();
  const meetup = await db
    .prepare('SELECT going, fetched_at AS fetchedAt, last_error AS lastError FROM meetup_counts WHERE event_id = ?')
    .bind(event.id)
    .first<{ going: number | null; fetchedAt: string; lastError: string | null }>();

  return {
    id: event.id,
    href: eventUrl(event),
    title: event.data.title,
    when: `${formatDate(event.data.date)}, ${formatTime(event.data.date)}`,
    rsvp: event.data.rsvp,
    meetupUrl: event.data.meetupUrl,
    siteCount: results.length,
    meetupCount: meetup?.going ?? 0,
    meetupFetchedAt: meetup?.fetchedAt,
    meetupError: meetup?.lastError ?? undefined,
    rsvps: results.map(({ reminderSentAt, ...rsvp }) => ({ ...rsvp, reminderSentAt: reminderSentAt ?? undefined })),
  };
}

export async function getDemoData(env: JobEnv): Promise<DemoData> {
  const upcoming = await getUpcomingEvents();
  const events = await Promise.all(upcoming.map((event) => toDemoEvent(env.DB, event)));
  const sample = upcoming.find((event) => event.data.rsvp === 'site');
  const emails = sample
    ? (['confirmation', 'reminder'] as const).map((kind) => {
        const message = eventEmail(kind, DEMO_RECIPIENT, sample);
        return { label: kind === 'confirmation' ? 'Confirmation' : 'Reminder', subject: message.subject, html: message.html };
      })
    : [];
  const emailMode = env.RESEND_API_KEY
    ? 'RESEND_API_KEY is set: jobs send real emails.'
    : 'No RESEND_API_KEY: emails are logged in the terminal, not sent.';
  return { events, emails, emailMode };
}

export async function runDemoJob(env: JobEnv, job: DemoJob): Promise<string[]> {
  if (job === 'reminders') {
    return (await sendReminders(env, { minimumRsvpAgeHours: 0, windowHours: 24 * 365 })).lines;
  }
  if (job === 'meetup-sync') return (await syncMeetupCounts(env)).lines;
  const { meta } = await env.DB.prepare('UPDATE rsvps SET reminder_sent_at = NULL').run();
  return [`Reminder status cleared on ${meta.changes} RSVPs.`];
}
