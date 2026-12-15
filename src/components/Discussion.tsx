import { useCallback, useEffect, useRef, useState } from 'react';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { failureMessage, requestJson } from '../lib/apiClient';
import { authClient } from '../lib/authClient';
import type { CommentThreadData } from '../lib/discussionOptions';
import CommentThread from './CommentThread';
import ContributionForm from './ContributionForm';
import { useContributionDraft } from './useContributionDraft';

export interface DiscussionProps {
  eventId: string;
  turnstileSiteKey: string;
  onFeedbackSent: () => void;
}

export default function Discussion({ eventId, turnstileSiteKey, onFeedbackSent }: DiscussionProps) {
  const [threads, setThreads] = useState<CommentThreadData[]>();
  const [error, setError] = useState('');
  const { data: session } = authClient.useSession();
  const { draft, updateDraft, clearDraft } = useContributionDraft(eventId);
  const form = useRef<HTMLDivElement>(null);
  const viewerId = session?.user.id;

  const load = useCallback(async () => {
    try {
      const result = await requestJson<{ threads: CommentThreadData[] }>(`/api/events/${encodeURIComponent(eventId)}/comments`);
      setThreads(result.threads);
      setError('');
    } catch (caught) {
      setError(failureMessage(caught));
    }
  }, [eventId]);

  useEffect(() => {
    void load();
  }, [load, viewerId]);

  const reply = (replyTo: { id: number; author: string }) => {
    updateDraft({ kind: 'comment', replyTo });
    form.current?.scrollIntoView({ block: 'center' });
  };

  return (
    <Stack spacing={4}>
      {error && <Alert severity="error">{error}</Alert>}
      {!threads && !error && <Typography variant="body2" role="status">Loading comments…</Typography>}
      {threads?.length === 0 && <Typography variant="body2">No comments yet.</Typography>}
      {threads?.map((thread) => <CommentThread key={thread.id} thread={thread} onReply={reply} onChanged={load} />)}
      <div ref={form}>
        <ContributionForm
          eventId={eventId}
          turnstileSiteKey={turnstileSiteKey}
          viewerName={session?.user.name}
          draft={draft}
          onChange={updateDraft}
          onClear={clearDraft}
          onCommentPosted={load}
          onFeedbackSent={onFeedbackSent}
        />
      </div>
    </Stack>
  );
}
