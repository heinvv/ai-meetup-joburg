import type { ImageData } from '../lib/types';
import { BannerImage } from './EventBanner.styles';

export interface EventBannerProps {
  title: string;
  image: ImageData;
}

export default function EventBanner({ title, image }: EventBannerProps) {
  return <BannerImage src={image.src} width={image.width} height={image.height} alt={`${title} banner`} loading="lazy" />;
}
