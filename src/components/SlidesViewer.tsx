import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { toMedia } from '../lib/media';
import LazyEmbed from './LazyEmbed';
import { brand, withTheme } from './theme';

export interface SlidesViewerProps {
  /** Local PDF path (/slides/x.pdf), or a Google Drive, Gamma or web link */
  src: string;
  title: string;
}

const frame = {
  width: '100%',
  aspectRatio: '16 / 10',
  border: 1,
  borderColor: 'divider',
  borderRadius: '12px',
  overflow: 'hidden',
} as const;

function SlidesViewer({ src, title }: SlidesViewerProps) {
  const media = toMedia(src);

  return (
    <Stack component="section" aria-labelledby="slides-heading" spacing={2}>
      <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Typography id="slides-heading" variant="h2" sx={{ fontSize: 22 }}>Slides</Typography>
        {media.kind === 'pdf' ? (
          <Link href={media.src} download sx={{ fontWeight: 600, color: 'text.primary' }}>Download PDF</Link>
        ) : (
          <Link href={media.openUrl} sx={{ fontWeight: 600, color: 'text.primary' }}>Open in {media.host} ↗</Link>
        )}
      </Stack>

      {media.kind === 'pdf' && (
        <Box component="object" data={media.src} type="application/pdf" aria-label={`Slides: ${title}`} sx={{ ...frame, display: 'block' }}>
          <p>Your browser can't show the slides here. <a href={media.src}>Open the PDF</a>.</p>
        </Box>
      )}

      {media.kind === 'embed' && (
        <LazyEmbed
          embedUrl={media.embedUrl}
          title={`Slides: ${title}`}
          label={`Show the slides for ${title}`}
          sx={{ ...frame, bgcolor: brand.tint }}
        >
          <Typography component="span" sx={{ fontWeight: 600 }}>Show the slides here</Typography>
        </LazyEmbed>
      )}
    </Stack>
  );
}

export default withTheme(SlidesViewer);
