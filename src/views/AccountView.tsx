import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import AccountDetails from '../components/AccountDetails';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import SignInForm from '../components/SignInForm';
import { withTheme } from '../components/theme';
import { authClient } from '../lib/authClient';

function AccountView({ turnstileSiteKey }: { turnstileSiteKey: string }) {
  const { data, isPending } = authClient.useSession();

  return (
    <PageLayout activeNav="/account/">
      <PageHeader eyebrow="Account" title="Your account">
        Create an account to hear about new meetups.
      </PageHeader>

      <Grid container spacing={7}>
        <Grid size={{ xs: 12, md: 7 }}>
          {isPending && <Typography variant="body2" role="status">Loading…</Typography>}
          {!isPending && !data && <SignInForm turnstileSiteKey={turnstileSiteKey} />}
          {data && <AccountDetails key={data.user.id} user={data.user} />}
        </Grid>
      </Grid>
    </PageLayout>
  );
}

export default withTheme(AccountView);
