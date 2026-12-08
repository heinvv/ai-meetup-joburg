import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { CardGrid } from '../components/common.styles';
import { withTheme } from '../components/theme';
import type { SpeakerProfile } from '../lib/types';
import { SITE } from '../site';
import { Bio, Card, Links, Name, Role, TalkMonth, Talks } from './SpeakersView.styles';

function SpeakersView({ speakers }: { speakers: SpeakerProfile[] }) {
  return (
    <PageLayout activeNav="/speakers/">
      <PageHeader eyebrow="Speakers" title="Our speakers">
        Building something with AI? We'd love to have you on stage. <a href={SITE.meetupGroup}>Message us on Meetup</a>.
      </PageHeader>

      <CardGrid>
        {speakers.map((speaker) => (
          <Card key={speaker.id} id={speaker.id}>
            <Name>{speaker.name}</Name>
            {speaker.role && <Role>{speaker.role}</Role>}
            {speaker.bio && <Bio>{speaker.bio}</Bio>}
            <Talks>
              {speaker.talks.map((talk) => (
                <li key={talk.href}>
                  <a href={talk.href}>{talk.title}</a> <TalkMonth>· {talk.month}</TalkMonth>
                </li>
              ))}
            </Talks>
            <Links>
              {speaker.linkedin && <a href={speaker.linkedin}>LinkedIn</a>}
              {speaker.website && <a href={speaker.website}>Website</a>}
            </Links>
          </Card>
        ))}
      </CardGrid>
    </PageLayout>
  );
}

export default withTheme(SpeakersView);
