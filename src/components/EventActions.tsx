import Stack from '@mui/material/Stack';
import type { EventAction } from '../lib/types';
import { ActionButton } from './EventActions.styles';

export default function EventActions({ actions }: { actions: EventAction[] }) {
  return (
    <Stack spacing={1.25}>
      {actions.map(({ label, href, primary }) => (
        <ActionButton
          key={href}
          href={href}
          variant={primary ? 'contained' : 'outlined'}
          color={primary ? 'secondary' : 'primary'}
        >
          {label}
        </ActionButton>
      ))}
    </Stack>
  );
}
