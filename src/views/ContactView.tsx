import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ContactForm from '../components/ContactForm';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { withTheme } from '../components/theme';

function ContactView({ turnstileSiteKey }: { turnstileSiteKey: string }) {
  return (
    <PageLayout>
      <PageHeader eyebrow="Contact" title="Get in touch">
        Want to sponsor a meetup, give a talk or ask something else? Send us a message.
      </PageHeader>

      <Grid container spacing={7}>
        <Grid size={{ xs: 12, md: 7 }}>
          <ContactForm turnstileSiteKey={turnstileSiteKey} />
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Stack spacing={1.5}>
            <Typography variant="h4" component="h2">Who reads this</Typography>
            <Typography variant="body2">
              The organisers. We use your name and email only to reply to you.
            </Typography>
          </Stack>
        </Grid>
      </Grid>
    </PageLayout>
  );
}

export default withTheme(ContactView);
