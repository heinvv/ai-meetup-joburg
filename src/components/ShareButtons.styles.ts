import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';

export const ShareButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(0.75, 1.75),
  borderColor: theme.palette.divider,
})) as typeof Button;

export const ShareRow = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
}));
