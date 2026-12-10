import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CtaBanner from '../components/CtaBanner';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { withTheme } from '../components/theme';
import type { SponsorProfile } from '../lib/types';
import { SITE } from '../site';
import { linkTarget } from '../lib/media';

function SponsorsView({ sponsors }: { sponsors: SponsorProfile[] }) {
  return (
    <PageLayout activeNav="/sponsors/">
      <PageHeader eyebrow="Sponsors" title="Thanks to our sponsors">
        Sponsors help us keep the meetup free, and sometimes give away prizes on the night.
      </PageHeader>

      <Grid container spacing={2.5}>
        {sponsors.map((sponsor) => (
          <Grid key={sponsor.website} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card>
              <CardActionArea href={sponsor.website} {...linkTarget(sponsor.website)}>
                <CardContent>
                  <Stack spacing={1.75}>
                    <Typography variant="meta">{sponsor.since ? `Sponsor since ${sponsor.since}` : 'Sponsor'}</Typography>
                    <Typography variant="h3" component="h2">{sponsor.name}</Typography>
                    <Typography variant="body2">{sponsor.description}</Typography>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      <CtaBanner
        title="Sponsor a meetup"
        body={`Reach ${SITE.members} developers and builders in Johannesburg who work with AI every day.`}
        actionLabel="Get in touch"
        actionHref={SITE.meetupGroup}
      />
    </PageLayout>
  );
}

export default withTheme(SponsorsView);
