import { useState } from 'react';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import List from '@mui/material/List';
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
import { SpeakerAvatar, SpeakerCard, SpeakerContent, SpeakerLinks } from './SpeakersView.styles';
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

      <Grid container spacing={2.5}>
        {sorted.map((speaker) => (
          <Grid key={speaker.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <SpeakerCard id={speaker.id} component="article">
              <SpeakerContent>
                <Stack spacing={1.75}>
                  <SpeakerAvatar src={speaker.photo?.src} alt={speaker.photo ? speaker.name : undefined}><Typography variant="h3" component="span">{speaker.initials}</Typography></SpeakerAvatar>
                  <Typography variant="h3" component="h2">{speaker.name}</Typography>
                  {speaker.role && <Typography variant="meta">{speaker.role}</Typography>}
                  {speaker.bio && <Typography variant="body2">{speaker.bio}</Typography>}
                </Stack>
                <SpeakerLinks spacing={1.75}>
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
                    {speaker.linkedin && <Link variant="label" color="textPrimary" href={speaker.linkedin} {...linkTarget(speaker.linkedin)}>LinkedIn</Link>}
                    {speaker.website && <Link variant="label" color="textPrimary" href={speaker.website} {...linkTarget(speaker.website)}>Website</Link>}
                  </Stack>
                </SpeakerLinks>
              </SpeakerContent>
            </SpeakerCard>
          </Grid>
        ))}
      </Grid>
    </PageLayout>
  );
}

export default withTheme(SpeakersView);
