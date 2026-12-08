import Link from '@mui/material/Link';
import { styled } from '@mui/material/styles';
import { brand } from './theme';

export const Section = styled('section')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
}));

export const Header = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: theme.spacing(2),
}));

export const Heading = styled('h2')(({ theme }) => ({
  margin: 0,
  ...theme.typography.h2,
  fontSize: 22,
}));

export const HeaderLink = styled(Link)(({ theme }) => ({
  fontWeight: 600,
  color: theme.palette.text.primary,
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

export const PlaceholderText = styled('span')(({ theme }) => ({
  ...theme.typography.body1,
  fontWeight: 600,
}));
