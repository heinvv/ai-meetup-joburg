export const CONTACT_TOPICS = [
  { id: 'sponsor', label: 'Sponsorship' },
  { id: 'speaking', label: 'Speaking' },
  { id: 'volunteer', label: 'Volunteering' },
  { id: 'other', label: 'Something else' },
] as const;

export const SPONSOR_OFFERS = [
  { id: 'venue', label: 'Host the venue', description: 'Space for the group, a screen and Wi-Fi' },
  { id: 'speaker', label: 'Provide a speaker', description: 'Someone from your team shares what they built' },
  { id: 'food', label: 'Cover food and drinks', description: 'Your logo on the slides that night' },
  { id: 'tokens', label: 'Free AI tokens', description: 'API credits for demos and attendees' },
  { id: 'other', label: 'Something else to share', description: 'Tools, licences, a workshop: tell us' },
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number]['id'];
export type SponsorOffer = (typeof SPONSOR_OFFERS)[number]['id'];

export function isContactTopic(value: unknown): value is ContactTopic {
  return CONTACT_TOPICS.some((topic) => topic.id === value);
}

export function isSponsorOffer(value: unknown): value is SponsorOffer {
  return SPONSOR_OFFERS.some((offer) => offer.id === value);
}

export function contactUrl(topic?: ContactTopic, offer?: SponsorOffer): string {
  const params = new URLSearchParams();
  if (topic) params.set('topic', topic);
  if (offer) params.set('offer', offer);
  const query = params.toString();
  return query ? `/contact/?${query}` : '/contact/';
}
