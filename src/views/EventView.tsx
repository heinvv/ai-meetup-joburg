import { Fragment, type ReactNode } from 'react';
import EventActions from '../components/EventActions';
import EventBanner from '../components/EventBanner';
import FactList from '../components/FactList';
import PageLayout from '../components/PageLayout';
import RecordingPlayer from '../components/RecordingPlayer';
import SlidesViewer from '../components/SlidesViewer';
import SpeakerCard from '../components/SpeakerCard';
import { Prose } from '../components/common.styles';
import { withTheme } from '../components/theme';
import type { EventDetail } from '../lib/types';
import { Detail, Main, Side, Sponsors, Title, WriteUpTitle } from './EventView.styles';

interface EventViewProps {
  event: EventDetail;
  children?: ReactNode;
}

function EventView({ event, children }: EventViewProps) {
  const facts = [
    { label: 'Date', value: event.date },
    { label: 'Time', value: event.time },
    { label: 'Where', value: event.location },
    ...(event.attendees ? [{ label: 'Attendees', value: event.attendees }] : []),
  ];

  return (
    <PageLayout activeNav={event.upcoming ? '/events/' : '/past/'}>
      <Detail>
        <Side>
          <EventBanner title={event.title} image={event.banner} />
          <Title>{event.title}</Title>
          <FactList facts={facts} />
          {event.speakers.map((speaker) => (
            <SpeakerCard key={speaker.href} href={speaker.href} name={speaker.name} role={speaker.role} />
          ))}
          <EventActions actions={event.actions} />
          {event.sponsors.length > 0 && (
            <Sponsors>
              Sponsored by{' '}
              {event.sponsors.map((sponsor, i) => (
                <Fragment key={sponsor.website}>
                  {i > 0 && ', '}
                  <a href={sponsor.website}>{sponsor.name}</a>
                </Fragment>
              ))}
            </Sponsors>
          )}
        </Side>

        <Main>
          {event.recording && <RecordingPlayer url={event.recording} title={event.title} />}
          {event.slides && <SlidesViewer src={event.slides} title={event.title} />}
          <section aria-labelledby="writeup-heading">
            <WriteUpTitle id="writeup-heading">{event.upcoming ? 'About this event' : 'Write-up'}</WriteUpTitle>
            <Prose>{children}</Prose>
          </section>
        </Main>
      </Detail>
    </PageLayout>
  );
}

export default withTheme(EventView);
