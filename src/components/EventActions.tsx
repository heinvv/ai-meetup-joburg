import type { EventAction } from '../lib/types';
import { ActionButton, List } from './EventActions.styles';

function EventActions({ actions }: { actions: EventAction[] }) {
  return (
    <List>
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
    </List>
  );
}

export default EventActions;
