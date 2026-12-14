import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { TypographyProps } from '@mui/material/Typography';
import CtaBanner from '../components/CtaBanner';
import EventActions from '../components/EventActions';
import EventBanner from '../components/EventBanner';
import EventCard from '../components/EventCard';
import EventList from '../components/EventList';
import FactList from '../components/FactList';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import RecordingPlayer from '../components/RecordingPlayer';
import ContactForm from '../components/ContactForm';
import RsvpForm from '../components/RsvpForm';
import RoleCard from '../components/RoleCard';
import ShareButtons from '../components/ShareButtons';
import SlidesViewer from '../components/SlidesViewer';
import SortToggle from '../components/SortToggle';
import SpeakerCard from '../components/SpeakerCard';
import { brand, withTheme } from '../components/theme';
import { speakerSortOptions } from '../lib/speakers';
import type { EventSummary, ImageData } from '../lib/types';
import { LogoTile, SwatchColour } from '../components/common.styles';
import { Demo, Specimen } from './DesignSystemView.styles';

const placeholderBanner: ImageData = { src: '', width: 0, height: 0 };

const sampleEvents: EventSummary[] = [
  { href: '#', title: 'Second upcoming talk', summary: '', date: 'Tue, 16 Feb 2027', time: '7pm (SAST)', location: 'Online', rsvpUrl: '#', cardMeta: '', banner: placeholderBanner, cardImage: placeholderBanner },
  { href: '#a', title: 'Third upcoming talk', summary: '', date: 'Tue, 16 Mar 2027', time: '7pm (SAST)', location: 'Online', rsvpUrl: '#', cardMeta: '', banner: placeholderBanner, cardImage: placeholderBanner },
];

const logos: { name: string; use: string; file: string; tone: 'light' | 'dark'; png: boolean }[] = [
  { name: 'Horizontal', use: 'Default, on light backgrounds', file: 'logo-horizontal', tone: 'light', png: true },
  { name: 'Horizontal, dark', use: 'On navy or photos', file: 'logo-horizontal-dark', tone: 'dark', png: true },
  { name: 'Vertical', use: 'Square spaces, on light', file: 'logo-vertical', tone: 'light', png: true },
  { name: 'Vertical, dark', use: 'Square spaces, on navy', file: 'logo-vertical-dark', tone: 'dark', png: true },
  { name: 'Horizontal, navy', use: 'One colour, on light', file: 'logo-horizontal-mono-navy', tone: 'light', png: true },
  { name: 'Horizontal, white', use: 'One colour, on dark', file: 'logo-horizontal-mono-white', tone: 'dark', png: true },
  { name: 'Vertical, navy', use: 'One colour, on light', file: 'logo-vertical-mono-navy', tone: 'light', png: true },
  { name: 'Vertical, white', use: 'One colour, on dark', file: 'logo-vertical-mono-white', tone: 'dark', png: true },
  { name: 'Horizontal on white', use: 'With background, for social and slides', file: 'logo-horizontal-on-white', tone: 'light', png: false },
  { name: 'Horizontal on navy', use: 'With background, for social and slides', file: 'logo-horizontal-on-navy', tone: 'dark', png: false },
  { name: 'Vertical on white', use: 'With background, for avatars', file: 'logo-vertical-on-white', tone: 'light', png: false },
  { name: 'Vertical on navy', use: 'With background, for avatars', file: 'logo-vertical-on-navy', tone: 'dark', png: false },
  { name: 'Mark', use: 'Favicon, app icon, small spaces', file: 'logo-mark', tone: 'light', png: true },
  { name: 'Mark, dark', use: 'Small spaces on navy', file: 'logo-mark-dark', tone: 'dark', png: true },
];

const colours = [
  { name: 'Navy', token: 'primary.main', value: brand.navy },
  { name: 'Gold', token: 'secondary.main', value: brand.gold },
  { name: 'Logo gold', token: 'logo and favicon only', value: brand.logoGold },
  { name: 'Violet', token: 'links on hover, focus', value: brand.violet },
  { name: 'Lavender', token: 'text on navy', value: brand.lavender },
  { name: 'Body text', token: 'body1', value: brand.textBody },
  { name: 'Soft text', token: 'body2, lead', value: brand.textSoft },
  { name: 'Muted text', token: 'text.secondary', value: brand.textMuted },
  { name: 'Line', token: 'divider', value: brand.lineStrong },
  { name: 'Tint', token: 'subtle backgrounds', value: brand.tint },
];

const textStyles: { variant: TypographyProps['variant']; use: string; sample: string }[] = [
  { variant: 'display', use: 'Homepage hero', sample: 'Building with AI' },
  { variant: 'h1', use: 'Page titles', sample: 'Catch up on past meetups' },
  { variant: 'h2', use: 'Event title, section titles', sample: 'Past meetups' },
  { variant: 'h3', use: 'Card titles, sub-sections', sample: 'Building Production-Ready AI Agents' },
  { variant: 'h4', use: 'List titles', sample: 'Second upcoming talk' },
  { variant: 'h5', use: 'Small section headings in cards', sample: 'Speaker events' },
  { variant: 'lead', use: 'Intro under a title', sample: 'Talks and live demos, usually on a Tuesday evening.' },
  { variant: 'body1', use: 'Recaps, long text', sample: 'In this demo-driven session we explored the building blocks of an agent.' },
  { variant: 'body2', use: 'Summaries, bios', sample: 'A demo-driven session on taking AI agents into production.' },
  { variant: 'eyebrow', use: 'Above a page title', sample: 'Next up' },
  { variant: 'label', use: 'Small headings, list labels', sample: 'Also coming up' },
  { variant: 'meta', use: 'Dates, counts, roles', sample: 'March 2026 · 39 RSVPs' },
];

function DesignSystemView({ sampleBanner }: { sampleBanner: ImageData }) {
  return (
    <PageLayout>
      <PageHeader eyebrow="Design system" title="How the site is built">
        Everything here renders from the real theme and components, so it stays in sync with the site.
      </PageHeader>

      <Stack spacing={8}>
        <section>
          <Typography variant="h2" gutterBottom>Logo</Typography>
          <Typography variant="body2" gutterBottom>
            Files live in <code>/brand/</code>, cropped tight to the logo for use in the site's own layouts. The lettering is outlined, so the SVGs need no fonts. PNGs have transparent backgrounds. To share the logo with anyone else, use the <Link href="/media-kit/">media kit</Link>: its files include the clear space.
          </Typography>
          <Grid container spacing={3}>
            {logos.map((logo) => (
              <Grid key={logo.file} size={{ xs: 12, sm: 6, md: 4 }}>
                <Stack spacing={1}>
                  <LogoTile tone={logo.tone}>
                    <img src={`/brand/${logo.file}.svg`} alt={`AI Meetup Joburg logo, ${logo.name.toLowerCase()}`} />
                  </LogoTile>
                  <Typography variant="label">{logo.name}</Typography>
                  <Typography variant="meta">
                    {logo.use} · <Link href={`/brand/${logo.file}.svg`} download>SVG</Link>
                    {logo.png && <> · <Link href={`/brand/${logo.file}.png`} download>PNG</Link></>}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </section>

        <section>
          <Typography variant="h2" gutterBottom>Colours</Typography>
          <Grid container spacing={2}>
            {colours.map((colour) => (
              <Grid key={colour.name} size={{ xs: 6, sm: 4, md: 3 }}>
                <Stack spacing={1}>
                  <SwatchColour colour={colour.value} />
                  <Typography variant="label">{colour.name}</Typography>
                  <Typography variant="meta">{colour.value} · {colour.token}</Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </section>

        <section>
          <Typography variant="h2" gutterBottom>Text styles</Typography>
          <Typography variant="body2" gutterBottom>
            Use these with Typography, for example <code>{'<Typography variant="meta">'}</code>. No custom font sizes in components.
          </Typography>
          {textStyles.map((style) => (
            <Specimen key={String(style.variant)}>
              <Stack>
                <Typography variant="label">{style.variant}</Typography>
                <Typography variant="meta">{style.use}</Typography>
              </Stack>
              <Typography variant={style.variant} component="p">{style.sample}</Typography>
            </Specimen>
          ))}
        </section>

        <section>
          <Typography variant="h2" gutterBottom>Buttons</Typography>
          <Grid container spacing={2}>
            <Grid size="auto"><Button variant="contained" color="secondary">RSVP</Button></Grid>
            <Grid size="auto"><Button variant="contained">Primary</Button></Grid>
            <Grid size="auto"><Button variant="outlined">Outlined</Button></Grid>
            <Grid size="auto"><Button variant="outlined" size="small">RSVP</Button></Grid>
          </Grid>
        </section>

        <section>
          <Typography variant="h2" gutterBottom>Spacing and shape</Typography>
          <FactList
            labelWidth={140}
            facts={[
              { label: 'Spacing unit', value: '8px — use theme.spacing(n)' },
              { label: 'Corner radius', value: '16px — theme.shape.borderRadius' },
              { label: 'Page width', value: '1080px — MUI Container' },
              { label: 'Breakpoint', value: 'Two columns from md (900px)' },
            ]}
          />
        </section>

        <Divider />

        <section>
          <Typography variant="h2" gutterBottom>Components</Typography>
          <Stack spacing={5}>
            <Grid container spacing={5}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Stack spacing={1.5}>
                  <Typography variant="label">EventCard</Typography>
                  <EventCard
                    href="#"
                    meta="March 2026 · 39 RSVPs · Recording · Slides"
                    title="Building Production-Ready AI Agents"
                    banner={sampleBanner}
                  />
                </Stack>
              </Grid>
              <Grid size={{ xs: 12, md: 8 }}>
                <Stack spacing={1.5}>
                  <Typography variant="label">EventList</Typography>
                  <EventList events={sampleEvents} />
                </Stack>
              </Grid>
            </Grid>

            <Grid container spacing={5}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Stack spacing={1.5}>
                  <Typography variant="label">EventBanner (default group banner)</Typography>
                  <EventBanner title="AI Meetup Joburg" image={sampleBanner} />
                </Stack>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <Stack spacing={1.5}>
                  <Typography variant="label">SpeakerCard</Typography>
                  <SpeakerCard href="#" name="Simon Stewart" role="Principal Consultant, CyberPro Consulting" />
                </Stack>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <Stack spacing={1.5}>
                  <Typography variant="label">FactList</Typography>
                  <FactList facts={[{ label: 'Date', value: 'Tue, 10 Mar 2026' }, { label: 'Time', value: '7pm (SAST)' }, { label: 'Where', value: 'Online' }]} />
                </Stack>
              </Grid>
            </Grid>

            <Grid container spacing={5}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Stack spacing={1.5}>
                  <Typography variant="label">EventActions</Typography>
                  <EventActions
                    actions={[
                      { label: '▶ Watch the recording', href: '#recording', primary: true },
                      { label: 'Slides', href: '#slides' },
                    ]}
                  />
                </Stack>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <Stack spacing={1.5}>
                  <Typography variant="label">ShareButtons</Typography>
                  <ShareButtons
                    url="https://aimeetup.joburg/events/example/"
                    title="Building Production-Ready AI Agents"
                    links={[
                      { label: 'LinkedIn', href: '#linkedin' },
                      { label: 'Facebook', href: '#facebook' },
                      { label: 'X', href: '#x' },
                    ]}
                  />
                </Stack>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <Stack spacing={1.5}>
                  <Typography variant="label">SortToggle</Typography>
                  <SortToggle options={speakerSortOptions} defaultValue="date" />
                </Stack>
              </Grid>
            </Grid>

            <Grid container spacing={5}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Stack spacing={1.5}>
                  <Typography variant="label">RoleCard</Typography>
                  <RoleCard
                    commitment="One evening, plus prep"
                    title="Speak"
                    description="Give a talk with a live demo on something you have built with AI."
                    actionLabel="Propose a talk"
                    actionHref="#"
                  />
                </Stack>
              </Grid>
              <Grid size={{ xs: 12, md: 8 }}>
                <Stack spacing={1.5}>
                  <Typography variant="label">CtaBanner</Typography>
                  <CtaBanner title="Sponsor a meetup" body="Reach developers and builders in Johannesburg." actionLabel="Get in touch" actionHref="#" />
                </Stack>
              </Grid>
            </Grid>

            <Grid container spacing={5}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Stack spacing={1.5}>
                  <Typography variant="label">RsvpForm</Typography>
                  <RsvpForm eventId="example" turnstileSiteKey="1x00000000000000000000AA" googleCalendarUrl="#google" icsUrl="#ics" />
                </Stack>
              </Grid>
              <Grid size={{ xs: 12, md: 8 }}>
                <Stack spacing={1.5}>
                  <Typography variant="label">ContactForm</Typography>
                  <ContactForm turnstileSiteKey="1x00000000000000000000AA" />
                </Stack>
              </Grid>
            </Grid>

            <Grid container spacing={5}>
              <Grid size={{ xs: 12, md: 8 }}>
                <Stack spacing={1.5}>
                  <Typography variant="label">RecordingPlayer</Typography>
                  <RecordingPlayer url="https://www.youtube.com/watch?v=example" title="Example" />
                </Stack>
              </Grid>
            </Grid>

            <Stack spacing={1.5}>
              <Typography variant="label">SlidesViewer</Typography>
              <Demo>
                <SlidesViewer src="https://gamma.app/docs/Example-abc123" title="Example" />
              </Demo>
            </Stack>
          </Stack>
        </section>
      </Stack>
    </PageLayout>
  );
}

export default withTheme(DesignSystemView);
