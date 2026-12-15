import { useCallback, useEffect, useState } from 'react';
import type { PublicRating } from '../lib/discussionOptions';

export function usePublicRating(eventId: string, enabled: boolean) {
  const [rating, setRating] = useState<PublicRating | null>(null);

  const load = useCallback(
    (cache: RequestCache) =>
      fetch(`/api/events/${encodeURIComponent(eventId)}/rating`, { cache })
        .then((response) => (response.ok ? (response.json() as Promise<{ rating: PublicRating | null }>) : undefined))
        .then((result) => result && setRating(result.rating))
        .catch(() => undefined),
    [eventId],
  );

  useEffect(() => {
    if (enabled) void load('default');
  }, [enabled, load]);

  const refreshRating = useCallback(() => void load('reload'), [load]);

  return { rating, refreshRating };
}
