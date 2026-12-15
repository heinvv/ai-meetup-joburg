import { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AccountDetails from '../components/AccountDetails';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import SignInForm from '../components/SignInForm';
import { withTheme } from '../components/theme';
import { requestJson } from '../lib/apiClient';
import { authClient } from '../lib/authClient';

function AccountView({ turnstileSiteKey }: { turnstileSiteKey: string }) {
  const { data, isPending } = authClient.useSession();
  const [codeOwner, setCodeOwner] = useState(false);
  const userId = data?.user.id;

  useEffect(() => {
    setCodeOwner(false);
    if (!userId) return;
    requestJson<{ codeOwner: boolean }>('/api/viewer')
      .then((viewer) => setCodeOwner(viewer.codeOwner))
      .catch(() => setCodeOwner(false));
  }, [userId]);

  return (
    <PageLayout activeNav="/account/">
      <PageHeader eyebrow="Account" title="Your account">
        Create an account to comment on sessions, leave feedback and hear about new meetups.
      </PageHeader>

      <Grid container spacing={7}>
        <Grid size={{ xs: 12, md: 7 }}>
          {isPending && <Typography variant="body2" role="status">Loading…</Typography>}
          {!isPending && !data && <SignInForm turnstileSiteKey={turnstileSiteKey} />}
          {data && (
            <Stack spacing={2}>
              <AccountDetails key={data.user.id} user={data.user} />
              {codeOwner && <Link variant="label" href="/dashboard/">Open the session feedback dashboard</Link>}
            </Stack>
          )}
        </Grid>
      </Grid>
    </PageLayout>
  );
}

export default withTheme(AccountView);
