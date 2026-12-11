import Card from '@mui/material/Card';
import { styled } from '@mui/material/styles';

export const WaysToHelp = styled('section')(({ theme }) => ({
  marginTop: theme.spacing(7),
}));

export const OfferCard = styled(Card)({
  height: '100%',
  '& > .MuiCardActionArea-root': { height: '100%', alignItems: 'flex-start' },
});
