import type { APIRoute } from 'astro';
import { renderShareImage } from '../lib/seo';

export const GET: APIRoute = () => renderShareImage();
