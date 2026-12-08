import Avatar from '@mui/material/Avatar';
import CardActionArea from '@mui/material/CardActionArea';
import { styled } from '@mui/material/styles';
import { brand } from './theme';

export const Root = styled(CardActionArea)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-start',
  gap: theme.spacing(1.75),
  padding: theme.spacing(2),
  backgroundColor: brand.tint,
  borderRadius: 14,
})) as typeof CardActionArea;

export const Initial = styled(Avatar)(({ theme }) => ({
  width: 52,
  height: 52,
  ...theme.typography.h3,
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
}));
