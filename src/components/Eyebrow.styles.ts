import { styled } from '@mui/material/styles';

export const Root = styled('span')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  fontSize: 14,
  fontWeight: 600,
  color: theme.palette.text.secondary,
  '&::before': {
    content: '""',
    display: 'block',
    width: 56,
    height: 6,
    backgroundColor: theme.palette.secondary.main,
  },
}));
