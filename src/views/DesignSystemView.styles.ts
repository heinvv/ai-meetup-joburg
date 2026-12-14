import { styled } from '@mui/material/styles';

export const Specimen = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '160px minmax(0, 1fr)',
  alignItems: 'baseline',
  gap: theme.spacing(1, 3),
  padding: theme.spacing(2.5, 0),
  borderBottom: `1px solid ${theme.palette.divider}`,
  [theme.breakpoints.down('sm')]: { gridTemplateColumns: '1fr' },
}));

export const Demo = styled('div')(({ theme }) => ({
  padding: theme.spacing(3),
  border: `1px dashed ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
}));
