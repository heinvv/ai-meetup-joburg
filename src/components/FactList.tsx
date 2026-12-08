import { Fragment, type ReactNode } from 'react';
import Typography from '@mui/material/Typography';
import { List } from './FactList.styles';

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
          <Typography variant="body2" component="dt" color="text.secondary">{label}</Typography>
          <Typography variant="body2" component="dd" color="text.primary">{value}</Typography>
        </Fragment>
      ))}
    </List>
  );
}
