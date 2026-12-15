import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { configuredProviderIds } from '../../lib/auth';

export const prerender = false;

export const GET: APIRoute = () => Response.json({ providers: configuredProviderIds(env) });
