import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import type { EventSummary } from '../lib/types';
import { Body, Item, Title, When } from './EventList.styles';
import { linkTarget } from '../lib/media';

interface EventListProps {
  events: EventSummary[];
  showSummary?: boolean;
}

export default function EventList({ events, showSummary = false }: EventListProps) {
  return (
    <List disablePadding>
      {events.map((event) => (
        <Item key={event.href} divider disableGutters>
          <When>
            <Typography variant="label" component="p">{event.date}</Typography>
            <Typography variant="meta" component="p">{event.time} · {event.location}</Typography>
          </When>
          <Body>
            <Title href={event.href}>
              <Typography variant="h4" component="span">{event.title}</Typography>
            </Title>
            {showSummary && <Typography variant="body2">{event.summary}</Typography>}
          </Body>
          <Button variant="outlined" size="small" href={event.rsvpUrl} {...linkTarget(event.rsvpUrl)}>RSVP</Button>
        </Item>
      ))}
    </List>
  );
}
