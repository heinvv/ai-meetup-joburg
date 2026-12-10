import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import EventList from '../components/EventList';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { withTheme } from '../components/theme';
import type { EventSummary } from '../lib/types';
import { contactUrl } from '../lib/contactOptions';

function UpcomingView({ events }: { events: EventSummary[] }) {
  return (
    <PageLayout activeNav="/events/">
      <PageHeader eyebrow="Upcoming" title="What's coming up">
        Talks and live demos, usually on a Tuesday or Thursday evening at 7pm (SAST). Free to join.
      </PageHeader>

      {events.length === 0 ? (
        <Typography variant="lead">
          Nothing announced yet. Want to give a talk at the next one? <Link href={contactUrl('speaking')}>Get in touch</Link>.
        </Typography>
      ) : (
        <EventList events={events} showSummary />
      )}
    </PageLayout>
  );
}

export default withTheme(UpcomingView);
