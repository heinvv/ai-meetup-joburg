import { SITE } from '../site';
import { SIGN_IN_CODE_MINUTES } from './accountOptions';
import { googleCalendarUrl, toIcs } from './calendar';
import { formatDate, formatTime, type EventEntry } from './events';

export interface EmailSettings {
  apiKey?: string;
  from: string;
}

export interface EmailMessage {
  to: string[];
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  attachments?: { filename: string; content: string }[];
}

const RETRY_PAUSES_MS = [700, 1500, 3000];

export type EventEmailKind = 'confirmation' | 'reminder';

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

function toBase64(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

const intros: Record<EventEmailKind, string> = {
  confirmation: "Thanks for your RSVP. You're on the list.",
  reminder: 'A reminder: the meetup is in a few days.',
};

const subjects: Record<EventEmailKind, (title: string) => string> = {
  confirmation: (title) => `You're in: ${title}`,
  reminder: (title) => `See you soon: ${title}`,
};

export function eventEmail(kind: EventEmailKind, to: { name: string; email: string }, event: EventEntry): EmailMessage {
  const { title, date, location, videoUrl } = event.data;
  const when = `${formatDate(date)}, ${formatTime(date)}`;
  const eventUrl = `${SITE.url}/events/${event.id}/`;
  const google = googleCalendarUrl(event);
  const icsUrl = `${SITE.url}/events/${event.id}/calendar.ics`;
  const button = 'display:inline-block;padding:10px 16px;border:1px solid #d9d5e8;border-radius:999px;color:#0d002b;text-decoration:none;font-weight:600;margin:0 8px 8px 0';

  const text = [
    `Hi ${to.name},`,
    '',
    intros[kind],
    '',
    title,
    `When: ${when}`,
    `Where: ${location}`,
    videoUrl ? `Join: ${videoUrl}` : undefined,
    `Details: ${eventUrl}`,
    '',
    `Add to Google Calendar: ${google}`,
    `Apple or Outlook: ${icsUrl}`,
    '',
    SITE.name,
  ].filter((line) => line !== undefined).join('\n');

  const html = `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.6;color:#2a2542;max-width:560px">
<p>Hi ${escapeHtml(to.name)},</p>
<p>${escapeHtml(intros[kind])}</p>
<div style="background:#f7f6fb;border-radius:12px;padding:16px 18px;margin:16px 0">
<strong style="color:#0d002b">${escapeHtml(title)}</strong><br>
${escapeHtml(when)} · ${escapeHtml(location)}<br>
${videoUrl ? `<a href="${escapeHtml(videoUrl)}" style="color:#5b5be6;font-weight:600">Join the video call</a><br>` : ''}
<a href="${eventUrl}" style="color:#5b5be6">Event details</a>
</div>
<p><a href="${escapeHtml(google)}" style="${button}">Google Calendar</a><a href="${icsUrl}" style="${button}">Apple or Outlook</a></p>
<p>${escapeHtml(SITE.name)}</p>
</div>`;

  return {
    to: [to.email],
    subject: subjects[kind](title),
    text,
    html,
    attachments: [{ filename: `${event.id}.ics`, content: toBase64(toIcs(event)) }],
  };
}

export function signInCodeEmail(email: string, code: string): EmailMessage {
  const intro = `Enter this code on ${SITE.name} to sign in. It works for ${SIGN_IN_CODE_MINUTES} minutes.`;
  const ignore = "Didn't ask for this? You can ignore this email.";
  return {
    to: [email],
    subject: `${code} is your sign-in code`,
    text: [intro, '', code, '', ignore, '', SITE.name].join('\n'),
    html: `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.6;color:#2a2542;max-width:560px">
<p>${escapeHtml(intro)}</p>
<p style="font-size:28px;font-weight:700;letter-spacing:6px;color:#0d002b">${escapeHtml(code)}</p>
<p>${escapeHtml(ignore)}</p>
<p>${escapeHtml(SITE.name)}</p>
</div>`,
  };
}

export async function sendEmail(settings: EmailSettings, message: EmailMessage): Promise<boolean> {
  if (!settings.apiKey) {
    console.log(`Email skipped, no RESEND_API_KEY: "${message.subject}" to ${message.to.join(', ')}`);
    return true;
  }

  try {
    const request = () => fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${settings.apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: settings.from,
        to: message.to,
        subject: message.subject,
        text: message.text,
        html: message.html,
        reply_to: message.replyTo,
        attachments: message.attachments,
      }),
    });
    let response = await request();
    for (const pauseMs of RETRY_PAUSES_MS) {
      if (response.status !== 429) break;
      await new Promise((resolve) => setTimeout(resolve, pauseMs));
      response = await request();
    }
    if (!response.ok) console.error(`Resend failed with ${response.status}: ${await response.text()}`);
    return response.ok;
  } catch (error) {
    console.error('Resend request failed', error);
    return false;
  }
}
