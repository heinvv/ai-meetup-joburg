import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ActionArea, Root } from './EventCard.styles';

export interface EventCardProps {
  href: string;
  meta: string;
  title: string;
  summary: string;
}

export default function EventCard({ href, meta, title, summary }: EventCardProps) {
  return (
    <Root>
      <ActionArea href={href}>
        <CardContent>
          <Stack spacing={1.75}>
            <Typography variant="meta">{meta}</Typography>
            <Typography variant="h3">{title}</Typography>
            <Typography variant="body2">{summary}</Typography>
          </Stack>
        </CardContent>
      </ActionArea>
    </Root>
  );
}
