import { styled } from '@mui/material/styles';
import { brand } from '../components/theme';

export const Empty = styled('p')({
  fontSize: 18,
  color: brand.textSoft,
});

export const List = styled('ul')({
  margin: 0,
  padding: 0,
  listStyle: 'none',
  borderTop: `1px solid ${brand.line}`,
});

export const Item = styled('li')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(2, 4),
  padding: theme.spacing(3.5, 0),
  borderBottom: `1px solid ${brand.line}`,
}));

export const When = styled('div')(({ theme }) => ({
  flex: '0 0 170px',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.5),
  fontSize: 15,
  '& span': { color: theme.palette.text.secondary },
}));

export const Body = styled('div')(({ theme }) => ({
  flex: '1 1 400px',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.75),
}));

export const Title = styled('a')(({ theme }) => ({
  fontFamily: theme.typography.h3.fontFamily,
  fontWeight: 700,
  fontSize: 22,
  lineHeight: 1.3,
  textDecoration: 'none',
}));

export const Summary = styled('p')({
  margin: 0,
  color: brand.textSoft,
  lineHeight: 1.6,
});
