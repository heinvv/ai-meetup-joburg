import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import { styled } from '@mui/material/styles';

export const Root = styled(Card)({
  height: '100%',
});

export const ActionArea = styled(CardActionArea)({
  height: '100%',
  display: 'flex',
  alignItems: 'flex-start',
}) as typeof CardActionArea;
