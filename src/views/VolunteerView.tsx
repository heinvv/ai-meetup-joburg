import Grid from '@mui/material/Grid';
import CtaBanner from '../components/CtaBanner';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import RoleCard from '../components/RoleCard';
import { withTheme } from '../components/theme';
import { contactUrl } from '../lib/contactOptions';
import { SITE } from '../site';

const ROLES = [
  {
    commitment: 'One evening, plus prep',
    title: 'Speak',
    description:
      'Give a 20 to 40 minute talk with a live demo on something you have built or learned with AI. First-time speakers are welcome, and we are happy to help you shape the talk.',
    actionLabel: 'Propose a talk',
    actionHref: contactUrl('speaking'),
  },
  {
    commitment: 'A few hours a month',
    title: 'Organise',
    description:
      'Join the organising team: plan upcoming sessions, find and brief speakers, and look after the Meetup group.',
    actionLabel: 'Join the team',
    actionHref: contactUrl('volunteer'),
  },
  {
    commitment: 'One evening',
    title: 'Host a session',
    description:
      'Be the MC on the night: welcome everyone, introduce the speaker, keep time and run the questions from the chat.',
    actionLabel: 'Offer to host',
    actionHref: contactUrl('volunteer'),
  },
  {
    commitment: 'An hour after a session',
    title: 'Write a recap',
    description:
      'Turn a session into a short recap for this site, with the key ideas, links and timestamps for the recording.',
    actionLabel: 'Offer to write',
    actionHref: contactUrl('volunteer'),
  },
  {
    commitment: 'Whenever suits you',
    title: 'Improve the website',
    description:
      'This site is open source. Fix a bug, improve a page or add a feature with a pull request on GitHub.',
    actionLabel: 'View on GitHub',
    actionHref: SITE.github,
  },
  {
    commitment: 'Any time',
    title: 'Spread the word',
    description:
      'Share upcoming events with your team and on LinkedIn, and bring a colleague who is building with AI.',
    actionLabel: 'See upcoming events',
    actionHref: '/events/',
  },
];

function VolunteerView() {
  return (
    <PageLayout activeNav="/volunteer/">
      <PageHeader eyebrow="Volunteer" title="Help run the meetup">
        AI Meetup Joburg is run by volunteers. Whether you have one evening or a few hours a month, there is a way to get
        involved.
      </PageHeader>

      <Grid container spacing={2.5}>
        {ROLES.map((role) => (
          <Grid key={role.title} size={{ xs: 12, sm: 6, md: 4 }}>
            <RoleCard {...role} />
          </Grid>
        ))}
      </Grid>

      <CtaBanner
        title="Not sure where to start?"
        body="Send the organisers a message and tell us what you'd like to do. We'll find a good fit."
        actionLabel="Send us a message"
        actionHref={contactUrl('volunteer')}
      />
    </PageLayout>
  );
}

export default withTheme(VolunteerView);
