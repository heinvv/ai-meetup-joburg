import { SITE } from '../site';
import type { EventEntry } from './events';

const EVENT_DURATION_MINUTES = 90;

interface CalendarEvent {
  uid: string;
  title: string;
  description: string;
  location: string;
  url: string;
  start: Date;
  end: Date;
}

function toCalendarEvent(event: EventEntry): CalendarEvent {
  const { title, summary, date, location, videoUrl } = event.data;
  const url = `${SITE.url}/events/${event.id}/`;
  return {
    uid: `${event.id}@${new URL(SITE.url).hostname}`,
    title,
    description: [summary, videoUrl && `Join: ${videoUrl}`, `Details: ${url}`].filter(Boolean).join('\n\n'),
    location: videoUrl ?? location,
    url,
    start: date,
    end: new Date(date.valueOf() + EVENT_DURATION_MINUTES * 60_000),
  };
}

function utcStamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

function escapeText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

function foldLine(line: string): string {
  const chunks: string[] = [];
  for (let i = 0; i < line.length; i += 73) chunks.push(line.slice(i, i + 73));
  return chunks.join('\r\n ');
}

export function icsPath(event: EventEntry): string {
  return `/events/${event.id}/calendar.ics`;
}

export function toIcs(event: EventEntry): string {
  const calendarEvent = toCalendarEvent(event);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${SITE.name}//EN`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${calendarEvent.uid}`,
    `DTSTAMP:${utcStamp(new Date())}`,
    `DTSTART:${utcStamp(calendarEvent.start)}`,
    `DTEND:${utcStamp(calendarEvent.end)}`,
    `SUMMARY:${escapeText(calendarEvent.title)}`,
    `DESCRIPTION:${escapeText(calendarEvent.description)}`,
    `LOCATION:${escapeText(calendarEvent.location)}`,
    `URL:${calendarEvent.url}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.map(foldLine).join('\r\n') + '\r\n';
}

export function googleCalendarUrl(event: EventEntry): string {
  const calendarEvent = toCalendarEvent(event);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: calendarEvent.title,
    dates: `${utcStamp(calendarEvent.start)}/${utcStamp(calendarEvent.end)}`,
    details: calendarEvent.description,
    location: calendarEvent.location,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
