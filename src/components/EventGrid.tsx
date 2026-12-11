import Grid from '@mui/material/Grid';
import type { EventSummary } from '../lib/types';
import EventCard from './EventCard';

export default function EventGrid({ events }: { events: EventSummary[] }) {
  return (
    <Grid container spacing={{ xs: 4, md: 3 }} rowSpacing={5}>
      {events.map((event, index) => (
        <Grid key={event.href} size={{ xs: 12, sm: 6 }}>
          <EventCard href={event.href} meta={event.cardMeta} title={event.title} banner={event.cardImage} priority={index === 0} />
        </Grid>
      ))}
    </Grid>
  );
}
