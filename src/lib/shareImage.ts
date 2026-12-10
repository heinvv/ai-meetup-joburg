import sharp from 'sharp';
import defaultBanner from '../assets/events/default.png';
import type { EventEntry } from './events';
import { SHARE_IMAGE_SIZE } from './seo';

type LocalImage = ImageMetadata & { fsPath?: string };

function sourceFile(image: LocalImage): string {
  if (!image.fsPath) throw new Error(`No source file for image ${image.src}`);
  return image.fsPath;
}

export async function renderShareImage(event?: EventEntry): Promise<Response> {
  const png = await sharp(sourceFile(event?.data.banner ?? defaultBanner))
    .resize({ ...SHARE_IMAGE_SIZE, fit: 'cover', kernel: 'lanczos3' })
    .png()
    .toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
