import { getEntries } from 'astro:content';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createElement, type ReactElement } from 'react';
import { Resvg } from '@resvg/resvg-js';
import satori, { type Font } from 'satori';
import sharp from 'sharp';
import { formatLongDate, formatTime, getEvents, type EventEntry } from './events';
import { CARD_IMAGE_WIDTHS, ShareCard, SHARE_SIZES, SiteShareCard, type ShareCardData, type ShareFormat } from './shareCard';
import { SITE } from '../site';
import { speakerInitials } from './speakers';

const PORTRAIT_SIZE = 720;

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

async function renderPng(card: ReactElement, size: { width: number; height: number }, outputWidth = size.width): Promise<Buffer> {
  const svg = await satori(card, { ...size, fonts: await loadFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: outputWidth } }).render().asPng();
}

async function toJpegResponse(card: ReactElement, size: { width: number; height: number }): Promise<Response> {
  const jpeg = await sharp(await renderPng(card, size)).jpeg({ quality: 90, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
}

export async function renderEventShareImage(event: EventEntry, format: ShareFormat): Promise<Response> {
  return toJpegResponse(createElement(ShareCard, { data: await toShareCardData(event), format }), SHARE_SIZES[format]);
}

export async function renderEventCardImage(event: EventEntry, width: number): Promise<Response> {
  const card = createElement(ShareCard, { data: await toShareCardData(event), format: 'landscape' });
  const webp = await sharp(await renderPng(card, SHARE_SIZES.landscape, width)).webp({ quality: 80 }).toBuffer();
  return new Response(new Uint8Array(webp), { headers: { 'Content-Type': 'image/webp' } });
}

export async function eventShareImagePaths() {
  const events = await getEvents();
  return events.map((event) => ({ params: { id: event.id }, props: { event } }));
}

export async function eventCardImagePaths() {
  const events = await getEvents();
  return events.flatMap((event) => CARD_IMAGE_WIDTHS.map((width) => ({ params: { id: event.id, width: String(width) }, props: { event, width } })));
}

export async function renderShareImage(event?: EventEntry): Promise<Response> {
  if (event) return renderEventShareImage(event, 'landscape');
  const data = { logo: await svgDataUri('public/brand/logo-horizontal.svg'), domain: new URL(SITE.url).host };
  return toJpegResponse(createElement(SiteShareCard, { data }), SHARE_SIZES.landscape);
}
