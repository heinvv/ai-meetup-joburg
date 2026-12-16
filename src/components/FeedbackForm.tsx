import { useEffect } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { requestJson } from '../lib/apiClient';
import { MAX_IMPROVE_LENGTH, MAX_TOPIC_LENGTH, MIN_PUBLIC_REVIEWS, type FeedbackAnswers } from '../lib/discussionOptions';
import MemberForm, { type MemberFormContext } from './MemberForm';
import StarRating from './StarRating';

interface FeedbackFormProps extends MemberFormContext {
  answers: FeedbackAnswers;
  onChange: (changes: Partial<FeedbackAnswers>) => void;
  onSent: () => void;
  onCancel: () => void;
}

export default function FeedbackForm({ answers, onChange, onSent, onCancel, ...context }: FeedbackFormProps) {
  const { rating, improve, topic } = answers;
  const path = `/api/events/${encodeURIComponent(context.eventId)}/feedback`;
  const signedIn = context.viewerName !== undefined;

  useEffect(() => {
    if (!signedIn || rating) return;
    let cancelled = false;
    requestJson<{ feedback: FeedbackAnswers | null }>(path)
      .then(({ feedback }) => {
        if (feedback && !cancelled) onChange(feedback);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [signedIn, rating, path, onChange]);

  const send = async () => {
    await requestJson(path, 'PUT', { rating, improve, topic });
    onSent();
  };

  const form = (
    <MemberForm {...context} subject="feedback" signInTitle="Sign in to send it" submitLabel="Send rating" ready={rating !== null} onSend={send} onCancel={onCancel}>
      <StarRating id="feedback-rating" label="How was it, from 1 to 5?" value={rating} onChange={(next) => onChange({ rating: next })} />
      <TextField
        label="What should we do differently?"
        helperText="Optional"
        multiline
        minRows={2}
        value={improve}
        onChange={(e) => onChange({ improve: e.target.value })}
        slotProps={{ htmlInput: { maxLength: MAX_IMPROVE_LENGTH } }}
      />
      <TextField
        label="What should we cover next?"
        helperText="Optional"
        size="small"
        value={topic}
        onChange={(e) => onChange({ topic: e.target.value })}
        slotProps={{ htmlInput: { maxLength: MAX_TOPIC_LENGTH } }}
      />
      <Typography variant="meta">
        Only the organisers can see your name and answers. The average star rating shows on this page once {MIN_PUBLIC_REVIEWS} people have rated.
      </Typography>
    </MemberForm>
  );

  return context.signingIn && !signedIn ? form : <Card><CardContent>{form}</CardContent></Card>;
}
