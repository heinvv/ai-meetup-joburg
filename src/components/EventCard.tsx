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
  priority?: boolean;
}

const CARD_IMAGE_SIZES = '(min-width: 1200px) 528px, (min-width: 600px) calc(50vw - 36px), calc(100vw - 32px)';

export default function EventCard({ href, meta, title, banner, priority }: EventCardProps) {
  return (
    <CardLink href={href} underline="none">
      <Stack spacing={1.5}>
        <EventBanner title={title} image={banner} sizes={CARD_IMAGE_SIZES} priority={priority} />
        <Typography variant="meta">{meta}</Typography>
        <Typography variant="h3">{title}</Typography>
      </Stack>
    </CardLink>
  );
}
