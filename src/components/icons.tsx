import { createSvgIcon } from '@mui/material/utils';

export const StarIcon = createSvgIcon(
  <path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.45 6.2 20.5l1.1-6.45-4.7-4.6 6.5-.95z" />,
  'Star',
);

export const CommentIcon = createSvgIcon(
  <path d="M4 5h16v11H10l-5 4v-4H4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />,
  'Comment',
);

export const LockIcon = createSvgIcon(
  <path d="M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />,
  'Lock',
);

export const GlobeIcon = createSvgIcon(
  <path d="M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />,
  'Globe',
);

export const ArrowIcon = createSvgIcon(
  <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />,
  'Arrow',
);
