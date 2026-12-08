import Typography from '@mui/material/Typography';
import { Initial, Root } from './SpeakerCard.styles';

export interface SpeakerCardProps {
  href: string;
  name: string;
  role?: string;
}

export default function SpeakerCard({ href, name, role }: SpeakerCardProps) {
  const initial = name.replace(/^Dr\.? /, '').charAt(0);

  return (
    <Root href={href}>
      <Initial aria-hidden>{initial}</Initial>
      <div>
        <Typography variant="h4" component="p">{name}</Typography>
        {role && <Typography variant="meta" component="p">{role}</Typography>}
      </div>
    </Root>
  );
}
