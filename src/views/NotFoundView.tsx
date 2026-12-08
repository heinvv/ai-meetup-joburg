import Link from '@mui/material/Link';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { withTheme } from '../components/theme';

function NotFoundView() {
  return (
    <PageLayout>
      <PageHeader eyebrow="404" title="We couldn't find that page">
        <Link href="/">Back to the homepage</Link>
      </PageHeader>
    </PageLayout>
  );
}

export default withTheme(NotFoundView);
