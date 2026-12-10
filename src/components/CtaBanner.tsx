import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { linkTarget } from '../lib/media';
import { Root } from './CtaBanner.styles';

interface CtaBannerProps {
  title: string;
  body: string;
  actionLabel: string;
  actionHref: string;
}

export default function CtaBanner({ title, body, actionLabel, actionHref }: CtaBannerProps) {
  return (
    <Root>
      <Stack spacing={1}>
        <Typography variant="h2">{title}</Typography>
        <Typography variant="body1">{body}</Typography>
      </Stack>
      <Button variant="contained" color="secondary" href={actionHref} {...linkTarget(actionHref)}>{actionLabel}</Button>
    </Root>
  );
}
