import { styled } from '@mui/material/styles';
import { brand } from '../components/theme';

export const Hero = styled('section')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(6),
  padding: theme.spacing(11, 0, 8),
}));

export const HeroMain = styled('div')(({ theme }) => ({
  flex: '2 1 520px',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
}));

export const HeroTitle = styled('h1')(({ theme }) => ({
  ...theme.typography.h1,
  margin: 0,
  fontSize: 'clamp(36px, 6vw, 60px)',
  lineHeight: 1.04,
  letterSpacing: '-0.02em',
  '& a': { textDecoration: 'none' },
}));

export const HeroText = styled('p')({
  margin: 0,
  fontSize: 19,
  lineHeight: 1.6,
  color: brand.textSoft,
  maxWidth: 560,
});

export const HeroSide = styled('div')(({ theme }) => ({
  flex: '1 1 260px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  alignItems: 'flex-start',
  gap: theme.spacing(2.25),
}));

export const Upcoming = styled('section')(({ theme }) => ({
  paddingBottom: theme.spacing(10),
}));

export const UpcomingList = styled('ul')({
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

export const UpcomingItem = styled('li')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(1.5, 4),
  padding: theme.spacing(2.75, 0),
  borderBottom: `1px solid ${brand.line}`,
}));

export const UpcomingDate = styled('span')({
  flex: '0 0 150px',
  fontSize: 15,
  fontWeight: 600,
});

export const UpcomingTitle = styled('a')(({ theme }) => ({
  flex: '1 1 400px',
  fontFamily: theme.typography.h3.fontFamily,
  fontWeight: 700,
  fontSize: 20,
  lineHeight: 1.3,
  textDecoration: 'none',
}));
