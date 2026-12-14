import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';

export const SectionHead = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: theme.spacing(2),
  marginBottom: theme.spacing(3),
}));

export const Prose = styled('div')(({ theme }) => ({
  ...theme.typography.body1,
  '& > *': { margin: theme.spacing(0, 0, 2) },
  '& h2, & h3': { ...theme.typography.h3, marginTop: theme.spacing(3) },
  '& ul': { paddingLeft: 22 },
}));

export const ButtonRow = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
}));

export const TurnstileSlot = styled('div')({
  minHeight: 65,
});

export const ActionButton = styled(Button)(({ theme }) => ({
  justifyContent: 'flex-start',
  borderRadius: 12,
  padding: theme.spacing(1.75, 2.25),
  fontSize: 16,
  '&.MuiButton-outlined': { borderColor: theme.palette.divider },
})) as typeof Button;

export const SwatchColour = styled('div', { shouldForwardProp: (prop) => prop !== 'colour' })<{ colour: string }>(
  ({ theme, colour }) => ({
    height: 72,
    borderRadius: 12,
    backgroundColor: colour,
    border: `1px solid ${theme.palette.divider}`,
  }),
);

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
