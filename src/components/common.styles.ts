import { styled } from '@mui/material/styles';
import { brand } from './theme';

export const Container = styled('div')(({ theme }) => ({
  maxWidth: 1080,
  margin: '0 auto',
  padding: theme.spacing(0, 3),
}));

export const CardGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: theme.spacing(2.5),
}));

export const SectionHead = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: theme.spacing(2),
  marginBottom: theme.spacing(3),
  '& a': { fontSize: 15, fontWeight: 500 },
}));

export const SectionTitle = styled('h2')(({ theme }) => ({
  ...theme.typography.h2,
  margin: 0,
  fontSize: 26,
}));

export const Label = styled('h2')(({ theme }) => ({
  margin: theme.spacing(0, 0, 1),
  fontFamily: theme.typography.fontFamily,
  fontSize: 14,
  fontWeight: 600,
  color: theme.palette.text.secondary,
}));

export const Prose = styled('div')(({ theme }) => ({
  fontSize: 17,
  lineHeight: 1.7,
  color: brand.textBody,
  '& > *': { margin: theme.spacing(0, 0, 2) },
  '& h2, & h3': { ...theme.typography.h2, fontSize: 22, color: theme.palette.text.primary, marginTop: theme.spacing(3) },
  '& ul': { paddingLeft: 22 },
}));
