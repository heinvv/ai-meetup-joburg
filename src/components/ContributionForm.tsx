import { useEffect, useState, type SubmitEvent } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { MAX_NAME_LENGTH } from '../lib/accountOptions';
import { failureMessage, requestJson } from '../lib/apiClient';
import { authClient, authErrorMessage } from '../lib/authClient';
import { MAX_COMMENT_LENGTH, MAX_IMPROVE_LENGTH, MAX_TOPIC_LENGTH, MIN_PUBLIC_REVIEWS, USEFUL_OPTIONS, type FeedbackAnswers } from '../lib/discussionOptions';
import ChoiceChips from './ChoiceChips';
import SignInForm from './SignInForm';
import StarRating from './StarRating';
import { ButtonRow, InlineRow } from './common.styles';
import type { ContributionDraft, ContributionKind } from './useContributionDraft';

const KINDS = [
  { id: 'comment', label: 'Comment' },
  { id: 'feedback', label: 'Leave session feedback' },
] as const;

interface ContributionFormProps {
  eventId: string;
  turnstileSiteKey: string;
  viewerName?: string;
  draft: ContributionDraft;
  onChange: (changes: Partial<ContributionDraft>) => void;
  onClear: () => void;
  onCommentPosted: () => void;
  onFeedbackSent: () => void;
}

export default function ContributionForm({ eventId, turnstileSiteKey, viewerName, draft, onChange, onClear, onCommentPosted, onFeedbackSent }: ContributionFormProps) {
  const { kind, comment, replyTo, rating, useful, improve, topic } = draft;
  const signedIn = viewerName !== undefined;
  const [newName, setNewName] = useState('');
  const [signingIn, setSigningIn] = useState(() => Boolean(kind) && new URLSearchParams(window.location.search).has('error'));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState<ContributionKind>();
  const eventPath = `/api/events/${encodeURIComponent(eventId)}`;

  useEffect(() => {
    if (!signedIn || kind !== 'feedback' || rating) return;
    let cancelled = false;
    requestJson<{ feedback: FeedbackAnswers | null }>(`${eventPath}/feedback`)
      .then(({ feedback }) => {
        if (feedback && !cancelled) onChange(feedback);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [signedIn, kind, rating, eventPath, onChange]);

  const choose = (next: ContributionKind) => {
    setSent(undefined);
    setError('');
    onChange({ kind: next, replyTo: undefined });
  };

  const chooseRating = (next: number | null) => {
    setError('');
    onChange({ rating: next });
  };

  const send = async (name: string) => {
    setSubmitting(true);
    setError('');
    try {
      if (!name) {
        const { error: failure } = await authClient.updateUser({ name: newName.trim() });
        if (failure) {
          setError(authErrorMessage(failure));
          return;
        }
      }
      if (kind === 'feedback') {
        await requestJson(`${eventPath}/feedback`, 'PUT', { rating, useful, improve, topic });
        onFeedbackSent();
      } else {
        await requestJson(`${eventPath}/comments`, 'POST', { body: comment, replyTo: replyTo?.id });
        onCommentPosted();
      }
      setSent(kind);
      onClear();
    } catch (caught) {
      setError(failureMessage(caught));
    } finally {
      setSubmitting(false);
    }
  };

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (kind === 'feedback' && !rating) {
      setError('Please give the session 1 to 5 stars.');
      return;
    }
    if (!signedIn) {
      setError('');
      setSigningIn(true);
      return;
    }
    void send(viewerName);
  };

  const continueAfterSignIn = (name: string) => {
    setSigningIn(false);
    if (name) void send(name);
  };

  if (signingIn && !signedIn) {
    return (
      <Stack spacing={1}>
        <SignInForm
          turnstileSiteKey={turnstileSiteKey}
          title={kind === 'feedback' ? 'Sign in to send it' : 'Sign in to post it'}
          description={`New here? This creates your account. Your ${kind === 'feedback' ? 'feedback' : 'comment'} is saved.`}
          returnPath={`/events/${eventId}/#comments`}
          onSignedIn={continueAfterSignIn}
        />
        <div>
          <Button onClick={() => setSigningIn(false)}>Back to my {kind === 'feedback' ? 'feedback' : 'comment'}</Button>
        </div>
      </Stack>
    );
  }

  return (
    <Card>
      <CardContent>
        <Stack component="form" spacing={2.5} onSubmit={submit}>
          {sent === 'comment' && !kind && <Alert severity="success">Your comment is posted.</Alert>}
          {sent === 'feedback' && !kind && (
            <Alert severity="success">Thanks for your feedback. Your stars count towards the average, and only the organisers can see the rest. To change it, choose “Leave session feedback” again.</Alert>
          )}

          <ChoiceChips id="contribution-kind" label="What would you like to do?" options={KINDS} value={kind} onChange={choose} />

          {kind === 'comment' && (
            <>
              {replyTo && (
                <ButtonRow>
                  <Typography variant="body2">Replying to {replyTo.author}</Typography>
                  <Button size="small" onClick={() => onChange({ replyTo: undefined })}>Cancel reply</Button>
                </ButtonRow>
              )}
              <TextField
                key={replyTo?.id ?? 'comment'}
                label="Comment"
                required
                multiline
                minRows={4}
                autoFocus
                value={comment}
                onChange={(e) => onChange({ comment: e.target.value })}
                helperText="Everyone can see your comment and your name."
                slotProps={{ htmlInput: { maxLength: MAX_COMMENT_LENGTH } }}
              />
            </>
          )}

          {kind === 'feedback' && (
            <>
              <StarRating id="feedback-rating" label="How would you rate this session?" value={rating} onChange={chooseRating} />
              <ChoiceChips
                id="feedback-useful"
                label="Was it useful for your work? (optional)"
                options={USEFUL_OPTIONS}
                value={useful ?? undefined}
                onChange={(next) => onChange({ useful: next })}
              />
              <TextField
                label="What should we do differently?"
                helperText="Optional"
                multiline
                minRows={3}
                value={improve}
                onChange={(e) => onChange({ improve: e.target.value })}
                slotProps={{ htmlInput: { maxLength: MAX_IMPROVE_LENGTH } }}
              />
              <TextField
                label="What should we cover next?"
                size="small"
                value={topic}
                onChange={(e) => onChange({ topic: e.target.value })}
                helperText="Optional"
                slotProps={{ htmlInput: { maxLength: MAX_TOPIC_LENGTH } }}
              />
            </>
          )}

          {kind === 'feedback' && (
            <Typography variant="meta">
              Only the organisers can see your name and answers. The average star rating shows on this page once {MIN_PUBLIC_REVIEWS} people have rated.
            </Typography>
          )}

          {kind && viewerName === '' && (
            <TextField
              label="Your name"
              required
              size="small"
              autoComplete="name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              slotProps={{ htmlInput: { maxLength: MAX_NAME_LENGTH } }}
            />
          )}

          {error && <Alert severity="error">{error}</Alert>}

          {kind && (
            <InlineRow>
              <Button
                type="submit"
                variant="contained"
                color="secondary"
                disabled={submitting || (kind === 'comment' && !comment.trim()) || (viewerName === '' && !newName.trim())}
              >
                {submitting ? 'Sending…' : kind === 'feedback' ? 'Send feedback' : 'Post comment'}
              </Button>
              <Typography variant="meta">{signedIn ? viewerName && `Signed in as ${viewerName}` : 'You sign in on the next step.'}</Typography>
            </InlineRow>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
