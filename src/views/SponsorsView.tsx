import Button from '@mui/material/Button';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { CardGrid } from '../components/common.styles';
import { withTheme } from '../components/theme';
import type { SponsorProfile } from '../lib/types';
import { SITE } from '../site';
import { Card, Cta, CtaText, CtaTitle, Description, Meta, Name } from './SponsorsView.styles';

function SponsorsView({ sponsors }: { sponsors: SponsorProfile[] }) {
  return (
    <PageLayout activeNav="/sponsors/">
      <PageHeader eyebrow="Sponsors" title="Thanks to our sponsors">
        Sponsors help us keep the meetup free, and sometimes give away prizes on the night.
      </PageHeader>

      <CardGrid>
        {sponsors.map((sponsor) => (
          <Card key={sponsor.website} href={sponsor.website}>
            <Meta>{sponsor.since ? `Sponsor since ${sponsor.since}` : 'Sponsor'}</Meta>
            <Name>{sponsor.name}</Name>
            <Description>{sponsor.description}</Description>
          </Card>
        ))}
      </CardGrid>

      <Cta>
        <div>
          <CtaTitle>Sponsor a meetup</CtaTitle>
          <CtaText>Reach {SITE.members} developers and builders in Johannesburg who work with AI every day.</CtaText>
        </div>
        <Button variant="contained" color="secondary" href={SITE.meetupGroup}>Get in touch</Button>
      </Cta>
    </PageLayout>
  );
}

export default withTheme(SponsorsView);
