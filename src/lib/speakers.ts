import type { SpeakerProfile } from './types';

export type SpeakerSort = 'date' | 'name-asc' | 'name-desc';

export const speakerSortOptions: { value: SpeakerSort; label: string }[] = [
  { value: 'date', label: 'Latest' },
  { value: 'name-asc', label: 'Name A–Z' },
  { value: 'name-desc', label: 'Name Z–A' },
];

const byName = (a: SpeakerProfile, b: SpeakerProfile) => a.name.localeCompare(b.name);

export function sortSpeakers(speakers: SpeakerProfile[], sort: SpeakerSort): SpeakerProfile[] {
  const sorted = [...speakers];
  if (sort === 'name-asc') return sorted.sort(byName);
  if (sort === 'name-desc') return sorted.sort((a, b) => byName(b, a));
  return sorted.sort((a, b) => b.latestTalk.localeCompare(a.latestTalk) || byName(a, b));
}

const TITLES = /^(dr|prof|mr|mrs|ms)\.?$/i;

export function speakerInitials(name: string): string {
  const words = name.split(/\s+/).filter((word) => word && !TITLES.test(word));
  const first = words[0]?.[0] ?? '';
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toUpperCase();
}
