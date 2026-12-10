import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import type { RsvpFormInfo } from '../lib/types';
import AddToCalendar from './AddToCalendar';
import { TurnstileSlot } from './RsvpForm.styles';

interface TurnstileApi {
  render: (element: HTMLElement, options: { sitekey: string; callback: (token: string) => void; 'expired-callback': () => void }) => string;
  reset: (widgetId: string) => void;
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

type Result = { alreadyRegistered: boolean };

export default function RsvpForm({ eventId, turnstileSiteKey, googleCalendarUrl, icsUrl }: RsvpFormInfo) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result>();
  const slot = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string>(undefined);

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !slot.current || widgetId.current) return;
        widgetId.current = turnstile.render(slot.current, {
          sitekey: turnstileSiteKey,
          callback: setTurnstileToken,
          'expired-callback': () => setTurnstileToken(''),
        });
      })
      .catch(() => setError('The spam check could not load. Please refresh the page.'));
    return () => {
      cancelled = true;
    };
  }, [turnstileSiteKey]);

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId, name, email, turnstileToken }),
      });
      const body = (await response.json()) as Result & { error?: string };
      if (!response.ok) throw new Error(body.error ?? 'Something went wrong.');
      setResult(body);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Something went wrong. Please try again.');
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
      setTurnstileToken('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card id="rsvp">
      <CardContent>
        {result ? (
          <Stack spacing={1.5}>
            <Typography variant="h4" component="h2">{result.alreadyRegistered ? 'You already RSVPed' : "You're in"}</Typography>
            <Typography variant="body2">
              {result.alreadyRegistered ? "You're on the list for this event." : "We've emailed you the details."}
            </Typography>
            <AddToCalendar googleCalendarUrl={googleCalendarUrl} icsUrl={icsUrl} />
          </Stack>
        ) : (
          <Stack component="form" spacing={2} onSubmit={submit}>
            <Typography variant="h4" component="h2">RSVP</Typography>
            <TextField label="Name" required size="small" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            <TextField label="Email" type="email" required size="small" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Typography variant="meta">We use your name and email only for this event.</Typography>
            <TurnstileSlot ref={slot} />
            {error && <Alert severity="error">{error}</Alert>}
            <Button type="submit" variant="contained" color="secondary" disabled={submitting || !turnstileToken}>
              {submitting ? 'Sending…' : "I'm coming"}
            </Button>
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}
