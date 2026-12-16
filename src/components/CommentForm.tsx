import type { Ref } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { MAX_COMMENT_LENGTH } from '../lib/discussionOptions';
import MemberForm, { type MemberFormContext } from './MemberForm';
import { InlineRow } from './common.styles';

interface CommentFormProps extends MemberFormContext {
  value: string;
  replyTo?: { id: number; author: string };
  inputRef: Ref<HTMLTextAreaElement>;
  onChange: (value: string) => void;
  onCancelReply: () => void;
  onSend: () => Promise<void>;
}

export default function CommentForm({ value, replyTo, inputRef, onChange, onCancelReply, onSend, ...context }: CommentFormProps) {
  return (
    <MemberForm {...context} subject="comment" signInTitle="Sign in to post it" submitLabel="Post comment" ready={value.trim() !== ''} onSend={onSend}>
      {replyTo && (
        <InlineRow>
          <Typography variant="body2">Replying to {replyTo.author}</Typography>
          <Button size="small" onClick={onCancelReply}>Cancel reply</Button>
        </InlineRow>
      )}
      <TextField
        label="Leave a comment"
        placeholder="Ask a question or share a tip"
        multiline
        minRows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        helperText="Everyone can see your comment and your name."
        inputRef={inputRef}
        slotProps={{ htmlInput: { maxLength: MAX_COMMENT_LENGTH }, inputLabel: { shrink: true } }}
      />
    </MemberForm>
  );
}
