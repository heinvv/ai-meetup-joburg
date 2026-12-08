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
  [theme.breakpoints.up('md')]: { gridArea: 'side' },
}));

export const Main = styled('div')(({ theme }) => ({
  minWidth: 0,
  [theme.breakpoints.up('md')]: { gridArea: 'main' },
}));
