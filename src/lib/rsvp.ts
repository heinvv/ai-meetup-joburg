import { getEntry } from 'astro:content';
import { isUpcoming, type EventEntry } from './events';

export interface RsvpInput {
  eventId: string;
  name: string;
  email: string;
  turnstileToken: string;
}

export interface RsvpResult {
  alreadyRegistered: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseRsvpInput(body: unknown): RsvpInput | string {
  if (!body || typeof body !== 'object') return 'Invalid request.';
  const data = body as Record<string, unknown>;
  const eventId = typeof data.eventId === 'string' ? data.eventId : '';
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
  const turnstileToken = typeof data.turnstileToken === 'string' ? data.turnstileToken : '';

  if (!eventId) return 'Missing event.';
  if (!name || name.length > 100) return 'Please enter your name.';
  if (!EMAIL_PATTERN.test(email) || email.length > 254) return 'Please enter a valid email address.';
  if (!turnstileToken) return 'Please complete the spam check.';

  return { eventId, name, email, turnstileToken };
}

export async function getRsvpEvent(eventId: string): Promise<EventEntry | undefined> {
  const event = await getEntry('events', eventId);
  if (!event || (event.data.draft && !import.meta.env.DEV) || event.data.rsvp !== 'site' || !isUpcoming(event)) return undefined;
  return event;
}

export async function verifyTurnstile(secret: string, token: string, ip?: string): Promise<boolean> {
  const form = new FormData();
  form.append('secret', secret);
  form.append('response', token);
  if (ip) form.append('remoteip', ip);

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
  const result = (await response.json()) as { success: boolean };
  return result.success;
}

export async function createRsvp(db: D1Database, input: RsvpInput): Promise<RsvpResult> {
  const inserted = await db
    .prepare(
      `INSERT INTO rsvps (event_id, name, email) VALUES (?, ?, ?)
       ON CONFLICT (event_id, email) DO NOTHING
       RETURNING id`,
    )
    .bind(input.eventId, input.name, input.email)
    .first();

  return { alreadyRegistered: !inserted };
}

export async function getGoingCount(db: D1Database, eventId: string): Promise<{ site: number; meetup: number; total: number }> {
  const row = await db
    .prepare(
      `SELECT
         (SELECT COUNT(*) FROM rsvps WHERE event_id = ?1) AS site,
         COALESCE((SELECT going FROM meetup_counts WHERE event_id = ?1), 0) AS meetup`,
    )
    .bind(eventId)
    .first<{ site: number; meetup: number }>();
  const site = row?.site ?? 0;
  const meetup = row?.meetup ?? 0;
  return { site, meetup, total: site + meetup };
}
