import { getCollection, getEntries, getEntry, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import defaultBanner from '../assets/events/default.png';
import { SITE } from '../site';
import { toThumbnailUrl } from './media';
import { googleCalendarUrl, icsPath } from './calendar';
import { CARD_IMAGE_WIDTHS, SHARE_SIZES } from './shareCard';
import { absoluteUrl, shareLinks } from './social';
import { TURNSTILE_SITE_KEY } from './turnstile';
import { sortSpeakers, speakerInitials } from './speakers';
import type { EventAction, EventDetail, EventSummary, ImageData, SpeakerProfile, SponsorProfile } from './types';

export type EventEntry = CollectionEntry<'events'>;

const TZ = 'Africa/Johannesburg';

export async function getEvents(): Promise<EventEntry[]> {
  const events = await getCollection('events', ({ data }) => import.meta.env.DEV || !data.draft);
  return events.sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
}

export async function getUpcomingEvents(): Promise<EventEntry[]> {
  const now = Date.now();
  return (await getEvents()).filter((e) => e.data.date.valueOf() > now);
}

export async function getPastEvents(): Promise<EventEntry[]> {
  const now = Date.now();
  return (await getEvents()).filter((e) => e.data.date.valueOf() <= now).reverse();
}

export function isUpcoming(event: EventEntry): boolean {
  return event.data.date.valueOf() > Date.now();
}

export async function getPublishedPastEvent(id: string | undefined): Promise<EventEntry | undefined> {
  const event = id ? await getEntry('events', id) : undefined;
  if (!event || (event.data.draft && !import.meta.env.DEV) || isUpcoming(event)) return undefined;
  return event;
}

export function eventUrl(event: EventEntry): string {
  return `/events/${event.id}/`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-ZA', {
    timeZone: TZ, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  }).format(date);
}

export function formatStoredDate(utcTimestamp: string): string {
  return new Intl.DateTimeFormat('en-ZA', { timeZone: TZ, day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${utcTimestamp.replace(' ', 'T')}Z`));
}

export function formatLongDate(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-ZA', {
    timeZone: TZ, weekday: 'short', day: 'numeric', month: 'long', year: 'numeric',
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? '';
  return `${part('weekday')} ${part('day')} ${part('month')} ${part('year')}`;
}

export function formatMonth(date: Date): string {
  return new Intl.DateTimeFormat('en-ZA', { timeZone: TZ, month: 'long', year: 'numeric' }).format(date);
}

export function formatTime(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, hour: 'numeric', minute: '2-digit', hour12: true,
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? '';
  const minutes = part('minute') === '00' ? '' : `:${part('minute')}`;
  return `${part('hour')}${minutes}${part('dayPeriod').toLowerCase()} (SAST)`;
}

export async function toEventSummary(event: EventEntry): Promise<EventSummary> {
  const { title, summary, date, location, meetupUrl, rsvp, rsvps, recording, slides } = event.data;
  const cardMeta = [
    formatMonth(date),
    rsvps && `${rsvps} RSVPs`,
    recording && 'Recording',
    slides && 'Slides',
  ].filter(Boolean).join(' · ');

  return {
    href: eventUrl(event),
    title,
    summary,
    date: formatDate(date),
    time: formatTime(date),
    location,
    rsvpUrl: rsvp === 'site' ? `${eventUrl(event)}#rsvp` : meetupUrl ?? SITE.meetupGroup,
    cardMeta,
    banner: await getBannerImage(event),
    cardImage: getCardImage(event),
  };
}

function getCardImage(event: EventEntry): ImageData {
  const { width, height } = SHARE_SIZES.landscape;
  const largest = Math.max(...CARD_IMAGE_WIDTHS);
  const cardUrl = (w: number) => `${eventUrl(event)}card-${w}.webp`;
  return {
    src: cardUrl(largest),
    width: largest,
    height: Math.round((largest * height) / width),
    srcSet: CARD_IMAGE_WIDTHS.map((w) => `${cardUrl(w)} ${w}w`).join(', '),
  };
}

export async function getDefaultBanner(width = 720): Promise<ImageData> {
  return toImageData(defaultBanner, width);
}

export async function getBannerImage(event?: EventEntry, width = 720, format?: 'jpg' | 'png' | 'webp'): Promise<ImageData> {
  return toImageData(event?.data.banner ?? defaultBanner, width, format);
}

async function toImageData(banner: ImageMetadata, width: number, format?: 'jpg' | 'png' | 'webp'): Promise<ImageData> {
  const img = await getImage({ src: banner, width: Math.min(width, banner.width), format });
  return { src: img.src, width: Number(img.attributes.width), height: Number(img.attributes.height) };
}

async function toSquareImageData(image: ImageMetadata, size: number): Promise<ImageData> {
  const img = await getImage({ src: image, width: size, height: size, fit: 'cover', format: 'webp' });
  return { src: img.src, width: size, height: size };
}

interface WebPage {
  framable: boolean;
  image?: string;
}

const webPages = new Map<string, Promise<WebPage>>();

function inspectWebPage(url: string): Promise<WebPage> {
  if (!webPages.has(url)) webPages.set(url, fetchWebPage(url));
  return webPages.get(url)!;
}

async function fetchWebPage(url: string): Promise<WebPage> {
  if (!/^https?:\/\//.test(url) || toThumbnailUrl(url)) return { framable: false };

  try {
    const response = await fetch(url, { redirect: 'follow' });
    if (!response.ok) return { framable: false };
    const frameOptions = response.headers.get('x-frame-options');
    const frameAncestors = response.headers.get('content-security-policy')?.match(/frame-ancestors([^;]*)/)?.[1].trim();
    const html = await response.text();
    const ogImage = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1];
    return {
      framable: !frameOptions && (!frameAncestors || frameAncestors.includes('*')),
      image: ogImage && new URL(ogImage, response.url).href,
    };
  } catch (error) {
    console.warn(`Could not inspect ${url}: ${(error as Error).message}`);
    return { framable: false };
  }
}

export async function getMediaThumbnail(url: string): Promise<ImageData | undefined> {
  const remoteUrl = toThumbnailUrl(url) ?? (await inspectWebPage(url)).image;
  if (!remoteUrl) return undefined;

  try {
    const img = await getImage({ src: remoteUrl, inferSize: true, width: 1280, format: 'webp' });
    return { src: img.src, width: Number(img.attributes.width), height: Number(img.attributes.height) };
  } catch (error) {
    console.warn(`Thumbnail unavailable for ${url}: ${(error as Error).message}`);
    return undefined;
  }
}

async function getRecordingThumbnail(event: EventEntry, recording: string, fallback: ImageData): Promise<ImageData> {
  if (event.data.recordingPoster) return toImageData(event.data.recordingPoster, 1280, 'webp');
  return (await getMediaThumbnail(recording)) ?? fallback;
}

export async function toEventDetail(event: EventEntry): Promise<EventDetail> {
  const { rsvps, recording, slides, notes, code, rsvp, videoUrl } = event.data;
  const upcoming = isUpcoming(event);
  const rsvpOnSite = upcoming && rsvp === 'site';
  const summary = await toEventSummary(event);

  const actions: EventAction[] = [
    upcoming && !rsvpOnSite && { label: 'RSVP on Meetup', href: summary.rsvpUrl, primary: true },
    recording && { label: '▶ Watch the recording', href: recording, primary: true },
    slides && { label: 'Slides', href: slides },
    notes && { label: 'Meeting notes', href: notes },
    code && { label: 'Demo code', href: code },
  ].filter((a): a is EventAction => Boolean(a));

  const speakers = (await getEntries(event.data.speakers)).map((s) => ({
    href: `/speakers/#${s.id}`,
    name: s.data.name,
    role: [s.data.role, s.data.company].filter(Boolean).join(', ') || undefined,
  }));

  const sponsors = (await getEntries(event.data.sponsors)).map((s) => ({
    name: s.data.name,
    website: s.data.website,
  }));

  const shareUrl = absoluteUrl(summary.href);

  return {
    ...summary,
    upcoming,
    eventId: event.id,
    videoUrl,
    rsvp: rsvpOnSite
      ? { eventId: event.id, turnstileSiteKey: TURNSTILE_SITE_KEY, googleCalendarUrl: googleCalendarUrl(event), icsUrl: icsPath(event) }
      : undefined,
    rsvps,
    recording,
    recordingThumbnail: recording ? await getRecordingThumbnail(event, recording, summary.cardImage) : undefined,
    slides,
    slidesThumbnail: slides ? (await getMediaThumbnail(slides)) ?? summary.cardImage : undefined,
    slidesFramable: slides ? (await inspectWebPage(slides)).framable : false,
    actions,
    speakers,
    sponsors,
    discussion: upcoming ? undefined : { eventId: event.id, turnstileSiteKey: TURNSTILE_SITE_KEY },
    share: { url: shareUrl, title: summary.title, links: shareLinks(shareUrl, summary.title) },
  };
}

export async function getSpeakerProfiles(): Promise<SpeakerProfile[]> {
  const speakers = await getCollection('speakers');
  const events = (await getEvents()).reverse();

  const profiles = await Promise.all(speakers.map(async (speaker) => {
    const talks = events.filter((e) => e.data.speakers.some((s) => s.id === speaker.id));
    return {
      id: speaker.id,
      name: speaker.data.name,
      initials: speakerInitials(speaker.data.name),
      photo: speaker.data.photo ? await toSquareImageData(speaker.data.photo, 160) : undefined,
      role: [speaker.data.role, speaker.data.company].filter(Boolean).join(', ') || undefined,
      bio: speaker.body?.trim() ?? '',
      linkedin: speaker.data.linkedin,
      website: speaker.data.website,
      latestTalk: talks[0]?.data.date.toISOString() ?? '',
      talks: talks.map((e) => ({ href: eventUrl(e), title: e.data.title, month: formatMonth(e.data.date) })),
    };
  }));

  return sortSpeakers(profiles, 'date');
}

export async function getSponsorProfiles(): Promise<SponsorProfile[]> {
  return (await getCollection('sponsors')).map((sponsor) => ({
    name: sponsor.data.name,
    website: sponsor.data.website,
    since: sponsor.data.since,
    description: sponsor.body?.trim() ?? '',
  }));
}
