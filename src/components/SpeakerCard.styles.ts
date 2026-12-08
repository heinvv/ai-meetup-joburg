import Avatar from '@mui/material/Avatar';
import CardActionArea from '@mui/material/CardActionArea';
import Typography from '@mui/material/Typography';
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
  backgroundColor: theme.palette.primary.main,
  fontFamily: theme.typography.h1.fontFamily,
  fontWeight: 800,
}));

export const Name = styled(Typography)({
  fontWeight: 600,
  fontSize: 15,
});

export const Role = styled(Typography)(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.text.secondary,
}));
