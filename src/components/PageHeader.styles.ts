import { styled } from '@mui/material/styles';
import { brand } from './theme';

export const Root = styled('header')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  padding: theme.spacing(9, 0, 5),
}));

export const Title = styled('h1')(({ theme }) => ({
  ...theme.typography.h1,
  margin: 0,
  fontSize: 'clamp(32px, 5vw, 48px)',
  lineHeight: 1.1,
  letterSpacing: '-0.02em',
}));

export const Intro = styled('p')({
  margin: 0,
  fontSize: 18,
  lineHeight: 1.6,
  color: brand.textSoft,
  maxWidth: 640,
});
