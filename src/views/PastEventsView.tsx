import EventGrid from '../components/EventGrid';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { withTheme } from '../components/theme';
import type { EventSummary } from '../lib/types';

function PastEventsView({ events }: { events: EventSummary[] }) {
  return (
    <PageLayout activeNav="/past/">
      <PageHeader eyebrow="Past events" title="Catch up on past meetups">
        Write-ups, and where we have them, recordings and slides.
      </PageHeader>
      <EventGrid events={events} />
    </PageLayout>
  );
}

export default withTheme(PastEventsView);
