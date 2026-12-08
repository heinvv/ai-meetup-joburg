import { useState, type ReactNode } from 'react';
import { Frame, Placeholder } from './LazyEmbed.styles';

interface LazyEmbedProps {
  embedUrl: string;
  title: string;
  label: string;
  children: ReactNode;
}

export default function LazyEmbed({ embedUrl, title, label, children }: LazyEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <Frame
        src={embedUrl}
        title={title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <Placeholder aria-label={label} onClick={() => setLoaded(true)}>
      {children}
    </Placeholder>
  );
}
