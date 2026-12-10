import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import { brand } from '../components/theme';

export const Cta = styled('section')(({ theme }) => ({
  marginTop: theme.spacing(7),
  padding: theme.spacing(5),
  borderRadius: 22,
  backgroundColor: brand.navy,
  color: '#fff',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(3),
  '&& h2': { color: '#fff' },
  '&& p': { color: brand.lavender },
}));

export const WaysToHelp = styled('section')(({ theme }) => ({
  marginTop: theme.spacing(7),
}));

export const OfferCard = styled(Card)({
  height: '100%',
  '& > .MuiCardActionArea-root': { height: '100%', alignItems: 'flex-start' },
});
