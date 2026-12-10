import { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import ListItem from '@mui/material/ListItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import SortToggle from '../components/SortToggle';
import { withTheme } from '../components/theme';
import { sortSpeakers, speakerSortOptions, type SpeakerSort } from '../lib/speakers';
import type { SpeakerProfile } from '../lib/types';
import { SITE } from '../site';
import { SpeakerAvatar, SpeakerEvents, SpeakerTalks } from './SpeakersView.styles';
import { linkTarget } from '../lib/media';

function SpeakersView({ speakers }: { speakers: SpeakerProfile[] }) {
  const [sort, setSort] = useState<SpeakerSort>('date');
  const sorted = sortSpeakers(speakers, sort);

  return (
    <PageLayout activeNav="/speakers/">
      <PageHeader eyebrow="Speakers" title="Our speakers">
        Building something with AI? We'd love to have you on stage. <Link href={SITE.meetupGroup} {...linkTarget(SITE.meetupGroup)}>Message us on Meetup</Link>.
      </PageHeader>

      <SortToggle options={speakerSortOptions} defaultValue="date" onChange={setSort} />

      <Stack spacing={2.5}>
        {sorted.map((speaker) => (
          <Card key={speaker.id} id={speaker.id} component="article">
            <CardContent>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 3 }}>
                  <Stack spacing={1.25}>
                    <SpeakerAvatar src={speaker.photo?.src} alt={speaker.photo ? speaker.name : undefined}><Typography variant="h3" component="span">{speaker.initials}</Typography></SpeakerAvatar>
                    <Typography variant="h3" component="h2">{speaker.name}</Typography>
                    {speaker.role && <Typography variant="meta">{speaker.role}</Typography>}
                    <Stack direction="row" spacing={2}>
                      {speaker.linkedin && <Link variant="label" color="textPrimary" href={speaker.linkedin} {...linkTarget(speaker.linkedin)}>LinkedIn</Link>}
                      {speaker.website && <Link variant="label" color="textPrimary" href={speaker.website} {...linkTarget(speaker.website)}>Website</Link>}
                    </Stack>
                  </Stack>
                </Grid>
                <Grid size={{ xs: 12, md: 'grow' }}>
                  {speaker.bio && <Typography variant="body2">{speaker.bio}</Typography>}
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <SpeakerEvents spacing={1}>
                    <Typography variant="h5" component="h3">Speaker events</Typography>
                    <SpeakerTalks disablePadding>
                      {speaker.talks.map((talk) => (
                        <ListItem key={talk.href} disableGutters disablePadding>
                          <Typography variant="body2">
                            <Link href={talk.href}>{talk.title}</Link> <Typography variant="meta">· {talk.month}</Typography>
                          </Typography>
                        </ListItem>
                      ))}
                    </SpeakerTalks>
                  </SpeakerEvents>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </PageLayout>
  );
}

export default withTheme(SpeakersView);
