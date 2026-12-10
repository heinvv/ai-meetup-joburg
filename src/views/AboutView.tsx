import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import FactList from '../components/FactList';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { ButtonRow, Prose } from '../components/common.styles';
import { withTheme } from '../components/theme';
import { contactUrl } from '../lib/contactOptions';
import { SITE } from '../site';

function AboutView() {
  return (
    <PageLayout activeNav="/about/">
      <PageHeader eyebrow="About" title="A meetup for people building with AI" />

      <Grid container spacing={7}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Prose>
            <p>
              AI Meetup Joburg is for anyone using AI to build software and streamline how work gets done: developers,
              engineers, data scientists, and anyone curious about AI.
            </p>
            <p>
              We meet once a month, online, for a talk with a live demo, followed by questions and discussion. Past
              sessions have covered MCP, AI agents in production, AI in DevOps, parallel coding agents and the agentic
              enterprise. Every session gets a write-up here, and where possible a recording and the slides.
            </p>
            <p>The meetup started in October 2025 as Johannesburg Build &amp; Automate with AI.</p>
          </Prose>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Stack spacing={3}>
            <FactList
              labelWidth={96}
              facts={[
                { label: 'Members', value: SITE.members },
                { label: 'Rating', value: `★ ${SITE.rating} on Meetup` },
                { label: 'Format', value: 'Monthly, online, free' },
                { label: 'Organisers', value: 'Hein, Batsirai M. and Tevin' },
              ]}
            />
            <ButtonRow>
              <Button variant="contained" color="secondary" href={contactUrl()}>Get in touch</Button>
              <Button variant="outlined" href={contactUrl('sponsor')}>Sponsor a meetup</Button>
            </ButtonRow>
          </Stack>
        </Grid>
      </Grid>
    </PageLayout>
  );
}

export default withTheme(AboutView);
