import { withTheme } from './theme';
import { ActionButton, List } from './EventActions.styles';

export interface EventAction {
  label: string;
  href: string;
  primary?: boolean;
}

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

export default withTheme(EventActions);
