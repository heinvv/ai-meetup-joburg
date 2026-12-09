import Link from '@mui/material/Link';
import { styled } from '@mui/material/styles';

export const CardLink = styled(Link)(({ theme }) => ({
  display: 'block',
  '&:hover h3': { color: theme.palette.secondary.main },
})) as typeof Link;
