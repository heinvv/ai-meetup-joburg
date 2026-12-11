import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import EventGrid from '../components/EventGrid';
import EventList from '../components/EventList';
import FactList from '../components/FactList';
import PageLayout from '../components/PageLayout';
import { SectionHead } from '../components/common.styles';
import { withTheme } from '../components/theme';
import type { EventSummary } from '../lib/types';
import { contactUrl } from '../lib/contactOptions';
import { SITE } from '../site';
import { Hero, HeroSide, Upcoming } from './HomeView.styles';
import { linkTarget } from '../lib/media';

interface HomeViewProps {
  next?: EventSummary;
  later: EventSummary[];
  past: EventSummary[];
}

function HomeView({ next, later, past }: HomeViewProps) {
  return (
    <PageLayout>
      <Hero>
        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={3}>
              <Typography variant="eyebrow">Next up</Typography>
              {next ? (
                <>
                  <Typography variant="display">
                    <Link href={next.href} underline="none">{next.title}</Link>
                  </Typography>
                  <Typography variant="lead">{next.summary}</Typography>
                </>
              ) : (
                <>
                  <Typography variant="display">The next meetup is being planned</Typography>
                  <Typography variant="lead">{SITE.description} Want to speak or sponsor the next one? Get in touch.</Typography>
                </>
              )}
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <HeroSide>
              {next && (
                <FactList
                  labelWidth={72}
                  facts={[
                    { label: 'When', value: `${next.date}, ${next.time}` },
                    { label: 'Where', value: next.location },
                    { label: 'Cost', value: 'Free' },
                  ]}
                />
              )}
              <Button variant="contained" color="secondary" href={next?.rsvpUrl ?? contactUrl()} {...linkTarget(next?.rsvpUrl ?? contactUrl())}>
                {next ? 'RSVP' : 'Get in touch'}
              </Button>
            </HeroSide>
          </Grid>
        </Grid>
      </Hero>

      {later.length > 0 && (
        <Upcoming aria-labelledby="upcoming-heading">
          <Typography id="upcoming-heading" variant="label" component="h2">Also coming up</Typography>
          <EventList events={later} />
        </Upcoming>
      )}

      {past.length > 0 && (
        <section aria-labelledby="past-heading">
          <SectionHead>
            <Typography id="past-heading" variant="h2">Past meetups</Typography>
            <Link variant="label" color="textPrimary" href="/past/">All past events →</Link>
          </SectionHead>
          <EventGrid events={past} />
        </section>
      )}
    </PageLayout>
  );
}

export default withTheme(HomeView);
