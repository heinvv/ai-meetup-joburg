import type { ReactNode } from 'react';
import { Root } from './Eyebrow.styles';

export default function Eyebrow({ children }: { children: ReactNode }) {
  return <Root>{children}</Root>;
}
