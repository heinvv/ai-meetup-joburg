export type Media =
  | { kind: 'embed'; embedUrl: string; openUrl: string; host: string }
  | { kind: 'pdf'; src: string }
  | { kind: 'link'; openUrl: string; host: string };

export function toMedia(url: string, framable = false): Media {
  if (url.startsWith('/')) return { kind: 'pdf', src: url };

  const u = new URL(url);
  const host = u.hostname.replace(/^www\./, '');

  const yt = host === 'youtu.be' ? u.pathname.slice(1) : host.endsWith('youtube.com') ? u.searchParams.get('v') : null;
  if (yt) return { kind: 'embed', embedUrl: `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1`, openUrl: url, host: 'YouTube' };

  const drive = host === 'drive.google.com' && u.pathname.match(/\/file\/d\/([^/]+)/);
  if (drive) return { kind: 'embed', embedUrl: `https://drive.google.com/file/d/${drive[1]}/preview`, openUrl: url, host: 'Google Drive' };

  const gamma = host === 'gamma.app' && u.pathname.match(/\/docs\/(?:.*-)?([a-z0-9]+)$/i);
  if (gamma) return { kind: 'embed', embedUrl: `https://gamma.app/embed/${gamma[1]}`, openUrl: url, host: 'Gamma' };

  if (framable) return { kind: 'embed', embedUrl: url, openUrl: url, host };

  return { kind: 'link', openUrl: url, host };
}

export function isYouTube(url: string): boolean {
  if (url.startsWith('/')) return false;
  const host = new URL(url).hostname.replace(/^www\./, '');
  return host === 'youtu.be' || host.endsWith('youtube.com');
}

export function toThumbnailUrl(url: string): string | undefined {
  if (url.startsWith('/')) return undefined;

  const u = new URL(url);
  const host = u.hostname.replace(/^www\./, '');

  const yt = host === 'youtu.be' ? u.pathname.slice(1) : host.endsWith('youtube.com') ? u.searchParams.get('v') : null;
  if (yt) return `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`;

  const drive = host === 'drive.google.com' && u.pathname.match(/\/file\/d\/([^/]+)/);
  if (drive) return `https://lh3.googleusercontent.com/d/${drive[1]}=w1280`;

  return undefined;
}

export function linkTarget(href: string): { target?: '_blank'; rel?: string } {
  return /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
