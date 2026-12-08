import { styled } from '@mui/material/styles';

export const Hero = styled('section')(({ theme }) => ({
  padding: theme.spacing(11, 0, 8),
}));

export const HeroSide = styled('div')(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  alignItems: 'flex-start',
  gap: theme.spacing(2.25),
}));

export const Upcoming = styled('section')(({ theme }) => ({
  paddingBottom: theme.spacing(10),
}));
