import sharp from 'sharp';
import defaultBanner from '../assets/events/default.png';
import type { ShareLink } from './types';

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

export const DEFAULT_SHARE_IMAGE_PATH = '/share.png';

export function eventShareImagePath(eventId: string): string {
  return `/events/${eventId}/share.png`;
}

type LocalImage = ImageMetadata & { fsPath?: string };

function sourceFile(image: LocalImage): string {
  if (!image.fsPath) throw new Error(`No source file for image ${image.src}`);
  return image.fsPath;
}

export async function renderShareImage(banner: ImageMetadata = defaultBanner): Promise<Response> {
  const png = await sharp(sourceFile(banner))
    .resize({ ...SHARE_IMAGE_SIZE, fit: 'cover', kernel: 'lanczos3' })
    .png()
    .toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}

export function absoluteUrl(path: string): string {
  return new URL(path, import.meta.env.SITE).href;
}

export function shareLinks(url: string, title: string): ShareLink[] {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  return [
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: 'X', href: `https://x.com/intent/post?url=${u}&text=${t}` },
    { label: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    { label: 'Email', href: `mailto:?subject=${t}&body=${u}` },
  ];
}
