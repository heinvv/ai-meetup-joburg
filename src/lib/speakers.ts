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
