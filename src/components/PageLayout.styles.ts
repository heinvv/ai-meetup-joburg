import { styled } from '@mui/material/styles';
import { paddedLogoBox } from '../lib/brand';

const headerLogo = paddedLogoBox('horizontal', 40);

export const Header = styled('header')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(2),
  padding: theme.spacing(3.5, 0),
  borderBottom: `1px solid ${theme.palette.divider}`,
  position: 'relative',
}));

export const Logo = styled('a')({
  display: 'block',
  lineHeight: 0,
});

export const LogoImage = styled('img')({
  display: 'block',
  height: headerLogo.height,
  width: headerLogo.width,
  maxWidth: 'none',
  margin: -headerLogo.clearSpace,
});

export const DesktopNav = styled('nav')(({ theme }) => ({
  [theme.breakpoints.down('md')]: { display: 'none' },
}));

export const NavList = styled('ul')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1, 3.5),
  margin: 0,
  padding: 0,
  listStyle: 'none',
}));

export const MobileMenu = styled('details')(({ theme }) => ({
  [theme.breakpoints.up('md')]: { display: 'none' },
}));

export const MenuButton = styled('summary')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: 5,
  width: 44,
  height: 44,
  padding: theme.spacing(0, 1.25),
  borderRadius: 12,
  border: `1px solid ${theme.palette.divider}`,
  cursor: 'pointer',
  listStyle: 'none',
  '&::-webkit-details-marker': { display: 'none' },
  '& > span': {
    display: 'block',
    height: 2,
    borderRadius: 1,
    backgroundColor: theme.palette.text.primary,
    transition: 'transform 150ms ease, opacity 150ms ease',
  },
  'details[open] > & > span:nth-of-type(1)': { transform: 'translateY(7px) rotate(45deg)' },
  'details[open] > & > span:nth-of-type(2)': { opacity: 0 },
  'details[open] > & > span:nth-of-type(3)': { transform: 'translateY(-7px) rotate(-45deg)' },
}));

export const MobileNavList = styled('ul')(({ theme }) => ({
  position: 'absolute',
  top: '100%',
  left: 0,
  right: 0,
  zIndex: theme.zIndex.appBar,
  display: 'flex',
  flexDirection: 'column',
  margin: 0,
  padding: theme.spacing(1, 2),
  listStyle: 'none',
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: 14,
  boxShadow: '0 12px 32px rgba(13, 0, 43, 0.12)',
  '& li + li': { borderTop: `1px solid ${theme.palette.divider}` },
  '& a': { display: 'block', padding: theme.spacing(1.75, 1.5), borderBottom: 'none' },
  '& a[aria-current="page"]': { boxShadow: `inset 3px 0 0 ${theme.palette.secondary.main}` },
}));

export const NavLink = styled('a')(({ theme }) => ({
  ...theme.typography.label,
  color: theme.palette.text.primary,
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
  ...theme.typography.meta,
  '& a': { color: theme.palette.text.secondary },
}));

export const FooterLinks = styled('span')(({ theme }) => ({
  '& > * + *::before': {
    content: '"·"',
    display: 'inline-block',
    margin: '0 0.4em',
    color: theme.palette.text.secondary,
  },
  [theme.breakpoints.down('sm')]: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    '& > *': { padding: theme.spacing(1.5, 0) },
    '& > * + *::before': { display: 'none' },
  },
}));
