export interface ImageData {
  src: string;
  width: number;
  height: number;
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
}

export interface EventAction {
  label: string;
  href: string;
  primary?: boolean;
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

export interface EventDetail extends EventSummary {
  upcoming: boolean;
  attendees?: number;
  banner?: ImageData;
  recording?: string;
  slides?: string;
  actions: EventAction[];
  speakers: SpeakerRef[];
  sponsors: SponsorRef[];
}

export interface Talk {
  href: string;
  title: string;
  month: string;
}

export interface SpeakerProfile {
  id: string;
  name: string;
  role?: string;
  bio: string;
  linkedin?: string;
  website?: string;
  talks: Talk[];
}

export interface SponsorProfile {
  name: string;
  website: string;
  since?: string;
  description: string;
}
