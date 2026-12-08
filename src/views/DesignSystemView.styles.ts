import { styled } from '@mui/material/styles';

export const SwatchColour = styled('div', { shouldForwardProp: (prop) => prop !== 'colour' })<{ colour: string }>(
  ({ theme, colour }) => ({
    height: 72,
    borderRadius: 12,
    backgroundColor: colour,
    border: `1px solid ${theme.palette.divider}`,
  }),
);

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

export const LogoTile = styled('div', { shouldForwardProp: (prop) => prop !== 'tone' })<{ tone: 'light' | 'dark' }>(
  ({ theme, tone }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 200,
    padding: theme.spacing(4),
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: tone === 'dark' ? theme.palette.primary.main : theme.palette.background.paper,
    '& img': { display: 'block', maxWidth: '100%', maxHeight: '100%' },
  }),
);
