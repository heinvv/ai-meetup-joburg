import { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import FeedbackOverview from '../components/FeedbackOverview';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import SignInForm from '../components/SignInForm';
import { withTheme } from '../components/theme';
import { failureMessage, requestJson } from '../lib/apiClient';
import { authClient } from '../lib/authClient';
import type { FeedbackSession } from '../lib/discussionOptions';

function DashboardView({ turnstileSiteKey }: { turnstileSiteKey: string }) {
  const { data, isPending } = authClient.useSession();
  const [sessions, setSessions] = useState<FeedbackSession[]>();
  const [error, setError] = useState('');
  const viewerId = data?.user.id;

  useEffect(() => {
    setSessions(undefined);
    setError('');
    if (!viewerId) return;
    requestJson<{ sessions: FeedbackSession[] }>('/api/dashboard')
      .then((result) => setSessions(result.sessions))
      .catch((caught) => setError(failureMessage(caught)));
  }, [viewerId]);

  const loading = isPending || (data && !sessions && !error);

  return (
    <PageLayout>
      <PageHeader eyebrow="Code owners only" title="Session feedback" />
      <Grid container spacing={7}>
        <Grid size={{ xs: 12, md: 8 }}>
          {loading && <Typography variant="body2" role="status">Loading…</Typography>}
          {!isPending && !data && <SignInForm turnstileSiteKey={turnstileSiteKey} returnPath="/dashboard/" />}
          {data && error && <Alert severity="error">{error} You're signed in as {data.user.email}.</Alert>}
          {data && sessions && <FeedbackOverview sessions={sessions} />}
        </Grid>
      </Grid>
    </PageLayout>
  );
}

export default withTheme(DashboardView);
