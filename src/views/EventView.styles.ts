import { styled } from '@mui/material/styles';

export const Detail = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(6),
  paddingTop: theme.spacing(6),
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)',
    gridTemplateAreas: '"main side"',
  },
}));

export const Side = styled('aside')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
  [theme.breakpoints.up('md')]: { gridArea: 'side' },
}));

export const Title = styled('h1')(({ theme }) => ({
  ...theme.typography.h1,
  margin: 0,
  fontSize: 30,
  lineHeight: 1.15,
}));

export const Sponsors = styled('p')(({ theme }) => ({
  margin: 0,
  fontSize: 14,
  color: theme.palette.text.secondary,
}));

export const Main = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(5),
  minWidth: 0,
  [theme.breakpoints.up('md')]: { gridArea: 'main' },
}));

export const WriteUpTitle = styled('h2')(({ theme }) => ({
  ...theme.typography.h2,
  margin: theme.spacing(0, 0, 2),
  fontSize: 22,
}));
