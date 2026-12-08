import { withTheme } from './theme';
import { Initial, Name, Role, Root } from './SpeakerCard.styles';

export interface SpeakerCardProps {
  href: string;
  name: string;
  role?: string;
}

function SpeakerCard({ href, name, role }: SpeakerCardProps) {
  const initial = name.replace(/^Dr\.? /, '').charAt(0);

  return (
    <Root href={href}>
      <Initial aria-hidden>{initial}</Initial>
      <div>
        <Name>{name}</Name>
        {role && <Role>{role}</Role>}
      </div>
    </Root>
  );
}

export default withTheme(SpeakerCard);
