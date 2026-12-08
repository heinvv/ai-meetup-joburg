import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { toMedia } from '../lib/media';
import LazyEmbed from './LazyEmbed';
import { brand, withTheme } from './theme';

export interface RecordingPlayerProps {
  /** YouTube or Google Drive link */
  url: string;
  title: string;
}

const frame = {
  aspectRatio: '16 / 9',
  borderRadius: '18px',
  bgcolor: brand.navy,
  backgroundImage: `radial-gradient(${brand.dots} 1.6px, transparent 1.8px)`,
  backgroundSize: '14px 14px',
  color: '#fff',
} as const;

function RecordingPlayer({ url, title }: RecordingPlayerProps) {
  const media = toMedia(url);

  if (media.kind !== 'embed') {
    return (
      <Box sx={{ ...frame, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Button variant="contained" color="secondary" href={url}>Watch the recording ↗</Button>
      </Box>
    );
  }

  return (
    <LazyEmbed embedUrl={media.embedUrl} title={`Recording: ${title}`} label={`Play recording: ${title}`} sx={frame}>
      <Box
        component="span"
        aria-hidden
        sx={{
          width: 80, height: 80, borderRadius: '50%', bgcolor: 'secondary.main', color: 'secondary.contrastText',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
      </Box>
      <Typography component="span" variant="body2" sx={{ position: 'absolute', left: 20, bottom: 16 }}>
        Watch the recording · {media.host}
      </Typography>
    </LazyEmbed>
  );
}

export default withTheme(RecordingPlayer);
