import type { APIRoute } from 'astro';
import { llmsTxt } from '../lib/seo';

export const GET: APIRoute = async () =>
  new Response(await llmsTxt(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
