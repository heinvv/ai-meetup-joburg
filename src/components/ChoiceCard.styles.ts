import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import { styled } from '@mui/material/styles';
import { brand } from './theme';

export type ChoiceTone = 'navy' | 'lavender';

export const ChoiceRoot = styled(Card)(({ theme }) => ({
  height: '100%',
  borderColor: theme.palette.primary.main,
}));

export const ChoiceAction = styled(CardActionArea)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'auto minmax(0, 1fr) auto',
  alignItems: 'center',
  gap: theme.spacing(2),
  height: '100%',
  padding: theme.spacing(2),
}));

export const ChoiceTile = styled('span', { shouldForwardProp: (prop) => prop !== 'tone' })<{ tone: ChoiceTone }>(({ theme, tone }) => ({
  display: 'grid',
  placeItems: 'center',
  width: 56,
  height: 56,
  borderRadius: 14,
  backgroundColor: tone === 'navy' ? theme.palette.primary.main : brand.lavender,
  color: tone === 'navy' ? theme.palette.secondary.main : theme.palette.primary.main,
}));

export const ChoiceText = styled('span')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(0.25),
}));

export const ChoiceAudience = styled('span')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(0.75),
}));
