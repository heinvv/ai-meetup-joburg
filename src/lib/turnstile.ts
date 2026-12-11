const TEST_SITE_KEY = '1x00000000000000000000AA';

function siteKey(): string {
  const key = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY;
  if (key) return key;
  if (!process.env.WORKERS_CI) return TEST_SITE_KEY;
  throw new Error('PUBLIC_TURNSTILE_SITE_KEY is not set. Add it as a build variable, or the spam check fails on every form.');
}

export const TURNSTILE_SITE_KEY: string = siteKey();

export async function verifyTurnstile(secret: string, token: string, ip?: string): Promise<boolean> {
  const form = new FormData();
  form.append('secret', secret);
  form.append('response', token);
  if (ip) form.append('remoteip', ip);

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
  const result = (await response.json()) as { success: boolean };
  return result.success;
}
