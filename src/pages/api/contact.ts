import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { contactEmails, organiserEmails, parseContactInput, saveContactMessage } from '../../lib/contact';
import { sendEmail } from '../../lib/email';
import { verifyTurnstile } from '../../lib/turnstile';

export const prerender = false;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const input = parseContactInput(await request.json().catch(() => null));
  if (typeof input === 'string') return json({ error: input }, 400);

  if (!(await verifyTurnstile(env.TURNSTILE_SECRET_KEY, input.turnstileToken, clientAddress))) {
    return json({ error: 'The spam check failed. Please try again.' }, 400);
  }

  await saveContactMessage(env.DB, input);
  const settings = { apiKey: env.RESEND_API_KEY, from: env.RSVP_FROM_EMAIL };
  for (const message of contactEmails(input, organiserEmails(env.ORGANISER_EMAILS))) {
    await sendEmail(settings, message);
  }

  return json({ sent: true });
};
