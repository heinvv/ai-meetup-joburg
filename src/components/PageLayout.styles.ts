import { styled } from '@mui/material/styles';

export const Header = styled('header')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(2),
  padding: theme.spacing(3.5, 0),
  borderBottom: `1px solid ${theme.palette.divider}`,
}));

export const Logo = styled('a')(({ theme }) => ({
  fontFamily: theme.typography.h1.fontFamily,
  fontWeight: 800,
  fontSize: 17,
  textTransform: 'uppercase',
  letterSpacing: '0.02em',
  textDecoration: 'none',
}));

export const NavList = styled('ul')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1, 3.5),
  margin: 0,
  padding: 0,
  listStyle: 'none',
  fontSize: 15,
}));

export const NavLink = styled('a')(({ theme }) => ({
  textDecoration: 'none',
  padding: theme.spacing(0.5, 0),
  borderBottom: '2px solid transparent',
  '&[aria-current="page"]': { borderBottomColor: theme.palette.secondary.main },
}));

export const Footer = styled('footer')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  gap: theme.spacing(2),
  marginTop: theme.spacing(10),
  padding: theme.spacing(3, 0, 6),
  borderTop: `1px solid ${theme.palette.divider}`,
  fontSize: 14,
  color: theme.palette.text.secondary,
  '& a': { color: theme.palette.text.secondary },
}));

export const FooterLinks = styled('span')(({ theme }) => ({
  '& > * + *::before': {
    content: '"·"',
    display: 'inline-block',
    margin: '0 0.4em',
    color: theme.palette.text.secondary,
  },
}));
