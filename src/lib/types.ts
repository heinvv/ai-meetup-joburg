export interface ImageData {
  src: string;
  width: number;
  height: number;
  srcSet?: string;
}

export interface EventSummary {
  href: string;
  title: string;
  summary: string;
  date: string;
  time: string;
  location: string;
  rsvpUrl: string;
  cardMeta: string;
  banner: ImageData;
  cardImage: ImageData;
}

export interface EventAction {
  label: string;
  href: string;
  primary?: boolean;
}

export interface ShareLink {
  label: string;
  href: string;
}

export interface ShareInfo {
  url: string;
  title: string;
  links: ShareLink[];
}

export interface SpeakerRef {
  href: string;
  name: string;
  role?: string;
}

export interface SponsorRef {
  name: string;
  website: string;
}

export interface RsvpFormInfo {
  eventId: string;
  turnstileSiteKey: string;
  googleCalendarUrl: string;
  icsUrl: string;
}

export interface EventDetail extends EventSummary {
  upcoming: boolean;
  eventId: string;
  videoUrl?: string;
  rsvp?: RsvpFormInfo;
  rsvps?: number;
  recording?: string;
  recordingThumbnail?: ImageData;
  slides?: string;
  slidesThumbnail?: ImageData;
  slidesFramable: boolean;
  actions: EventAction[];
  speakers: SpeakerRef[];
  sponsors: SponsorRef[];
  share: ShareInfo;
  discussion?: { eventId: string; turnstileSiteKey: string };
}

export interface Talk {
  href: string;
  title: string;
  month: string;
}

export interface SpeakerProfile {
  id: string;
  name: string;
  initials: string;
  photo?: ImageData;
  role?: string;
  bio: string;
  linkedin?: string;
  website?: string;
  latestTalk: string;
  talks: Talk[];
}

export interface SponsorProfile {
  name: string;
  website: string;
  since?: string;
  description: string;
}

export interface DemoRsvp {
  id: number;
  name: string;
  email: string;
  createdAt: string;
  reminderSentAt?: string;
}

export interface DemoEvent {
  id: string;
  href: string;
  title: string;
  when: string;
  rsvp: 'site' | 'meetup';
  meetupUrl?: string;
  siteCount: number;
  meetupCount: number;
  meetupFetchedAt?: string;
  meetupError?: string;
  rsvps: DemoRsvp[];
}

export interface DemoEmail {
  label: string;
  subject: string;
  html: string;
}

export interface DemoData {
  events: DemoEvent[];
  emails: DemoEmail[];
  emailMode: string;
}

export interface DemoJobResult {
  lines: string[];
  data: DemoData;
}
