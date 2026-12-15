import { Fragment, type ReactNode } from 'react';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AverageRating from '../components/AverageRating';
import DiscussionSection from '../components/DiscussionSection';
import EventActions from '../components/EventActions';
import EventBanner from '../components/EventBanner';
import FactList from '../components/FactList';
import GoingCount from '../components/GoingCount';
import PageLayout from '../components/PageLayout';
import RecordingPlayer from '../components/RecordingPlayer';
import RsvpDialog from '../components/RsvpDialog';
import RsvpForm from '../components/RsvpForm';
import ShareButtons from '../components/ShareButtons';
import SlidesViewer from '../components/SlidesViewer';
import SpeakerCard from '../components/SpeakerCard';
import { useHasStarted } from '../components/useHasStarted';
import { usePublicRating } from '../components/usePublicRating';
import { Prose } from '../components/common.styles';
import { withTheme } from '../components/theme';
import { linkTarget } from '../lib/media';
import type { EventDetail } from '../lib/types';
import { Detail, Main, Side, SideExtras } from './EventView.styles';

interface EventViewProps {
  event: EventDetail;
  children?: ReactNode;
}

function EventView({ event, children }: EventViewProps) {
  const started = useHasStarted(event.startsAt, !event.upcoming);
  const { rating, refreshRating } = usePublicRating(event.eventId, started);
  const rsvp = started ? undefined : event.rsvp;
  const facts = [
    { label: 'Date', value: event.date },
    { label: 'Time', value: event.time },
    {
      label: 'Where',
      value: event.videoUrl && event.upcoming ? (
        <>
          {event.location}
          <br />
          <Link href={event.videoUrl} target="_blank" rel="noopener">Join the video call ↗</Link>
        </>
      ) : event.location,
    },
    ...(event.upcoming ? [{ label: 'Going', value: <GoingCount eventId={event.eventId} /> }] : []),
    ...(event.rsvps && !event.upcoming ? [{ label: 'RSVPs', value: event.rsvps }] : []),
    ...(rating ? [{ label: 'Rating', value: <AverageRating {...rating} /> }] : []),
  ];

  return (
    <PageLayout activeNav={event.upcoming ? '/events/' : '/past/'}>
      <Detail>
        <Side>
          <Stack spacing={3}>
            <EventBanner
              title={event.title}
              image={event.cardImage}
              sizes="(min-width: 1200px) 344px, (min-width: 900px) 33vw, 100vw"
              priority
            />
            <Typography variant="h2" component="h1">{event.title}</Typography>
            <FactList facts={facts} />
            {event.speakers.map((speaker) => (
              <SpeakerCard key={speaker.href} href={speaker.href} name={speaker.name} role={speaker.role} />
            ))}
            {rsvp && <RsvpDialog {...rsvp} />}
            <EventActions actions={event.actions} />
          </Stack>
        </Side>

        <Main>
          <Stack spacing={5}>
            {event.recording && <RecordingPlayer url={event.recording} title={event.title} thumbnail={event.recordingThumbnail} />}
            <section aria-labelledby="covered-heading">
              <Typography id="covered-heading" variant="h3" component="h2" gutterBottom>
                {event.upcoming ? 'About this event' : 'What we covered'}
              </Typography>
              <Prose>{children}</Prose>
            </section>
            {rsvp && <RsvpForm id="rsvp" {...rsvp} />}
            {event.slides && <SlidesViewer src={event.slides} title={event.title} thumbnail={event.slidesThumbnail} framable={event.slidesFramable} />}
            <DiscussionSection eventId={event.eventId} turnstileSiteKey={event.turnstileSiteKey} open={started} onFeedbackSent={refreshRating} />
          </Stack>
        </Main>

        <SideExtras>
          <Stack spacing={3}>
            <ShareButtons {...event.share} />
            {event.sponsors.length > 0 && (
              <Typography variant="meta" component="p">
                Thanks to our {event.sponsors.length > 1 ? 'sponsors' : 'sponsor'}{' '}
                {event.sponsors.map((sponsor, i) => (
                  <Fragment key={sponsor.website}>
                    {i > 0 && ', '}
                    <Link href={sponsor.website} {...linkTarget(sponsor.website)}>{sponsor.name}</Link>
                  </Fragment>
                ))}
              </Typography>
            )}
          </Stack>
        </SideExtras>
      </Detail>
    </PageLayout>
  );
}

export default withTheme(EventView);
