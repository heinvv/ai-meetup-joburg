import Button from '@mui/material/Button';
import FactList from '../components/FactList';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { withTheme } from '../components/theme';
import { SITE } from '../site';
import { Columns, Facts, Text } from './AboutView.styles';

function AboutView() {
  return (
    <PageLayout activeNav="/about/">
      <PageHeader eyebrow="About" title="A meetup for people building with AI" />

      <Columns>
        <Text>
          <p>
            AI Meetup Joburg is for anyone using AI to build software and streamline how work gets done: developers,
            engineers, data scientists, and anyone curious about AI.
          </p>
          <p>
            We meet once a month, online, for a talk with a live demo, followed by questions and discussion. Past
            sessions have covered MCP, AI agents in production, AI in DevOps, parallel coding agents and the agentic
            enterprise. Every session gets a write-up here, and where possible a recording and the slides.
          </p>
          <p>The meetup started in October 2025 as Johannesburg Build &amp; Automate with AI.</p>
        </Text>

        <Facts>
          <FactList
            labelWidth={96}
            facts={[
              { label: 'Members', value: SITE.members },
              { label: 'Rating', value: `★ ${SITE.rating} on Meetup` },
              { label: 'Format', value: 'Monthly, online, free' },
              { label: 'Organisers', value: 'Hein, Batsirai M. and Tevin' },
            ]}
          />
          <Button variant="contained" color="secondary" href={SITE.meetupGroup}>Join on Meetup</Button>
        </Facts>
      </Columns>
    </PageLayout>
  );
}

export default withTheme(AboutView);
