import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { linkTarget } from '../lib/media';
import { Action, Content, Root } from './RoleCard.styles';

interface RoleCardProps {
  commitment: string;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}

export default function RoleCard({ commitment, title, description, actionLabel, actionHref }: RoleCardProps) {
  return (
    <Root>
      <Content>
        <Typography variant="meta">{commitment}</Typography>
        <Typography variant="h3" component="h2">{title}</Typography>
        <Typography variant="body2">{description}</Typography>
        <Action>
          <Button variant="outlined" href={actionHref} {...linkTarget(actionHref)}>{actionLabel}</Button>
        </Action>
      </Content>
    </Root>
  );
}
