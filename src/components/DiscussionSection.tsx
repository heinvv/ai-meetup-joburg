import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { DiscussionProps } from './Discussion';

const Discussion = lazy(() => import('./Discussion'));
const LOAD_MARGIN = '600px';

interface DiscussionSectionProps extends DiscussionProps {
  open: boolean;
}

export default function DiscussionSection({ open, ...props }: DiscussionSectionProps) {
  const section = useRef<HTMLElement>(null);
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNearby(true), { rootMargin: LOAD_MARGIN });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  const loading = <Typography variant="body2" role="status">Loading comments…</Typography>;

  return (
    <Stack component="section" id="comments" ref={section} spacing={3} aria-labelledby="comments-heading">
      <Typography id="comments-heading" variant="h3" component="h2">Comments and feedback</Typography>
      {!open && <Typography variant="body2">Comments and feedback open here when the session starts.</Typography>}
      {open && (nearby ? <Suspense fallback={loading}><Discussion {...props} /></Suspense> : loading)}
    </Stack>
  );
}
