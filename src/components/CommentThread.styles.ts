import Avatar from '@mui/material/Avatar';
import { styled } from '@mui/material/styles';

export const CommentRoot = styled('article')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'auto minmax(0, 1fr)',
  columnGap: theme.spacing(1.75),
}));

export const Replies = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(2),
  marginTop: theme.spacing(2),
  paddingLeft: theme.spacing(6.75),
  [theme.breakpoints.down('sm')]: { paddingLeft: theme.spacing(3) },
}));

export const CommentAvatar = styled(Avatar, { shouldForwardProp: (prop) => prop !== 'organiser' })<{ organiser: boolean }>(
  ({ theme, organiser }) => ({
    ...theme.typography.h5,
    backgroundColor: organiser ? theme.palette.secondary.main : theme.palette.primary.main,
    color: organiser ? theme.palette.secondary.contrastText : theme.palette.primary.contrastText,
  }),
);

export const CommentText = styled('div')({
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
});
