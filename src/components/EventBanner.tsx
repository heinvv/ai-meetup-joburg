import Box from '@mui/material/Box';
import { brand, withTheme } from './theme';

export interface EventBannerProps {
  title: string;
  /** Optimised image from Astro's getImage(); omit for the navy title card */
  image?: { src: string; width: number; height: number };
}

const frame = { width: '100%', aspectRatio: '426 / 226', borderRadius: 2, display: 'block' } as const;

function EventBanner({ title, image }: EventBannerProps) {
  if (image) {
    return (
      <Box
        component="img"
        src={image.src}
        width={image.width}
        height={image.height}
        alt={`${title} banner`}
        sx={{ ...frame, height: 'auto', objectFit: 'cover' }}
      />
    );
  }

  return (
    <Box
      role="img"
      aria-label={`${title} banner`}
      sx={{
        ...frame,
        display: 'flex',
        alignItems: 'flex-end',
        p: 2.75,
        bgcolor: brand.navy,
        backgroundImage: 'radial-gradient(#6d5df5 1.6px, transparent 1.8px)',
        backgroundSize: '14px 14px',
      }}
    >
      <Box
        component="span"
        sx={{
          bgcolor: brand.navy,
          px: 0.75,
          py: 0.25,
          fontFamily: 'Montserrat, system-ui, sans-serif',
          fontWeight: 800,
          fontSize: 20,
          lineHeight: 1.15,
          color: '#fff',
          textTransform: 'uppercase',
        }}
      >
        {title}
      </Box>
    </Box>
  );
}

export default withTheme(EventBanner);
