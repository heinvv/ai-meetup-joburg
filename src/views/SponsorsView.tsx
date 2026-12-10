import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { withTheme } from '../components/theme';
import type { SponsorProfile } from '../lib/types';
import { SPONSOR_OFFERS, contactUrl } from '../lib/contactOptions';
import { SITE } from '../site';
import { SectionHead } from '../components/common.styles';
import { Cta, OfferCard, WaysToHelp } from './SponsorsView.styles';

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
              <CardActionArea href={sponsor.website}>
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

      <WaysToHelp aria-labelledby="ways-heading">
        <SectionHead>
          <Typography id="ways-heading" variant="h2">Ways to help</Typography>
        </SectionHead>
        <Grid container spacing={2.5}>
          {SPONSOR_OFFERS.map((offer) => (
            <Grid key={offer.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <OfferCard>
                <CardActionArea href={contactUrl('sponsor', offer.id)}>
                  <CardContent>
                    <Stack spacing={1}>
                      <Typography variant="h4" component="h3">{offer.label}</Typography>
                      <Typography variant="body2">{offer.description}</Typography>
                    </Stack>
                  </CardContent>
                </CardActionArea>
              </OfferCard>
            </Grid>
          ))}
        </Grid>
      </WaysToHelp>

      <Cta>
        <Stack spacing={1}>
          <Typography variant="h2">Back the next meetup</Typography>
          <Typography variant="body1">Reach {SITE.members} developers and builders in Johannesburg who work with AI every day.</Typography>
        </Stack>
        <Button variant="contained" color="secondary" href={contactUrl('sponsor')}>Become a sponsor</Button>
      </Cta>
    </PageLayout>
  );
}

export default withTheme(SponsorsView);
