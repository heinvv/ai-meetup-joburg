import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { withTheme } from './theme';

export interface EventCardProps {
  href: string;
  /** e.g. "March 2026 · 39 attendees · Recording · Slides" */
  meta: string;
  title: string;
  summary: string;
}

function EventCard({ href, meta, title, summary }: EventCardProps) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardActionArea href={href} sx={{ height: '100%', alignItems: 'flex-start', display: 'flex' }}>
        <CardContent sx={{ p: 3.5, display: 'flex', flexDirection: 'column', gap: 1.75 }}>
          <Typography variant="body2" color="text.secondary">{meta}</Typography>
          <Typography variant="h3" component="h3" sx={{ fontSize: 22, lineHeight: 1.25 }}>{title}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: 15, lineHeight: 1.6 }}>{summary}</Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default withTheme(EventCard);
