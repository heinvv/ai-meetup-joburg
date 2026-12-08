import Button from '@mui/material/Button';
import EventCard from '../components/EventCard';
import Eyebrow from '../components/Eyebrow';
import FactList from '../components/FactList';
import PageLayout from '../components/PageLayout';
import { CardGrid, Label, SectionHead, SectionTitle } from '../components/common.styles';
import { withTheme } from '../components/theme';
import type { EventSummary } from '../lib/types';
import { SITE } from '../site';
import {
  Hero, HeroMain, HeroSide, HeroText, HeroTitle,
  Upcoming, UpcomingDate, UpcomingItem, UpcomingList, UpcomingTitle,
} from './HomeView.styles';

interface HomeViewProps {
  next?: EventSummary;
  later: EventSummary[];
  past: EventSummary[];
}

function HomeView({ next, later, past }: HomeViewProps) {
  return (
    <PageLayout>
      {next ? (
        <Hero>
          <HeroMain>
            <Eyebrow>Next up</Eyebrow>
            <HeroTitle><a href={next.href}>{next.title}</a></HeroTitle>
            <HeroText>{next.summary}</HeroText>
          </HeroMain>
          <HeroSide>
            <FactList
              labelWidth={72}
              facts={[
                { label: 'When', value: `${next.date}, ${next.time}` },
                { label: 'Where', value: next.location },
                { label: 'Cost', value: 'Free' },
              ]}
            />
            <Button variant="contained" color="secondary" href={next.rsvpUrl}>RSVP on Meetup</Button>
          </HeroSide>
        </Hero>
      ) : (
        <Hero>
          <HeroMain>
            <Eyebrow>Next up</Eyebrow>
            <HeroTitle>The next meetup is being planned</HeroTitle>
            <HeroText>{SITE.description} Join the group on Meetup to hear first.</HeroText>
          </HeroMain>
          <HeroSide>
            <Button variant="contained" color="secondary" href={SITE.meetupGroup}>Join on Meetup</Button>
          </HeroSide>
        </Hero>
      )}

      {later.length > 0 && (
        <Upcoming aria-labelledby="upcoming-heading">
          <Label id="upcoming-heading">Also coming up</Label>
          <UpcomingList>
            {later.map((event) => (
              <UpcomingItem key={event.href}>
                <UpcomingDate>{event.date}</UpcomingDate>
                <UpcomingTitle href={event.href}>{event.title}</UpcomingTitle>
                <Button variant="outlined" size="small" href={event.rsvpUrl}>RSVP</Button>
              </UpcomingItem>
            ))}
          </UpcomingList>
        </Upcoming>
      )}

      {past.length > 0 && (
        <section aria-labelledby="past-heading">
          <SectionHead>
            <SectionTitle id="past-heading">Past meetups</SectionTitle>
            <a href="/past/">All past events →</a>
          </SectionHead>
          <CardGrid>
            {past.map((event) => (
              <EventCard key={event.href} href={event.href} meta={event.cardMeta} title={event.title} summary={event.summary} />
            ))}
          </CardGrid>
        </section>
      )}
    </PageLayout>
  );
}

export default withTheme(HomeView);
