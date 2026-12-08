import Typography from '@mui/material/Typography';
import type { ImageData } from '../lib/types';
import { BannerImage, TitleCard } from './EventBanner.styles';

export interface EventBannerProps {
  title: string;
  image?: ImageData;
}

export default function EventBanner({ title, image }: EventBannerProps) {
  if (image) {
    return <BannerImage src={image.src} width={image.width} height={image.height} alt={`${title} banner`} />;
  }

  return (
    <TitleCard role="img" aria-label={`${title} banner`}>
      <Typography variant="h3" component="span">{title}</Typography>
    </TitleCard>
  );
}
