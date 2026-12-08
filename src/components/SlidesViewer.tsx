import { toMedia } from '../lib/media';
import LazyEmbed from './LazyEmbed';
import { withTheme } from './theme';
import { EmbedFrame, Header, HeaderLink, Heading, PdfFrame, PlaceholderText, Section } from './SlidesViewer.styles';

export interface SlidesViewerProps {
  src: string;
  title: string;
}

function SlidesViewer({ src, title }: SlidesViewerProps) {
  const media = toMedia(src);

  return (
    <Section aria-labelledby="slides-heading">
      <Header>
        <Heading id="slides-heading">Slides</Heading>
        {media.kind === 'pdf' ? (
          <HeaderLink href={media.src} download>Download PDF</HeaderLink>
        ) : (
          <HeaderLink href={media.openUrl}>Open in {media.host} ↗</HeaderLink>
        )}
      </Header>

      {media.kind === 'pdf' && (
        <PdfFrame data={media.src} type="application/pdf" aria-label={`Slides: ${title}`}>
          <p>Your browser can't show the slides here. <a href={media.src}>Open the PDF</a>.</p>
        </PdfFrame>
      )}

      {media.kind === 'embed' && (
        <EmbedFrame>
          <LazyEmbed embedUrl={media.embedUrl} title={`Slides: ${title}`} label={`Show the slides for ${title}`}>
            <PlaceholderText>Show the slides here</PlaceholderText>
          </LazyEmbed>
        </EmbedFrame>
      )}
    </Section>
  );
}

export default withTheme(SlidesViewer);
