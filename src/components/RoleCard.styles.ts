import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { styled } from '@mui/material/styles';

export const Root = styled(Card)({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
}) as typeof Card;

export const Content = styled(CardContent)(({ theme }) => ({
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: theme.spacing(1.75),
}));

export const Action = styled('div')({
  marginTop: 'auto',
});
