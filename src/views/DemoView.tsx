import { useState } from 'react';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import FactList from '../components/FactList';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { ButtonRow } from '../components/common.styles';
import { withTheme } from '../components/theme';
import type { DemoData, DemoEvent, DemoJobResult } from '../lib/types';
import { EmailFrame, JobOutput } from './DemoView.styles';

const jobs = [
  { id: 'reminders', label: 'Send reminders now', help: 'Runs the daily reminder job for every upcoming event, ignoring the 4-day window and the 12-hour minimum.' },
  { id: 'meetup-sync', label: 'Sync Meetup counts', help: 'Runs the weekly job: reads the going count from each meetupUrl.' },
  { id: 'reset-reminders', label: 'Reset reminders', help: 'Marks every RSVP as not reminded, so you can send again.' },
];

function meetupStatus(event: DemoEvent): string {
  if (!event.meetupUrl) return 'No meetupUrl on this event';
  if (event.meetupError) return `Last sync failed: ${event.meetupError}`;
  if (event.meetupFetchedAt) return `Synced ${event.meetupFetchedAt} UTC`;
  return 'Not synced yet';
}

function EventPanel({ event }: { event: DemoEvent }) {
  return (
    <Card>
      <CardContent>
        <Stack spacing={2}>
          <Stack spacing={0.5}>
            <Typography variant="meta">{event.rsvp === 'site' ? 'RSVP on this site' : 'RSVP on Meetup'}</Typography>
            <Typography variant="h3" component="h3">
              <Link href={event.href} color="inherit">{event.title}</Link>
            </Typography>
            <Typography variant="body2">{event.when}</Typography>
          </Stack>
          <FactList
            labelWidth={120}
            facts={[
              { label: 'Going', value: `${event.siteCount} here + ${event.meetupCount} Meetup = ${event.siteCount + event.meetupCount}` },
              { label: 'Meetup', value: meetupStatus(event) },
            ]}
          />
          {event.rsvps.length === 0 ? (
            <Typography variant="body2">No RSVPs yet. Use the form on the event page.</Typography>
          ) : (
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>RSVPed (UTC)</TableCell>
                  <TableCell>Reminder sent (UTC)</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {event.rsvps.map((rsvp) => (
                  <TableRow key={rsvp.id}>
                    <TableCell>{rsvp.name}</TableCell>
                    <TableCell>{rsvp.email}</TableCell>
                    <TableCell>{rsvp.createdAt}</TableCell>
                    <TableCell>{rsvp.reminderSentAt ?? '—'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}

function DemoView({ data: initialData }: { data: DemoData }) {
  const [data, setData] = useState(initialData);
  const [running, setRunning] = useState<string>();
  const [output, setOutput] = useState<string>();

  async function runJob(job: string) {
    setRunning(job);
    try {
      const response = await fetch(`/api/demo/${job}`, { method: 'POST' });
      if (!response.ok) throw new Error(`The job failed with status ${response.status}`);
      const result = (await response.json()) as DemoJobResult;
      setData(result.data);
      setOutput(result.lines.join('\n'));
    } catch (error) {
      setOutput(error instanceof Error ? error.message : String(error));
    } finally {
      setRunning(undefined);
    }
  }

  return (
    <PageLayout>
      <PageHeader eyebrow="Localhost only" title="RSVP demo">
        What is in the local database, the scheduled jobs and the emails. {data.emailMode}
      </PageHeader>

      <Stack spacing={7}>
        <Stack spacing={2.5}>
          <Typography variant="h2">Scheduled jobs</Typography>
          <Stack spacing={1}>
            {jobs.map((job) => (
              <Typography key={job.id} variant="body2"><strong>{job.label}:</strong> {job.help}</Typography>
            ))}
          </Stack>
          <ButtonRow>
            {jobs.map((job) => (
              <Button key={job.id} variant="outlined" disabled={running !== undefined} onClick={() => runJob(job.id)}>
                {running === job.id ? 'Running…' : job.label}
              </Button>
            ))}
          </ButtonRow>
          {output && <JobOutput>{output}</JobOutput>}
        </Stack>

        <Stack spacing={2.5}>
          <Typography variant="h2">Upcoming events</Typography>
          {data.events.length === 0 && <Typography variant="body1">No upcoming events. Add one in src/content/events.</Typography>}
          {data.events.map((event) => <EventPanel key={event.id} event={event} />)}
        </Stack>

        {data.emails.length > 0 && (
          <Stack spacing={2.5}>
            <Typography variant="h2">Emails</Typography>
            <Grid container spacing={2.5}>
              {data.emails.map((email) => (
                <Grid key={email.label} size={{ xs: 12, md: 6 }}>
                  <Stack spacing={1}>
                    <Typography variant="label">{email.label}</Typography>
                    <Typography variant="body2">Subject: {email.subject}</Typography>
                    <EmailFrame title={`${email.label} email`} srcDoc={email.html} />
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Stack>
        )}
      </Stack>
    </PageLayout>
  );
}

export default withTheme(DemoView);
