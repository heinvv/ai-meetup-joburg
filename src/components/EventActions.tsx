import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { withTheme } from './theme';

export interface EventAction {
  label: string;
  href: string;
  /** Highlighted in gold */
  primary?: boolean;
}

function EventActions({ actions }: { actions: EventAction[] }) {
  return (
    <Stack spacing={1.25}>
      {actions.map(({ label, href, primary }) => (
        <Button
          key={href}
          href={href}
          variant={primary ? 'contained' : 'outlined'}
          color={primary ? 'secondary' : 'primary'}
          sx={{
            justifyContent: 'flex-start',
            borderRadius: '12px',
            py: 1.75,
            px: 2.25,
            fontSize: 16,
            ...(primary ? {} : { borderColor: 'divider' }),
          }}
        >
          {label}
        </Button>
      ))}
    </Stack>
  );
}

export default withTheme(EventActions);
