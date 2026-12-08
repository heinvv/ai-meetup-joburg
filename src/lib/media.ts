/** How a recording or slide link can be shown on the page. */
export type Media =
  | { kind: 'embed'; embedUrl: string; openUrl: string; host: string }
  | { kind: 'pdf'; src: string }
  | { kind: 'link'; openUrl: string; host: string };

export function toMedia(url: string): Media {
  // Local PDF in /public
  if (url.startsWith('/')) return { kind: 'pdf', src: url };

  const u = new URL(url);
  const host = u.hostname.replace(/^www\./, '');

  // YouTube: youtube.com/watch?v=ID or youtu.be/ID
  const yt = host === 'youtu.be' ? u.pathname.slice(1) : host.endsWith('youtube.com') ? u.searchParams.get('v') : null;
  if (yt) return { kind: 'embed', embedUrl: `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1`, openUrl: url, host: 'YouTube' };

  // Google Drive file: drive.google.com/file/d/ID/view
  const drive = host === 'drive.google.com' && u.pathname.match(/\/file\/d\/([^/]+)/);
  if (drive) return { kind: 'embed', embedUrl: `https://drive.google.com/file/d/${drive[1]}/preview`, openUrl: url, host: 'Google Drive' };

  // Gamma doc: gamma.app/docs/Some-Title-<id>
  const gamma = host === 'gamma.app' && u.pathname.match(/\/docs\/(?:.*-)?([a-z0-9]+)$/i);
  if (gamma) return { kind: 'embed', embedUrl: `https://gamma.app/embed/${gamma[1]}`, openUrl: url, host: 'Gamma' };

  return { kind: 'link', openUrl: url, host };
}
