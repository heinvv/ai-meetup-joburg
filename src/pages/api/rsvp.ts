import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eventEmail, sendEmail } from '../../lib/email';
import { createRsvp, getRsvpEvent, parseRsvpInput } from '../../lib/rsvp';
import { verifyTurnstile } from '../../lib/turnstile';

export const prerender = false;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const input = parseRsvpInput(await request.json().catch(() => null));
  if (typeof input === 'string') return json({ error: input }, 400);

  const event = await getRsvpEvent(input.eventId);
  if (!event) return json({ error: 'RSVPs for this event are closed.' }, 404);

  if (!(await verifyTurnstile(env.TURNSTILE_SECRET_KEY, input.turnstileToken, clientAddress))) {
    return json({ error: 'The spam check failed. Please try again.' }, 400);
  }

  const result = await createRsvp(env.DB, input);

  if (!result.alreadyRegistered) {
    await sendEmail({ apiKey: env.RESEND_API_KEY, from: env.RSVP_FROM_EMAIL }, eventEmail('confirmation', input, event));
  }

  return json(result);
};
