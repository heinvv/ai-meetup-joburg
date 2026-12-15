import { useEffect, useState } from 'react';

const CHECK_INTERVAL_MS = 15_000;

export function useHasStarted(startsAt: string, startedAtBuild: boolean): boolean {
  const [started, setStarted] = useState(startedAtBuild);

  useEffect(() => {
    if (started) return;
    const check = () => setStarted(Date.now() >= Date.parse(startsAt));
    check();
    const timer = setInterval(check, CHECK_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [started, startsAt]);

  return started;
}
