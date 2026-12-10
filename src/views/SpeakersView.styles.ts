import Avatar from '@mui/material/Avatar';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

export const SpeakerCard = styled(Card)({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
}) as typeof Card;

export const SpeakerContent = styled(CardContent)(({ theme }) => ({
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.75),
}));

export const SpeakerLinks = styled(Stack)({
  marginTop: 'auto',
}) as typeof Stack;

export const SpeakerAvatar = styled(Avatar)(({ theme }) => ({
  width: 80,
  height: 80,
  backgroundColor: theme.palette.secondary.main,
}));
