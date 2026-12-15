import { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { SOCIAL_PROVIDERS, type SocialProviderId } from '../lib/accountOptions';
import { authClient, authErrorMessage } from '../lib/authClient';

interface SocialSignInProps {
  returnPath: string;
  providers?: SocialProviderId[];
}

export default function SocialSignIn({ returnPath, providers }: SocialSignInProps) {
  const [available, setAvailable] = useState<SocialProviderId[]>(providers ?? []);
  const [redirecting, setRedirecting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('error')) {
      setError('That sign-in did not finish. Try again, or use an email code.');
    }
    if (providers) return;
    fetch('/api/sign-in-options')
      .then((response) => (response.ok ? (response.json() as Promise<{ providers: SocialProviderId[] }>) : undefined))
      .then((options) => setAvailable(options?.providers ?? []))
      .catch(() => setAvailable([]));
  }, [providers]);

  const signIn = async (provider: SocialProviderId) => {
    setRedirecting(true);
    setError('');
    const { error: failure } = await authClient.signIn.social({ provider, callbackURL: returnPath, errorCallbackURL: returnPath.split('#')[0] });
    if (!failure) return;
    setRedirecting(false);
    setError(authErrorMessage(failure));
  };

  if (available.length === 0 && !error) return null;

  return (
    <Stack spacing={1.5}>
      {error && <Alert severity="error">{error}</Alert>}
      {available.length > 0 && <Divider><Typography variant="meta">or</Typography></Divider>}
      {SOCIAL_PROVIDERS.filter(({ id }) => available.includes(id)).map(({ id, label }) => (
        <Button key={id} variant="outlined" disabled={redirecting} onClick={() => signIn(id)}>Continue with {label}</Button>
      ))}
    </Stack>
  );
}
