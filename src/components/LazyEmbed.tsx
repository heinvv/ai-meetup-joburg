import { useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import type { SxProps, Theme } from '@mui/material/styles';

interface LazyEmbedProps {
  /** URL to load in the iframe once the visitor asks for it */
  embedUrl: string;
  /** Accessible title for the iframe */
  title: string;
  /** Accessible label for the placeholder button */
  label: string;
  /** What to show before loading (play button, "Show slides", …) */
  children: ReactNode;
  sx?: SxProps<Theme>;
}

/**
 * Shows a placeholder until clicked, then swaps in the iframe, so third-party
 * players (YouTube, Google Drive, Gamma) load nothing until a visitor asks.
 */
export default function LazyEmbed({ embedUrl, title, label, children, sx }: LazyEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Box sx={[{ position: 'relative', overflow: 'hidden' }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {loaded ? (
        <Box
          component="iframe"
          src={embedUrl}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
        />
      ) : (
        <ButtonBase
          aria-label={label}
          onClick={() => setLoaded(true)}
          sx={{ position: 'absolute', inset: 0, width: '100%', color: 'inherit' }}
        >
          {children}
        </ButtonBase>
      )}
    </Box>
  );
}
