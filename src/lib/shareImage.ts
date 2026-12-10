import { getEntries } from 'astro:content';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createElement } from 'react';
import { Resvg } from '@resvg/resvg-js';
import satori, { type Font } from 'satori';
import sharp, { type OverlayOptions } from 'sharp';
import defaultBanner from '../assets/events/default.png';
import { formatLongDate, formatTime, getEvents, type EventEntry } from './events';
import { ShareCard, SHARE_SIZES, type ShareCardData, type ShareFormat } from './shareCard';
import { SHARE_IMAGE_SIZE } from './seo';
import { speakerInitials } from './speakers';

const PORTRAIT_SIZE = 720;
const SHARE_LOGO_HEIGHT = 96;
const SHARE_LOGO_INSET = 28;

const fromRoot = (...path: string[]) => join(process.cwd(), ...path);

const fontFiles: { name: string; weight: Font['weight']; file: string }[] = [
  { name: 'Inter', weight: 400, file: 'node_modules/@fontsource/inter/files/inter-latin-400-normal.woff' },
  { name: 'Inter', weight: 600, file: 'node_modules/@fontsource/inter/files/inter-latin-600-normal.woff' },
  { name: 'Montserrat', weight: 700, file: 'node_modules/@fontsource/montserrat/files/montserrat-latin-700-normal.woff' },
  { name: 'Montserrat', weight: 800, file: 'node_modules/@fontsource/montserrat/files/montserrat-latin-800-normal.woff' },
];

let fonts: Promise<Font[]> | undefined;

function loadFonts(): Promise<Font[]> {
  fonts ??= Promise.all(
    fontFiles.map(async ({ name, weight, file }) => ({ name, weight, style: 'normal' as const, data: await readFile(fromRoot(file)) })),
  );
  return fonts;
}

async function svgDataUri(file: string): Promise<string> {
  return `data:image/svg+xml;base64,${(await readFile(fromRoot(file))).toString('base64')}`;
}

type LocalImage = ImageMetadata & { fsPath?: string };

async function portraitDataUri(image?: LocalImage): Promise<string | undefined> {
  if (!image?.fsPath) return undefined;
  const jpeg = await sharp(image.fsPath).resize(PORTRAIT_SIZE, PORTRAIT_SIZE, { fit: 'cover', position: 'attention' }).jpeg({ quality: 90 }).toBuffer();
  return `data:image/jpeg;base64,${jpeg.toString('base64')}`;
}

async function toShareCardData(event: EventEntry): Promise<ShareCardData> {
  const { title, date, location } = event.data;
  const speakers = await getEntries(event.data.speakers);

  return {
    eyebrow: location === 'Online' ? 'Online meetup' : 'In-person meetup',
    title,
    date: formatLongDate(date),
    timeAndVenue: `${formatTime(date)} · ${location}`,
    speakers: await Promise.all(
      speakers.map(async ({ data }) => ({
        name: data.name,
        role: [data.role, data.company].filter(Boolean).join(', ') || undefined,
        initials: speakerInitials(data.name),
        photo: await portraitDataUri(data.photo),
      })),
    ),
    logo: await svgDataUri('public/brand/logo-horizontal-dark.svg'),
    logoMark: await svgDataUri('public/brand/logo-mark.svg'),
  };
}

export async function renderEventShareImage(event: EventEntry, format: ShareFormat): Promise<Response> {
  const size = SHARE_SIZES[format];
  const svg = await satori(createElement(ShareCard, { data: await toShareCardData(event), format }), { ...size, fonts: await loadFonts() });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: size.width } }).render().asPng();
  const jpeg = await sharp(png).jpeg({ quality: 90, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
}

export async function eventShareImagePaths() {
  const events = await getEvents();
  return events.map((event) => ({ params: { id: event.id }, props: { event } }));
}

function sourceFile(image: LocalImage): string {
  if (!image.fsPath) throw new Error(`No source file for image ${image.src}`);
  return image.fsPath;
}

async function shareLogo(): Promise<OverlayOptions> {
  const logo = await sharp(await readFile(fromRoot('public/brand/logo-horizontal-on-navy.svg')), { density: 300 })
    .resize({ height: SHARE_LOGO_HEIGHT })
    .png()
    .toBuffer({ resolveWithObject: true });
  return {
    input: logo.data,
    left: SHARE_IMAGE_SIZE.width - logo.info.width - SHARE_LOGO_INSET,
    top: SHARE_IMAGE_SIZE.height - logo.info.height - SHARE_LOGO_INSET,
  };
}

export async function renderShareImage(event?: EventEntry): Promise<Response> {
  if (event) return renderEventShareImage(event, 'landscape');
  const jpeg = await sharp(sourceFile(defaultBanner))
    .resize({ ...SHARE_IMAGE_SIZE, fit: 'cover', kernel: 'lanczos3' })
    .composite([await shareLogo()])
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
}
