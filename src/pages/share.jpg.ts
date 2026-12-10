import type { APIRoute } from 'astro';
import { renderShareImage } from '../lib/shareImage';

export const GET: APIRoute = () => renderShareImage();
