import Grid from '@mui/material/Grid';
import type { EventSummary } from '../lib/types';
import EventCard from './EventCard';

export default function EventGrid({ events }: { events: EventSummary[] }) {
  return (
    <Grid container spacing={2.5}>
      {events.map((event) => (
        <Grid key={event.href} size={{ xs: 12, sm: 6, md: 4 }}>
          <EventCard href={event.href} meta={event.cardMeta} title={event.title} summary={event.summary} />
        </Grid>
      ))}
    </Grid>
  );
}
