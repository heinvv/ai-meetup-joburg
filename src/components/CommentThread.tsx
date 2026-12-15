import { useState, type SubmitEvent } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { failureMessage, requestJson } from '../lib/apiClient';
import { MAX_COMMENT_LENGTH, type CommentData, type CommentThreadData } from '../lib/discussionOptions';
import { CommentAvatar, CommentRoot, CommentText, Replies } from './CommentThread.styles';
import { ButtonRow, InlineRow } from './common.styles';

interface CommentActions {
  onReply: (comment: { id: number; author: string }) => void;
  onChanged: () => void;
}

function Comment({ comment, onReply, onChanged }: CommentActions & { comment: CommentData }) {
  const [mode, setMode] = useState<'read' | 'edit' | 'delete'>('read');
  const [body, setBody] = useState(comment.body);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const run = async (method: 'PATCH' | 'DELETE', payload?: unknown) => {
    setBusy(true);
    setError('');
    try {
      await requestJson(`/api/comments/${comment.id}`, method, payload);
      setMode('read');
      onChanged();
    } catch (caught) {
      setError(failureMessage(caught));
    } finally {
      setBusy(false);
    }
  };

  const save = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    void run('PATCH', { body });
  };

  const startEditing = () => {
    setBody(comment.body);
    setMode('edit');
  };

  if (comment.deleted) return <Typography variant="body2">This comment was deleted.</Typography>;

  return (
    <CommentRoot>
      <CommentAvatar organiser={comment.organiser} aria-hidden>{comment.author.charAt(0).toUpperCase()}</CommentAvatar>
      <Stack spacing={0.5}>
        <InlineRow>
          <Typography variant="h5" component="h3">{comment.author}</Typography>
          {comment.organiser && <Chip label="Organiser" size="small" variant="outlined" />}
          <Typography variant="meta">{comment.date}{comment.edited && ' · edited'}</Typography>
        </InlineRow>

        {mode === 'edit' ? (
          <Stack component="form" spacing={1} onSubmit={save}>
            <TextField
              label="Edit comment"
              required
              multiline
              minRows={3}
              autoFocus
              margin="dense"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              slotProps={{ htmlInput: { maxLength: MAX_COMMENT_LENGTH } }}
            />
            <ButtonRow>
              <Button type="submit" size="small" variant="contained" color="secondary" disabled={busy || !body.trim()}>Save</Button>
              <Button size="small" onClick={() => setMode('read')}>Cancel</Button>
            </ButtonRow>
          </Stack>
        ) : (
          <Typography variant="body2" component={CommentText}>{comment.body}</Typography>
        )}

        {error && <Alert severity="error">{error}</Alert>}

        {mode === 'read' && (
          <InlineRow>
            <Link component="button" type="button" variant="label" onClick={() => onReply({ id: comment.id, author: comment.author })} aria-label={`Reply to ${comment.author}`}>Reply</Link>
            {comment.own && <Link component="button" type="button" variant="label" onClick={startEditing}>Edit</Link>}
            {comment.canDelete && <Link component="button" type="button" variant="label" onClick={() => setMode('delete')}>Delete</Link>}
          </InlineRow>
        )}

        {mode === 'delete' && (
          <ButtonRow role="group" aria-label="Delete this comment?">
            <Button size="small" color="error" variant="outlined" autoFocus disabled={busy} onClick={() => run('DELETE')}>Delete comment</Button>
            <Button size="small" onClick={() => setMode('read')}>Keep it</Button>
          </ButtonRow>
        )}
      </Stack>
    </CommentRoot>
  );
}

export default function CommentThread({ thread, ...actions }: CommentActions & { thread: CommentThreadData }) {
  return (
    <div>
      <Comment comment={thread} {...actions} />
      {thread.replies.length > 0 && (
        <Replies>
          {thread.replies.map((reply) => <Comment key={reply.id} comment={reply} {...actions} />)}
        </Replies>
      )}
    </div>
  );
}
