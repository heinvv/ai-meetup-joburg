import { useState, type SubmitEvent } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import type { RsvpFormInfo } from '../lib/types';
import AddToCalendar from './AddToCalendar';
import { TurnstileSlot } from './common.styles';
import { useTurnstile } from './useTurnstile';

type Result = { alreadyRegistered: boolean };

interface RsvpFormProps extends RsvpFormInfo {
  id?: string;
  framed?: boolean;
}

export default function RsvpForm({ eventId, turnstileSiteKey, googleCalendarUrl, icsUrl, id, framed = true }: RsvpFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result>();
  const turnstile = useTurnstile(turnstileSiteKey);
  const turnstileToken = turnstile.token;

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
      turnstile.reset();
    } finally {
      setSubmitting(false);
    }
  };

  const content = result ? (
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
      <TurnstileSlot ref={turnstile.slot} />
      {turnstile.loadFailed && <Alert severity="error">The spam check could not load. Please refresh the page.</Alert>}
      {error && <Alert severity="error">{error}</Alert>}
      <Button type="submit" variant="contained" color="secondary" disabled={submitting || !turnstileToken}>
        {submitting ? 'Sending…' : "I'm coming"}
      </Button>
    </Stack>
  );

  if (!framed) return <div id={id}>{content}</div>;

  return (
    <Card id={id}>
      <CardContent>{content}</CardContent>
    </Card>
  );
}
