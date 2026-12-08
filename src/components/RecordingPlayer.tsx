import Button from '@mui/material/Button';
import { toMedia } from '../lib/media';
import LazyEmbed from './LazyEmbed';
import { withTheme } from './theme';
import { Caption, CenteredScreen, PlayButton, Screen } from './RecordingPlayer.styles';

export interface RecordingPlayerProps {
  url: string;
  title: string;
}

function RecordingPlayer({ url, title }: RecordingPlayerProps) {
  const media = toMedia(url);

  if (media.kind !== 'embed') {
    return (
      <CenteredScreen>
        <Button variant="contained" color="secondary" href={url}>Watch the recording ↗</Button>
      </CenteredScreen>
    );
  }

  return (
    <Screen>
      <LazyEmbed embedUrl={media.embedUrl} title={`Recording: ${title}`} label={`Play recording: ${title}`}>
        <PlayButton aria-hidden>
          <svg width="28" height="28" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
        </PlayButton>
        <Caption>Watch the recording · {media.host}</Caption>
      </LazyEmbed>
    </Screen>
  );
}

export default withTheme(RecordingPlayer);
