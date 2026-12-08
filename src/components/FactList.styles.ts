import { styled } from '@mui/material/styles';

export const List = styled('dl', { shouldForwardProp: (prop) => prop !== 'labelWidth' })<{ labelWidth: number }>(
  ({ theme, labelWidth }) => ({
    margin: 0,
    display: 'grid',
    gridTemplateColumns: `${labelWidth}px 1fr`,
    gap: theme.spacing(1.25, 1.5),
    '& dd': { margin: 0, fontWeight: 500 },
  }),
);
