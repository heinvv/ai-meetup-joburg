import { Fragment, type ReactNode } from 'react';
import { List, Term, Value } from './FactList.styles';

export interface Fact {
  label: string;
  value: ReactNode;
}

interface FactListProps {
  facts: Fact[];
  labelWidth?: number;
}

export default function FactList({ facts, labelWidth = 88 }: FactListProps) {
  return (
    <List labelWidth={labelWidth}>
      {facts.map(({ label, value }) => (
        <Fragment key={label}>
          <Term>{label}</Term>
          <Value>{value}</Value>
        </Fragment>
      ))}
    </List>
  );
}
