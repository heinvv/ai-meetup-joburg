import { styled } from '@mui/material/styles';

export const Diagram = styled('img')(({ theme }) => ({
  display: 'block',
  width: '100%',
  height: 'auto',
  borderRadius: theme.shape.borderRadius,
  border: `1px solid ${theme.palette.divider}`,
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
