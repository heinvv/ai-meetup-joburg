import { withTheme } from './theme';
import { ActionArea, Content, Meta, Root, Summary, Title } from './EventCard.styles';

export interface EventCardProps {
  href: string;
  meta: string;
  title: string;
  summary: string;
}

function EventCard({ href, meta, title, summary }: EventCardProps) {
  return (
    <Root>
      <ActionArea href={href}>
        <Content>
          <Meta>{meta}</Meta>
          <Title>{title}</Title>
          <Summary>{summary}</Summary>
        </Content>
      </ActionArea>
    </Root>
  );
}

export default withTheme(EventCard);
