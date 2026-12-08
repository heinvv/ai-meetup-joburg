import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

export const Root = styled(Card)({
  height: '100%',
});

export const ActionArea = styled(CardActionArea)({
  height: '100%',
  display: 'flex',
  alignItems: 'flex-start',
}) as typeof CardActionArea;

export const Content = styled(CardContent)(({ theme }) => ({
  padding: theme.spacing(3.5),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.75),
}));

export const Meta = styled(Typography)(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.text.secondary,
}));

export const Title = styled('h3')(({ theme }) => ({
  margin: 0,
  ...theme.typography.h3,
  fontSize: 22,
  lineHeight: 1.25,
}));

export const Summary = styled(Typography)(({ theme }) => ({
  ...theme.typography.body2,
  fontSize: 15,
  lineHeight: 1.6,
  color: theme.palette.text.secondary,
}));
