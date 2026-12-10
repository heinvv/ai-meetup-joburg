import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { getDemoData, isDemoJob, runDemoJob } from '../../../lib/demo';
import type { DemoJobResult } from '../../../lib/types';

export const prerender = false;

export const POST: APIRoute = async ({ params }) => {
  if (import.meta.env.PROD || !isDemoJob(params.job)) return new Response('Not found', { status: 404 });
  const lines = await runDemoJob(env, params.job);
  const result: DemoJobResult = { lines, data: await getDemoData(env) };
  return new Response(JSON.stringify(result), { headers: { 'Content-Type': 'application/json' } });
};
