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
  banner: ImageData;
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

export interface EventDetail extends EventSummary {
  upcoming: boolean;
  rsvps?: number;
  recording?: string;
  recordingThumbnail?: ImageData;
  slides?: string;
  slidesThumbnail?: ImageData;
  actions: EventAction[];
  speakers: SpeakerRef[];
  sponsors: SponsorRef[];
  share: ShareInfo;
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
