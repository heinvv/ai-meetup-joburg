import { styled } from '@mui/material/styles';

export const EmailFrame = styled('iframe')(({ theme }) => ({
  width: '100%',
  height: 460,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: 12,
  backgroundColor: '#fff',
}));

export const JobOutput = styled('pre')(({ theme }) => ({
  ...theme.typography.body2,
  margin: 0,
  padding: theme.spacing(2),
  borderRadius: 12,
  backgroundColor: theme.palette.action.hover,
  whiteSpace: 'pre-wrap',
}));
