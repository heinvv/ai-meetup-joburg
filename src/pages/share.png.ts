import type { APIRoute } from 'astro';
import { renderShareImage } from '../lib/social';

export const GET: APIRoute = () => renderShareImage();
