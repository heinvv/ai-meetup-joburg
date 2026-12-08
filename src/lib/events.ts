import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';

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

export function eventUrl(event: EventEntry): string {
  return `/events/${event.id}/`;
}

export function eventCardProps(event: EventEntry) {
  const { title, date, attendees, summary, recording, slides } = event.data;
  const meta = [
    formatMonth(date),
    attendees && `${attendees} attendees`,
    recording && 'Recording',
    slides && 'Slides',
  ].filter(Boolean).join(' · ');
  return { href: eventUrl(event), meta, title, summary };
}

export async function bannerImage(event: EventEntry, width = 720) {
  const { banner } = event.data;
  if (!banner) return undefined;
  const img = await getImage({ src: banner, width: Math.min(width, banner.width) });
  return { src: img.src, width: Number(img.attributes.width), height: Number(img.attributes.height) };
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-ZA', {
    timeZone: TZ, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  }).format(date);
}

export function formatMonth(date: Date): string {
  return new Intl.DateTimeFormat('en-ZA', { timeZone: TZ, month: 'long', year: 'numeric' }).format(date);
}

export function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('en-ZA', {
    timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(date);
}
