import { styled } from '@mui/material/styles';
import { Prose } from '../components/common.styles';

export const Columns = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(7),
}));

export const Text = styled(Prose)({
  flex: '2 1 520px',
});

export const Facts = styled('aside')(({ theme }) => ({
  flex: '1 1 260px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: theme.spacing(3),
}));
