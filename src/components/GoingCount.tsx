import { useEffect, useState } from 'react';

export default function GoingCount({ eventId }: { eventId: string }) {
  const [total, setTotal] = useState<number>();

  useEffect(() => {
    fetch(`/api/events/${encodeURIComponent(eventId)}/going`)
      .then((response) => (response.ok ? (response.json() as Promise<{ total: number }>) : undefined))
      .then((count) => setTotal(count?.total))
      .catch(() => setTotal(undefined));
  }, [eventId]);

  return <>{total ?? '…'}</>;
}
