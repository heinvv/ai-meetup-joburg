import { useCallback, useEffect, useRef, useState } from 'react';
import Alert from '@mui/material/Alert';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { failureMessage, requestJson } from '../lib/apiClient';
import { authClient } from '../lib/authClient';
import type { CommentThreadData } from '../lib/discussionOptions';
import ChoiceCard from './ChoiceCard';
import CommentForm from './CommentForm';
import CommentThread from './CommentThread';
import FeedbackForm from './FeedbackForm';
import { CommentIcon, StarIcon } from './icons';
import { emptyFeedback, useContributionDraft, type ContributionKind } from './useContributionDraft';

export interface DiscussionProps {
  eventId: string;
  turnstileSiteKey: string;
  onFeedbackSent: () => void;
}

export default function Discussion({ eventId, turnstileSiteKey, onFeedbackSent }: DiscussionProps) {
  const [threads, setThreads] = useState<CommentThreadData[]>();
  const [error, setError] = useState('');
  const [sent, setSent] = useState<ContributionKind>();
  const [focusRequests, setFocusRequests] = useState(0);
  const { data: session } = authClient.useSession();
  const { draft, updateDraft, updateFeedback } = useContributionDraft(eventId);
  const commentField = useRef<HTMLTextAreaElement>(null);
  const viewerId = session?.user.id;
  const commentsPath = `/api/events/${encodeURIComponent(eventId)}/comments`;
  const commentCount = threads?.reduce((total, { deleted, replies }) => total + (deleted ? 0 : 1) + replies.length, 0) ?? 0;
  const commentFormOpen = commentCount > 0 || draft.open === 'comment';

  const load = useCallback(async () => {
    try {
      const result = await requestJson<{ threads: CommentThreadData[] }>(commentsPath);
      setThreads(result.threads);
      setError('');
    } catch (caught) {
      setError(failureMessage(caught));
    }
  }, [commentsPath]);

  useEffect(() => {
    void load();
  }, [load, viewerId]);

  useEffect(() => {
    if (focusRequests > 0) commentField.current?.focus();
  }, [focusRequests]);

  const toggleFeedback = () => {
    setSent(undefined);
    updateDraft({ open: draft.open === 'feedback' ? undefined : 'feedback', signingIn: undefined });
  };

  const openComment = (replyTo?: { id: number; author: string }) => {
    setSent(undefined);
    updateDraft({ open: 'comment', signingIn: undefined, replyTo });
    setFocusRequests((count) => count + 1);
  };

  const postComment = async () => {
    await requestJson(commentsPath, 'POST', { body: draft.comment, replyTo: draft.replyTo?.id });
    updateDraft({ open: undefined, comment: '', replyTo: undefined });
    setSent('comment');
    await load();
  };

  const finishFeedback = () => {
    updateDraft({ open: undefined, feedback: emptyFeedback });
    setSent('feedback');
    onFeedbackSent();
  };

  const formContext = (kind: ContributionKind) => ({
    eventId,
    turnstileSiteKey,
    viewerName: session?.user.name,
    signingIn: draft.signingIn === kind,
    onSigningIn: (signingIn: boolean) => updateDraft({ signingIn: signingIn ? kind : undefined }),
  });

  return (
    <Stack spacing={4}>
      <Grid container spacing={1.5}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <ChoiceCard
            title="Rate the session"
            audience="Only for organisers"
            isPrivate
            tone="navy"
            icon={<StarIcon fontSize="large" />}
            expanded={draft.open === 'feedback'}
            onClick={toggleFeedback}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <ChoiceCard title="Leave a comment" audience="Public" tone="lavender" icon={<CommentIcon fontSize="large" />} onClick={() => openComment()} />
        </Grid>
      </Grid>

      {sent === 'feedback' && (
        <Alert severity="success">Thanks for your rating. It counts towards the average, and only the organisers can see your answers. To change it, choose “Rate the session” again.</Alert>
      )}

      {draft.open === 'feedback' && (
        <FeedbackForm {...formContext('feedback')} answers={draft.feedback} onChange={updateFeedback} onSent={finishFeedback} onCancel={toggleFeedback} />
      )}

      {error && <Alert severity="error">{error}</Alert>}
      {!threads && !error && <Typography variant="body2" role="status">Loading comments…</Typography>}

      {(commentFormOpen || sent === 'comment') && (
        <Stack spacing={3}>
          {commentCount > 0 && <Typography variant="h4" component="h3">{commentCount === 1 ? '1 comment' : `${commentCount} comments`}</Typography>}
          {sent === 'comment' && <Alert severity="success">Your comment is posted.</Alert>}
          {commentFormOpen && (
            <CommentForm
              {...formContext('comment')}
              value={draft.comment}
              replyTo={draft.replyTo}
              inputRef={commentField}
              onChange={(comment) => updateDraft({ comment })}
              onCancelReply={() => updateDraft({ replyTo: undefined })}
              onSend={postComment}
            />
          )}
          {threads?.map((thread) => <CommentThread key={thread.id} thread={thread} onReply={openComment} onChanged={load} />)}
        </Stack>
      )}
    </Stack>
  );
}
