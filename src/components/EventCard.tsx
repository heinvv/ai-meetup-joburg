import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { ImageData } from '../lib/types';
import EventBanner from './EventBanner';
import { CardLink } from './EventCard.styles';

export interface EventCardProps {
  href: string;
  meta: string;
  title: string;
  banner: ImageData;
}

export default function EventCard({ href, meta, title, banner }: EventCardProps) {
  return (
    <CardLink href={href} underline="none">
      <Stack spacing={1.5}>
        <EventBanner title={title} image={banner} />
        <Typography variant="meta">{meta}</Typography>
        <Typography variant="h3">{title}</Typography>
      </Stack>
    </CardLink>
  );
}
