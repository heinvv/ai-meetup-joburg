import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';

export const List = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.25),
}));

export const ActionButton = styled(Button)(({ theme }) => ({
  justifyContent: 'flex-start',
  borderRadius: 12,
  padding: theme.spacing(1.75, 2.25),
  fontSize: 16,
  '&.MuiButton-outlined': {
    borderColor: theme.palette.divider,
  },
}));
