import Rating from '@mui/material/Rating';
import { ratingLabel, type PublicRating } from '../lib/discussionOptions';
import { InlineRow } from './common.styles';

export default function AverageRating({ average, reviews }: PublicRating) {
  return (
    <InlineRow>
      <Rating value={average} precision={0.1} size="small" readOnly getLabelText={ratingLabel} />
      <span>{average.toFixed(1)} ({reviews} reviews)</span>
    </InlineRow>
  );
}
