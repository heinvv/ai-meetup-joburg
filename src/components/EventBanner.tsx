import type { ImageData } from '../lib/types';
import { BannerImage, TitleCard, TitleCardText } from './EventBanner.styles';

export interface EventBannerProps {
  title: string;
  image?: ImageData;
}

function EventBanner({ title, image }: EventBannerProps) {
  if (image) {
    return <BannerImage src={image.src} width={image.width} height={image.height} alt={`${title} banner`} />;
  }

  return (
    <TitleCard role="img" aria-label={`${title} banner`}>
      <TitleCardText>{title}</TitleCardText>
    </TitleCard>
  );
}

export default EventBanner;
