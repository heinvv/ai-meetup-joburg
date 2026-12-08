import type { APIRoute } from 'astro';
import { llmsFullTxt } from '../lib/seo';

export const GET: APIRoute = async () =>
  new Response(await llmsFullTxt(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
