import Button from '@mui/material/Button';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { withTheme } from '../components/theme';
import type { EventSummary } from '../lib/types';
import { SITE } from '../site';
import { Body, Empty, Item, List, Summary, Title, When } from './UpcomingView.styles';

function UpcomingView({ events }: { events: EventSummary[] }) {
  return (
    <PageLayout activeNav="/events/">
      <PageHeader eyebrow="Upcoming" title="What's coming up">
        Talks and live demos, usually on a Tuesday or Thursday evening at 19:00. Free to join.
      </PageHeader>

      {events.length === 0 ? (
        <Empty>
          Nothing announced yet. <a href={SITE.meetupGroup}>Join the group on Meetup</a> to hear about the next one first.
        </Empty>
      ) : (
        <List>
          {events.map((event) => (
            <Item key={event.href}>
              <When>
                <strong>{event.date}</strong>
                <span>{event.time} · {event.location}</span>
              </When>
              <Body>
                <Title href={event.href}>{event.title}</Title>
                <Summary>{event.summary}</Summary>
              </Body>
              <Button variant="outlined" size="small" href={event.rsvpUrl}>RSVP</Button>
            </Item>
          ))}
        </List>
      )}
    </PageLayout>
  );
}

export default withTheme(UpcomingView);
