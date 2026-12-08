import EventCard from '../components/EventCard';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { CardGrid } from '../components/common.styles';
import { withTheme } from '../components/theme';
import type { EventSummary } from '../lib/types';

function PastEventsView({ events }: { events: EventSummary[] }) {
  return (
    <PageLayout activeNav="/past/">
      <PageHeader eyebrow="Past events" title="Catch up on past meetups">
        Write-ups, and where we have them, recordings and slides.
      </PageHeader>
      <CardGrid>
        {events.map((event) => (
          <EventCard key={event.href} href={event.href} meta={event.cardMeta} title={event.title} summary={event.summary} />
        ))}
      </CardGrid>
    </PageLayout>
  );
}

export default withTheme(PastEventsView);
