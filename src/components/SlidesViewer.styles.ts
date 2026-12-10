import { styled } from '@mui/material/styles';
import { brand } from './theme';

export const Header = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: theme.spacing(2),
}));

const frame = {
  position: 'relative',
  display: 'block',
  width: '100%',
  aspectRatio: '16 / 10',
  borderRadius: 12,
  overflow: 'hidden',
} as const;

export const PdfFrame = styled('object')(({ theme }) => ({
  ...frame,
  border: `1px solid ${theme.palette.divider}`,
}));

export const EmbedFrame = styled('div')(({ theme }) => ({
  ...frame,
  border: `1px solid ${theme.palette.divider}`,
  backgroundColor: brand.tint,
}));

export const SlideThumbnail = styled('img')({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'contain',
});

export const PreviewLabel = styled('span')(({ theme }) => ({
  position: 'absolute',
  right: theme.spacing(2),
  bottom: theme.spacing(2),
  padding: theme.spacing(0.75, 1.5),
  borderRadius: 999,
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[2],
}));
