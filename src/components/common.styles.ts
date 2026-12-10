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
