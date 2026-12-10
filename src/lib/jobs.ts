import { eventEmail, sendEmail, type EmailSettings } from './email';
import { getUpcomingEvents } from './events';

export const REMINDER_CRON = '0 6 * * *';
export const MEETUP_SYNC_CRON = '0 4 * * 1';

const REMINDER_WINDOW_HOURS = 96;
const RESEND_PAUSE_MS = 600;

export interface JobEnv {
  DB: D1Database;
  RESEND_API_KEY?: string;
  RSVP_FROM_EMAIL: string;
  ORGANISER_EMAILS?: string;
}

export interface JobReport {
  job: string;
  lines: string[];
}

function emailSettings(env: JobEnv): EmailSettings {
  return { apiKey: env.RESEND_API_KEY, from: env.RSVP_FROM_EMAIL };
}

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface ReminderOptions {
  now?: number;
  minimumRsvpAgeHours?: number;
  windowHours?: number;
}

export async function sendReminders(env: JobEnv, { now = Date.now(), minimumRsvpAgeHours = 12, windowHours = REMINDER_WINDOW_HOURS }: ReminderOptions = {}): Promise<JobReport> {
  const lines: string[] = [];
  const windowEnd = now + windowHours * 3_600_000;
  const due = (await getUpcomingEvents()).filter(
    (event) => event.data.rsvp === 'site' && event.data.date.valueOf() <= windowEnd,
  );

  for (const event of due) {
    const { results } = await env.DB
      .prepare(
        `SELECT id, name, email FROM rsvps
         WHERE event_id = ? AND reminder_sent_at IS NULL AND created_at <= datetime('now', ?)`,
      )
      .bind(event.id, `-${minimumRsvpAgeHours} hours`)
      .all<{ id: number; name: string; email: string }>();

    let sent = 0;
    for (const rsvp of results) {
      if (await sendEmail(emailSettings(env), eventEmail('reminder', rsvp, event))) {
        await env.DB.prepare(`UPDATE rsvps SET reminder_sent_at = datetime('now') WHERE id = ?`).bind(rsvp.id).run();
        sent += 1;
      }
      await pause(RESEND_PAUSE_MS);
    }
    lines.push(`${event.id}: ${sent} of ${results.length} reminders sent`);
  }

  if (due.length === 0) lines.push(`No site-RSVP events within the next ${windowHours} hours.`);
  return { job: 'reminders', lines };
}

export function parseMeetupGoingCount(html: string): number | undefined {
  const match = html.match(/"goingCount":\{"__typename":"RsvpConnection","totalCount":(\d+)\}/);
  return match ? Number(match[1]) : undefined;
}

async function fetchMeetupGoingCount(url: string): Promise<number> {
  const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; AIMeetupJoburgBot/1.0)' } });
  if (!response.ok) throw new Error(`Meetup answered ${response.status}`);
  const going = parseMeetupGoingCount(await response.text());
  if (going === undefined) throw new Error('No going count found on the page');
  return going;
}

export async function syncMeetupCounts(env: JobEnv): Promise<JobReport> {
  const lines: string[] = [];
  const failures: string[] = [];
  const events = (await getUpcomingEvents()).filter((event) => event.data.meetupUrl);

  for (const event of events) {
    try {
      const going = await fetchMeetupGoingCount(event.data.meetupUrl!);
      await env.DB
        .prepare(
          `INSERT INTO meetup_counts (event_id, going, fetched_at, last_error) VALUES (?, ?, datetime('now'), NULL)
           ON CONFLICT (event_id) DO UPDATE SET going = excluded.going, fetched_at = excluded.fetched_at, last_error = NULL`,
        )
        .bind(event.id, going)
        .run();
      lines.push(`${event.id}: ${going} going on Meetup`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      await env.DB
        .prepare(
          `INSERT INTO meetup_counts (event_id, going, fetched_at, last_error) VALUES (?, NULL, datetime('now'), ?)
           ON CONFLICT (event_id) DO UPDATE SET fetched_at = excluded.fetched_at, last_error = excluded.last_error`,
        )
        .bind(event.id, message)
        .run();
      failures.push(`${event.id}: ${message}`);
      lines.push(`${event.id}: failed, kept the last count (${message})`);
    }
  }

  const organisers = (env.ORGANISER_EMAILS ?? '').split(',').map((email) => email.trim()).filter(Boolean);
  if (failures.length > 0 && organisers.length > 0) {
    const text = ['The weekly Meetup count could not be read for:', '', ...failures].join('\n');
    await sendEmail(emailSettings(env), {
      to: organisers,
      subject: 'Meetup count sync failed',
      text,
      html: `<pre>${text.replace(/</g, '&lt;')}</pre>`,
    });
  }

  if (events.length === 0) lines.push('No upcoming events with a meetupUrl.');
  return { job: 'meetup-sync', lines };
}
