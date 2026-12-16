import type { CSSProperties, ReactNode } from 'react';
import { paddedLogoBox } from './brand';
import type { LogoLayout } from './brand';

export type ShareFormat = 'landscape' | 'square' | 'story';

export const SHARE_SIZES: Record<ShareFormat, { width: number; height: number }> = {
  landscape: { width: 1200, height: 630 },
  square: { width: 1080, height: 1080 },
  story: { width: 1080, height: 1920 },
};

export const CARD_IMAGE_WIDTHS = [480, 720, 960];

export const LANDSCAPE_TITLE_SIZE = { min: 32, max: 80, step: 2 };

export const TITLE_AREA_KEY = 'title-area';
export const TITLE_KEY = 'title';
export const TITLE_WORD_KEY = 'title-word';

export interface ShareCardSpeaker {
  name: string;
  role?: string;
  initials: string;
  photo?: string;
}

export interface ShareCardData {
  eyebrow: string;
  title: string;
  date: string;
  timeAndVenue: string;
  speakers: ShareCardSpeaker[];
  logo: string;
  logoMark: string;
}

const colors = {
  navy: '#0d002b',
  gold: '#e0a12e',
  lavender: '#c9c2ff',
  dots: '#3a2e80',
  white: '#ffffff',
  textSoft: '#4a4566',
  textMuted: '#6b6685',
  tint: '#f7f6fb',
  line: '#e0ddeb',
};

const display = 'Montserrat';
const body = 'Inter';

function titleSize(title: string, sizes: [number, number, number]): number {
  if (title.length > 70) return sizes[0];
  if (title.length > 45) return sizes[1];
  return sizes[2];
}

function Portrait({ speaker, size }: { speaker: ShareCardSpeaker; size: number }) {
  const frame: CSSProperties = {
    width: size,
    height: size,
    borderRadius: size,
    border: `${Math.round(size / 40)}px solid ${colors.gold}`,
    display: 'flex',
    flexShrink: 0,
  };
  if (speaker.photo) return <img src={speaker.photo} width={size} height={size} style={{ ...frame, objectFit: 'cover' }} />;
  return (
    <div style={{ ...frame, alignItems: 'center', justifyContent: 'center', background: colors.dots, color: colors.gold, fontFamily: display, fontWeight: 800, fontSize: Math.round(size * 0.34) }}>
      {speaker.initials}
    </div>
  );
}

function BrandLogo({ src, layout, artworkHeight }: { src: string; layout: LogoLayout; artworkHeight: number }) {
  const box = paddedLogoBox(layout, artworkHeight);
  return <img src={src} width={box.width} height={box.height} style={{ margin: -box.clearSpace }} />;
}

function Portraits({ speakers, size, gap, logoMark }: { speakers: ShareCardSpeaker[]; size: number; gap: number; logoMark: string }) {
  if (speakers.length === 0) return <BrandLogo src={logoMark} layout="mark" artworkHeight={size} />;
  const each = speakers.length === 1 ? size : Math.round((size * 1.3 - gap) / Math.min(speakers.length, 3));
  return (
    <div style={{ display: 'flex', gap }}>
      {speakers.slice(0, 3).map((speaker) => <Portrait key={speaker.name} speaker={speaker} size={each} />)}
    </div>
  );
}

function SpeakerNames({ speakers, nameSize, roleSize, align }: { speakers: ShareCardSpeaker[]; nameSize: number; roleSize: number; align: 'center' | 'flex-start' }) {
  const showRoles = speakers.length === 1;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: align, gap: 6, textAlign: align === 'center' ? 'center' : 'left' }}>
      {speakers.map((speaker) => (
        <div key={speaker.name} style={{ display: 'flex', flexDirection: 'column', alignItems: align, gap: 6 }}>
          <div style={{ fontFamily: display, fontWeight: 700, fontSize: nameSize, color: colors.white }}>{speaker.name}</div>
          {showRoles && speaker.role && <div style={{ fontSize: roleSize, lineHeight: 1.4, color: colors.lavender }}>{speaker.role}</div>}
        </div>
      ))}
    </div>
  );
}

function Eyebrow({ children, size }: { children: ReactNode; size: number }) {
  return <div style={{ fontSize: size, fontWeight: 600, letterSpacing: size * 0.14, textTransform: 'uppercase', color: colors.gold }}>{children}</div>;
}

function Title({ children, size, align = 'left' }: { children: string; size: number; align?: 'left' | 'center' }) {
  return <div style={{ fontFamily: display, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.02, color: colors.white, textAlign: align }}>{children}</div>;
}

export function TitleWords({ title, size }: { title: string; size: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', whiteSpace: 'nowrap' }}>
      {title.split(/\s+/).map((word) => <div key={TITLE_WORD_KEY} style={{ display: 'flex' }}><Title size={size}>{word}</Title></div>)}
    </div>
  );
}

function When({ data, dateSize, detailSize, align }: { data: ShareCardData; dateSize: number; detailSize: number; align: 'center' | 'flex-start' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: align, gap: 6 }}>
      <div style={{ fontSize: dateSize, fontWeight: 600, color: colors.white }}>{data.date}</div>
      <div style={{ fontSize: detailSize, color: colors.lavender }}>{data.timeAndVenue}</div>
    </div>
  );
}

const canvas = (format: ShareFormat, padding: string): CSSProperties => ({
  ...SHARE_SIZES[format],
  boxSizing: 'border-box',
  padding,
  display: 'flex',
  background: colors.navy,
  fontFamily: body,
});

function Landscape({ data, titleSize }: { data: ShareCardData; titleSize: number }) {
  return (
    <div style={{ ...canvas('landscape', '56px'), gap: 40 }}>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <Eyebrow size={26}>{data.eyebrow}</Eyebrow>
        <div key={TITLE_AREA_KEY} style={{ flex: 1, minHeight: 0, margin: '18px 0 28px', display: 'flex', flexDirection: 'column' }}>
          <div key={TITLE_KEY} style={{ display: 'flex', flexShrink: 0 }}>
            <Title size={titleSize}>{data.title}</Title>
          </div>
        </div>
        <div style={{ flexShrink: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
          <div style={{ flex: 1, minWidth: 0, display: 'flex' }}>
            <When data={data} dateSize={34} detailSize={28} align="flex-start" />
          </div>
          <BrandLogo src={data.logo} layout="horizontal" artworkHeight={60} />
        </div>
      </div>
      <div style={{ width: 360, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32 }}>
        <Portraits speakers={data.speakers} size={260} gap={16} logoMark={data.logoMark} />
        <SpeakerNames speakers={data.speakers} nameSize={36} roleSize={28} align="center" />
      </div>
    </div>
  );
}

function Square({ data }: { data: ShareCardData }) {
  return (
    <div style={{ ...canvas('square', '80px'), flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Eyebrow size={22}>{data.eyebrow}</Eyebrow>
        <Title size={titleSize(data.title, [58, 64, 72])}>{data.title}</Title>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Portraits speakers={data.speakers} size={220} gap={16} logoMark={data.logoMark} />
        <SpeakerNames speakers={data.speakers} nameSize={34} roleSize={22} align="flex-start" />
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
        <When data={data} dateSize={30} detailSize={24} align="flex-start" />
        <BrandLogo src={data.logo} layout="horizontal" artworkHeight={64} />
      </div>
    </div>
  );
}

function Story({ data }: { data: ShareCardData }) {
  return (
    <div style={{ ...canvas('story', '140px 96px'), flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between' }}>
      <BrandLogo src={data.logo} layout="horizontal" artworkHeight={80} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
        <Eyebrow size={28}>{data.eyebrow}</Eyebrow>
        <Title size={titleSize(data.title, [72, 80, 92])} align="center">{data.title}</Title>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40 }}>
        <Portraits speakers={data.speakers} size={360} gap={24} logoMark={data.logoMark} />
        <SpeakerNames speakers={data.speakers} nameSize={44} roleSize={28} align="center" />
      </div>
      <When data={data} dateSize={40} detailSize={32} align="center" />
    </div>
  );
}

export function ShareCard({ data, format, landscapeTitleSize = LANDSCAPE_TITLE_SIZE.max }: { data: ShareCardData; format: ShareFormat; landscapeTitleSize?: number }) {
  if (format === 'square') return <Square data={data} />;
  if (format === 'story') return <Story data={data} />;
  return <Landscape data={data} titleSize={landscapeTitleSize} />;
}

export interface SiteShareCardData {
  logo: string;
  domain: string;
}

const siteHighlights = [
  { title: 'Talks', detail: 'from builders in Joburg' },
  { title: 'Live demos', detail: 'real tools, real workflows' },
  { title: 'Write-ups', detail: 'recordings and slides after' },
];

export function SiteShareCard({ data }: { data: SiteShareCardData }) {
  return (
    <div style={{ ...SHARE_SIZES.landscape, display: 'flex', background: colors.white, fontFamily: body }}>
      <div style={{ flex: 1, minWidth: 0, padding: '72px 64px 64px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, fontWeight: 600, color: colors.textMuted }}>
          <div style={{ width: 56, height: 6, background: colors.gold }} />
          Monthly meetup in Johannesburg
        </div>
        <div style={{ fontFamily: display, fontWeight: 800, fontSize: 68, lineHeight: 1.04, letterSpacing: -68 * 0.02, color: colors.navy }}>
          For people building with AI
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
          <BrandLogo src={data.logo} layout="horizontal" artworkHeight={60} />
          <div style={{ fontSize: 22, fontWeight: 600, color: colors.textSoft }}>{data.domain}</div>
        </div>
      </div>
      <div style={{ width: 380, flexShrink: 0, padding: '72px 48px', background: colors.tint, borderLeft: `1px solid ${colors.line}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 28 }}>
        {siteHighlights.map(({ title, detail }, index) => (
          <div key={title} style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {index > 0 && <div style={{ height: 1, background: colors.line }} />}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ fontFamily: display, fontWeight: 800, fontSize: 34, color: colors.navy }}>{title}</div>
              <div style={{ fontSize: 19, color: colors.textSoft }}>{detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
