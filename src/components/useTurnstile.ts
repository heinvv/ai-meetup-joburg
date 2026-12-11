import { useCallback, useEffect, useRef, useState } from 'react';

interface TurnstileApi {
  render: (element: HTMLElement, options: { sitekey: string; callback: (token: string) => void; 'expired-callback': () => void }) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SCRIPT}"]`);
    const script = existing ?? Object.assign(document.createElement('script'), { src: TURNSTILE_SCRIPT, async: true });
    script.addEventListener('load', () => (window.turnstile ? resolve(window.turnstile) : reject()));
    script.addEventListener('error', () => reject());
    if (!existing) document.head.appendChild(script);
  });
}

export function useTurnstile(siteKey: string) {
  const slot = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string>(undefined);
  const [token, setToken] = useState('');
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !slot.current || widgetId.current) return;
        widgetId.current = turnstile.render(slot.current, {
          sitekey: siteKey,
          callback: setToken,
          'expired-callback': () => setToken(''),
        });
      })
      .catch(() => setLoadFailed(true));
    return () => {
      cancelled = true;
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, [siteKey]);

  const reset = useCallback(() => {
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
    setToken('');
  }, []);

  return { slot, token, reset, loadFailed };
}
