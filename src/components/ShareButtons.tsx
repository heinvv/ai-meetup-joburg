import { useEffect, useState } from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { ShareInfo } from '../lib/types';
import { ShareButton, ShareRow } from './ShareButtons.styles';

export default function ShareButtons({ url, title, links }: ShareInfo) {
  const [canShareNatively, setCanShareNatively] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCanShareNatively(typeof navigator.share === 'function');
  }, []);

  const copyLink = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
  };

  const shareNatively = () => navigator.share({ title, url }).catch(() => undefined);

  return (
    <Stack spacing={1.25}>
      <Typography variant="label" component="h2">Share this event</Typography>
      <ShareRow>
        {links.map(({ label, href }) => (
          <ShareButton key={label} href={href} target="_blank" rel="noopener noreferrer" variant="outlined" size="small">
            {label}
          </ShareButton>
        ))}
        <ShareButton onClick={copyLink} variant="outlined" size="small" aria-live="polite">
          {copied ? 'Link copied' : 'Copy link'}
        </ShareButton>
        {canShareNatively && (
          <ShareButton onClick={shareNatively} variant="outlined" size="small">
            More…
          </ShareButton>
        )}
      </ShareRow>
    </Stack>
  );
}
