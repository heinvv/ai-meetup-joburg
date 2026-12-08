import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { toMedia } from '../lib/media';
import LazyEmbed from './LazyEmbed';
import { EmbedFrame, Header, PdfFrame } from './SlidesViewer.styles';

export interface SlidesViewerProps {
  src: string;
  title: string;
}

export default function SlidesViewer({ src, title }: SlidesViewerProps) {
  const media = toMedia(src);

  return (
    <Stack component="section" spacing={2} aria-labelledby="slides-heading">
      <Header>
        <Typography id="slides-heading" variant="h3" component="h2">Slides</Typography>
        {media.kind === 'pdf' ? (
          <Link variant="label" color="textPrimary" href={media.src} download>Download PDF</Link>
        ) : (
          <Link variant="label" color="textPrimary" href={media.openUrl}>Open in {media.host} ↗</Link>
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
            <Typography variant="h4" component="span">Show the slides here</Typography>
          </LazyEmbed>
        </EmbedFrame>
      )}
    </Stack>
  );
}
