import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import FactList from '../components/FactList';
import PageHeader from '../components/PageHeader';
import PageLayout from '../components/PageLayout';
import { ButtonRow, Prose, SwatchColour } from '../components/common.styles';
import { brand, withTheme } from '../components/theme';
import { contactUrl } from '../lib/contactOptions';
import { Diagram, LogoTile } from './MediaKitView.styles';

const kitPath = '/brand/';
const zipFile = `${kitPath}ai-meetup-joburg-media-kit.zip`;

const logos: { name: string; use: string; file: string; tone: 'light' | 'dark' }[] = [
  { name: 'Horizontal', use: 'The default, on light backgrounds', file: 'logo-horizontal', tone: 'light' },
  { name: 'Horizontal, reversed', use: 'On navy, dark colours or photos', file: 'logo-horizontal-dark', tone: 'dark' },
  { name: 'Horizontal on white', use: 'Slides and social posts', file: 'logo-horizontal-on-white', tone: 'light' },
  { name: 'Horizontal on navy', use: 'Slides and social posts', file: 'logo-horizontal-on-navy', tone: 'dark' },
  { name: 'Vertical', use: 'Square or tall spaces, on light', file: 'logo-vertical', tone: 'light' },
  { name: 'Vertical, reversed', use: 'Square or tall spaces, on dark', file: 'logo-vertical-dark', tone: 'dark' },
  { name: 'Vertical on white', use: 'Avatars and square posts', file: 'logo-vertical-on-white', tone: 'light' },
  { name: 'Vertical on navy', use: 'Avatars and square posts', file: 'logo-vertical-on-navy', tone: 'dark' },
  { name: 'Horizontal, navy', use: 'One-colour print, on light', file: 'logo-horizontal-mono-navy', tone: 'light' },
  { name: 'Horizontal, white', use: 'One-colour print, on dark', file: 'logo-horizontal-mono-white', tone: 'dark' },
  { name: 'Vertical, navy', use: 'One-colour print, on light', file: 'logo-vertical-mono-navy', tone: 'light' },
  { name: 'Vertical, white', use: 'One-colour print, on dark', file: 'logo-vertical-mono-white', tone: 'dark' },
  { name: 'Mark', use: 'Small spaces only, on light', file: 'logo-mark', tone: 'light' },
  { name: 'Mark, reversed', use: 'Small spaces only, on dark', file: 'logo-mark-dark', tone: 'dark' },
  { name: 'Mark on white', use: 'Profile pictures and app icons', file: 'logo-mark-on-white', tone: 'light' },
  { name: 'Mark on navy', use: 'Profile pictures and app icons', file: 'logo-mark-on-navy', tone: 'dark' },
];

const colours = [
  { name: 'Navy', value: brand.navy, rgb: '13 0 43' },
  { name: 'Gold', value: brand.logoGold, rgb: '242 179 61' },
  { name: 'White', value: '#ffffff', rgb: '255 255 255' },
];

function MediaKitView() {
  return (
    <PageLayout>
      <PageHeader eyebrow="Media kit" title="Our logo, ready to use">
        For sponsors, partners, speakers and press. Every file, including the ones on this website, already includes the
        clear space it needs, so you can place it as it is.
      </PageHeader>

      <Stack spacing={8}>
        <ButtonRow>
          <Button variant="contained" color="secondary" href={zipFile} download>Download the media kit (ZIP)</Button>
          <Button variant="outlined" href={contactUrl()}>Ask us a question</Button>
        </ButtonRow>

        <section>
          <Typography variant="h2" gutterBottom>Logos</Typography>
          <Typography variant="body2" gutterBottom>
            Use the SVG wherever you can: it stays sharp at any size and needs no fonts. PNGs are high resolution, with
            transparent backgrounds unless the name says otherwise.
          </Typography>
          <Grid container spacing={3}>
            {logos.map((logo) => (
              <Grid key={logo.file} size={{ xs: 12, sm: 6, md: 3 }}>
                <Stack spacing={1}>
                  <LogoTile tone={logo.tone}>
                    <img src={`${kitPath}${logo.file}.svg`} alt={`AI Meetup Joburg logo, ${logo.name.toLowerCase()}`} />
                  </LogoTile>
                  <Typography variant="label">{logo.name}</Typography>
                  <Typography variant="meta">
                    {logo.use} · <Link href={`${kitPath}${logo.file}.svg`} download>SVG</Link>
                    {' · '}<Link href={`${kitPath}${logo.file}.png`} download>PNG</Link>
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </section>

        <Grid container spacing={7}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack spacing={2}>
              <Typography variant="h2">Clear space</Typography>
              <Diagram src={`${kitPath}clear-space.svg`} alt="The logo with a margin on every side as wide as the height of the A in the AI tile" width={688} height={339} />
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Prose>
              <p>
                <strong>x</strong> is the height of the A in the AI tile. Keep at least x of empty space on every side
                of the logo: no text, other logos or the edge of the page inside it.
              </p>
              <p>
                The files are padded by exactly x, so the safe way to use them is not to crop them. Next to other
                logos, align the files edge to edge, not the logos inside them.
              </p>
            </Prose>
          </Grid>
        </Grid>

        <Grid container spacing={7}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={2}>
              <Typography variant="h2">Minimum size</Typography>
              <FactList
                labelWidth={120}
                facts={[
                  { label: 'Horizontal', value: '120 px wide on screen, 30 mm in print' },
                  { label: 'Vertical', value: '72 px wide on screen, 18 mm in print' },
                  { label: 'Mark', value: '24 px on screen, 8 mm in print' },
                ]}
              />
              <Typography variant="body2">
                Use the mark only where the full logo would be too small to read. Measured without the clear space.
              </Typography>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={2}>
              <Typography variant="h2">Colours</Typography>
              <Grid container spacing={2}>
                {colours.map((colour) => (
                  <Grid key={colour.name} size={4}>
                    <Stack spacing={1}>
                      <SwatchColour colour={colour.value} />
                      <Typography variant="label">{colour.name}</Typography>
                      <Typography variant="meta">{colour.value.toUpperCase()}<br />RGB {colour.rgb}</Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Stack>
          </Grid>
        </Grid>

        <section>
          <Typography variant="h2" gutterBottom>Please don't</Typography>
          <Prose>
            <ul>
              <li>Stretch, squash, rotate or skew the logo.</li>
              <li>Change the colours, or swap the navy and gold.</li>
              <li>Add shadows, outlines, glows or gradients.</li>
              <li>Put the full-colour logo on a busy photo or a colour it doesn't stand out from. Use a reversed or one-colour version, or a version with a background.</li>
              <li>Retype the name in another font. Use the files.</li>
              <li>Crop into the clear space or put the logo inside another shape.</li>
            </ul>
          </Prose>
        </section>
      </Stack>
    </PageLayout>
  );
}

export default withTheme(MediaKitView);
