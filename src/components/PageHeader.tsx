import type { ReactNode } from 'react';
import Eyebrow from './Eyebrow';
import { Intro, Root, Title } from './PageHeader.styles';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}

export default function PageHeader({ eyebrow, title, children }: PageHeaderProps) {
  return (
    <Root>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Title>{title}</Title>
      {children && <Intro>{children}</Intro>}
    </Root>
  );
}
