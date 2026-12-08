import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { withTheme } from '../components/theme';
import type { SpeakerProfile } from '../lib/types';
import { SITE } from '../site';

function SpeakersView({ speakers }: { speakers: SpeakerProfile[] }) {
  return (
    <PageLayout activeNav="/speakers/">
      <PageHeader eyebrow="Speakers" title="Our speakers">
        Building something with AI? We'd love to have you on stage. <Link href={SITE.meetupGroup}>Message us on Meetup</Link>.
      </PageHeader>

      <Grid container spacing={2.5}>
        {speakers.map((speaker) => (
          <Grid key={speaker.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card id={speaker.id} component="article">
              <CardContent>
                <Stack spacing={1.75}>
                  <Typography variant="h3" component="h2">{speaker.name}</Typography>
                  {speaker.role && <Typography variant="meta">{speaker.role}</Typography>}
                  {speaker.bio && <Typography variant="body2">{speaker.bio}</Typography>}
                  <List disablePadding>
                    {speaker.talks.map((talk) => (
                      <ListItem key={talk.href} disableGutters disablePadding>
                        <Typography variant="body2">
                          <Link href={talk.href}>{talk.title}</Link> <Typography variant="meta">· {talk.month}</Typography>
                        </Typography>
                      </ListItem>
                    ))}
                  </List>
                  <Stack direction="row" spacing={2}>
                    {speaker.linkedin && <Link variant="label" color="textPrimary" href={speaker.linkedin}>LinkedIn</Link>}
                    {speaker.website && <Link variant="label" color="textPrimary" href={speaker.website}>Website</Link>}
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageLayout>
  );
}

export default withTheme(SpeakersView);
