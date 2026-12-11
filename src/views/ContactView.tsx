import Grid from '@mui/material/Grid';
import ContactForm from '../components/ContactForm';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { withTheme } from '../components/theme';

function ContactView({ turnstileSiteKey }: { turnstileSiteKey: string }) {
  return (
    <PageLayout>
      <PageHeader eyebrow="Contact" title="Get in touch">
        Want to sponsor a meetup, give a talk, volunteer or ask something else? Send us a message.
      </PageHeader>

      <Grid container spacing={7}>
        <Grid size={{ xs: 12, md: 7 }}>
          <ContactForm turnstileSiteKey={turnstileSiteKey} />
        </Grid>
      </Grid>
    </PageLayout>
  );
}

export default withTheme(ContactView);
