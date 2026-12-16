import type { ReactNode } from 'react';
import Typography from '@mui/material/Typography';
import { ChoiceAction, ChoiceAudience, ChoiceRoot, ChoiceText, ChoiceTile, type ChoiceTone } from './ChoiceCard.styles';
import { ArrowIcon, GlobeIcon, LockIcon } from './icons';

interface ChoiceCardProps {
  title: string;
  audience: string;
  isPrivate?: boolean;
  tone: ChoiceTone;
  icon: ReactNode;
  expanded?: boolean;
  onClick: () => void;
}

export default function ChoiceCard({ title, audience, isPrivate = false, tone, icon, expanded, onClick }: ChoiceCardProps) {
  const AudienceIcon = isPrivate ? LockIcon : GlobeIcon;

  return (
    <ChoiceRoot>
      <ChoiceAction onClick={onClick} aria-expanded={expanded}>
        <ChoiceTile tone={tone}>{icon}</ChoiceTile>
        <ChoiceText>
          <Typography variant="h4" component="span">{title}</Typography>
          <Typography variant="meta" component={ChoiceAudience}><AudienceIcon fontSize="inherit" />{audience}</Typography>
        </ChoiceText>
        <ArrowIcon />
      </ChoiceAction>
    </ChoiceRoot>
  );
}
