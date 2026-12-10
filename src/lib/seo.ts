import { getEntries } from 'astro:content';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp, { type OverlayOptions } from 'sharp';
import defaultBanner from '../assets/events/default.png';
import { SITE } from '../site';
import { absoluteUrl } from './social';
import { renderEventShareImage } from './shareImage';
import { eventUrl, formatDate, formatTime, getEvents, getSpeakerProfiles, getSponsorProfiles, isUpcoming, type EventEntry } from './events';

type JsonLd = Record<string, unknown>;

function withoutEmpty(data: JsonLd): JsonLd {
  return Object.fromEntries(
    Object.entries(data).filter(([, value]) => value !== undefined && !(Array.isArray(value) && value.length === 0)),
  );
}

export interface SeoImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };
const SHARE_LOGO_HEIGHT = 96;
const SHARE_LOGO_INSET = 28;
const SHARE_LOGO_FILE = join(process.cwd(), 'public/brand/logo-horizontal-on-navy.svg');

export function getShareImage(event?: EventEntry): SeoImage {
  return {
    url: absoluteUrl(event ? `/events/${event.id}/share.jpg` : '/share.jpg'),
    ...SHARE_IMAGE_SIZE,
    alt: event ? `${event.data.title} banner` : SITE.name,
  };
}

type LocalImage = ImageMetadata & { fsPath?: string };

function sourceFile(image: LocalImage): string {
  if (!image.fsPath) throw new Error(`No source file for image ${image.src}`);
  return image.fsPath;
}

async function shareLogo(): Promise<OverlayOptions> {
  const logo = await sharp(await readFile(SHARE_LOGO_FILE), { density: 300 })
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

export function organizationJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: `${SITE.url}/`,
    description: SITE.description,
    logo: absoluteUrl('/brand/logo-mark.png'),
    areaServed: { '@type': 'City', name: 'Johannesburg' },
    sameAs: [SITE.meetupGroup, SITE.linkedin, SITE.github].filter(Boolean),
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: `${SITE.url}/`,
    description: SITE.description,
    inLanguage: 'en-ZA',
    publisher: { '@id': `${SITE.url}/#organization` },
  };
}

export async function eventJsonLd(event: EventEntry): Promise<JsonLd> {
  const { title, summary, date, location, meetupUrl, recording, slides } = event.data;
  const online = location.toLowerCase() === 'online';
  const speakers = await getEntries(event.data.speakers);
  const sponsors = await getEntries(event.data.sponsors);
  const image = getShareImage(event);

  return withoutEmpty({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: title,
    description: summary,
    url: absoluteUrl(eventUrl(event)),
    image: [image.url],
    startDate: date.toISOString(),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: online
      ? 'https://schema.org/OnlineEventAttendanceMode'
      : 'https://schema.org/OfflineEventAttendanceMode',
    location: online
      ? { '@type': 'VirtualLocation', url: meetupUrl ?? SITE.meetupGroup }
      : { '@type': 'Place', name: location, address: location },
    organizer: { '@id': `${SITE.url}/#organization`, '@type': 'Organization', name: SITE.name, url: `${SITE.url}/` },
    performer: speakers.map((s) => withoutEmpty({
      '@type': 'Person',
      name: s.data.name,
      jobTitle: s.data.role,
      worksFor: s.data.company && { '@type': 'Organization', name: s.data.company },
      sameAs: [s.data.linkedin, s.data.website].filter(Boolean),
    })),
    sponsor: sponsors.map((s) => ({ '@type': 'Organization', name: s.data.name, url: s.data.website })),
    subjectOf: [
      recording && { '@type': 'VideoObject', name: `${title} (recording)`, url: recording },
      slides && { '@type': 'PresentationDigitalDocument', name: `${title} (slides)`, url: absoluteUrl(slides) },
    ].filter(Boolean),
  });
}

function eventLine(event: EventEntry): string {
  const { title, summary, date } = event.data;
  return `- [${title}](${absoluteUrl(eventUrl(event))}): ${formatDate(date)}. ${summary}`;
}

function intro(): string[] {
  return [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `${SITE.name} is a community meetup based in Johannesburg, South Africa, with ${SITE.members} members on Meetup. Sessions are held in the evening, South African time (UTC+2), and cover practical AI engineering. Past sessions have recaps, recordings and slides on this site.`,
    '',
    `- Join or RSVP: ${SITE.meetupGroup}`,
    `- Website source: ${SITE.github}`,
  ];
}

export async function llmsTxt(): Promise<string> {
  const events = await getEvents();
  const upcoming = events.filter(isUpcoming);
  const past = events.filter((e) => !isUpcoming(e)).reverse();

  return [
    ...intro(),
    '',
    '## Pages',
    '',
    `- [Upcoming events](${absoluteUrl('/events/')}): the next scheduled meetups and RSVP links.`,
    `- [Past events](${absoluteUrl('/past/')}): every past session with recordings and slides.`,
    `- [Speakers](${absoluteUrl('/speakers/')}): people who have spoken at the meetup and their talks.`,
    `- [Sponsors](${absoluteUrl('/sponsors/')}): companies that support the meetup.`,
    `- [Volunteer](${absoluteUrl('/volunteer/')}): ways to help run the meetup, from speaking to organising.`,
    `- [About](${absoluteUrl('/about/')}): what the meetup is and how to get involved.`,
    '',
    '## Upcoming events',
    '',
    ...(upcoming.length ? upcoming.map(eventLine) : ['- The next meetup is being planned. Follow the Meetup group for announcements.']),
    '',
    '## Past events',
    '',
    ...past.map(eventLine),
    '',
    '## Optional',
    '',
    `- [Full content](${absoluteUrl('/llms-full.txt')}): every event recap, speaker bio and sponsor in one Markdown file.`,
    '',
  ].join('\n');
}

async function eventSection(event: EventEntry): Promise<string[]> {
  const { title, date, location, meetupUrl, rsvps, recording, slides, notes, code } = event.data;
  const speakers = await getEntries(event.data.speakers);
  const sponsors = await getEntries(event.data.sponsors);

  const facts = [
    `Page: ${absoluteUrl(eventUrl(event))}`,
    `Date: ${formatDate(date)}, ${formatTime(date)}`,
    `Location: ${location}`,
    speakers.length && `Speakers: ${speakers.map((s) => s.data.name).join(', ')}`,
    sponsors.length && `Sponsors: ${sponsors.map((s) => s.data.name).join(', ')}`,
    rsvps && `RSVPs on Meetup: ${rsvps}`,
    meetupUrl && `Meetup: ${meetupUrl}`,
    recording && `Recording: ${recording}`,
    slides && `Slides: ${absoluteUrl(slides)}`,
    notes && `Notes: ${notes}`,
    code && `Code: ${code}`,
  ].filter(Boolean);
  const body = event.body?.trim();

  return [
    `### ${title}`,
    '',
    ...facts.map((fact) => `- ${fact}`),
    '',
    event.data.summary,
    '',
    ...(body ? [body, ''] : []),
  ];
}

export async function llmsFullTxt(): Promise<string> {
  const events = (await getEvents()).reverse();
  const speakers = await getSpeakerProfiles();
  const sponsors = await getSponsorProfiles();
  const eventSections = await Promise.all(events.map(eventSection));

  return [
    ...intro(),
    '',
    '## Events',
    '',
    ...eventSections.flat(),
    '## Speakers',
    '',
    ...speakers.flatMap((s) => [
      `### ${s.name}`,
      '',
      ...(s.role ? [s.role, ''] : []),
      ...(s.bio ? [s.bio, ''] : []),
      ...(s.talks.length ? [...s.talks.map((t) => `- ${t.month}: [${t.title}](${absoluteUrl(t.href)})`), ''] : []),
    ]),
    '## Sponsors',
    '',
    ...sponsors.flatMap((s) => [`### ${s.name}`, '', `- Website: ${s.website}`, '', ...(s.description ? [s.description, ''] : [])]),
  ].join('\n');
}
