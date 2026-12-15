import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ratingLabel, usefulLabel, type FeedbackEntry } from '../lib/discussionOptions';
import { CommentText } from './CommentThread.styles';
import { InlineRow } from './common.styles';

function Answer({ question, answer }: { question: string; answer: string }) {
  return (
    <div>
      <Typography variant="label" component="p">{question}</Typography>
      <Typography variant="body1" component={CommentText}>{answer}</Typography>
    </div>
  );
}

export default function FeedbackCard({ entry }: { entry: FeedbackEntry }) {
  return (
    <Card component="article">
      <CardContent>
        <Stack spacing={2}>
          <InlineRow>
            <Typography variant="h4" component="h3">{entry.name}</Typography>
            <Typography variant="meta">{entry.date}</Typography>
          </InlineRow>
          {entry.rating && <Rating value={entry.rating} readOnly getLabelText={ratingLabel} />}
          {entry.useful && <Answer question="Useful for their work?" answer={usefulLabel(entry.useful)} />}
          {entry.improve && <Answer question="Do differently" answer={entry.improve} />}
          {entry.topic && <Answer question="Cover next" answer={entry.topic} />}
        </Stack>
      </CardContent>
    </Card>
  );
}
