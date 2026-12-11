import { SITE } from '../site';
import { escapeHtml, type EmailMessage } from './email';
import { CONTACT_TOPICS, SPONSOR_OFFERS, isContactTopic, isSponsorOffer, type ContactTopic, type SponsorOffer } from './contactOptions';

export interface ContactInput {
  topic: ContactTopic;
  offers: SponsorOffer[];
  name: string;
  email: string;
  message: string;
  turnstileToken: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 5000;

export function parseContactInput(body: unknown): ContactInput | string {
  if (!body || typeof body !== 'object') return 'Invalid request.';
  const data = body as Record<string, unknown>;
  const topic = data.topic;
  const offers = Array.isArray(data.offers) ? [...new Set(data.offers.filter(isSponsorOffer))] : [];
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';
  const turnstileToken = typeof data.turnstileToken === 'string' ? data.turnstileToken : '';

  if (!isContactTopic(topic)) return 'Please pick what your message is about.';
  if (!name || name.length > 100) return 'Please enter your name.';
  if (!EMAIL_PATTERN.test(email) || email.length > 254) return 'Please enter a valid email address.';
  if (!message) return 'Please write a message.';
  if (message.length > MAX_MESSAGE_LENGTH) return `Please keep your message under ${MAX_MESSAGE_LENGTH} characters.`;
  if (!turnstileToken) return 'Please complete the spam check.';

  return { topic, offers: topic === 'sponsor' ? offers : [], name, email, message, turnstileToken };
}

export async function saveContactMessage(db: D1Database, input: ContactInput): Promise<void> {
  await db
    .prepare('INSERT INTO contact_messages (topic, offers, name, email, message) VALUES (?, ?, ?, ?, ?)')
    .bind(input.topic, input.offers.join(','), input.name, input.email, input.message)
    .run();
}

function summaryLines(input: ContactInput): string[] {
  const topic = CONTACT_TOPICS.find((t) => t.id === input.topic)?.label ?? input.topic;
  const offers = SPONSOR_OFFERS.filter((offer) => input.offers.includes(offer.id)).map((offer) => offer.label);
  return [
    `Topic: ${topic}`,
    ...(offers.length ? [`Can offer: ${offers.join(', ')}`] : []),
    `From: ${input.name} <${input.email}>`,
    '',
    input.message,
  ];
}

function toHtml(lines: string[]): string {
  return `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.6;color:#2a2542;max-width:560px;white-space:pre-wrap">${escapeHtml(lines.join('\n'))}</div>`;
}

export function contactEmails(input: ContactInput, organisers: string[]): EmailMessage[] {
  const topic = CONTACT_TOPICS.find((t) => t.id === input.topic)?.label ?? input.topic;
  const summary = summaryLines(input);
  const copy = [`Hi ${input.name},`, '', "Thanks for getting in touch. We'll get back to you soon. This is a copy of your message:", '', ...summary, '', SITE.name];
  const messages: EmailMessage[] = [
    { to: [input.email], subject: `We got your message: ${topic}`, text: copy.join('\n'), html: toHtml(copy) },
  ];
  if (organisers.length > 0) {
    messages.unshift({
      to: organisers,
      replyTo: input.email,
      subject: `Contact form (${topic}): ${input.name}`,
      text: summary.join('\n'),
      html: toHtml(summary),
    });
  }
  return messages;
}

export function organiserEmails(value: string | undefined): string[] {
  return (value ?? '').split(',').map((email) => email.trim()).filter(Boolean);
}
