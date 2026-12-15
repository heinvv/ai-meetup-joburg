import { useState, type SubmitEvent } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { SIGN_IN_CODE_LENGTH, SIGN_IN_CODE_MINUTES, type SocialProviderId } from '../lib/accountOptions';
import { authClient, authErrorMessage } from '../lib/authClient';
import { ButtonRow, TurnstileSlot } from './common.styles';
import SocialSignIn from './SocialSignIn';
import { useTurnstile } from './useTurnstile';

interface SignInFormProps {
  turnstileSiteKey: string;
  providers?: SocialProviderId[];
}

function EmailStep({ turnstileSiteKey, initialEmail, onSent }: { turnstileSiteKey: string; initialEmail: string; onSent: (email: string) => void }) {
  const [email, setEmail] = useState(initialEmail);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const turnstile = useTurnstile(turnstileSiteKey);

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    const address = email.trim().toLowerCase();
    const { error: failure } = await authClient.emailOtp.sendVerificationOtp({
      email: address,
      type: 'sign-in',
      fetchOptions: { headers: { 'x-captcha-response': turnstile.token } },
    });
    setSubmitting(false);
    if (failure) {
      setError(authErrorMessage(failure));
      turnstile.reset();
      return;
    }
    onSent(address);
  };

  return (
    <Stack component="form" spacing={2} onSubmit={submit}>
      <Typography variant="h3" component="h2">Sign in or sign up</Typography>
      <Typography variant="body2">We email you a code. There's no password to remember.</Typography>
      <TextField label="Email" type="email" required size="small" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <TurnstileSlot ref={turnstile.slot} />
      {turnstile.loadFailed && <Alert severity="error">The spam check could not load. Please refresh the page.</Alert>}
      {error && <Alert severity="error">{error}</Alert>}
      <div>
        <Button type="submit" variant="contained" color="secondary" disabled={submitting || !turnstile.token}>
          {submitting ? 'Sending…' : 'Email me a code'}
        </Button>
      </div>
    </Stack>
  );
}

function CodeStep({ email, onBack }: { email: string; onBack: () => void }) {
  const [code, setCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    const { error: failure } = await authClient.signIn.emailOtp({ email, otp: code.trim() });
    setSubmitting(false);
    if (failure) setError(authErrorMessage(failure));
  };

  return (
    <Stack component="form" spacing={2} onSubmit={submit}>
      <Typography variant="h3" component="h2">Check your email</Typography>
      <Typography variant="body2">
        We sent a {SIGN_IN_CODE_LENGTH}-digit code to {email}. It works for {SIGN_IN_CODE_MINUTES} minutes.
      </Typography>
      <TextField
        label="Code"
        required
        size="small"
        autoFocus
        autoComplete="one-time-code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        slotProps={{ htmlInput: { inputMode: 'numeric', maxLength: SIGN_IN_CODE_LENGTH } }}
      />
      {error && <Alert severity="error">{error}</Alert>}
      <ButtonRow>
        <Button type="submit" variant="contained" color="secondary" disabled={submitting || code.trim().length < SIGN_IN_CODE_LENGTH}>
          {submitting ? 'Checking…' : 'Sign in'}
        </Button>
        <Button onClick={onBack}>Change email or get a new code</Button>
      </ButtonRow>
    </Stack>
  );
}

export default function SignInForm({ turnstileSiteKey, providers }: SignInFormProps) {
  const [email, setEmail] = useState('');
  const [codeSent, setCodeSent] = useState(false);

  const showCodeStep = (address: string) => {
    setEmail(address);
    setCodeSent(true);
  };

  return (
    <Card>
      <CardContent>
        {codeSent ? (
          <CodeStep email={email} onBack={() => setCodeSent(false)} />
        ) : (
          <Stack spacing={3}>
            <EmailStep turnstileSiteKey={turnstileSiteKey} initialEmail={email} onSent={showCodeStep} />
            <SocialSignIn providers={providers} />
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}
