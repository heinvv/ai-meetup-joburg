import type { ImageData } from '../lib/types';
import { BannerImage } from './EventBanner.styles';

export interface EventBannerProps {
  title: string;
  image: ImageData;
  sizes?: string;
  priority?: boolean;
}

export default function EventBanner({ title, image, sizes, priority = false }: EventBannerProps) {
  return (
    <BannerImage
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={`${title} banner`}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
