import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { linkTarget, toMedia } from '../lib/media';
import type { ImageData } from '../lib/types';
import LazyEmbed from './LazyEmbed';
import { EmbedFrame, Header, PdfFrame, PreviewLabel, SlideThumbnail } from './SlidesViewer.styles';

export interface SlidesViewerProps {
  src: string;
  title: string;
  thumbnail?: ImageData;
  framable?: boolean;
}

export default function SlidesViewer({ src, title, thumbnail, framable = false }: SlidesViewerProps) {
  const media = toMedia(src, framable);

  return (
    <Stack component="section" spacing={2} aria-labelledby="slides-heading">
      <Header>
        <Typography id="slides-heading" variant="h3" component="h2">Slides</Typography>
        {media.kind === 'pdf' ? (
          <Link variant="label" color="textPrimary" href={media.src} download>Download PDF</Link>
        ) : (
          <Link variant="label" color="textPrimary" href={media.openUrl} {...linkTarget(media.openUrl)}>Open in {media.host} ↗</Link>
        )}
      </Header>

      {media.kind === 'pdf' && (
        <PdfFrame data={media.src} type="application/pdf" aria-label={`Slides: ${title}`}>
          <Typography>Your browser can't show the slides here. <Link href={media.src}>Open the PDF</Link>.</Typography>
        </PdfFrame>
      )}

      {media.kind === 'embed' && (
        <EmbedFrame>
          <LazyEmbed embedUrl={media.embedUrl} title={`Slides: ${title}`} label={`Show the slides for ${title}`}>
            {thumbnail ? (
              <>
                <SlideThumbnail src={thumbnail.src} width={thumbnail.width} height={thumbnail.height} alt="" loading="lazy" decoding="async" />
                <PreviewLabel>
                  <Typography variant="label" component="span">Browse the slides</Typography>
                </PreviewLabel>
              </>
            ) : (
              <Typography variant="h4" component="span">Show the slides here</Typography>
            )}
          </LazyEmbed>
        </EmbedFrame>
      )}
    </Stack>
  );
}
