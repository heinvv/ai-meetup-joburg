import Link from '@mui/material/Link';
import ListItem from '@mui/material/ListItem';
import { styled } from '@mui/material/styles';

export const Item = styled(ListItem)(({ theme }) => ({
  flexWrap: 'wrap',
  gap: theme.spacing(1.5, 4),
  padding: theme.spacing(3, 0),
}));

export const When = styled('div')({
  flex: '0 0 170px',
});

export const Body = styled('div')({
  flex: '1 1 400px',
});

export const Title = styled(Link)({
  textDecoration: 'none',
}) as typeof Link;
