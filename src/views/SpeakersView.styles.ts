import { styled } from '@mui/material/styles';
import { brand } from '../components/theme';

export const Card = styled('article')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.75),
  padding: theme.spacing(3.5),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
}));

export const Name = styled('h2')(({ theme }) => ({
  ...theme.typography.h3,
  margin: 0,
  fontSize: 22,
  lineHeight: 1.25,
}));

export const Role = styled('span')(({ theme }) => ({
  fontSize: 14,
  color: theme.palette.text.secondary,
}));

export const Bio = styled('p')({
  margin: 0,
  fontSize: 15,
  lineHeight: 1.6,
  color: brand.textSoft,
});

export const Talks = styled('ul')({
  margin: 0,
  paddingLeft: 18,
  fontSize: 15,
  lineHeight: 1.6,
});

export const TalkMonth = styled('span')(({ theme }) => ({
  fontSize: 14,
  color: theme.palette.text.secondary,
}));

export const Links = styled('div')(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(2),
  fontSize: 14,
  fontWeight: 600,
}));
