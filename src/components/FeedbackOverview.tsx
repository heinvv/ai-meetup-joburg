import { useState } from 'react';
import Link from '@mui/material/Link';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { USEFUL_OPTIONS, averageRatingLabel, type FeedbackSession } from '../lib/discussionOptions';
import FactList from './FactList';
import FeedbackCard from './FeedbackCard';

const ALL_SESSIONS = 'all';

export default function FeedbackOverview({ sessions }: { sessions: FeedbackSession[] }) {
  const [selected, setSelected] = useState(ALL_SESSIONS);

  if (sessions.length === 0) return <Typography variant="body1">No feedback yet. It shows up here as soon as someone sends it.</Typography>;

  const shown = selected === ALL_SESSIONS ? sessions : sessions.filter(({ id }) => id === selected);
  const entries = shown.flatMap((session) => session.entries);

  return (
    <Stack spacing={5}>
      <TextField select label="Session" size="small" value={selected} onChange={(e) => setSelected(e.target.value)}>
        <MenuItem value={ALL_SESSIONS}>All sessions</MenuItem>
        {sessions.map(({ id, title, date }) => <MenuItem key={id} value={id}>{title} ({date})</MenuItem>)}
      </TextField>

      <section aria-labelledby="rating-heading">
        <Typography id="rating-heading" variant="h3" component="h2" gutterBottom>Rating</Typography>
        <FactList
          facts={[
            { label: 'Average', value: averageRatingLabel(entries) ?? 'No ratings yet' },
            { label: 'Answers', value: entries.length },
          ]}
        />
      </section>

      <section aria-labelledby="useful-heading">
        <Typography id="useful-heading" variant="h3" component="h2" gutterBottom>Was it useful?</Typography>
        <FactList
          facts={USEFUL_OPTIONS.map(({ id, label }) => ({ label, value: entries.filter(({ useful }) => useful === id).length }))}
        />
      </section>

      {shown.map((session) => (
        <Stack key={session.id} component="section" spacing={2}>
          <div>
            <Typography variant="h3" component="h2"><Link href={session.href}>{session.title}</Link></Typography>
            <Typography variant="meta">{[session.date, averageRatingLabel(session.entries)].filter(Boolean).join(' · ')}</Typography>
          </div>
          {session.entries.map((entry) => <FeedbackCard key={entry.id} entry={entry} />)}
        </Stack>
      ))}
    </Stack>
  );
}
