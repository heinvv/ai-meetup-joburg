import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { withTheme } from '../components/theme';

function NotFoundView() {
  return (
    <PageLayout>
      <PageHeader eyebrow="404" title="We couldn't find that page">
        <a href="/">Back to the homepage</a>
      </PageHeader>
    </PageLayout>
  );
}

export default withTheme(NotFoundView);
