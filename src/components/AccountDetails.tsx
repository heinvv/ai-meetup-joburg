import { useState, type SubmitEvent } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { MAX_NAME_LENGTH } from '../lib/accountOptions';
import { authClient, authErrorMessage, type AccountUser, type AuthError } from '../lib/authClient';
import { ButtonRow } from './common.styles';

interface AccountDetailsProps {
  user: Pick<AccountUser, 'name' | 'email' | 'announcements'>;
}

export default function AccountDetails({ user }: AccountDetailsProps) {
  const [name, setName] = useState(user.name);
  const [announcements, setAnnouncements] = useState(Boolean(user.announcements));
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const run = async (action: () => Promise<{ error: AuthError | null }>) => {
    setBusy(true);
    setSaved(false);
    setError('');
    const { error: failure } = await action();
    setBusy(false);
    if (failure) setError(authErrorMessage(failure));
    return !failure;
  };

  const save = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(await run(() => authClient.updateUser({ name: name.trim(), announcements })));
  };

  const deleteAccount = async () => {
    setConfirmingDelete(false);
    await run(() => authClient.deleteUser());
  };

  return (
    <Card>
      <CardContent>
        <Stack component="form" spacing={2} onSubmit={save}>
          <Typography variant="h3" component="h2">{user.name ? `Hi ${user.name}` : 'Welcome. What should we call you?'}</Typography>
          <Typography variant="body2">Signed in as {user.email}</Typography>
          <TextField
            label="Name"
            required
            size="small"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            slotProps={{ htmlInput: { maxLength: MAX_NAME_LENGTH } }}
          />
          <FormControlLabel
            label="Email me when a new meetup is announced"
            control={<Checkbox size="small" checked={announcements} onChange={(e) => setAnnouncements(e.target.checked)} />}
          />
          {error && <Alert severity="error">{error}</Alert>}
          {saved && <Alert severity="success">Saved.</Alert>}
          <ButtonRow>
            <Button type="submit" variant="contained" color="secondary" disabled={busy || !name.trim()}>Save</Button>
            <Button disabled={busy} onClick={() => run(() => authClient.signOut())}>Sign out</Button>
            <Button color="error" disabled={busy} onClick={() => setConfirmingDelete(true)}>Delete account</Button>
          </ButtonRow>
        </Stack>
      </CardContent>

      <Dialog open={confirmingDelete} onClose={() => setConfirmingDelete(false)} aria-labelledby="delete-account-title">
        <DialogTitle id="delete-account-title">Delete your account?</DialogTitle>
        <DialogContent>
          <Typography variant="body2">This removes your name, email, sign-in details, comments and session feedback. It can't be undone. RSVPs you made stay on the event's list.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmingDelete(false)}>Keep account</Button>
          <Button color="error" onClick={deleteAccount}>Delete account</Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
}
