import { styled } from '@mui/material/styles';

export const Detail = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(6),
  paddingTop: theme.spacing(6),
  gridTemplateAreas: '"side" "main" "extras"',
  [theme.breakpoints.up('md')]: {
    rowGap: theme.spacing(3),
    gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)',
    gridTemplateRows: 'auto 1fr',
    gridTemplateAreas: '"main side" "main extras"',
  },
}));

export const Side = styled('aside')({
  gridArea: 'side',
});

export const SideExtras = styled('div')({
  gridArea: 'extras',
});

export const Main = styled('div')({
  minWidth: 0,
  gridArea: 'main',
});
