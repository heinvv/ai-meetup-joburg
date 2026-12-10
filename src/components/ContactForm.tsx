import { useEffect, useState, type SubmitEvent } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import {
  CONTACT_TOPICS,
  SPONSOR_OFFERS,
  isContactTopic,
  isSponsorOffer,
  type ContactTopic,
  type SponsorOffer,
} from '../lib/contactOptions';
import { ButtonRow, TurnstileSlot } from './common.styles';
import { useTurnstile } from './useTurnstile';

interface ContactFormProps {
  turnstileSiteKey: string;
}

export default function ContactForm({ turnstileSiteKey }: ContactFormProps) {
  const [topic, setTopic] = useState<ContactTopic>('other');
  const [offers, setOffers] = useState<SponsorOffer[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const turnstile = useTurnstile(turnstileSiteKey);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const linkedTopic = params.get('topic');
    const linkedOffer = params.get('offer');
    if (isContactTopic(linkedTopic)) setTopic(linkedTopic);
    if (linkedTopic === 'sponsor' && isSponsorOffer(linkedOffer)) setOffers([linkedOffer]);
  }, []);

  const toggleOffer = (offer: SponsorOffer) =>
    setOffers((current) => (current.includes(offer) ? current.filter((o) => o !== offer) : [...current, offer]));

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, offers, name, email, message, turnstileToken: turnstile.token }),
      });
      const body = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(body.error ?? 'Something went wrong.');
      setSent(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Something went wrong. Please try again.');
      turnstile.reset();
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <Card>
        <CardContent>
          <Stack spacing={1.5}>
            <Typography variant="h3" component="h2">Thanks, {name}</Typography>
            <Typography variant="body1">
              We'll get back to you at {email}. A copy of your message is in your inbox.
            </Typography>
            <Link variant="label" href="/events/">Back to upcoming events</Link>
          </Stack>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Stack component="form" spacing={2.5} onSubmit={submit}>
          <Stack spacing={1.5}>
            <Typography variant="h3" component="h2" id="contact-topic">What's it about?</Typography>
            <ButtonRow role="group" aria-labelledby="contact-topic">
              {CONTACT_TOPICS.map((option) => (
                <Chip
                  key={option.id}
                  label={option.label}
                  clickable
                  color={topic === option.id ? 'primary' : 'default'}
                  variant={topic === option.id ? 'filled' : 'outlined'}
                  aria-pressed={topic === option.id}
                  onClick={() => setTopic(option.id)}
                />
              ))}
            </ButtonRow>
          </Stack>

          {topic === 'sponsor' && (
            <Stack spacing={0.5}>
              <Typography variant="label" component="p" id="contact-offers">What can you offer?</Typography>
              <FormGroup aria-labelledby="contact-offers">
                {SPONSOR_OFFERS.map((offer) => (
                  <FormControlLabel
                    key={offer.id}
                    label={offer.label}
                    control={<Checkbox size="small" checked={offers.includes(offer.id)} onChange={() => toggleOffer(offer.id)} />}
                  />
                ))}
              </FormGroup>
            </Stack>
          )}

          <TextField label="Name" required size="small" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          <TextField label="Email" type="email" required size="small" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField
            label="Message"
            required
            multiline
            minRows={4}
            placeholder="Tell us a bit more…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <TurnstileSlot ref={turnstile.slot} />
          {turnstile.loadFailed && <Alert severity="error">The spam check could not load. Please refresh the page.</Alert>}
          {error && <Alert severity="error">{error}</Alert>}
          <div>
            <Button type="submit" variant="contained" color="secondary" disabled={submitting || !turnstile.token}>
              {submitting ? 'Sending…' : 'Send'}
            </Button>
          </div>
        </Stack>
      </CardContent>
    </Card>
  );
}
