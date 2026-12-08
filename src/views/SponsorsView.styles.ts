import { styled } from '@mui/material/styles';
import { brand } from '../components/theme';

export const Card = styled('a')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.75),
  padding: theme.spacing(3.5),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
  textDecoration: 'none',
}));

export const Meta = styled('span')(({ theme }) => ({
  fontSize: 14,
  color: theme.palette.text.secondary,
}));

export const Name = styled('span')(({ theme }) => ({
  fontFamily: theme.typography.h3.fontFamily,
  fontWeight: 700,
  fontSize: 22,
  lineHeight: 1.25,
}));

export const Description = styled('span')({
  fontSize: 15,
  lineHeight: 1.6,
  color: brand.textSoft,
});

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
}));

export const CtaTitle = styled('h2')(({ theme }) => ({
  ...theme.typography.h2,
  margin: 0,
  fontSize: 26,
}));

export const CtaText = styled('p')(({ theme }) => ({
  margin: theme.spacing(1, 0, 0),
  color: brand.lavender,
}));
