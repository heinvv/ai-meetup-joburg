import { useState, type ReactNode, type SubmitEvent } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { MAX_NAME_LENGTH } from '../lib/accountOptions';
import { failureMessage } from '../lib/apiClient';
import { authClient, authErrorMessage } from '../lib/authClient';
import SignInForm from './SignInForm';
import { InlineRow } from './common.styles';

export interface MemberFormContext {
  eventId: string;
  turnstileSiteKey: string;
  viewerName?: string;
  signingIn: boolean;
  onSigningIn: (signingIn: boolean) => void;
}

interface MemberFormProps extends MemberFormContext {
  subject: 'comment' | 'feedback';
  signInTitle: string;
  submitLabel: string;
  ready: boolean;
  onSend: () => Promise<void>;
  onCancel?: () => void;
  children: ReactNode;
}

export default function MemberForm({
  eventId, turnstileSiteKey, viewerName, signingIn, onSigningIn, subject, signInTitle, submitLabel, ready, onSend, onCancel, children,
}: MemberFormProps) {
  const [newName, setNewName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const signedIn = viewerName !== undefined;
  const needsName = viewerName === '';

  const send = async (name: string) => {
    setSubmitting(true);
    setError('');
    try {
      if (!name) {
        const { error: failure } = await authClient.updateUser({ name: newName.trim() });
        if (failure) {
          setError(authErrorMessage(failure));
          return;
        }
      }
      await onSend();
    } catch (caught) {
      setError(failureMessage(caught));
    } finally {
      setSubmitting(false);
    }
  };

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (signedIn) void send(viewerName);
    else onSigningIn(true);
  };

  const continueAfterSignIn = (name: string) => {
    onSigningIn(false);
    if (name) void send(name);
  };

  if (signingIn && !signedIn) {
    return (
      <Stack spacing={1}>
        <SignInForm
          turnstileSiteKey={turnstileSiteKey}
          title={signInTitle}
          description={`New here? This creates your account. Your ${subject} is saved.`}
          returnPath={`/events/${eventId}/#comments`}
          onSignedIn={continueAfterSignIn}
        />
        <div>
          <Button onClick={() => onSigningIn(false)}>Back to my {subject}</Button>
        </div>
      </Stack>
    );
  }

  return (
    <Stack component="form" spacing={2.5} onSubmit={submit}>
      {children}
      {needsName && (
        <TextField
          label="Your name"
          required
          size="small"
          autoComplete="name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          slotProps={{ htmlInput: { maxLength: MAX_NAME_LENGTH } }}
        />
      )}
      {error && <Alert severity="error">{error}</Alert>}
      <InlineRow>
        <Button type="submit" variant="contained" color="secondary" disabled={submitting || !ready || (needsName && !newName.trim())}>
          {submitting ? 'Sending…' : submitLabel}
        </Button>
        {onCancel && <Button onClick={onCancel}>Cancel</Button>}
        <Typography variant="meta">{signedIn ? viewerName && `Signed in as ${viewerName}` : 'You sign in on the next step.'}</Typography>
      </InlineRow>
    </Stack>
  );
}
