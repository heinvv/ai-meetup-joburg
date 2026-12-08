import { styled } from '@mui/material/styles';
import { brand } from './theme';

const frame = {
  display: 'block',
  width: '100%',
  aspectRatio: '426 / 226',
  borderRadius: 16,
} as const;

export const BannerImage = styled('img')({
  ...frame,
  height: 'auto',
  objectFit: 'cover',
});

export const TitleCard = styled('div')(({ theme }) => ({
  ...frame,
  display: 'flex',
  alignItems: 'flex-end',
  padding: theme.spacing(2.75),
  backgroundColor: brand.navy,
  backgroundImage: 'radial-gradient(#6d5df5 1.6px, transparent 1.8px)',
  backgroundSize: '14px 14px',
}));

export const TitleCardText = styled('span')(({ theme }) => ({
  backgroundColor: brand.navy,
  padding: theme.spacing(0.25, 0.75),
  fontFamily: theme.typography.h1.fontFamily,
  fontWeight: 800,
  fontSize: 20,
  lineHeight: 1.15,
  color: '#fff',
  textTransform: 'uppercase',
}));
