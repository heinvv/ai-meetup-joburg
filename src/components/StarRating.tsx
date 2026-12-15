import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ratingLabel } from '../lib/discussionOptions';
import { InlineRow } from './common.styles';

interface StarRatingProps {
  id: string;
  label: string;
  value: number | null;
  onChange: (value: number | null) => void;
}

export default function StarRating({ id, label, value, onChange }: StarRatingProps) {
  return (
    <Stack spacing={0.5}>
      <Typography variant="label" component="p" id={id}>{label}</Typography>
      <InlineRow role="group" aria-labelledby={id}>
        <Rating name={id} size="large" value={value} onChange={(_, next) => onChange(next)} getLabelText={ratingLabel} />
        {value !== null && <Typography variant="meta" aria-hidden>{ratingLabel(value)}</Typography>}
      </InlineRow>
    </Stack>
  );
}
