import type { ReactNode } from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Root } from './PageHeader.styles';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}

export default function PageHeader({ eyebrow, title, children }: PageHeaderProps) {
  return (
    <Root>
      <Stack spacing={2}>
        <Typography variant="eyebrow">{eyebrow}</Typography>
        <Typography variant="h1">{title}</Typography>
        {children && <Typography variant="lead">{children}</Typography>}
      </Stack>
    </Root>
  );
}
